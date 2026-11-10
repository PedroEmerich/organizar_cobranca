/**
 * ============================================================
 *  LEMBRETES DE COBRANÇA — Backend (Google Apps Script)
 * ============================================================
 *  - Guarda os dados numa planilha Google criada automaticamente
 *    (o usuário nunca precisa abri-la).
 *  - Serve o front (arquivo Index.html) como App da Web.
 *  - Todo dia de manhã envia um WhatsApp (CallMeBot) com as
 *    cobranças do dia e as que estão em atraso.
 *
 *  Funções que o FRONT pode chamar via google.script.run:
 *    obterPainel()                         -> dashboard (hoje / atrasados / próximos)
 *    listarCobrancas()                     -> lista de cadastros
 *    salvarCobranca(dados)                 -> cria ou edita (se vier "id")
 *    excluirCobranca(id)
 *    marcarComoPago(cobrancaId, data)      -> data = 'AAAA-MM-DD' da ocorrência
 *    desmarcarPago(cobrancaId, data)
 *    obterConfiguracao()
 *    salvarConfiguracao(dados)
 *    testarWhatsApp()
 *
 *  Funções para rodar MANUALMENTE no editor:
 *    configurar()        -> 1ª vez: cria planilha, salva WhatsApp e agenda o envio diário
 *    testarWhatsApp()    -> manda uma mensagem de teste
 *    lembreteDiario()    -> roda o envio do dia na hora (útil para testar)
 * ============================================================
 */

// ---------- PREENCHA AQUI NA PRIMEIRA CONFIGURAÇÃO ----------
// Depois de rodar configurar() uma vez, esses valores ficam salvos
// e podem ser alterados pela tela de Configurações do sistema.
const CONFIG_INICIAL = {
  telefone: '',   // ex.: '+5511999998888' (número que vai RECEBER os lembretes)
  apikey: '',     // chave que o CallMeBot mandou no WhatsApp
  horaEnvio: 8,   // hora do lembrete diário (0–23, horário de Brasília)
};
// ------------------------------------------------------------

const TZ = 'America/Sao_Paulo';
const ABA_COBRANCAS = 'Cobrancas';
const ABA_PAGAMENTOS = 'Pagamentos';
const COLS_COBRANCAS = ['id', 'cliente', 'valor', 'descricao', 'dataInicio', 'repeticao', 'intervalo', 'dataFim', 'ativo', 'criadoEm', 'atualizadoEm'];
const COLS_PAGAMENTOS = ['cobrancaId', 'dataReferencia', 'pagoEm', 'valor'];
const REPETICOES = ['unica', 'diaria', 'semanal', 'mensal'];
const INTERVALO_MAX = { unica: 1, diaria: 365, semanal: 52, mensal: 24 };
const DIAS_ATRASO_MAX = 90;   // até quantos dias para trás procurar cobranças não pagas
const DIAS_PROXIMOS = 7;      // quantos dias à frente mostrar em "próximos"
const JANELA_PROXIMA = 800;   // dias à frente para achar a "próxima cobrança" de um cadastro
const FUNCAO_GATILHO = 'lembreteDiario';

// ============================================================
//  WEB APP
// ============================================================
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Cobranças')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1');
}

// ============================================================
//  CONFIGURAÇÃO INICIAL (rodar no editor)
// ============================================================
function configurar() {
  const ss = planilha_();
  const props = PropertiesService.getScriptProperties();
  if (CONFIG_INICIAL.telefone) props.setProperty('WHATSAPP_TELEFONE', normalizarTelefone_(CONFIG_INICIAL.telefone));
  if (CONFIG_INICIAL.apikey) props.setProperty('CALLMEBOT_APIKEY', String(CONFIG_INICIAL.apikey).trim());
  if (!props.getProperty('HORA_ENVIO')) props.setProperty('HORA_ENVIO', String(validarHora_(CONFIG_INICIAL.horaEnvio)));
  instalarGatilho_();
  const cfg = config_();
  Logger.log('✅ Planilha de dados: ' + ss.getUrl());
  Logger.log('✅ Envio diário agendado para ~' + cfg.horaEnvio + 'h (horário de Brasília).');
  Logger.log(cfg.telefone && cfg.apikey
    ? '✅ WhatsApp configurado para ' + cfg.telefone + '. Rode testarWhatsApp() para testar.'
    : '⚠️ WhatsApp ainda não configurado: preencha CONFIG_INICIAL e rode configurar() de novo, ou use a tela de Configurações.');
}

// ============================================================
//  API — PAINEL
// ============================================================
/**
 * Retorna:
 * {
 *   hoje: 'AAAA-MM-DD',
 *   cobrarHoje: [Ocorrencia],   // inclui as já pagas hoje (pago: true)
 *   atrasados:  [Ocorrencia],   // só não pagas, últimos 90 dias
 *   proximos:   [Ocorrencia],   // próximos 7 dias
 *   totais: { hojePendente, hojeRecebido, atrasado, qtdHojePendente, qtdAtrasados }
 * }
 * Ocorrencia = { cobrancaId, cliente, valor, descricao, data, repeticaoTexto, pago, pagoEm, diasAtraso }
 */
function obterPainel() {
  const hoje = hoje_();
  const h = diaNum_(parseData_(hoje));
  const cobrancas = lerCobrancas_().filter(c => c.ativo);
  const pagos = mapaPagamentos_();

  const cobrarHoje = [], atrasados = [], proximos = [];
  cobrancas.forEach(c => {
    const texto = descreverRepeticao_(c);
    for (let d = h - DIAS_ATRASO_MAX; d <= h + DIAS_PROXIMOS; d++) {
      const data = fmt_(deDiaNum_(d));
      if (!venceEm_(c, data)) continue;
      const pg = pagos[c.id + '|' + data];
      const item = {
        cobrancaId: c.id, cliente: c.cliente, valor: c.valor, descricao: c.descricao,
        data: data, repeticaoTexto: texto, pago: !!pg, pagoEm: pg ? pg.pagoEm : '', diasAtraso: 0,
      };
      if (d === h) cobrarHoje.push(item);
      else if (d < h) { if (!pg) { item.diasAtraso = h - d; atrasados.push(item); } }
      else proximos.push(item);
    }
  });

  const porNome = (a, b) => a.cliente.localeCompare(b.cliente);
  cobrarHoje.sort((a, b) => (a.pago - b.pago) || porNome(a, b));
  atrasados.sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : porNome(a, b)));
  proximos.sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : porNome(a, b)));

  const soma = arr => arred_(arr.reduce((s, i) => s + i.valor, 0));
  const pendHoje = cobrarHoje.filter(i => !i.pago);
  return {
    hoje: hoje,
    cobrarHoje: cobrarHoje,
    atrasados: atrasados,
    proximos: proximos,
    totais: {
      hojePendente: soma(pendHoje),
      hojeRecebido: soma(cobrarHoje.filter(i => i.pago)),
      atrasado: soma(atrasados),
      qtdHojePendente: pendHoje.length,
      qtdAtrasados: atrasados.length,
    },
  };
}

// ============================================================
//  API — CADASTRO DE COBRANÇAS
// ============================================================
/** Lista todos os cadastros, com texto da repetição e próxima data. */
function listarCobrancas() {
  const hoje = hoje_();
  return lerCobrancas_()
    .map(c => Object.assign(c, {
      repeticaoTexto: descreverRepeticao_(c),
      proximaData: proximaData_(c, hoje),
    }))
    .sort((a, b) => a.cliente.localeCompare(b.cliente));
}

/**
 * Cria (sem id) ou atualiza (com id) uma cobrança.
 * dados = {
 *   id?: string,
 *   cliente: string,             // obrigatório
 *   valor: number | '1.234,56',  // obrigatório, >= 0
 *   descricao?: string,
 *   dataInicio: 'AAAA-MM-DD',    // 1ª cobrança (obrigatório)
 *   repeticao: 'unica'|'diaria'|'semanal'|'mensal',
 *   intervalo?: number,          // a cada N dias/semanas/meses (padrão 1)
 *   dataFim?: 'AAAA-MM-DD'|'',   // opcional: parar de cobrar depois desta data
 *   ativo?: boolean              // padrão true
 * }
 * Retorna a cobrança salva.
 */
function salvarCobranca(dados) {
  const c = validarCobranca_(dados || {});
  return comTrava_(() => {
    const sh = aba_(ABA_COBRANCAS);
    const agora = new Date().toISOString();
    let linha = c.id ? acharLinha_(sh, 1, c.id) : -1;
    if (c.id && linha < 0) throw new Error('Cobrança não encontrada (pode ter sido excluída).');
    if (!c.id) { c.id = Utilities.getUuid(); c.criadoEm = agora; }
    else c.criadoEm = String(sh.getRange(linha, COLS_COBRANCAS.indexOf('criadoEm') + 1).getDisplayValue() || agora);
    c.atualizadoEm = agora;

    const valores = [COLS_COBRANCAS.map(k => paraCelula_(k === 'ativo' ? String(c.ativo) : c[k]))];
    if (linha < 0) linha = sh.getLastRow() + 1;
    sh.getRange(linha, 1, 1, COLS_COBRANCAS.length).setNumberFormat('@').setValues(valores);
    return Object.assign({}, c, { repeticaoTexto: descreverRepeticao_(c), proximaData: proximaData_(c, hoje_()) });
  });
}

/** Exclui a cobrança e o histórico de pagamentos dela. */
function excluirCobranca(id) {
  id = String(id || '');
  if (!id) throw new Error('ID não informado.');
  return comTrava_(() => {
    const sh = aba_(ABA_COBRANCAS);
    const linha = acharLinha_(sh, 1, id);
    if (linha < 0) throw new Error('Cobrança não encontrada.');
    sh.deleteRow(linha);
    const sp = aba_(ABA_PAGAMENTOS);
    const n = sp.getLastRow() - 1;
    if (n > 0) {
      const ids = sp.getRange(2, 1, n, 1).getValues();
      for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === id) sp.deleteRow(i + 2);
    }
    return { ok: true };
  });
}

// ============================================================
//  API — PAGAMENTOS
// ============================================================
/** Marca uma ocorrência (cobrança + data) como recebida. */
function marcarComoPago(cobrancaId, dataReferencia) {
  cobrancaId = String(cobrancaId || '');
  if (!parseData_(dataReferencia)) throw new Error('Data inválida.');
  return comTrava_(() => {
    const c = lerCobrancas_().filter(x => x.id === cobrancaId)[0];
    if (!c) throw new Error('Cobrança não encontrada.');
    if (mapaPagamentos_()[cobrancaId + '|' + dataReferencia]) return { ok: true };
    const sp = aba_(ABA_PAGAMENTOS);
    sp.getRange(sp.getLastRow() + 1, 1, 1, COLS_PAGAMENTOS.length).setNumberFormat('@')
      .setValues([[cobrancaId, dataReferencia, new Date().toISOString(), String(c.valor)]]);
    return { ok: true };
  });
}

/** Desfaz um "recebido" marcado por engano. */
function desmarcarPago(cobrancaId, dataReferencia) {
  cobrancaId = String(cobrancaId || '');
  return comTrava_(() => {
    const sp = aba_(ABA_PAGAMENTOS);
    const n = sp.getLastRow() - 1;
    if (n < 1) return { ok: true };
    const vals = sp.getRange(2, 1, n, 2).getValues();
    for (let i = vals.length - 1; i >= 0; i--) {
      if (String(vals[i][0]) === cobrancaId && str_(vals[i][1]) === dataReferencia) sp.deleteRow(i + 2);
    }
    return { ok: true };
  });
}

// ============================================================
//  API — CONFIGURAÇÕES
// ============================================================
/** Retorna { telefone, apikeyDefinida, horaEnvio, envioAgendado, planilhaUrl }. A apikey nunca é devolvida. */
function obterConfiguracao() {
  const cfg = config_();
  return {
    telefone: cfg.telefone,
    apikeyDefinida: !!cfg.apikey,
    horaEnvio: cfg.horaEnvio,
    envioAgendado: ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === FUNCAO_GATILHO),
    planilhaUrl: planilha_().getUrl(),
  };
}

/** dados = { telefone?, apikey? (vazio = manter a atual), horaEnvio? } */
function salvarConfiguracao(dados) {
  dados = dados || {};
  const props = PropertiesService.getScriptProperties();
  if (dados.telefone !== undefined) props.setProperty('WHATSAPP_TELEFONE', normalizarTelefone_(dados.telefone));
  if (dados.apikey) props.setProperty('CALLMEBOT_APIKEY', String(dados.apikey).trim());
  if (dados.horaEnvio !== undefined && dados.horaEnvio !== '') {
    props.setProperty('HORA_ENVIO', String(validarHora_(dados.horaEnvio)));
  }
  instalarGatilho_();
  return obterConfiguracao();
}

/** Envia uma mensagem de teste. */
function testarWhatsApp() {
  enviarWhatsApp_('✅ *Sistema de Cobranças*\nTeste de envio funcionando! Você vai receber seus lembretes aqui todos os dias às ' + config_().horaEnvio + 'h.');
  return { ok: true };
}

// ============================================================
//  LEMBRETE DIÁRIO (rodado pelo agendador)
// ============================================================
function lembreteDiario(e) {
  const props = PropertiesService.getScriptProperties();
  const hoje = hoje_();
  const automatico = !!(e && e.triggerUid);
  if (automatico && props.getProperty('ULTIMO_ENVIO') === hoje) return; // evita envio duplicado

  const texto = montarMensagem_(obterPainel());
  if (!texto) { props.setProperty('ULTIMO_ENVIO', hoje); return; } // nada a cobrar: não envia

  let erro = null;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try { enviarWhatsApp_(texto); erro = null; break; }
    catch (err) { erro = err; if (tentativa < 3) Utilities.sleep(20000); }
  }
  if (erro) {
    // Plano B: manda por e-mail para o dono da conta.
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
        'Cobranças de hoje (WhatsApp falhou)',
        texto.replace(/\*/g, '') + '\n\n---\nNão foi possível enviar pelo WhatsApp: ' + erro.message);
    } catch (e2) { /* sem e-mail, só registra */ }
    console.error('Falha no WhatsApp: ' + erro.message);
  }
  props.setProperty('ULTIMO_ENVIO', hoje);
}

function montarMensagem_(p) {
  const pend = p.cobrarHoje.filter(i => !i.pago);
  if (!pend.length && !p.atrasados.length) return '';
  const L = [];
  if (pend.length) {
    L.push('💰 *Cobranças de hoje (' + dataBR_(p.hoje).slice(0, 5) + ')*');
    pend.forEach(i => {
      L.push('• ' + i.cliente + ' — ' + moeda_(i.valor));
      if (i.descricao) L.push('   _' + i.descricao.slice(0, 80) + '_');
    });
    L.push('Total: *' + moeda_(p.totais.hojePendente) + '*');
  } else {
    L.push('✅ Nenhuma cobrança nova para hoje.');
  }
  if (p.atrasados.length) {
    L.push('');
    L.push('⚠️ *Em atraso: ' + p.atrasados.length + ' (' + moeda_(p.totais.atrasado) + ')*');
    p.atrasados.slice(0, 10).forEach(i => L.push('• ' + i.cliente + ' — venceu ' + dataBR_(i.data).slice(0, 5) + ' — ' + moeda_(i.valor)));
    if (p.atrasados.length > 10) L.push('…e mais ' + (p.atrasados.length - 10) + '. Veja no sistema.');
  }
  return L.join('\n');
}

function enviarWhatsApp_(texto) {
  const cfg = config_();
  if (!cfg.telefone || !cfg.apikey) throw new Error('WhatsApp não configurado (telefone ou chave do CallMeBot faltando).');
  const url = 'https://api.callmebot.com/whatsapp.php'
    + '?phone=' + encodeURIComponent(cfg.telefone)
    + '&text=' + encodeURIComponent(texto)
    + '&apikey=' + encodeURIComponent(cfg.apikey);
  const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const code = r.getResponseCode();
  const corpo = r.getContentText() || '';
  if (code < 200 || code >= 300) throw new Error('CallMeBot respondeu ' + code + ': ' + limparHtml_(corpo));
  if (/invalid|error/i.test(corpo) && !/queued|sent/i.test(corpo)) throw new Error('CallMeBot: ' + limparHtml_(corpo));
  return true;
}

function instalarGatilho_() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === FUNCAO_GATILHO)
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger(FUNCAO_GATILHO).timeBased()
    .everyDays(1).atHour(config_().horaEnvio).nearMinute(0).inTimezone(TZ).create();
}

// ============================================================
//  REGRA DE RECORRÊNCIA
// ============================================================
/**
 * A cobrança vence na data "alvo"?
 *  - unica:   só em dataInicio
 *  - diaria:  a cada N dias a partir de dataInicio
 *  - semanal: a cada N semanas, no mesmo dia da semana de dataInicio
 *  - mensal:  a cada N meses, no mesmo dia do mês de dataInicio
 *             (dia 31 em mês de 30 dias -> último dia do mês)
 *  Respeita dataFim (inclusive), se houver.
 */
function venceEm_(c, alvoStr) {
  const ini = parseData_(c.dataInicio), alvo = parseData_(alvoStr);
  if (!ini || !alvo) return false;
  const a = diaNum_(alvo), i = diaNum_(ini);
  if (a < i) return false;
  if (c.dataFim) { const f = parseData_(c.dataFim); if (f && a > diaNum_(f)) return false; }
  const n = Math.max(1, c.intervalo || 1);
  switch (c.repeticao) {
    case 'unica': return a === i;
    case 'diaria': return (a - i) % n === 0;
    case 'semanal': return (a - i) % (7 * n) === 0;
    case 'mensal': {
      const meses = (alvo.y - ini.y) * 12 + (alvo.m - ini.m);
      if (meses % n !== 0) return false;
      return alvo.d === Math.min(ini.d, ultimoDia_(alvo.y, alvo.m));
    }
  }
  return false;
}

function proximaData_(c, aPartirDe) {
  if (!c.ativo) return '';
  const base = diaNum_(parseData_(aPartirDe));
  for (let d = base; d <= base + JANELA_PROXIMA; d++) {
    const s = fmt_(deDiaNum_(d));
    if (venceEm_(c, s)) return s;
  }
  return '';
}

function descreverRepeticao_(c) {
  const ini = parseData_(c.dataInicio);
  if (!ini) return '';
  const n = c.intervalo || 1;
  const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  let t;
  switch (c.repeticao) {
    case 'unica': t = 'Uma vez, em ' + dataBR_(c.dataInicio); break;
    case 'diaria': t = n === 1 ? 'Todo dia' : 'A cada ' + n + ' dias'; break;
    case 'semanal': {
      const dia = SEMANA[new Date(Date.UTC(ini.y, ini.m - 1, ini.d)).getUTCDay()];
      t = (n === 1 ? 'Toda semana' : 'A cada ' + n + ' semanas') + ' (' + dia + ')';
      break;
    }
    case 'mensal':
      if (n === 12) t = 'Todo ano, em ' + dataBR_(c.dataInicio).slice(0, 5);
      else if (n === 1) t = 'Todo mês, dia ' + ini.d;
      else if (n === 2) t = 'Mês sim, mês não, dia ' + ini.d;
      else t = 'A cada ' + n + ' meses, dia ' + ini.d;
      break;
    default: t = '';
  }
  if (c.repeticao !== 'unica' && c.dataFim) t += ' até ' + dataBR_(c.dataFim);
  return t;
}

// ============================================================
//  VALIDAÇÃO
// ============================================================
function validarCobranca_(d) {
  const c = {};
  c.id = d.id ? String(d.id) : '';
  c.cliente = String(d.cliente || '').trim();
  if (!c.cliente) throw new Error('Informe o nome do cliente.');
  if (c.cliente.length > 120) throw new Error('Nome do cliente muito longo (máx. 120 caracteres).');

  c.valor = numero_(d.valor);
  if (!isFinite(c.valor) || c.valor < 0) throw new Error('Informe um valor válido.');
  c.valor = arred_(c.valor);

  c.descricao = String(d.descricao || '').trim();
  if (c.descricao.length > 1000) throw new Error('Descrição muito longa (máx. 1000 caracteres).');

  if (!parseData_(d.dataInicio)) throw new Error('Informe a data da (primeira) cobrança.');
  c.dataInicio = d.dataInicio;

  c.repeticao = REPETICOES.indexOf(d.repeticao) >= 0 ? d.repeticao : 'unica';
  c.intervalo = c.repeticao === 'unica' ? 1 : parseInt(d.intervalo, 10) || 1;
  if (c.intervalo < 1 || c.intervalo > INTERVALO_MAX[c.repeticao]) {
    throw new Error('Intervalo inválido (1 a ' + INTERVALO_MAX[c.repeticao] + ').');
  }

  c.dataFim = '';
  if (d.dataFim && c.repeticao !== 'unica') {
    if (!parseData_(d.dataFim)) throw new Error('Data final inválida.');
    if (d.dataFim < c.dataInicio) throw new Error('A data final não pode ser antes da primeira cobrança.');
    c.dataFim = d.dataFim;
  }
  c.ativo = d.ativo === undefined ? true : (d.ativo === true || String(d.ativo).toLowerCase() === 'true');
  return c;
}

function normalizarTelefone_(t) {
  let s = String(t || '').replace(/[^\d+]/g, '');
  if (!s) return '';
  if (s[0] !== '+') s = (s.length <= 11 ? '+55' : '+') + s; // sem DDI -> assume Brasil
  if (!/^\+\d{10,15}$/.test(s)) throw new Error('Telefone inválido. Use DDI + DDD + número, ex.: +5511999998888');
  return s;
}

function validarHora_(h) {
  const n = parseInt(h, 10);
  if (!(n >= 0 && n <= 23)) throw new Error('Hora de envio inválida (0 a 23).');
  return n;
}

// ============================================================
//  PLANILHA (armazenamento)
// ============================================================
let _ss = null;
function planilha_() {
  if (_ss) return _ss;
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SPREADSHEET_ID');
  if (id) { try { _ss = SpreadsheetApp.openById(id); } catch (e) { _ss = null; } }
  if (!_ss) {
    _ss = SpreadsheetApp.create('Sistema de Cobranças — dados (não editar)');
    props.setProperty('SPREADSHEET_ID', _ss.getId());
  }
  garantirAba_(_ss, ABA_COBRANCAS, COLS_COBRANCAS);
  garantirAba_(_ss, ABA_PAGAMENTOS, COLS_PAGAMENTOS);
  _ss.getSheets().forEach(s => {
    if ([ABA_COBRANCAS, ABA_PAGAMENTOS].indexOf(s.getName()) < 0 && s.getLastRow() === 0 && _ss.getSheets().length > 2) _ss.deleteSheet(s);
  });
  return _ss;
}

function garantirAba_(ss, nome, cols) {
  let sh = ss.getSheetByName(nome);
  if (!sh) {
    sh = ss.insertSheet(nome);
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange(1, 1, sh.getMaxRows(), cols.length).setNumberFormat('@');
  }
  return sh;
}

function aba_(nome) { return planilha_().getSheetByName(nome); }

function lerTabela_(nome, cols) {
  const sh = aba_(nome);
  const n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, cols.length).getValues()
    .filter(r => String(r[0]) !== '')
    .map(r => { const o = {}; cols.forEach((k, j) => { o[k] = str_(r[j]); }); return o; });
}

function lerCobrancas_() {
  return lerTabela_(ABA_COBRANCAS, COLS_COBRANCAS).map(o => {
    const rep = REPETICOES.indexOf(o.repeticao) >= 0 ? o.repeticao : 'unica';
    return {
      id: o.id, cliente: o.cliente, valor: arred_(numero_(o.valor) || 0), descricao: o.descricao,
      dataInicio: o.dataInicio, repeticao: rep, intervalo: Math.max(1, parseInt(o.intervalo, 10) || 1),
      dataFim: o.dataFim || '', ativo: o.ativo.toLowerCase() !== 'false',
      criadoEm: o.criadoEm, atualizadoEm: o.atualizadoEm,
    };
  });
}

function mapaPagamentos_() {
  const m = {};
  lerTabela_(ABA_PAGAMENTOS, COLS_PAGAMENTOS).forEach(p => { m[p.cobrancaId + '|' + p.dataReferencia] = p; });
  return m;
}

function acharLinha_(sh, col, valor) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return -1;
  const vals = sh.getRange(2, col, n, 1).getValues();
  for (let i = 0; i < vals.length; i++) if (String(vals[i][0]) === String(valor)) return i + 2;
  return -1;
}

function comTrava_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return fn(); } finally { lock.releaseLock(); }
}

/** Evita que textos começando com = + - @ virem fórmula na planilha. */
function paraCelula_(v) {
  const s = v === undefined || v === null ? '' : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// ============================================================
//  UTILITÁRIOS (datas como 'AAAA-MM-DD', sem fuso)
// ============================================================
function config_() {
  const p = PropertiesService.getScriptProperties();
  return {
    telefone: p.getProperty('WHATSAPP_TELEFONE') || '',
    apikey: p.getProperty('CALLMEBOT_APIKEY') || '',
    horaEnvio: parseInt(p.getProperty('HORA_ENVIO') || CONFIG_INICIAL.horaEnvio || 8, 10),
  };
}
function hoje_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }
function str_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return v === null || v === undefined ? '' : String(v);
}
function parseData_(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return { y: y, m: mo, d: d };
}
function diaNum_(p) { return Math.floor(Date.UTC(p.y, p.m - 1, p.d) / 86400000); }
function deDiaNum_(n) { const dt = new Date(n * 86400000); return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() }; }
function fmt_(p) { return p.y + '-' + String(p.m).padStart(2, '0') + '-' + String(p.d).padStart(2, '0'); }
function ultimoDia_(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
function dataBR_(s) { const p = parseData_(s); return p ? String(p.d).padStart(2, '0') + '/' + String(p.m).padStart(2, '0') + '/' + p.y : ''; }
function numero_(v) {
  if (typeof v === 'number') return v;
  let s = String(v || '').replace(/[R$\s]/g, '');
  if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.');
  return s === '' ? NaN : Number(s);
}
function arred_(n) { return Math.round(n * 100) / 100; }
function moeda_(n) {
  const [int, dec] = arred_(n).toFixed(2).split('.');
  return 'R$ ' + int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + dec;
}
function limparHtml_(s) { return String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200); }

# Sistema de Cobranças

Lembretes de cobrança diários pelo WhatsApp, feitos em Google Apps Script.

- `Code.gs`: backend (planilha, regras de recorrência e envio pelo CallMeBot)
- `Index.html`: front-end (arquivo único com HTML, CSS e JS, pensado para celular)

## Como instalar

1. Em [script.google.com](https://script.google.com), crie um projeto novo.
2. Cole o conteúdo de `Code.gs` no arquivo `Código.gs`.
3. Crie um arquivo HTML chamado **`Index`** (Arquivo → + → HTML) e cole o conteúdo de `Index.html`.
4. Preencha `CONFIG_INICIAL` (telefone e chave do CallMeBot) e rode a função `configurar()` uma vez, autorizando o acesso.
5. **Implantar → Nova implantação → App da Web** (executar como: você; acesso: só você). Abra a URL no celular e use "Adicionar à tela inicial".

## Testar o front sem o Apps Script

Abra `Index.html` direto no navegador. Fora do Apps Script ele usa dados de exemplo em memória (aparece a etiqueta "demonstração").

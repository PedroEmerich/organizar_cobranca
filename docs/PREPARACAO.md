# Preparação (o que VOCÊ faz antes de mandar para o cliente)

Você não terá acesso à conta Google nem ao celular do cliente. Por isso, o sistema é entregue como uma **planilha-modelo**: o cliente faz uma cópia, e a cópia já leva o código junto. O cliente recebe **o manual em PDF + 2 links**.

## 1. Montar a planilha-modelo (na sua conta)

1. Crie uma planilha nova no Google Sheets chamada **`Sistema de Cobranças`**.
   - Na célula A1, você pode escrever: *"Não apague este arquivo: ele guarda o seu Sistema de Cobranças."*
2. Na planilha, abra **Extensões › Apps Script**.
   - Renomeie o projeto (no título, no alto à esquerda) para **`Sistema de Cobranças`**. Esse é o nome que aparece na tela de autorização e no manual.
   - Cole o conteúdo de `Code.gs` no arquivo `Código.gs`. **Deixe `CONFIG_INICIAL` com telefone e apikey vazios.**
   - Crie um arquivo HTML chamado exatamente **`Index`** e cole o `Index.html`.
   - Salve.
3. **NUNCA rode nada nem implante dentro do modelo.** As "Propriedades do script" (telefone, chave, ID da planilha de dados) podem ir junto na cópia, e aí os lembretes do cliente iriam para o seu WhatsApp.

## 2. Testar como se fosse o cliente

1. Compartilhe o modelo: **Compartilhar › Acesso geral › Qualquer pessoa com o link › Leitor**.
2. Monte o **Link 1**: pegue o link da planilha e troque o final `/edit...` por `/copy`:
   ```
   https://docs.google.com/spreadsheets/d/ID_DA_PLANILHA/copy
   ```
3. Abra o Link 1 (de preferência numa janela anônima com outra conta sua) e siga o manual **do passo 1 ao 4** de verdade, com o seu celular. Isso confirma que o fluxo funciona de ponta a ponta antes de chegar no cliente.

## 3. Montar o Link 2 (ativar o WhatsApp)

1. Confira em **callmebot.com** (seção WhatsApp API) qual é o **número atual** do CallMeBot. Ele muda de tempos em tempos.
2. Monte o link com o número só com dígitos (com o DDI, sem `+`, espaços ou traços):
   ```
   https://wa.me/NUMERO_DO_CALLMEBOT?text=I%20allow%20callmebot%20to%20send%20me%20messages
   ```
3. Teste no seu celular: o WhatsApp deve abrir com a frase já escrita. Você pode aproveitar esse teste para pegar a sua própria chave e usar no teste do item 2.

## 4. Mensagem para mandar ao cliente

Envie junto o arquivo `Manual - Sistema de Cobrancas.pdf`:

> Oi! Segue o seu Sistema de Cobranças. 📋
>
> O passo a passo está no PDF anexo. Leva uns 15 minutos e só precisa fazer uma vez. Você vai precisar de um computador (para os passos 1 e 2) e do seu celular.
>
> **Link 1 – Copiar o sistema** (abra no computador):
> https://docs.google.com/spreadsheets/d/ID_DA_PLANILHA/copy
>
> **Link 2 – Ativar o WhatsApp** (abra no celular, no passo 4):
> https://wa.me/NUMERO_DO_CALLMEBOT?text=I%20allow%20callmebot%20to%20send%20me%20messages
>
> Qualquer dúvida, me chama e manda print da tela.

## 5. Suporte depois da instalação

- Como você não tem acesso, peça **prints da tela** quando houver problema. A seção "Se algo der errado" do manual cobre os casos mais comuns.
- Se um dia precisar mexer no sistema dele, ele pode compartilhar a planilha "Cópia de Sistema de Cobranças" com você como **Editor**. Isso dá acesso ao código, não à planilha de dados.
- **Se o número do CallMeBot mudar**, basta mandar um novo Link 2. Não precisa refazer o manual.
- **Para atualizar o sistema dele** (nova versão do `Index.html`/`Code.gs`), ele teria que colar o código novo e gerenciar a implantação. Nesse caso, mande instruções específicas na hora.

## Regerar o PDF

O manual está em `docs/manual.html`, e as imagens em `docs/img/`. Para gerar o PDF de novo depois de editar, imprima o HTML em A4 com "gráficos de fundo" ativado, ou use Playwright (`page.pdf({ format: 'A4', printBackground: true })`).

# App do Condomínio

Site simples para os moradores acompanharem os serviços do prédio (extintores, bombas, pintura, portão, comunicações): andamento, orçamentos, rateio e avisos. Abre em qualquer celular ou computador, sem instalar nada e sem login.

## Publicar no GitHub Pages
1. Crie um repositório público (ex.: `condominio`) e envie todos os arquivos desta pasta.
2. Vá em **Settings → Pages → Source: Deploy from a branch → main / (root)** e salve.
3. Em 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io/condominio/`.

## Atualizar
Edite só o arquivo `dados.js` (pelo site do GitHub, no lápis ✏️) e clique em **Commit changes**.
- Etapas: `status` = `"pendente"`, `"andamento"` ou `"feito"`.
- Empresa escolhida: `escolhido` = posição do orçamento (0, 1, 2...).
- Autorizações recebidas no WhatsApp: `autorizacoes: { "101": "sim", "203": "nao" }`.
- Documento das autorizações: envie o PDF para a pasta `documentos/` e coloque em `documentos: [{ nome: "...", arquivo: "documentos/arquivo.pdf" }]`. No documento, só número do apartamento, data e resposta: sem nomes nem telefones.
- Novo aviso: acrescente em `avisos`.
- Novo serviço: copie um bloco de `projetos` e mude o `id` e o `nome`.

## WhatsApp
Cada aviso e cada serviço tem o botão **Enviar no WhatsApp**: abre o WhatsApp com o texto pronto e o link do site. O síndico escolhe o grupo e envia. Assim quem não usa o site recebe tudo no WhatsApp.

O site é público: não coloque nomes, telefones ou dados pessoais de moradores.

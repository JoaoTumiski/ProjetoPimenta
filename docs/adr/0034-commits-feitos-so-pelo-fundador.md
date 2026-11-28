# 0034. Commits e pushes feitos só pelo fundador; o assistente de IA só sugere o comando

Status: Aceito

## Contexto

O projeto é desenvolvido com ajuda de um assistente de IA, que consegue rodar comandos no terminal. O fundador usa mais de uma conta no GitHub e na Vercel, e um push na `main` publica a API na Vercel. O histórico do git precisa refletir o que o fundador revisou e decidiu publicar, com a autoria certa e sem atribuição de ferramenta.

## Decisão

- **Nenhum assistente de IA ou automação faz `git commit` ou `git push`** neste repositório, nem quando o pedido for "vamos dar commit".
- O assistente **entrega o comando pronto** (`git add` e `git commit` com a mensagem) para o fundador conferir e rodar no próprio terminal.
- A mensagem é em português, curta no título, e **sem linha de coautoria ou atribuição de IA** (`Co-Authored-By` e similares).
- Pull requests, se houver, seguem a mesma regra: quem abre é o fundador.

Alternativas consideradas:

- **O assistente commita e o fundador só faz o push**: mais rápido, mas o commit entra no histórico sem a revisão do fundador e pode sair com o autor errado — descartada.

## Consequências

- Todo commit passa pelos olhos do fundador; autoria e conta do GitHub ficam sob controle dele.
- Um passo manual a mais ao fim de cada etapa.
- O commit 9d24af0 foi feito pelo assistente antes desta regra; daqui em diante, não.

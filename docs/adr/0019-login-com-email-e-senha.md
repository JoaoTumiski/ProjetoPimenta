# 0019. Login do cliente final com e-mail e senha

Status: Aceito

## Contexto

O cliente final precisa de conta para cadastrar carros, assinar planos, agendar e receber push. As opções eram telefone com código (WhatsApp/SMS), e-mail e senha, ou login social. Código por mensagem tem custo por envio, que recai sobre a plataforma ou sobre o lava-car.

## Decisão

Usar **e-mail e senha** para o cliente final e para a equipe e admins. Recuperação de senha por e-mail.

Alternativas consideradas:

- **Telefone + código (WhatsApp/SMS)**: menos atrito e padrão no Brasil, mas com custo por mensagem — não escolhida por ora.
- **Login social (Google/Apple)**: a Apple exige "Entrar com a Apple" no app iOS se houver qualquer login social — adiado.

## Consequências

- Sem custo por mensagem; fácil de implementar em PWA e app.
- Mais atrito no cadastro e suporte a senha esquecida; precisa de serviço de e-mail transacional (entra na decisão T4).
- Armazenamento seguro de senhas e proteção contra força bruta são responsabilidade da API.
- O telefone do cliente ainda deve ser coletado como dado de contato; não é usado para autenticação.
- Telefone com código ou login social podem ser adicionados depois sem trocar o modelo de usuário.

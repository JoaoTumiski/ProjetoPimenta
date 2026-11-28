# 0033. Navegação com Expo Router e estilo próprio com tema por lava-car

Status: Aceito

## Contexto

O app é único nas lojas e assume a marca de cada lava-car em tempo de execução ([ADR-0014](0014-app-nativo-unico-com-tema-por-tenant.md)). É preciso decidir como navegar entre as telas (incluindo o deep link de entrada, [ADR-0021](0021-entrada-no-lava-car-por-link-qr-e-codigo.md)) e como estilizar com a cor de cada lava-car.

## Decisão

- **Navegação com Expo Router**, rotas em `src/app` com tipos gerados (`typedRoutes`). Os arquivos de rota são finos: só importam a tela de `src/telas`.
- **Acesso por estado com `Stack.Protected`**: sem lava-car escolhido, só a tela Entrar; com lava-car e sem login, só o Login; logado, as abas (Início, Carros, Perfil) e as telas empilhadas por cima (Agendar, detalhe do agendamento, acompanhar lavagem, novo carro). O link `pimenta://entrar?codigo=...` abre a Entrar com o código preenchido.
- **Estilo com o `StyleSheet` do React Native e um tema por contexto**: a parte fixa (espaços, raios, tipografia, cores neutras) é igual para todos; a cor primária e o logo vêm do lava-car. `useEstilos` cria os estilos a partir do tema e só recria quando o tema muda. Componentes base próprios em `src/components` (Texto, Botao, Cartao, CampoTexto, Opcao, Tela).

Alternativas consideradas:

- **React Navigation configurado à mão**: mais código para o mesmo resultado; o Expo Router usa o React Navigation por baixo — descartada.
- **Biblioteca de componentes (NativeBase, Tamagui, Paper) ou Tailwind (NativeWind)**: aceleram, mas trazem visual e dependências que pesam no white-label e na atualização do Expo — descartada por ora.

## Consequências

- Rotas tipadas: um link para tela que não existe não compila.
- O tema troca o app inteiro ao entrar em outro lava-car, sem reiniciar.
- Os componentes base precisam ser mantidos pelo projeto (acessibilidade, estados pressionado e desabilitado); em troca, não há dependência de biblioteca de UI.
- As telas da equipe vão entrar no mesmo app, em outro grupo de rotas protegido pelo papel do usuário.

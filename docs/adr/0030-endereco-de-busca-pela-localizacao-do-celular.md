# 0030. Endereço de busca pela localização do celular, sem serviço de mapas pago

Status: Aceito

## Contexto

Na busca e entrega ([ADR-0011](0011-busca-e-entrega-cobrada-a-parte.md)), o cliente digita o endereço onde o motorista pega o carro. Digitar dá trabalho e gera erro, e a busca só acontece na cidade do lava-car ([ADR-0028](0028-taxa-de-busca-fixa-por-lava-car.md)). A escolha de serviços de mapas e localização estava em aberto (T4).

## Decisão

O passo de busca oferece o botão **"Usar minha localização"**. O app pede permissão só nesse momento, lê a posição do GPS e converte em endereço pela **geocodificação reversa do próprio sistema** (iOS e Android, via `expo-location`): sem chave, sem custo e funcionando no Expo Go.

- Rua, número e bairro são preenchidos e **continuam editáveis**; o cliente confere antes de seguir.
- Se a cidade da posição for diferente da cidade do lava-car, o app avisa e não preenche.
- As **coordenadas** (latitude e longitude) vão junto no endereço do agendamento, opcionais. Trocar a rua ou o bairro à mão descarta as coordenadas, que deixariam de valer.
- Preencher tudo à mão continua sendo possível. A cidade não é digitada: é sempre a do lava-car.

Alternativas consideradas:

- **Buscar pelo CEP** (ViaCEP, BrasilAPI): gratuito, mas o fundador achou que pedir o CEP deixa o fluxo chato — descartada.
- **Autocompletar enquanto digita** (Google Places e similares): melhor experiência, mas pago por uso e exige chave guardada no servidor — adiada até haver API e volume.
- **Mapa com pino para ajustar o local**: no Android exige chave do Google — adiada.

## Consequências

- Nenhum serviço externo ou custo novo; a T4 fica resolvida para o endereço de busca.
- A qualidade do endereço depende do celular e do lugar (bairro ou número às vezes vêm errados ou vazios); por isso a conferência do cliente é obrigatória.
- Com as coordenadas, o motorista poderá abrir a rota direto no app de mapas, e o "chegamos" automático por GPS (P2) fica mais simples.
- Localização é dado pessoal (LGPD): o app só lê a posição quando o cliente toca no botão, nunca em segundo plano, e a finalidade aparece no pedido de permissão.

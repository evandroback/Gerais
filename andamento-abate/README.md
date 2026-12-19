# Andamento do abate · UIAs

Protótipo de painel do abate das cinco unidades de aves da Lar (UIA a UIA5): como cada unidade está no dia, o peso por carga, as paradas e os lotes abatidos, com a tendência dos últimos 30 dias.

**Site:** https://evandroback.github.io/Gerais/andamento-abate/

## O que tem

- **Resumo por unidade:** abatido e programado, início e término do abate, paradas, pátio, peso médio, GPD, idade, mortos no transporte e a variação de peso por carga.
- **Funil** dos dias passados em qualquer hora, pelo controle "Situação às".
- **Gráficos de 30 dias** de GPD, idade e peso médio; clicar num dia mostra os números dele logo abaixo.
- **Lotes abatidos** com a linhagem e a matriz do pintainho alojado, e as cargas de cada lote.
- **Atenção:** mortos no transporte, espera no pátio, jejum e paradas.
- **Filtros:** data (hoje, ontem, anteontem, outro dia ou 30 dias) e região (Oeste, Norte e RS).

## Dados

Cargas abatidas e pintainho alojado, do banco de dados da Lar: os 30 dias completos anteriores mais as cargas de hoje que já entraram no banco. O banco só recebe a carga depois do abate, com algumas horas de atraso, então em "Hoje" não há funil nem pátio. O programado de hoje e a temperatura do galpão de espera são simulados e aparecem marcados como "simulado". Os dados ficam embutidos no `andamento-abate/index.html`; a página não consulta nenhum serviço externo.

## Como calcula

- Peso médio = peso ÷ aves abatidas. GPD = peso ÷ (aves × idade do lote). Mortos = mortas ÷ recolhidas.
- Carga fora da faixa: peso médio fora de ±5% da média do próprio lote.
- Parada: intervalo entre duas cargas abatidas na mesma linha 20 min ou mais acima da mediana da linha nos 30 dias (UIA, UIA2, UIA3 e UIA4; a UIA5 fica fora por enquanto). Tempo parado = intervalo menos a mediana.
- Horários de carga fora de sequência são descartados um a um.

## Atualização

Uma tarefa agendada refaz a página às 6h37, 9h37, 13h37, 16h37 e 20h37 (horário de Brasília) e publica aqui.

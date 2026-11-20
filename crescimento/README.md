# Crescimento da Helena e da Luísa

Peso, estatura, perímetro cefálico e IMC das duas sobre as curvas de crescimento da OMS para meninas, com a comparação entre elas na mesma idade.

**Site:** https://evandroback.github.io/Gerais/crescimento/

## O que tem

- **Última medida** de cada uma, com escore-z e a classificação do Ministério da Saúde.
- **Curvas da OMS** nos escores-z −3, −2, 0, +2 e +3, para peso, estatura, PC ou IMC, de 0 a 3 anos ou com zoom na idade da Luísa.
- **Escore-z ao longo do tempo**, com a faixa considerada adequada.
- **Mesma idade:** cada medida da Luísa ao lado da medida da Helena mais próxima em idade.
- **Registros:** todas as medidas, com os escores fora da faixa adequada em destaque.

## Dados

- `dados.js`: datas de nascimento e medidas, transcritas das cadernetas e das consultas informadas pelo pai. As consultas informadas só pela idade (1, 2, 4, 6, 9, 12, 18 e 24 meses) foram datadas no dia do mês do nascimento e aparecem com ≈. A data de nascimento da Luísa foi estimada pela caderneta (28 dias em 18/09/26).
- `oms.js`: parâmetros L, M e S diários dos Padrões de Crescimento da OMS (2006) para meninas, de 0 a 5 anos, tirados das tabelas da OMS distribuídas no pacote Python rcpchgrowth.
- `d3.v7.min.js`: biblioteca de gráficos D3, servida daqui mesmo. A página não consulta nenhum serviço externo.

## Como calcula

- Idade em dias entre o nascimento e a data da medida.
- Escore-z pelo método LMS: z = ((medida ÷ M)^L − 1) ÷ (L × S), com L, M e S do dia de vida; além de ±3, vale o ajuste da OMS.
- Até 2 anos a estatura é comprimento (deitada); a partir dos 2 anos, altura (em pé). A medida da Helena aos 2 anos foi tratada como em pé.
- Classificação do Ministério da Saúde (SISVAN) para crianças de 0 a 5 anos. IMC: abaixo de −3 magreza acentuada; de −3 a −2 magreza; de −2 a +1 eutrofia; de +1 a +2 risco de sobrepeso; de +2 a +3 sobrepeso; acima de +3 obesidade.

## Atualização

Acrescentar as medidas novas em `dados.js`, uma linha por medida.

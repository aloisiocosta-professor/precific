# Precifica 3D — v1.0.0

Aplicativo estático derivado de `precificacao_3d_brasil_teresina_2026.xlsx`. Sem dependências de execução, servidor, login ou coleta de dados. Valores demonstrativos; não constituem validação fiscal.

## Executar e testar
Abra `index.html` no navegador ou use `python -m http.server 8000`. Execute `node --test motor.test.js` para testar o motor. Os dados ficam no navegador.

## Primeira conferência

Use Node.js 24 para reproduzir a versão do CI. Sem alterar a configuração demonstrativa, abra **Produto**: a saída de referência do conjunto de teste é R$ 58,56 por unidade e R$ 117,12 para o pedido. Rode `node --test motor.test.js` antes de mexer nas fórmulas. É um controle de regressão com dados de exemplo, sem validade fiscal.

Onde alterar: [tela](index.html), [interface e armazenamento local](app.js), [motor de cálculo](motor.js), [dados de exemplo](dados.js) e [testes](motor.test.js). Salve explicitamente a configuração para mantê-la no navegador. Outro navegador ou endereço tem armazenamento separado. O CSV é baixado como `orcamento-3d.csv`.

## Publicação
Repositório: https://github.com/aloisiocosta-professor/precific. Em Settings > Pages > Build and deployment > Source, selecione GitHub Actions. O workflow Testar e publicar testa e publica na branch main.

## Correspondência com Excel
Empresa: parâmetros e rateios; Simples 2026: faixas e deduções; Fiscal: anexo e tributos efetivos adicionais; Produto, Encomenda, Impressao, Design, Reparo e Revenda: entradas e cálculo do pedido; Misto: soma Encomenda + Design; Fontes: referências herdadas.

A tabela do Simples automatiza RBT12 até R$ 3,6 milhões. Outros regimes dependem das taxas efetivas. Não aplicar automaticamente CNAE, NCM, ISS, ICMS, IPI, IBS/CBS ou fator R sem confirmação contábil. Não usar percentuais de exemplo como orientação fiscal. A validação do usuário não é certificação. Referências legais herdadas do Excel, não revalidadas nesta conversão.

Dados ficam no navegador; a publicação torna o código público, não os valores posteriormente informados. Não inclua dados reais no código. Exportação CSV contém os indicadores do resultado; impressão usa a função do navegador.

# Changelog

## 1.2 — 2026-12-12

- Corrigido: qualquer erro tardio de JavaScript, mesmo depois da bancada aberta, substituía o app inteiro pela tela de falha de inicialização. A recuperação agora só atua antes da abertura; falha ao montar um módulo mostra aviso no próprio módulo, mantendo menu, histórico e progresso.
- Corrigido: valor inválido digitado na bancada sumia em silêncio ao alternar a chave ou outro controle. O rascunho e o erro agora permanecem até a correção.
- Corrigido: trocar o par de grandezas na Lei de Ohm apagava os valores digitados. Cada grandeza lembra seu último valor e unidade.
- Novo: calculadora de código de cores de resistor (4 ou 5 faixas) em Unidades e fórmulas, com tolerância, faixa esperada e valor comercial E12 mais próximo.
- Novo: importação do histórico exportado em JSON, com mescla sem duplicar, ordenação por data, limite de 100 registros e recusa de arquivo inválido ou de outro app.
- Testes de 14 para 18; capturas reais e CI (Node 18/20/22) no repositório.

## 1.1 — 2026-11-23

- Corrigida a dependência de caminhos externos que deixava o conteúdo vazio quando as subpastas não eram preservadas.
- `index.html` autocontido com scripts, CSS, ícone e favicon incorporados.
- Mensagem de recuperação em falhas de inicialização, em vez de área vazia.
- Leitura defensiva dos dados locais sem descartar progresso válido por causa de um circuito inválido.
- Mantida compatibilidade com o histórico e os XP da versão 1.0.
- Rotas inválidas direcionadas ao laboratório e atalho de acessibilidade corrigido.
- Adicionados seis testes de regressão, totalizando 14.

## 1.0.0 — 2026-11-23

- Primeira versão funcional do laboratório de eletricidade.
- Simulação resistiva CC de associações em série, paralelo e misto.
- Calculadoras explicadas, conversor de unidades e gráfico interativo.
- Exercícios, questionários, XP e histórico com exportação.
- Interface responsiva, persistência local e testes matemáticos.

# Validação — EletriLab 1.2

## Diagnóstico (1.2)

Medição headless da 1.1 encontrou três defeitos: erro tardio de JavaScript derrubava o app inteiro para a tela de falha de inicialização; valor inválido digitado na bancada era descartado em silêncio ao alternar a chave; e trocar o par de grandezas na Lei de Ohm apagava os valores digitados. Os três foram corrigidos e cobertos pela verificação abaixo. (O diagnóstico da 1.1, sobre caminhos de arquivos divergentes, segue no histórico do CHANGELOG.)

## Testes automatizados

18 testes aprovados com `npm test`: os 14 anteriores mais código de cores (4/5 faixas e recusas), valor E12 e importação de histórico (mescla sem duplicar e recusas). Scripts passaram pela verificação de sintaxe; o HTML gerado corresponde aos arquivos-fonte.

## Conferência no navegador

- Verificação headless automatizada (30 checks, Chrome headless): série/paralelo/misto conferidos contra cálculo manual, erro tardio sem derrubar o app, rascunho inválido preservado, Lei de Ohm lembrando valores, código de cores 4,7 kΩ ±5% e 1 kΩ ±1%, importação de histórico com dedupe e recusa de arquivo inválido, persistência após recarregar e zero overflow a 390 px nos seis módulos.

## Limites

Conferência headless local; a publicação no GitHub Pages e o CI são conferidos na etapa de publicação. Sem validação em Firefox, Safari ou aparelhos físicos. A importação foi exercitada com arquivo gerado no formato de exportação, não com um backup real de usuário.

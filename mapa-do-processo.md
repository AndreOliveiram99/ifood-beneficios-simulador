# Mapa do processo de product design
**Case conceitual: simulador "monte o benefício do seu time" (iFood Benefícios)**
Projeto conceitual, não é uma página oficial.

Este mapa liga cada etapa à **fase do processo**, ao **método** (e se ele é qualitativo ou quantitativo), à **evidência** que gerou e à **seção do case** onde entra. Use-o como espinha da seção 5 ("Detalhe em cada etapa") e em entrevistas, para contar o processo.

---

| Fase | Etapa | Métodos | Tipo de dado | Evidência produzida | Decisão que ela sustentou | Seção do case |
|---|---|---|---|---|---|---|
| **Discovery** | [1](etapa-1-diagnostico.md) | Mapeamento do fluxo atual (desktop + mobile) | Qualitativo (observação) + contagens (cliques, campos) | 3 caminhos até o formulário. A calculadora cobre só VA/VR. O Economizômetro exige 7 campos antes | O problema é **valor fragmentado, escondido e com cadastro antes**, e não "falta de calculadora" | 1, 4 |
| **Discovery** | [1](etapa-1-diagnostico.md) | Análise heurística (Nielsen, severidade 0–4) | Qualitativo (avaliação especializada, 1 avaliador) | 10 heurísticas + 4 achados de mobile + contraste reprovado (`#7A7A7A`, 4,29:1) | Prioridades: visão consolidada, valor explicado, formulário robusto, primeira tela útil | 1, 5 |
| **Discovery** | [1](etapa-1-diagnostico.md) | Benchmark (Caju, Flash, Swile, Pluxee) com teste prático dos simuladores | Qualitativo + verificação factual | A Pluxee calcula sem pedir dados, a Flash recomenda pacote, a Caju exige contato | Diferencial = **recomendar + calcular** ao mesmo tempo | 1, 2, 6 |
| **Discovery** | [1](etapa-1-diagnostico.md) | Pesquisa documental (lei do PAT, site oficial) | Fontes públicas | Regras com fonte e premissas sem fonte (os 43,2%) | Parte fiscal só como texto, sem número | 5 |
| **Define** | [2](etapa-2-desafio-hipotese.md) | Problema em uma frase, hipótese, sub-hipóteses de risco, métricas | Planejamento de medição | Métrica principal + métricas de equilíbrio + critérios fixados antes do teste | O que conta como sucesso, definido antes de ver os dados | 1, 2, 3, 7 |
| **Ideate** | [3](etapa-3-exploracoes.md) | 3 conceitos + matriz de comparação + descartes | Qualitativo (critérios da Discovery) | Conceito A+B ("recomendação editável") e 8 alternativas descartadas com motivo | Conceito escolhido e o porquê de cada descarte | 2, 6 |
| **Ideate** | [3](etapa-3-exploracoes.md) | Wireframes (D0–D5, M0–M4) | Artefato | Fluxo tela a tela, com estados de erro e vazio | Cada tela resolve um achado da Discovery | 2, 5 |
| **Design (UI)** | [4](etapa-4-briefing-design.md) | Arquitetura de informação, UX writing, tokens, componentes, animações | Artefato + **contraste calculado** (quantitativo) | Paleta AA, 17 componentes com estados, 14 animações com versão reduzida, checklist WCAG | Sistema visual acessível e coerente com a marca | 2, 5 |
| **Validate** | [5](etapa-5-teste-comparativo.md) | Teste de usabilidade comparativo (intra-participante, ordem alternada, tarefas equivalentes) | **Misto:** quantitativo (sucesso, tempo, passos, SEQ, intenção, confiança) + qualitativo (pensar em voz alta, entrevista final) | Planilha com cálculo automático e leitura pelos critérios da Etapa 2 | Hipótese apoiada, apoiada em parte ou não apoiada, mais problemas para iterar | 3, 4, 7 |
| **Validate** | [5](etapa-5-teste-comparativo.md) | Teste de 5 segundos + preferência (hero atual × novo), antes das tarefas | **Misto:** quantitativo (entendimento S/P/N, atração e confiança 1–7) + qualitativo (o porquê da escolha) | Aba Preferência + "LEITURA VISUAL" no Resumo | A direção de arte atrai sem explicar pior? (complementar à hipótese principal) | 4, 6 |
| **Develop (UI)** | [6a](etapa-6a-direcao-de-arte.md) | Direção de arte, elenco, prompts de imagem (Midjourney, Nano Banana), checklist de vícios de IA | Qualitativo (benchmark visual + percepção do designer, n = 1) | Ideia central, paleta com papéis, 10 imagens com prompts, curadoria | Visual "atrativo e vendedor" fica como **hipótese** até o teste de 5 s | 5, 6 |
| **Deliver** | 6 | Construção (HTML/CSS/JS, GSAP), comparação PNG × código, deploy | Artefato + verificação | Protótipo navegável na Vercel | Fidelidade ao design + acessibilidade testada | 2, 5, 7 |

---

## Quali × quanti: o que cada dado pode afirmar

| Dado | Tipo | Pode afirmar | Não pode afirmar |
|---|---|---|---|
| Heurística | Quali (especialista) | "Há um problema de X com severidade Y, na minha avaliação" | Que usuários reais sofrem com isso (até o teste) |
| Benchmark | Quali + fatos verificados | "A Pluxee mostra o custo sem pedir dados" (testado) | Que isso converte melhor |
| Sucesso, tempo, passos (n = 5) | Quanti (pequena amostra) | "X de 5", medianas, direção | Percentuais e generalização |
| SEQ, intenção, confiança | Quanti (escala) | Mediana e comparação dentro da pessoa | Média, significância forte |
| Teste de 5 s e preferência | Quanti (escala) + quali (porquê) | "X de 5 entenderam a oferta", "X de 5 mostrariam o novo", com citação | Que o visual novo vende mais |
| Pensar em voz alta e falas | Quali | Por que algo funcionou ou falhou | Frequência na população |

## Como contar em entrevista (roteiro de 60 segundos)
1. **Discovery:** "Mapeei o fluxo, fiz heurística e benchmark e testei os simuladores dos concorrentes. Descobri que o problema não era falta de calculadora: o valor estava escondido e atrás de um formulário."
2. **Define:** "Escrevi a hipótese e fixei as métricas e os critérios **antes** de testar."
3. **Ideate:** "Explorei 3 conceitos e escolhi uma recomendação editável, que junta o que a Flash e a Pluxee fazem separadamente."
4. **Design:** "Tokens com contraste calculado, animações com versão reduzida, WCAG AA."
5. **Validate:** "Teste comparativo com 5 RHs, cada um nas duas versões. Resultado: [X de 5 vs. Y de 5], [mediana de tempo]. Com 5 pessoas, isso é direção, não prova."
6. **Deliver:** "Construí e publiquei. A IA me ajudou em [pesquisa, cálculo, código], e eu validei cada fato."
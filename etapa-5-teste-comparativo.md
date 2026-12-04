# Etapa 5: Teste comparativo
**Case conceitual: simulador "monte o benefício do seu time" (iFood Benefícios)**
Projeto conceitual, não é uma página oficial. Base: [Etapa 2](etapa-2-desafio-hipotese.md) (métricas e critérios) · [Etapa 3](etapa-3-exploracoes.md) (protótipo).
Planilha: **[etapa-5-planilha-teste.xlsx](etapa-5-planilha-teste.xlsx)**.
**Fase do processo:** Validate · **Método:** teste de usabilidade comparativo, intra-participante · **Dados:** misto, quantitativo (sucesso, tempo, passos, escalas 1–7) + qualitativo (pensar em voz alta, entrevista). Ver [mapa do processo](mapa-do-processo.md).

---

## Resumo

- **5 participantes de RH**, cada um faz **as duas versões** (site atual e protótipo), com a ordem alternada.
- **Duas tarefas equivalentes** para evitar que a segunda vez seja fácil só por repetição:
  - **A:** 80 pessoas, refeição + mobilidade.
  - **B:** 45 pessoas, alimentação + home office.

  A tarefa A é sempre a 1ª, então a versão muda de participante para participante.
- **A tarefa não informa valores.** Se informasse, a conta sairia de cabeça. O sucesso é medido pela **coerência**: custo = valor por pessoa × pessoas, taxas confirmadas no site e chegada ao formulário, sem enviar.
- **O que medir:** sucesso (completo, parcial ou falha), tempo até o custo, passos, facilidade (SEQ 1–7), intenção de pedir proposta (1–7), confiança (1–7), se entendeu o que o custo inclui e dúvidas sem resposta.
- **A planilha calcula tudo**, inclusive a leitura pelos critérios definidos antes. Testei com dados fictícios: zero erros de fórmula, e os resultados conferem com a conta à mão.
- **Novo (somado em 03/12/2026): teste de 5 segundos + preferência**, antes das tarefas (seção 3.2b). Mede a hipótese visual da [direção de arte](etapa-6a-direcao-de-arte.md): "o hero novo é entendido, atrai e passa confiança pelo menos tanto quanto o atual". É **complementar**: não entra na LEITURA da hipótese principal.

### Duas mudanças em relação às etapas anteriores (e por quê)

| O que mudou | Antes | Agora | Motivo |
|---|---|---|---|
| Valores na tarefa | Implícitos (R$ 600 + R$ 200) | **Nenhum valor dado** | Com valores, 80 × 800 se resolve de cabeça e o site não é testado |
| Tarefa repetida | Mesma tarefa nas duas versões | **Tarefas A e B equivalentes** | A 2ª tentativa ficaria fácil por memória |

Consequência: na Etapa 2, "custo e valor por pessoa **corretos**" passa a ser "**coerentes entre si**, com taxas confirmadas". Já anotei isso lá.

---

## 1. Recrutamento

| Critério | Detalhe |
|---|---|
| Perfil | Trabalha em **RH, DP ou benefícios**, ou já participou da escolha de um fornecedor de benefícios |
| Mistura desejada | Pelo menos 1 de PME (até 100 pessoas) e 1 de empresa maior. Pelo menos 1 sem experiência em contratar benefícios |
| Excluir | Quem trabalha no iFood ou em concorrentes (Caju, Flash, Swile, Pluxee etc.) e designers de UX |
| Onde achar | LinkedIn (sua rede de RH), grupos de RH, indicações. Sem incentivo financeiro, agradeça com uma devolutiva do estudo |
| Formato | Remoto (Meet ou Zoom) com compartilhamento de tela, **desktop** (o protótipo de teste). Mobile fica como limitação declarada |
| Duração | 30 minutos |

**Mensagem de convite** (adapte):
> "Oi, [nome]! Estou fazendo um estudo de UX para o meu portfólio sobre como o RH pesquisa fornecedores de benefícios. Seriam 30 min online, você navegaria por dois sites enquanto pensa em voz alta. Não é venda, não vou te pedir dados da empresa e nada é enviado a nenhuma empresa. Topa?"

---

## 2. Preparação

**Checklist técnico**
- [ ] Protótipo publicado (link da Vercel) e testado na tarefa A e na B.
- [ ] Site atual: `beneficios.ifood.com.br` (o participante abre a **home**, não a página de produto).
- [ ] Gravação com consentimento (tela + áudio).
- [ ] Cronômetro (o da gravação basta: anote os minutos e segundos).
- [ ] Planilha aberta na aba **Participantes**, com a ordem já definida:

| Participante | 1ª sessão (Tarefa A) | 2ª sessão (Tarefa B) |
|---|---|---|
| P1 | Site atual | Protótipo |
| P2 | Protótipo | Site atual |
| P3 | Site atual | Protótipo |
| P4 | Protótipo | Site atual |
| P5 | Site atual | Protótipo |

*Desbalanceamento declarado:* com 5 pessoas, o site atual vai primeiro 3 vezes e o protótipo 2. A aba Resumo mostra o efeito de ordem para você checar.

**Imagens do teste de 5 segundos** (prepare antes):
- [ ] **Hero atual:** print da primeira dobra da home `beneficios.ifood.com.br` em 1440 × 900.
- [ ] **Hero novo:** PNG da primeira dobra do Figma, também em 1440 × 900.
- [ ] Mesmo enquadramento nos dois: mesma moldura de navegador, mesmo zoom, logo visível nos dois. **Recorte a faixa "Projeto conceitual"** só nestas imagens do teste, para não comparar "oficial × não oficial" em vez de visual. (O participante já sabe, pela abertura, que uma versão é conceitual.)
- [ ] Um slide ou arquivo por imagem, mais um com os dois lado a lado. Cronômetro de 5 s.

| Participante | 1ª imagem | 2ª imagem |
|---|---|---|
| P1, P3, P5 | Atual | Novo |
| P2, P4 | Novo | Atual |

**Piloto (obrigatório):** faça 1 sessão com alguém de fora da amostra. Ajuste textos confusos e confirme que as duas tarefas cabem em 6 min no site atual. O piloto não entra na planilha.

---

## 3. Roteiro da sessão (30 min)

### 3.1 Abertura (3 min)
> "Obrigado por participar. Vou te mostrar dois sites de benefícios corporativos e pedir que você resolva uma situação em cada um. **Estou testando os sites, não você.** Não existe resposta errada, e se algo for difícil, é exatamente isso que eu preciso descobrir.
> Peço que você **pense em voz alta**: o que está procurando, o que espera que aconteça, o que te surpreende.
> Um deles é o site real do iFood Benefícios. O outro é um **protótipo conceitual meu**, não oficial. **Em nenhum dos dois envie formulário**: quando chegar no ponto de pedir contato, é só parar e me avisar.
> Posso gravar a tela e o áudio? A gravação fica só comigo, para análise, e apago depois do estudo."

*(Registre o consentimento na planilha. Se a pessoa não aceitar gravar, anote tudo ao vivo.)*

### 3.2 Aquecimento (3 min)
1. "Qual é o seu papel hoje e quantas pessoas tem a empresa?" (faixa, sem nome da empresa)
2. "Você já participou da escolha de um fornecedor de benefícios? Como foi?"
3. "Quando pesquisa um fornecedor, o que você precisa saber antes de falar com um vendedor?"

*A pergunta 3 é ouro para a seção 1 do case: anote as palavras exatas.*

### 3.2b Primeira impressão: 5 segundos + preferência (3 min)
**Por que aqui:** primeira impressão só é medida antes de a pessoa usar os sites. Depois das tarefas, ela já sabe qual funcionou melhor e a resposta vira avaliação de uso, não de visual.

> "Vou te mostrar duas páginas, cada uma por **só 5 segundos**. Depois eu tiro da tela e te faço umas perguntas rápidas. Não precisa ler tudo, é a primeira impressão mesmo."

**Para cada imagem** (na ordem da tabela da seção 2), mostre por 5 s, tire da tela e pergunte:
1. "Pelo que você viu, **o que esse site oferece**?" (anote as palavras; **S** = benefícios corporativos para funcionários, **P** = algo vago como "algo do iFood", **N** = errado ou não sabe)
2. "O que você **faria primeiro** nessa página?" (anote; mostra se a ação principal ficou clara)
3. **Atração:** "Quão **atraente** essa página te pareceu? 1 é nada atraente e 7 é muito atraente."
4. **Confiança:** "Quanto essa página te passa **confiança** para contratar um fornecedor? De 1 a 7."

**Depois das duas**, mostre lado a lado, sem limite de tempo:
5. "Se você fosse levar uma destas empresas para a diretoria, **qual página mostraria? Por quê?**" (Atual, Novo ou Tanto faz; anote o porquê)

**Cuidados**
- Não diga qual é a "nova" nem qual é sua. Chame de "página 1" e "página 2".
- A cor e a foto não podem ser o único motivo citado sem você perguntar "o que mais?" uma vez.
- Se a pessoa escolher sempre a que viu por último, a planilha mostra isso (efeito de ordem).

### 3.3 Tarefa 1 (até 6 min) + perguntas (2 min)
Leia a tarefa **exatamente** como está escrita (cole no chat também):

> **Tarefa A:** "Você é do RH de uma empresa com **80 pessoas**. A diretoria quer oferecer **refeição e mobilidade**, mas ainda não definiu valores. Use o site para chegar a uma estimativa: **quanto cada pessoa receberia por mês** e **quanto a empresa gastaria por mês, incluindo taxas**. Quando tiver uma estimativa que levaria à diretoria, **vá até onde pediria uma proposta e pare, sem enviar**."

**Durante a tarefa**
- Fique em silêncio. Se a pessoa travar por mais de 20 s calada: "O que você está pensando agora?"
- Se perguntar "posso…?": "Faça como faria no seu dia a dia."
- **Não ajude a encontrar nada.** Se pedir ajuda: "Se você estivesse sozinho, o que faria?"
- Se ela usar a calculadora do celular, deixe e anote ("Usou calculadora externa").
- **Aos 6 min:** "Vamos parar aqui, isso já me ajuda muito." Marque "Desistiu ou tempo esgotado" = S.
- **Se começar a preencher o formulário real:** "Pode parar aqui, não precisa preencher."

**O que anotar ao vivo** (o resto sai do vídeo)
- Momento em que ela diz o custo mensal (minutos e segundos).
- Momento em que chega ao formulário.
- Frases de dúvida ("mas tem taxa?", "e o PAT?"): cada uma conta como pergunta sem resposta.

**Logo após a tarefa** (nesta ordem)
1. "Qual é o valor por pessoa e o custo mensal que você levaria à diretoria?" (confirma os números)
2. "Esse custo inclui o quê? Tem alguma taxa?" (mede o entendimento: **S** se a pessoa sabe que o custo são os créditos e que as taxas são R$ 0 segundo o site)
3. **SEQ:** "No geral, quão fácil ou difícil foi esta tarefa? 1 é muito difícil e 7 é muito fácil."
4. **Intenção:** "Com o que você viu, quão provável é que você pedisse uma proposta agora? 1 é nada provável e 7 é muito provável."
5. **Confiança:** "Quão confiante você está no número que encontrou? De 1 a 7."

### 3.4 Tarefa 2 (até 6 min) + perguntas (2 min)
Troque de versão e leia:

> **Tarefa B:** "Agora imagine outra empresa, com **45 pessoas**. A diretoria quer oferecer **alimentação e um auxílio de home office**, mas ainda não definiu valores. Use o site para chegar a uma estimativa: **quanto cada pessoa receberia por mês** e **quanto a empresa gastaria por mês, incluindo taxas**. Quando tiver uma estimativa que levaria à diretoria, **vá até onde pediria uma proposta e pare, sem enviar**."

Mesmas regras e mesmas 5 perguntas.

### 3.5 Comparação e encerramento (5 min)
1. "Comparando os dois, qual te ajudou mais a chegar à estimativa? Por quê?"
2. "Teve algo em algum deles que te fez confiar mais, ou menos?"
3. "Se pudesse mudar uma coisa no que achou melhor, o que seria?"
4. **Só para quem usou o protótipo:** "O que você achou da sugestão de saldos? Mudaria algo?" (mede S2)
5. "Algo mais que queira comentar?"
> "Muito obrigado! Se quiser, te mando um resumo do que aprendi quando terminar."

**Cuidado com a pergunta 1:** a preferência declarada costuma favorecer o que a pessoa viu por último ou o que parece "novo". No case, use-a como **citação**, nunca como métrica.

---

## 4. Como preencher a planilha

| Aba | O que fazer |
|---|---|
| **Leia-me** | Confira os parâmetros (80 e 45 pessoas, tolerância de 1%, limite de 360 s). Tem uma **linha de exemplo** que não entra no cálculo |
| **Participantes** | Perfil + consentimento. Ordem e tarefas já preenchidas (cinza) |
| **Sessões** | 10 linhas (5 pessoas × 2 versões). Preencha **só as células amarelas** a partir do vídeo |
| **Preferência** | 5 linhas (P1–P5). Respostas do teste de 5 s e da preferência. Ordem de exibição já preenchida (cinza) |
| **Resumo** | Não digite nada. Tudo é calculado, inclusive a **LEITURA** pelos critérios da Etapa 2. O bloco "Primeira impressão" fica no fim da aba |
| **Problemas** | Cada problema de usabilidade vira uma linha. Marque X em quem foi afetado e dê a severidade (0–4) |

**Definição dos passos** (contar no vídeo): cada **clique**, cada **campo ou controle alterado** (digitar um campo conta 1, mover um slider conta 1) e cada **troca de página**. Scroll não conta como passo, mas cada **inversão de direção** do scroll vai em "Inversões de scroll" (sinal de que a pessoa está procurando).

**Sucesso (a planilha calcula):**
- **Completo** = incluiu os 2 saldos pedidos + custo coerente (±1%) + confirmou as taxas pelo site + chegou ao formulário.
- **Parcial** = deu algum número, mas faltou algum item.
- **Falha** = não deu número, desistiu ou estourou o tempo.

---

## 5. Como analisar sem exagerar (n = 5)

### 5.1 O que 5 pessoas permitem dizer
- ✅ **Encontrar problemas de usabilidade.** É para isso que 5 pessoas servem bem. Um problema que atinge 3 de 5 é sério, mesmo sem estatística.
- ✅ **Mostrar direção.** "4 de 5 completaram no protótipo e 1 de 5 no site atual."
- ✅ **Comparar cada pessoa com ela mesma.** "As 5 foram mais rápidas no protótipo", que é a tabela por participante da aba Resumo.
- ❌ **Generalizar para todos os RHs.** Sem "aumenta a conversão", sem "%", sem "comprovado".
- ❌ **Média.** Com 5 valores, um único participante perdido puxa tudo. Use **mediana + mín–máx**.
- ❌ **Teste de significância** como argumento principal. Com n = 5, quase nada fica significativo e o que fica é frágil. Se quiser citar, o teste dos sinais com 5 de 5 na mesma direção dá p ≈ 0,06 (bicaudal). Ou seja: "consistente, mas não conclusivo".

### 5.2 Passo a passo
1. **Assista aos vídeos de novo** e preencha a aba Sessões (não confie só nas anotações ao vivo).
2. **Confira a aba Resumo:**
   - "Sucesso completo — para o case" → texto pronto ("X de 5").
   - Medianas e faixas de tempo e passos → seção 3 do case.
   - Tabela por participante → quantos melhoraram, pioraram ou ficaram iguais.
   - **LEITURA** → apoia, apoia parcialmente ou não apoiou (critérios fixados antes, na Etapa 2).
3. **Cheque os vieses** (bloco "Efeito de ordem e de tarefa"):
   - Se a **2ª sessão** vai melhor em **qualquer** versão, parte da melhora é aprendizado.
   - Se a **Tarefa A** e a **Tarefa B** têm sucessos muito diferentes, as tarefas não ficaram equivalentes.
   - Os dois casos entram no case como limitação, sem esconder.
4. **Problemas:** agrupe falas e comportamentos parecidos (afinidade). Para cada problema: quantos afetados, severidade, heurística, evidência (fala + minuto do vídeo) e recomendação.
5. **Leia as sub-hipóteses da Etapa 2:**

| Sub-hipótese | Onde olhar |
|---|---|
| S1 · Valor antes não mata o lead | Intenção (1–7) no protótipo vs. atual |
| S2 · Confiança na recomendação | Pergunta 4 do encerramento + falas na tela de configurador |
| S3 · Valor por pessoa importa | Quantos citaram o "cada pessoa recebe" espontaneamente |
| S4 · Formulário curto | Hesitação ou abandono no formulário (observação) |
| S5 · "Taxa zero ≠ de graça" | Coluna "Entendeu o que o custo inclui?" |

### 5.3 Frases prontas para o case (troque os números pelos reais)
- "No teste com 5 profissionais de RH, **X de 5** chegaram a uma estimativa completa no protótipo, contra **Y de 5** no site atual."
- "A mediana do tempo até o custo foi de **A s** no site atual (faixa de B a C) e de **D s** no protótipo (faixa de E a F)."
- "**Z de 5** participantes foram mais rápidos no protótipo do que no site atual."
- "A facilidade percebida (SEQ) teve mediana **M** no atual e **N** no protótipo."
- "Na primeira impressão (5 segundos), **X de 5** entenderam a oferta no hero novo, contra **Y de 5** no atual. A atração teve mediana **M** no atual e **N** no novo."
- "Lado a lado, **X de 5** mostrariam o hero novo à diretoria." + uma citação curta do porquê.
- "**Limitações:** 5 participantes, recrutados na minha rede, só desktop, protótipo com valores ilustrativos e sem marca oficial. Os resultados indicam direção, não comprovam impacto em conversão. No teste de 5 segundos, o hero novo usa imagens geradas por IA e o atual é uma página real em produção."

**Leitura do teste de 5 segundos** (complementar, não muda a LEITURA principal):
- **Apoia a direção visual** se o novo tem atração e confiança com mediana **igual ou maior** que o atual **e** entendimento da oferta **igual ou maior**.
- **Alerta:** se o novo atrai mais mas é **menos entendido**, o visual está vendendo bonito e explicando pior. Isso é problema, não vitória.
- **Efeito de ordem:** se quase todos escolheram a página vista por último, a preferência não diz muito. Diga isso no case.

### 5.4 Se o resultado for ruim
É resultado do mesmo jeito. O case fica **mais** crível com isso: mostre o que falhou, qual problema da aba Problemas explica a falha e o que você mudaria. Recrutadores valorizam isso mais do que um "5 de 5" perfeito.

---

## 6. Ética e privacidade
- Nenhum formulário do protótipo envia dados. No site real, o participante **não envia** nada.
- Sem nome de empresa nem dado pessoal na planilha (só ID P1–P5, cargo e faixa de porte).
- Gravações guardadas só com você. Apague ao terminar o case.
- No portfólio: só citações anônimas ("Participante 3, analista de RH, PME").

---

## Onde este material entra no case

| Material | Seção |
|---|---|
| Método (participantes, ordem alternada, tarefas A/B) | **7. Resultado** (como foi medido) |
| Mediana de tempo até o custo + passos | **3. Menos esforço até saber quanto custa o benefício do time** |
| "X de 5" + LEITURA | **7. Resultado** |
| Problemas encontrados no protótipo | **5. Detalhe em cada etapa** (iteração) + **7. Resultado** |
| Comparação por participante | **4. Comparação antes × depois** |
| Respostas do aquecimento (pergunta 3) | **1. O desafio** (voz do usuário) |
| Teste de 5 s + preferência (hero atual × novo) | **4. Antes × depois** (visual) + **6. Explorações** (por que esta direção de arte) |
| Limitações | **7. Resultado** |

# Etapa 2: Desafio e hipótese
**Case conceitual: simulador "monte o benefício do seu time" (iFood Benefícios)**
Projeto conceitual, não é uma página oficial. Base: [etapa-1-diagnostico.md](etapa-1-diagnostico.md).

Legenda: **[FATO]** observado na Etapa 1 · **[HIPÓTESE]** precisa de validação.

---

## Resumo

- **Problema:** o RH não consegue descobrir sozinho no site qual combinação de saldos faz sentido para o time nem quanto ela custa. Por isso deixa os dados sem saber o que quer.
- **Hipótese:** um simulador que parte do porte e das prioridades, recomenda saldos e mostra custo + valor por pessoa **antes** de pedir dados vai fazer mais RHs completarem essa descoberta, com menos esforço, e chegarem ao formulário com um plano.
- **Métrica principal:** quantos de 5 participantes completam a tarefa (custo mensal + valor por pessoa + chegar ao formulário), no site atual vs. no protótipo.
- **Equilíbrio:** facilidade (1–7), intenção de pedir proposta (1–7) e se o número entendido está correto. Mostrar o valor antes não pode matar o lead nem simplificar a ponto de enganar.

---

## 1. O problema em uma frase

> **O RH que chega ao site do iFood Benefícios não consegue descobrir, sem falar com vendas, qual combinação de saldos faz sentido para o seu time e quanto ela custa por mês. Ele chega ao formulário sem saber o que quer, ou com uma resposta incompleta.**

O que sustenta a frase:

| Parte da frase | Evidência |
|---|---|
| "não consegue descobrir qual combinação" | 9 saldos em cards separados, sem recomendação nem visão consolidada (H6, sev. 3) [FATO] |
| "quanto custa por mês" | A única calculadora aberta cobre só Alimentação e Refeição. A outra pede 7 campos antes [FATO] |
| "chega ao formulário sem saber o que quer" | O formulário do topo pede só e-mail e WhatsApp, e não captura porte, saldos nem valores [FATO]. Que isso gere leads menos qualificados é [HIPÓTESE] |

**Versão curta para o portfólio (seção 1):**
> "O valor existe, mas está espalhado, escondido e atrás de um formulário. O RH precisa falar com vendas para responder a pergunta mais básica: quanto vai custar?"

**O que o problema NÃO é** (para não inflar o case):
- Não é "o iFood não tem calculadora". Ele tem, mas incompleta.
- Não é "o mercado não mostra preço". A Pluxee mostra, sem pedir contato.
- Não temos dado de conversão do site. Não afirmamos que "o site perde leads".

---

## 2. Hipótese

> **Acreditamos que** um simulador que parte do **porte e das prioridades do time**, **recomenda uma combinação de saldos** e mostra ao mesmo tempo o **custo mensal para a empresa** e o **valor que cada pessoa recebe**, antes de pedir qualquer dado,
> **para** profissionais de RH, de PMEs a grandes empresas, que estão avaliando um fornecedor de benefícios,
> **vai resultar em** mais RHs conseguindo responder "quanto custa e o que o time recebe" sozinhos, com menos passos, e chegando ao formulário **com um plano já montado**, que segue junto com o contato.

**Saberemos que é verdade quando** (critérios definidos *antes* do teste, ver seção 4):
- mais participantes completarem a tarefa no protótipo do que no site atual;
- com menos passos e menos tempo;
- **sem** piorar a facilidade percebida, a intenção de pedir proposta e o entendimento do número.

### Sub-hipóteses e riscos

| # | Sub-hipótese | Risco se estiver errada | Como o teste verifica |
|---|---|---|---|
| S1 | Ver o valor antes **não** reduz a vontade de falar com vendas | O RH pega o número e vai embora | Intenção de pedir proposta (1–7) logo após o resultado, nos dois sites |
| S2 | O RH confia numa **recomendação por porte** | Parece "empurrão de vendedor" | Think-aloud + pergunta "você mudaria algo na recomendação? Por quê?" |
| S3 | Ver o **valor por pessoa** importa para o RH, não só o custo | Informação extra vira ruído | Observar se o participante cita esse número espontaneamente |
| S4 | Levar os dados do simulador para o formulário **reduz a digitação** e qualifica o lead | Formulário longo assusta | Nº de campos preenchidos manualmente (indicador de design) |
| S5 | "Taxa zero" + custo total **não confunde** ("então é de graça?") | O RH entende o custo errado | O participante explica o que o número inclui |

---

## 3. Métricas

### 3.1 Principal

| Métrica | Definição | Como reportar |
|---|---|---|
| **Sucesso completo na tarefa** | O participante diz o **custo mensal** e o **valor por pessoa** para os 2 saldos pedidos, **coerentes entre si** (custo = valor × pessoas, ±1%), **confirma as taxas pelo site** e chega ao formulário (sem enviar) | **"X de 5"** em cada site. Nunca em % com n=5 |

> **Ajuste feito na Etapa 5:** a tarefa não informa valores (com valores, a conta sai de cabeça e o site não é testado). Por isso o sucesso passou de "correto" para "coerente". São usadas duas tarefas equivalentes (A: 80 pessoas, refeição + mobilidade · B: 45 pessoas, alimentação + home office) para evitar o efeito de repetição. Detalhes em [etapa-5-teste-comparativo.md](etapa-5-teste-comparativo.md).

Por que essa métrica: é a que mede o problema da frase. Tempo e passos só fazem sentido se a pessoa consegue terminar.

### 3.2 Secundárias (eficiência, para a seção 3 do case)

| Métrica | Definição |
|---|---|
| Tempo até a resposta de custo | Do início até o participante dizer o custo mensal |
| Passos até o formulário | Cliques + campos ou controles alterados + trocas de página (scroll registrado à parte) |

Reportar a **mediana e os valores individuais** (os 5 pontos), não a média.

### 3.3 Equilíbrio (o que não pode piorar)

| Métrica | Por que importa | Regra |
|---|---|---|
| **Facilidade (SEQ 1–7)** | Mais rápido, mas mais confuso, não vale | Mediana do protótipo ≥ mediana do atual |
| **Intenção de pedir proposta (1–7)** | Protege contra S1: valor antes não pode matar o lead | Mediana do protótipo ≥ mediana do atual |
| **Entendimento correto do número** | Protege contra S5: simplificar não pode enganar | Nenhum participante sai achando que "é de graça" ou com o custo errado |
| Confiança no número (1–7) | Um número sem fonte pode gerar desconfiança | Registrar e comentar. Sem regra |

### 3.4 Indicador de design (não depende do teste)

| Indicador | Site atual | Meta do protótipo |
|---|---|---|
| Dados de qualificação que chegam com o lead | 2 (e-mail, WhatsApp) [FATO] | Porte, prioridades, saldos escolhidos, valores e custo estimado, **sem** o RH digitar de novo |
| Campos digitados no formulário final | 2 no topo, 7 no Economizômetro [FATO] | ≤ 4 (nome, e-mail, telefone, empresa). O resto vem do simulador |

---

## 4. Critérios de decisão (definidos antes do teste)

Com 5 participantes, o teste mostra **direção e problemas de usabilidade**, não prova estatística. Por isso fixamos as regras antes, para não escolher a conclusão depois:

| Resultado | Leitura no case |
|---|---|
| Protótipo ≥ 4/5 de sucesso **e** mais sucessos que o atual **e** guardrails mantidos | "O teste apoia a hipótese" |
| Melhora em sucesso, mas algum guardrail piora | "Apoia parcialmente". O case mostra o trade-off e o ajuste proposto |
| Sem diferença ou piora | "Não apoiou". O case conta o que aprendemos (vale tanto quanto um resultado positivo) |

**Linguagem permitida no case:** "4 de 5 participantes…", "a mediana caiu de X para Y passos", "no teste com 5 pessoas".
**Linguagem proibida:** "aumentou a conversão em X%", "comprovou", "reduziu em X% o tempo" como se fosse generalizável.

---

## 5. Se fosse para produção (plano de medição, não medido neste case)

Entra no case como "próximos passos", deixando claro que **não foi medido**:

| Tipo | Métrica |
|---|---|
| Principal | Taxa de lead → oportunidade qualificada (mede o objetivo de negócio de verdade) |
| Funil | Início do simulador → resultado visto → contato enviado |
| Equilíbrio | Volume total de leads (não pode cair muito), abandono no simulador, % de leads fora do perfil |
| Qualidade | % de leads que chegam com plano montado e tempo de ciclo de vendas |

---

## 6. Escopo

| Dentro | Fora |
|---|---|
| Página de vendas com o simulador (desktop + mobile) | App do beneficiário |
| Saldos e valores **ilustrativos** e regras de combinação com fonte | Preços reais ou negociados |
| Parte fiscal do PAT como **texto + link para a lei** | Cálculo de economia fiscal |
| Formulário que **não envia nada** | Integração com CRM |
| Teste comparativo com 5 participantes | Teste A/B ou dados de tráfego |

---

## 7. Título da seção 3 do case: "Menos esforço até [resultado]"

Opções (escolha uma; ela define a tarefa e a métrica de eficiência):
1. **"Menos esforço até saber quanto custa o benefício do time"**: direto, ligado à métrica de tempo até a resposta de custo.
2. **"Menos esforço até um plano pronto para levar à diretoria"**: mais estratégico, conversa com o "Enviar por e-mail" visto na Pluxee.
3. **"Menos esforço até uma proposta que faz sentido"**: foco no lead qualificado, porém mais difícil de medir no teste.

✅ **Decisão do André (03/12/2026): opção 1, "Menos esforço até saber quanto custa o benefício do time".** A métrica de eficiência que sustenta o título é o **tempo até a resposta de custo**, com os passos até o formulário como apoio.

---

## Onde este material entra no case

| Material | Seção |
|---|---|
| Problema em uma frase + versão curta | **1. O desafio** |
| Hipótese | **2. A solução** (abre a seção) |
| Métricas secundárias + título escolhido | **3. Menos esforço até…** |
| Sub-hipóteses S1–S5 | **5. Detalhe em cada etapa** (cada decisão responde a um risco) |
| Critérios de decisão + linguagem permitida | **7. Resultado** |
| Plano de medição para produção | **7. Resultado** (próximos passos) |

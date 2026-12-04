# Etapa 3: Explorações
**Case conceitual: simulador "monte o benefício do seu time" (iFood Benefícios)**
Projeto conceitual, não é uma página oficial. Base: [Etapa 1](etapa-1-diagnostico.md) · [Etapa 2](etapa-2-desafio-hipotese.md).

Legenda: **[FATO]** com fonte · **[HIPÓTESE]** · **[ILUSTRATIVO]** valor fictício, marcado na interface.

---

## Resumo

- **Três conceitos explorados:**
  - **A. Quiz guiado:** perguntas uma a uma que terminam numa recomendação.
  - **B. Configurador livre:** o RH liga os saldos que quer e digita os valores, com total ao vivo.
  - **C. Pacotes prontos por porte:** 3 cards prontos para escolher.
- **Recomendação: A+B, uma "recomendação editável".** São 2 perguntas curtas (quantas pessoas e quais prioridades), que abrem um configurador **já preenchido** com o resultado ao vivo: custo mensal para a empresa e valor por pessoa. Só depois vêm o pedido de proposta e a opção de **levar o resumo sem deixar dados**.
- **Por que essa combinação:** junta o que a Flash faz (ajudar a decidir) com o que a Pluxee faz (calcular). É o espaço vazio que a Etapa 1 encontrou.
- **Descartados, e eles entram na seção 6 do case:** quiz puro, configurador puro, pacotes fechados, assistente em chat, formulário antes do resultado, sliders como único controle de valor.

---

## 1. Os três conceitos

### Conceito A: Quiz guiado
Uma pergunta por tela (pessoas → prioridades → valores → resultado), com barra de progresso. No fim aparece uma recomendação pronta.

| Prós | Contras | Riscos |
|---|---|---|
| Ótimo para quem não sabe por onde começar (H6: reconhecer em vez de lembrar) | O RH que já sabe o que quer é obrigado a passar por todas as telas (H7) | Parecer "funil de vendas" e o RH desconfiar da recomendação (S2) |
| Linguagem de conversa, que combina com o tom do iFood | Esconde o total até o fim. Não dá para ver o efeito de cada escolha | Ficar parecido com o "Simular" da Flash, sem diferencial |
| Funciona muito bem no mobile (uma decisão por tela) | Mudar uma resposta obriga a voltar várias telas (H3) | |

### Conceito B: Configurador livre
Lista dos 9 saldos com liga/desliga, valor por pessoa e nº de pessoas. Total ao vivo ao lado.

| Prós | Contras | Riscos |
|---|---|---|
| Controle total e resposta imediata (H1: visibilidade) | Folha em branco: o RH vê 9 saldos e precisa decidir tudo sozinho (H6) | Ficar igual à Pluxee, só que com outra cor |
| Rápido para quem já sabe o que quer | Não responde "o que faz sentido para o meu time?" | Abandono de quem chega sem referência de valores |
| Fácil de testar e de construir | Muitos controles no mobile | |

### Conceito C: Pacotes prontos por porte
O RH escolhe o porte e vê 3 cards (por exemplo "Essencial", "Equilibrado", "Completo") com saldos e valores sugeridos.

| Prós | Contras | Riscos |
|---|---|---|
| Decisão mais rápida de todas (escolher 1 de 3) | Rígido: o time real raramente cabe num pacote | **Preços e pacotes inventados parecem oferta oficial**, o que é sensível num projeto conceitual |
| Padrão conhecido (tabela de planos, como a Caju) | Ajustar um saldo exige outro fluxo | Os valores sugeridos não têm fonte pública, então teriam que ser todos marcados como ilustrativos, o que enfraquece o card |
| Bom para o PME | Grandes empresas não se veem em pacotes | |

---

## 2. Comparação e recomendação

| Critério (de onde vem) | A. Quiz | B. Configurador | C. Pacotes | **A+B recomendado** |
|---|---|---|---|---|
| Ajuda a decidir a combinação (H6, espaço vazio) | ●●● | ● | ●● | ●●● |
| Mostra custo **e** valor por pessoa ao vivo (H1) | ● | ●●● | ●● | ●●● |
| Eficiência para quem já sabe (H7) | ● | ●●● | ●● | ●●● (pode editar direto) |
| Confiança na recomendação (S2) | ●● | n/a | ● | ●●● (mostra o porquê e deixa editar) |
| Supera a Pluxee | ● | ● | ●● | ●●● |
| Risco de parecer oferta oficial | baixo | baixo | **alto** | baixo |
| Esforço de construção | médio | baixo | baixo | médio |

### Recomendação: A+B, a "recomendação editável"

1. **Duas perguntas** (não cinco): *quantas pessoas vão receber* e *o que o time mais precisa* (escolha múltipla).
2. Abre o **configurador já preenchido** com os saldos que respondem às prioridades e valores de partida **[ILUSTRATIVOS]**, cada um com uma linha de "por que sugerimos".
3. **Resumo ao vivo**: custo mensal para a empresa, valor por pessoa e taxas R$ 0, com fonte.
4. Duas saídas:
   - **"Receber essa proposta"**: formulário curto, com o plano anexado automaticamente.
   - **"Baixar resumo"**: sem deixar nenhum dado, para levar à diretoria.

**Por que A+B responde aos riscos da Etapa 2:**
- **S1** (valor antes mata o lead): "Baixar resumo" dá uma saída sem fricção. O CTA de proposta fica junto do número, no momento de maior intenção.
- **S2** (desconfiança da recomendação): cada saldo sugerido diz o porquê ("Você marcou deslocamento") e pode ser removido ou alterado.
- **S3** (valor por pessoa importa?): o resumo mostra os dois números com o mesmo peso. O teste vai dizer qual o RH cita.
- **S4** (formulário longo): o plano vai junto, então o formulário tem 4 campos.
- **S5** ("taxa zero = de graça?"): o resumo separa "o que seu time recebe" de "taxas", com a frase "Taxa zero não é custo zero".

---

## 3. Explorações descartadas (material da seção 6 do case)

| Alternativa | Por que foi descartada | Evidência |
|---|---|---|
| Quiz puro (A) | Esconde o total até o fim e pune quem já sabe o que quer | H3, H7 |
| Configurador puro (B) | Folha em branco. Seria uma cópia da Pluxee | Benchmark: Pluxee |
| Pacotes fechados (C) | Rígido e com risco de parecer preço oficial | Regra do projeto: nada de preço inventado |
| **Assistente em chat** (inspirado no "Juca", da Caju) | Interrompe, cobre o conteúdo e é caro de manter. Duas perguntas curtas entregam o mesmo direcionamento | Prints do André: o aviso da Caju cobre o formulário |
| **Formulário antes do resultado** (modelo Economizômetro e Caju) | É exatamente o problema diagnosticado | H1, Etapa 1 |
| **Sliders como único controle** (modelo atual do iFood) | Imprecisos no dedo e sem digitação | M4 (mobile) |
| "Economia fiscal" calculada | Premissa sem fonte (os 43,2%) | Decisão da Etapa 1: só texto |
| "Enviar por e-mail" como única saída leve (modelo Pluxee) | Ainda pede um dado. "Baixar resumo" não pede nenhum | S1 |

> Dica para o portfólio: na seção 6, mostre **um frame de baixa fidelidade de cada** (A, B, C e chat) lado a lado, com um "×" e uma linha do motivo. Isso mostra processo sem inflar o case.

---

## 4. Lógica do simulador e dados

### 4.1 Pergunta 1: "Quantas pessoas vão receber o benefício?"
- Campo numérico **digitável** com botões − / + (passo 1). Mínimo 1, máximo 100.000.
- O porte é derivado do número, sem perguntar de novo. Ele só muda o texto de apoio. Faixas **[ILUSTRATIVO]**: até 20 · 21–100 · 101–500 · 501–2.000 · mais de 2.000.

### 4.2 Pergunta 2: "O que o seu time mais precisa?" (escolha múltipla, mínimo 1)

| Prioridade (linguagem do RH) | Saldo sugerido | Valor de partida por pessoa/mês |
|---|---|---|
| Comer bem no dia a dia | Refeição **+** Alimentação | R$ 600 + R$ 300 [ILUSTRATIVO] |
| Ir e voltar do trabalho | Mobilidade | R$ 200 [ILUSTRATIVO] |
| Cuidar da saúde | Saúde e Bem-estar | R$ 150 [ILUSTRATIVO] |
| Trabalhar de casa | Home office | R$ 100 [ILUSTRATIVO] |
| Aprender e crescer | Educação + Cultura | R$ 100 + R$ 50 [ILUSTRATIVO] |
| Liberdade para escolher | Livre | R$ 200 [ILUSTRATIVO] |

- Os valores de partida existem só para o RH ter um ponto de partida. Todos aparecem com o selo "valor ilustrativo, ajuste para a sua empresa".
- Os nomes e descrições dos 9 saldos vêm do site oficial [FATO].

### 4.3 Regras exibidas no configurador (com fonte)

| Regra | Fonte | Como aparece |
|---|---|---|
| Mobilidade "não substitui o Vale Transporte" | Site iFood Benefícios [FATO] | Nota abaixo do saldo Mobilidade |
| Empresa PAT: "deve optar pelos saldos separados de alimentação e refeição" | Página de produto VA/VR do iFood [FATO] | Ao ligar "Minha empresa é PAT", Refeição e Alimentação ficam separados e aparece uma nota |
| Taxa de adesão e administração R$ 0 | Site iFood Benefícios [FATO] | Linha no resumo, com "fonte" |
| Incentivo fiscal do PAT | Lei 14.442/2022 [FATO] | **Só texto + link**, sem número (decisão da Etapa 1) |

### 4.4 Cálculo (aritmética, sem premissa)
- **Valor por pessoa** = soma dos saldos ligados.
- **Custo mensal da empresa** = valor por pessoa × nº de pessoas. Esta versão assume valor igual para todos.
- **Taxas** = R$ 0 [FATO].

**Exemplo da tarefa de teste** (80 pessoas, refeição + mobilidade, valores ilustrativos): R$ 600 + R$ 200 = **R$ 800 por pessoa** → 80 × 800 = **R$ 64.000 por mês**.

---

## 5. Wireframes para desenhar no Figma

Grade: **desktop 1440** (12 colunas, margem 80, gutter 24) · **mobile 375** (4 colunas, margem 20, gutter 16).
Nomeie os frames exatamente como abaixo, porque isso ajuda na Etapa 6 (comparar PNG × código).
Em todos os frames: faixa fina no topo com **"Projeto conceitual. Não é uma página oficial do iFood Benefícios."**

### D0 · Desktop · Entrada na home (hero)
- **Objetivo:** levar o RH ao simulador sem rolar a página (resolve M1/H1).
- **Blocos, de cima para baixo:**
  1. Header: logo · Produtos · Para o RH · Conteúdos · [Acessar conta] · **[Montar meu benefício]** (CTA principal, um rótulo só: resolve H4).
  2. Hero em 2 colunas.
     - Esquerda: título "Quanto custa o benefício do seu time?" · subtítulo "Responda 2 perguntas e veja o custo para a empresa e o que cada pessoa recebe. Sem cadastro." · **Pergunta 1 já embutida**: campo "Quantas pessoas vão receber?" [ − 80 + ] · botão **[Continuar]**.
     - Direita: prévia estática do resumo (card cinza com "R$ —/mês"). Ela antecipa o que o RH vai receber.
  3. Linha de confiança: "Taxa de adesão R$ 0 · No PAT · Aceito em +11 mi de lugares" [FATO, site oficial].
- **Anotação:** a pergunta 1 no hero corta um clique e deixa claro que não há cadastro.

### D1 · Desktop · Pergunta 2 (prioridades)
- Pode ser um painel que se expande abaixo do hero ou uma tela própria. Indicador "2 de 2".
- Título: "O que o seu time mais precisa?" · apoio: "Marque quantas quiser. Você pode mudar tudo depois."
- **6 cartões selecionáveis** (grade 3×2): ícone + rótulo da prioridade + linha curta. Estado selecionado com borda e check.
- Rodapé: [← Voltar] · **[Ver minha simulação]** (desativado até marcar 1). Abaixo, um link discreto: "Prefiro montar do zero" (atalho para quem já sabe: H7).

### D2 · Desktop · Configurador + resumo (tela principal)
- **Layout:** 8 colunas à esquerda (saldos) e 4 à direita (resumo **fixo** ao rolar).
- **Topo esquerdo:** "Sua simulação para **80 pessoas**" [editar] · interruptor **"Minha empresa é PAT"** com ⓘ.
- **Lista de saldos** em 2 grupos:
  - **"Sugeridos para você"** (ligados). Cada linha tem: ícone · nome · "Por que sugerimos: você marcou *Ir e voltar do trabalho*" · campo **R$ [ 200 ]** digitável com − / + (passo 10) · selo "ilustrativo" · interruptor ligado · nota de regra quando houver (por exemplo "Não substitui o Vale Transporte").
  - **"Outros saldos"** (desligados, recolhidos em "Ver mais 7 saldos"). Mesma linha, com o interruptor desligado.
- **Resumo (direita):**
  - "Cada pessoa recebe" **R$ 800/mês**, com mini-lista dos saldos.
  - "Sua empresa investe" **R$ 64.000/mês**.
  - "Taxas de adesão e administração **R$ 0**" + link "fonte".
  - Nota: "Taxa zero não é custo zero: você paga os créditos que seu time recebe."
  - Se PAT estiver ligado: bloco "Incentivo do PAT" com texto curto + "Ler a lei 14.442/2022 ↗".
  - **[Receber essa proposta]** (primário) · **[Baixar resumo]** (secundário, sem dados).
- **Estados para desenhar:** valor vazio · valor 0 (o saldo some do resumo) · nº de pessoas inválido (mensagem de erro em linha) · todos os saldos desligados (resumo vazio com "Ligue ao menos um saldo").
- **Anotação:** o total atualiza a cada mudança, com um `aria-live` discreto (detalhe na Etapa 4).

### D3 · Desktop · Pedido de proposta
- Painel lateral ou tela, com o **resumo do plano no topo** (não editável aqui, com link "editar simulação").
- Título: "Receba essa proposta". Apoio: "Um especialista retorna com a proposta oficial. Levamos sua simulação junto, para você não repetir nada."
- **4 campos:** Nome · E-mail corporativo (tipo e-mail) · WhatsApp com DDD (tipo telefone) · Empresa.
- Checkbox **desmarcado**: "Aceito receber contato por e-mail e WhatsApp" (separado do envio).
- Faixa de aviso: "Projeto conceitual: este formulário não envia dados."
- **[Enviar simulação]**.

### D4 · Desktop · Confirmação (simulada)
- "Pronto! (simulação)". Lista do que aconteceria: "Um especialista receberia seu plano: 80 pessoas · Refeição R$ 600 · Mobilidade R$ 200 · R$ 64.000/mês".
- [Baixar resumo] · [Voltar ao site].

### D5 · Desktop · Resumo para baixar (PDF de 1 página)
- Logo · "Simulação ilustrativa, não é proposta oficial" · tabela de saldos · totais · taxas · nota "Taxa zero não é custo zero" · nota PAT com link · data.

### Mobile

| Frame | O que muda em relação ao desktop |
|---|---|
| **M0 · Hero** | Título + subtítulo + campo de pessoas + [Continuar] **na primeira tela**. Nada de foto acima disso (resolve M1). A foto de campanha pode vir abaixo |
| **M1 · Prioridades** | Cartões em 1 coluna (ou 2 compactos). Botão [Ver minha simulação] fixo no rodapé |
| **M2 · Configurador** | Lista de saldos em coluna. **Barra fixa inferior** com "R$ 64.000/mês · R$ 800 por pessoa" + [Ver resumo ▲]. O toque abre o resumo completo em **bottom sheet**, com os dois CTAs. Garantir que a barra **nunca cubra** um campo ou CTA (resolve M2): espaço reservado no fim da lista |
| **M3 · Proposta** | Tela cheia com os 4 campos, teclado certo em cada um (e-mail e telefone) e botão fixo acima do teclado |
| **M4 · Confirmação** | Igual ao D4, em coluna |

**CTA fixo no mobile** (padrão observado na Flash e no iFood): antes do simulador, "Montar meu benefício". Depois do resultado, "Receber essa proposta". Um rótulo por momento, sem ícone de carrinho (resolve M3).

---

## 6. O que levar para o teste (para não esquecer na Etapa 5)
- O protótipo precisa permitir a tarefa completa: 80 pessoas → marcar "Comer bem" **e** "Ir e voltar" → **desligar Alimentação** (que vem junto com Refeição) **ou não**. Isso é um ponto de observação: o participante percebe que "Comer bem" ligou dois saldos?
- ✅ Decidido na Etapa 5: a Tarefa A pede só **refeição** (+ mobilidade) e a Tarefa B pede só **alimentação** (+ home office). Nos dois casos, "Comer bem" liga um saldo a mais que o participante precisa desligar. O atrito é simétrico e informativo.
- O protótipo precisa ter também o saldo **Home office** funcionando (Tarefa B).

---

## Onde este material entra no case

| Material | Seção |
|---|---|
| 3 conceitos + descartes (tabela 3) | **6. Explorações** |
| Tabela de comparação + recomendação A+B | **2. A solução** e **6. Explorações** |
| Respostas a S1–S5 | **5. Detalhe em cada etapa** |
| Wireframes D0–D5 / M0–M4 | **2. A solução** (visão geral) e **5. Detalhe em cada etapa** (uma decisão por tela) |
| Regras com fonte e cálculo sem premissa | **5. Detalhe em cada etapa** (decisão de conteúdo) |
| Hero com a pergunta embutida, contra a foto de campanha do atual | **4. Comparação antes × depois** |

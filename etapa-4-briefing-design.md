# Etapa 4: Briefing de design
**Case conceitual: simulador "monte o benefício do seu time" (iFood Benefícios)**
Projeto conceitual, não é uma página oficial. Base: [Etapa 1](etapa-1-diagnostico.md) · [Etapa 2](etapa-2-desafio-hipotese.md) · [Etapa 3](etapa-3-exploracoes.md).
Variáveis para o Figma: [tokens/figma-variables.json](tokens/figma-variables.json).

Legenda: **[FATO]** com fonte · **[HIPÓTESE]** · **[ILUSTRATIVO]** valor fictício, marcado na interface · **[A VERIFICAR]**.

---

## Resumo

- **Página com 9 seções.** O simulador começa no topo, com a pergunta 1 embutida, e tudo o que vem abaixo apoia a decisão: como funciona, saldos, por que o iFood, PAT, dúvidas e CTA final.
- **Paleta derivada do site oficial**, com cores amostradas em 03/12/2026: vinho, vinho-médio, menta e creme. Todas as combinações de texto passam no **AA**, e os valores estão calculados na seção 2.1.
- **Ação principal:** botão vinho-médio `#B5004C` com texto branco (6,84:1). O vermelho iFood `#EB0033` fica **só na marca**, para não se confundir com erro.
- **Fontes da marca são proprietárias** (ObviousFood e iFood RC Textos). Uso equivalentes livres: **Barlow Condensed** nos títulos e **Inter** no texto.
- **Animações curtas** (de 150 a 600 ms), nenhuma automática. Há botão **"Pausar animações"** e uma versão "reduzir movimento" para cada uma.
- **Checklist WCAG 2.1 AA** com o critério, onde se aplica e como verificar.

---

## 1. Arquitetura da página e conteúdo (UX writing)

Uma página só (`/simulador`, conceitual). Ordem pensada para a pergunta do RH: **quanto custa → o que acontece depois → posso confiar?**

| # | Seção | Objetivo | Entra no case |
|---|---|---|---|
| 0 | Faixa de aviso | Deixar claro que é conceitual | (regra do projeto) |
| 1 | Header | Navegação mínima + CTA único | 5 |
| 2 | **Hero + pergunta 1** | Começar a simulação sem rolar a página | 2, 4, 5 |
| 3 | **Simulador** (prioridades → configurador + resumo) | Responder "quanto custa" | 2, 3, 5 |
| 4 | Como funciona depois | Diminuir a incerteza do pós-contato | 5 |
| 5 | Os saldos | Referência + atalho "adicionar à simulação" | 5 |
| 6 | Por que iFood Benefícios | Diferenciais com fonte | 5 |
| 7 | PAT em linguagem simples | Explicar sem calcular | 5 |
| 8 | Dúvidas frequentes | Responder o que ficou sem resposta na Etapa 1 | 5 |
| 9 | CTA final + rodapé | Retomar a simulação, mais o aviso conceitual | 5 |

### Seção 0 · Faixa de aviso
> **Projeto conceitual de portfólio. Não é uma página oficial do iFood Benefícios e não coleta dados.** [Sobre o projeto]

### Seção 1 · Header
- Logo (marca conceitual: "iFood Benefícios" em texto + selo "Conceito").
- Navegação: **Simular** · **Saldos** · **Como funciona** · **Dúvidas** (âncoras na própria página).
- Botões: **[Pausar animações]** (ícone + texto) · **[Montar meu benefício]** (primário).
- *Decisão:* um único rótulo de CTA na página inteira (resolve H4: 7 rótulos no site atual).

### Seção 2 · Hero
- **Sobretítulo:** SIMULADOR DE BENEFÍCIOS
- **Título (display):** Quanto custa o benefício do seu time?
- **Subtítulo:** Responda 2 perguntas e veja o custo para a empresa e o que cada pessoa recebe. Sem cadastro.
- **Campo:** rótulo "Quantas pessoas vão receber?" · stepper [ − ] [ 80 ] [ + ] · dica "Você pode mudar depois."
- **Botão:** [Continuar]
- **Prova (texto pequeno, com fonte):** Taxa de adesão e administração R$ 0 · Credenciado ao PAT · Aceito em mais de 11 milhões de lugares com a bandeira Elo. *(Fonte: beneficios.ifood.com.br, 03/12/2026)*
- **À direita (desktop):** prévia do resumo com "R$ — por mês", que antecipa o resultado.

### Seção 3 · Simulador
**3a · Prioridades** (indicador "2 de 2")
- **Título:** O que o seu time mais precisa?
- **Apoio:** Marque quantas quiser. Você ajusta tudo na próxima tela.
- **Cartões:** Comer bem no dia a dia · Ir e voltar do trabalho · Cuidar da saúde · Trabalhar de casa · Aprender e crescer · Liberdade para escolher
- **Botões:** [Voltar] · [Ver minha simulação] · link "Prefiro montar do zero"
- **Erro (nenhum marcado ao tentar seguir):** "Marque pelo menos uma opção para ver a simulação."

**3b · Configurador**
- **Título:** Sua simulação para **80 pessoas** [Editar]
- **Interruptor:** "Minha empresa é PAT" + [O que é isso?] (abre um texto curto, sem tooltip de hover)
- **Grupo 1, "Sugeridos para você":** linha de saldo com: nome · "Por que sugerimos: você marcou *Ir e voltar do trabalho*." · campo "Valor por pessoa" R$ [200] · selo **Valor ilustrativo** · interruptor.
- **Grupo 2, "Outros saldos":** [Ver mais 7 saldos]
- **Notas de regra:**
  - Mobilidade: "Não substitui o Vale-Transporte." *(fonte: site oficial)*
  - Com PAT ligado: "Empresas no PAT usam saldos separados de Refeição e Alimentação." *(fonte: página de produto VA/VR)*
- **Erros:**
  - Pessoas = 0 ou vazio: "Informe quantas pessoas vão receber (mínimo 1)."
  - Valor negativo ou com letras: "Use só números. Exemplo: 250."
  - Todos desligados: "Ligue pelo menos um saldo para ver o custo."

**3c · Resumo**
- **Cada pessoa recebe:** R$ 800 por mês (lista: Refeição R$ 600 · Mobilidade R$ 200)
- **Sua empresa investe:** R$ 64.000 por mês
- **Taxas de adesão e administração:** R$ 0 [fonte]
- **Nota:** Taxa zero não é custo zero: você paga os créditos que o seu time recebe.
- **Selo:** Simulação com valores ilustrativos. A proposta oficial vem de um especialista.
- **Botões:** [Receber essa proposta] (primário) · [Baixar resumo] (secundário)
- **Com PAT ligado:** "Empresas no PAT podem ter incentivo fiscal. Entenda as regras na Lei 14.442/2022 ↗". Sem número.

**3d · Pedido de proposta** (painel lateral no desktop, tela cheia no mobile)
- **Título:** Receba essa proposta
- **Apoio:** Um especialista retorna com a proposta oficial. Sua simulação vai junto, para você não repetir nada.
- **Campos:** Nome · E-mail corporativo · WhatsApp com DDD · Empresa
- **Checkbox (desmarcado):** Aceito receber contato por e-mail e WhatsApp.
- **Aviso:** Projeto conceitual: este formulário não envia dados.
- **Botão:** [Enviar simulação]
- **Erros:**
  - E-mail: "Digite um e-mail válido, como nome@empresa.com.br."
  - WhatsApp: "Inclua o DDD. Exemplo: 11 91234-5678."
  - Obrigatório vazio: "Preencha [campo]."
- **Confirmação:** "Pronto! (simulação) Neste projeto nada foi enviado. Na versão real, um especialista receberia: 80 pessoas · Refeição R$ 600 · Mobilidade R$ 200 · R$ 64.000/mês." [Baixar resumo] [Voltar ao início]

### Seção 4 · Como funciona depois
- **Título:** E depois da simulação?
- **3 passos** (resumidos do "Saiba como começar" do site oficial [FATO]):
  1. **Receba a proposta.** Um especialista confirma os valores com você.
  2. **Cadastre a empresa e o time.** Na plataforma de gestão.
  3. **Gere os cartões e carregue.** Depois da recarga, o time já usa.
- *Não* prometer prazos. O site oficial não informa.

### Seção 5 · Os saldos
- **Título:** Os saldos que você pode combinar
- **Grade de 9 cartões** com nome + onde é aceito (texto do site oficial [FATO]) + link "Adicionar à simulação" (liga o saldo e rola até o configurador).

### Seção 6 · Por que iFood Benefícios (tudo com fonte do site oficial)
- **Taxa zero de verdade:** sem taxa de adesão e administração.
- **Credenciado ao PAT:** desde 06/05/2019.
- **Aceito em mais de 11 milhões de lugares:** bandeira Elo e no app iFood.
- **Vantagens no app iFood:** cupons e Clube iFood para quem recebe (condições no site oficial ↗).
- *Sem depoimentos nem logos de clientes:* não reproduzimos falas de pessoas reais num projeto conceitual.

### Seção 7 · PAT em linguagem simples
- **Título:** O que é o PAT e por que importa
- **Texto:** O Programa de Alimentação do Trabalhador é um programa do governo para benefícios de alimentação. Empresas inscritas seguem regras próprias, como saldos de refeição e alimentação separados, e podem ter incentivo fiscal. As regras estão na Lei 14.442/2022 ↗ e no site do Ministério do Trabalho ↗.
- **Aviso:** Este simulador não calcula incentivo fiscal. Confirme com o seu contador.

### Seção 8 · Dúvidas frequentes (accordion)
1. **O valor da simulação é o preço final?** Não. É uma estimativa com valores ilustrativos. A proposta oficial vem de um especialista.
2. **Se a taxa é zero, quanto a empresa paga?** O valor dos créditos que o time recebe. Na simulação, é o "Sua empresa investe".
3. **Preciso me cadastrar para simular?** Não. Você só deixa dados se quiser receber a proposta.
4. **Minha empresa precisa estar no PAT?** Não para simular. Se estiver, marque "Minha empresa é PAT" para ver as regras.
5. **Mobilidade substitui o Vale-Transporte?** Não, segundo o próprio iFood Benefícios.
6. **Este site é oficial?** Não. É um projeto conceitual de portfólio.

### Seção 9 · CTA final + rodapé
- **Título:** Pronto para ver o custo do seu time?
- **Botão:** [Montar meu benefício] (volta ao hero e foca o campo de pessoas)
- **Rodapé:** "Projeto conceitual de André Carvalho, Product Designer. iFood e iFood Benefícios são marcas de seus respectivos donos. Este site não é afiliado ao iFood." · Fontes consultadas (lista de links) · Data do levantamento.

---

## 2. Tokens (variáveis do Figma)

Arquivo pronto: **[tokens/figma-variables.json](tokens/figma-variables.json)** (formato W3C Design Tokens).

**Como levar ao Figma Starter:**
- Crie as coleções **Primitives**, **Semantic**, **Typography**, **Spacing** e **Radius**.
- Importe o JSON com um plugin de importação de variáveis que aceite o formato W3C (DTCG), ou crie à mão seguindo as tabelas abaixo.
- **[A VERIFICAR no seu plano]**: o Starter costuma limitar o número de *modes* por coleção. Por isso os tamanhos de desktop e mobile são **variáveis separadas** (`size/desktop/h1`, `size/mobile/h1`), e não modes.
- Na Etapa 6, exporte de volta para JSON e me envie: eu converto para CSS custom properties.

### 2.1 Cores (todas calculadas, WCAG 2.1)

**Primitivas** (as 6 primeiras foram amostradas de beneficios.ifood.com.br em 03/12/2026 [FATO])

| Token | Hex | Uso |
|---|---|---|
| wine/900 | `#69022D` | Fundo de marca (hero) |
| wine/700 | `#B5004C` | Ação principal, links |
| magenta/600 | `#DA0565` | Detalhe gráfico (não usar em texto pequeno) |
| red/500 | `#EB0033` | **Só marca/logo** |
| mint/300 | `#91F5CD` | Destaque sobre o vinho |
| cream/50 | `#FDF8F1` | Fundo de seção alternada |
| wine/50 | `#FBEFF3` | Fundo de cartão selecionado |
| neutral 950 / 700 / 600 / 500 / 200 / 100 / 0 | `#141414` `#525252` `#666666` `#8F8F8F` `#EBEBEB` `#F5F5F5` `#FFFFFF` | Texto, bordas, fundos |
| feedback error / success / warning-fg / warning-bg / info | `#C4001F` `#0B6B3A` `#7A4A00` `#FFF4E0` `#1F4FB5` | Estados |

**Pares aprovados** (contraste calculado; AA = 4,5:1 para texto normal, 3:1 para texto grande e componentes)

| Uso | Par | Contraste | Resultado |
|---|---|---|---|
| Texto principal | `#141414` em branco / creme | 18,42 / 17,43 | ✅ AAA |
| Texto secundário | `#525252` em branco / creme / `#F5F5F5` | 7,81 / 7,39 / 7,17 | ✅ AAA |
| Texto no hero | branco em vinho `#69022D` | 12,75 | ✅ AAA |
| Destaque no hero | menta em vinho | 9,80 | ✅ AAA |
| Botão primário | branco em `#B5004C` | 6,84 | ✅ AA |
| Botão primário (hover) | branco em `#69022D` | 12,75 | ✅ AAA |
| Botão no hero | vinho em menta | 9,80 | ✅ AAA |
| Link | `#B5004C` em branco / creme | 6,84 / 6,48 | ✅ AA (sempre sublinhado) |
| Cartão selecionado | `#69022D` em `#FBEFF3` | 11,38 | ✅ AAA |
| Selo "ilustrativo" | `#7A4A00` em `#FFF4E0` | 6,86 | ✅ AA |
| Erro | `#C4001F` em branco | 6,24 | ✅ AA |
| Sucesso | `#0B6B3A` em branco | 6,61 | ✅ AA |
| Foco | `#1F4FB5` em branco · menta em vinho | 7,38 · 9,80 | ✅ (≥ 3:1) |
| Borda de campo | `#8F8F8F` em branco | 3,23 | ✅ componente (1.4.11) |
| Botão desabilitado | `#666666` em `#F5F5F5` | 5,27 | ✅ (continua legível) |

**Proibidos**

| Par | Contraste | Motivo |
|---|---|---|
| `#7A7A7A` em branco | 4,29 | ❌ reprova texto. **Usado no site atual** nos títulos de grupo do menu (16 px) e nos links do rodapé (14 px) [FATO, 03/12/2026]. Registrado na Etapa 1 |
| `#8F8F8F` como texto | 3,23 | ❌ só para bordas |
| `#EBEBEB` como borda de campo | 1,19 | ❌ só para divisória decorativa |
| branco em vermelho `#EB0033` | 4,58 | Passa por pouco. Reservado à marca, para não ser confundido com erro |

### 2.2 Tipografia

| Estilo | Fonte | Desktop (tam./altura) | Mobile | Uso |
|---|---|---|---|---|
| display | Barlow Condensed Bold | 64/64 | 40/44 | Título do hero |
| h1 | Barlow Condensed Bold | 48/52 | 32/36 | Títulos de seção |
| h2 | Inter Bold | 36/40 | 28/32 | Subtítulos grandes |
| h3 | Inter Bold | 24/32 | 20/28 | Títulos de cartão e passo |
| number-xl | Inter Bold, **algarismos tabulares** | 40/44 | 32/36 | Valores do resumo |
| body-lg | Inter Regular | 18/28 | 17/26 | Subtítulo do hero |
| body | Inter Regular | 16/24 | 16/24 | Texto corrido, campos |
| small | Inter Medium | 14/20 | 14/20 | Notas, dicas, selos |
| caption | Inter Regular | 12/16 | 12/16 | Fontes e rodapé (nunca para informação essencial) |

- Algarismos tabulares nos valores evitam que o número "pule" quando muda.
- Moeda sempre como **R$ 64.000** (com separador de milhar). Corrige o "R$ 4104" do site atual.
- Mínimo de 16 px em campos no mobile, para o iOS não dar zoom ao focar.

### 2.3 Espaçamento (base 4)
`0 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 120`
- Entre seções: 120 no desktop, 64 no mobile.
- Dentro de cartões: 24 no desktop, 16 no mobile.
- Entre rótulo e campo: 8. Entre campos: 16.
- **Alvo de toque mínimo: 44 × 44.**

### 2.4 Raio
`sm 4` (selos) · `md 8` (campos, botões) · `lg 12` (cartões de saldo) · `xl 16` (resumo) · `2xl 24` (seções arredondadas, eco do site oficial) · `pill` (interruptor, chips)

### 2.5 Sombra e borda
- Resumo fixo: sombra `0 8 24 rgba(20,20,20,0.08)`.
- Cartões: sem sombra, borda de 1 px `neutral/200`.
- Foco: anel de 2 px `focus/ring` com 2 px de afastamento. **Nunca remover o foco.**

---

## 3. Componentes e estados

Monte cada componente com **variants** no Figma. As propriedades estão entre colchetes.

| Componente | Variants / propriedades | Estados obrigatórios |
|---|---|---|
| **Button** | [primary · secondary · on-brand · link] × [md 44 · lg 52] · [ícone sim/não] | default · hover · focus · pressed · disabled · loading |
| **Stepper** (nº de pessoas) | [md · lg] | default · focus · filled · error · disabled. Botões − e + com 44 px e `aria-label` |
| **Currency input** (valor por saldo) | prefixo R$ · sufixo "/pessoa" | default · focus · filled · error · disabled (saldo desligado) |
| **Toggle** | [on · off] | default · hover · focus · disabled. Rótulo visível sempre |
| **Priority card** | [ícone] · [selecionado sim/não] | default · hover · focus · selected · selected+focus |
| **Balance row** | [sugerido · outro] × [on · off] · [nota de regra sim/não] · [erro sim/não] | on · off · error · com nota |
| **Badge** | [ilustrativo · PAT · fonte] | estático |
| **Summary card** | [vazio · preenchido] · [PAT sim/não] | vazio (todos desligados) · preenchido · atualizando |
| **Summary bar (mobile)** | [fechada · aberta como bottom sheet] | fechada · aberta · foco preso dentro do sheet |
| **Text field** | [text · email · tel] | default · focus · filled · error · disabled |
| **Checkbox** | [marcado · desmarcado] | default · focus · error |
| **Disclosure** ("O que é isso?") | [fechado · aberto] | default · focus · aberto |
| **Accordion** (FAQ) | [fechado · aberto] | default · hover · focus · aberto |
| **Progress** | "1 de 2" · "2 de 2" | estático |
| **Notice** | [conceitual · info · erro de formulário] | estático |
| **Side panel / Sheet** | [desktop painel · mobile tela cheia] | aberto · fechando. Foco vai para o título ao abrir e volta ao botão de origem ao fechar |
| **Pause button** | [animações ligadas · pausadas] | default · focus · ativo |

**Regras gerais de componente**
- Todo campo tem **rótulo visível** (placeholder não substitui rótulo).
- Mensagem de erro **abaixo do campo**, com ícone + texto, ligada ao campo (`aria-describedby`).
- Botão desabilitado continua legível. Sempre que possível, prefira deixar clicar e explicar o erro.

---

## 4. Telas a produzir

| Frame | 1440 | 768 | 375 | Observação |
|---|---|---|---|---|
| Página completa (seções 0–9) | ✅ | opcional | ✅ | Hero com a pergunta 1 visível sem rolar |
| D1 / M1 · Prioridades | ✅ | | ✅ | Com estado de erro |
| D2 / M2 · Configurador + resumo | ✅ | ✅ | ✅ | Estado da **tarefa de teste**: 80 pessoas, Refeição R$ 600, Mobilidade R$ 200 |
| D2 estados | ✅ | | | Vazio · erro de pessoas · todos desligados · PAT ligado |
| M2 · Bottom sheet aberto | | | ✅ | Barra nunca cobre CTA (espaço reservado no fim) |
| D3 / M3 · Proposta | ✅ | | ✅ | Com erro de e-mail |
| D4 / M4 · Confirmação | ✅ | | ✅ | |
| D5 · Resumo para baixar | A4 | | | |

**Organização sugerida no Starter** [A VERIFICAR o limite de páginas]: (1) Tokens + Componentes · (2) Telas desktop + mobile · (3) Explorações + Animações.

---

## 5. Animações por seção

Stack da Etapa 6: **GSAP + ScrollTrigger + Lenis**. Princípio: o movimento **explica a mudança** (principalmente no resumo) e nunca atrasa a tarefa.

| Seção / elemento | Gatilho | Animação | Duração | Easing (GSAP) | Reduzir movimento |
|---|---|---|---|---|---|
| Rolagem da página | — | Lenis (rolagem suave) | `duration: 1.1` | padrão Lenis | **Desligado** (rolagem nativa) |
| Hero, título | Carregar a página | Linhas sobem 24 px + opacidade 0→1, uma após a outra | 600 ms, 60 ms entre linhas | `power3.out` | Aparece sem movimento |
| Hero, campo e botão | Após o título | Opacidade 0→1 | 300 ms | `power2.out` | Visível de imediato |
| Hero → Prioridades | Clique em [Continuar] | Painel expande + rola até ele | 400 ms | `power2.inOut` | Troca instantânea + foco no título |
| Cartão de prioridade | Hover | Sobe 2 px | 150 ms | `power1.out` | Sem deslocamento (só a borda muda) |
| Cartão de prioridade | Selecionar | Ícone de check com escala 0.6→1 | 200 ms | `back.out(1.7)` | Check aparece sem escala |
| Linha de saldo | Ligar / desligar | Altura abre/fecha | 250 ms | `power2.inOut` | Instantâneo |
| "Ver mais 7 saldos" | Clique | Lista abre, itens em sequência | 300 ms, 40 ms entre itens | `power2.out` | Instantâneo |
| **Resumo, valores** | Qualquer mudança | Número conta do valor antigo ao novo | 400 ms | `power2.out` | **Troca direta**. O leitor de tela anuncia só o valor final |
| Resumo, destaque | Mudança de valor | Fundo pisca `wine/50` → transparente | 600 ms | `power1.out` | Sem destaque de cor |
| Bottom sheet (mobile) | Toque em "Ver resumo" | Sobe do rodapé | 300 ms | `power3.out` | Opacidade 150 ms |
| Painel de proposta | Abrir | Entra pela direita, 32 px + opacidade | 300 ms | `power3.out` | Opacidade 150 ms |
| Seções 4–8 | Rolagem (ScrollTrigger `start: "top 80%"`, `once: true`) | Sobe 24 px + opacidade 0→1 | 600 ms | `power2.out` | **Conteúdo já visível**, sem gatilho |
| Passos "Como funciona" | Rolagem | Linha de progresso desenha da esquerda para a direita | 800 ms | `power2.inOut` | Linha completa e estática |
| FAQ | Abrir item | Altura | 250 ms | `power2.inOut` | Instantâneo |

**Botão "Pausar animações"** (no header, sempre visível)
- Ao ativar, **Lenis desligado**, ScrollTriggers concluídos no estado final e contagem de números desligada. Equivale ao "reduzir movimento".
- O estado fica salvo (`localStorage`) e o rótulo vira **"Ativar animações"** (`aria-pressed`).
- Se o sistema tiver `prefers-reduced-motion: reduce`, a página **já começa pausada**.
- Nenhum conteúdo se move sozinho por mais de 5 s (sem carrossel automático), o que atende o critério 2.2.2.

**Para o Figma:** documente cada linha acima como um cartão na página "Animações" (gatilho · propriedade · de → para · duração · easing · versão reduzida). Se possível, inclua um protótipo *Smart Animate* do resumo mudando de valor.

---

## 6. Checklist WCAG 2.1 AA

| Critério | Onde se aplica | Como garantir / verificar |
|---|---|---|
| **1.1.1** Conteúdo não textual | Ícones dos cartões e saldos | Ícones decorativos com `alt=""`. Botões só com ícone (− +) têm `aria-label` |
| **1.3.1** Info e relações | Formulários, grupos de saldos | `fieldset` + `legend` em "Prioridades" e em cada grupo. `label` em todo campo |
| **1.3.2** Sequência com sentido | Layout de 2 colunas | Ordem do DOM: configurador → resumo |
| **1.3.5** Identificar propósito | Formulário de proposta | `autocomplete="name"`, `"email"`, `"tel"`, `"organization"` |
| **1.4.1** Uso de cor | Cartão selecionado, erro | Seleção = cor + check + borda. Erro = cor + ícone + texto |
| **1.4.3** Contraste de texto | Todo texto | Pares da seção 2.1. **Nunca `#7A7A7A` nem `#8F8F8F` em texto** |
| **1.4.4** Redimensionar texto | Página | Tamanhos em `rem`. Nada quebra com 200% |
| **1.4.10** Reflow | 320 px | Sem rolagem horizontal. Resumo vira bottom sheet |
| **1.4.11** Contraste não textual | Bordas de campo, interruptor, foco | Borda `#8F8F8F` (3,23). Foco ≥ 3:1 |
| **1.4.12** Espaçamento de texto | Cartões e botões | Alturas flexíveis, sem cortar texto |
| **1.4.13** Conteúdo em hover/foco | "O que é isso?" | **Disclosure clicável** em vez de tooltip de hover |
| **2.1.1** Teclado | Tudo | Cartões são `checkbox` nativos estilizados. Stepper responde a ↑/↓ |
| **2.1.2** Sem armadilha | Painel e bottom sheet | Esc fecha. Foco volta ao botão de origem |
| **2.2.2** Pausar, parar, ocultar | Animações | Botão "Pausar animações". Nada automático por mais de 5 s |
| **2.3.1** Três flashes | Destaque no resumo | Fundo suave, 1 vez, sem piscar |
| **2.4.1** Pular blocos | Header | Link "Pular para o simulador" como primeiro foco |
| **2.4.3** Ordem do foco | Fluxo | Após [Continuar], o foco vai para o título "O que o seu time mais precisa?" |
| **2.4.6** Títulos e rótulos | Página | Um `h1` (hero) e seções com `h2` |
| **2.4.7** Foco visível | Tudo | Anel de 2 px + afastamento. **Proibido `outline: none` sem substituto** |
| **2.5.3** Rótulo no nome | Botões | O nome acessível começa pelo texto visível |
| **2.5.5** (AAA, adotado) Tamanho do alvo | Stepper, interruptores | Mínimo de 44 × 44 |
| **3.2.2** Na entrada | Interruptor PAT | Mudar o interruptor **não** troca de página. Só atualiza notas |
| **3.3.1** Identificação de erro | Campos | Mensagem em texto, ligada ao campo |
| **3.3.2** Rótulos ou instruções | Campos | Rótulo + exemplo ("Exemplo: 250") |
| **3.3.3** Sugestão de correção | E-mail, telefone | Mensagens das seções 3b e 3d |
| **4.1.2** Nome, função, valor | Interruptor, accordion, cartões | `role="switch"` + `aria-checked`. `aria-expanded` no accordion |
| **4.1.3** Mensagens de status | Resumo | Região `aria-live="polite"` anuncia "Custo mensal: 64 mil reais", **só no fim** da digitação (com atraso de cerca de 500 ms) |

**Testes antes da Etapa 5:** navegação só com teclado · VoiceOver (iOS) e NVDA (Windows) no fluxo da tarefa · zoom de 200% · largura de 320 px · "reduzir movimento" ligado no sistema.

---

## Onde este material entra no case

| Material | Seção |
|---|---|
| Arquitetura da página e UX writing | **2. A solução** + **5. Detalhe em cada etapa** |
| Tokens com contraste calculado | **5. Detalhe em cada etapa** (decisão de sistema) |
| `#7A7A7A` reprovado no site atual | **1. O desafio** (evidência extra) + **4. Antes × depois** |
| Componentes e estados | **5. Detalhe em cada etapa** |
| Animações + "Pausar animações" | **5. Detalhe em cada etapa** (movimento com propósito e acessível) |
| Checklist WCAG | **5. Detalhe em cada etapa** + **7. Resultado** (o que foi verificado) |

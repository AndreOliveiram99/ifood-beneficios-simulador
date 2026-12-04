# Etapa 1: Diagnóstico
**Case conceitual: simulador "monte o benefício do seu time" (iFood Benefícios)**
Projeto conceitual, não é uma página oficial. Levantamento feito em 03/12/2026.

Legenda usada em todo o documento:
- **[FATO]**: observado por mim na página citada, na data acima.
- **[FATO-resumo]**: vem de uma leitura automatizada que resumiu parte da página. Conferir antes de publicar.
- **[HIPÓTESE]**: inferência nossa, que precisa ser validada.
- **[A VERIFICAR]**: não consegui confirmar. Precisa de checagem manual sua.

---

## Resumo: o que importa

**1. O iFood tem uma calculadora aberta, mas escondida e incompleta.** Ela não pede dados, mas só cobre Alimentação e Refeição, fica no meio de uma página de produto e não explica o número principal ("R$ 4104 de economia", que dá 43,2% sem fonte). A outra calculadora, o Economizômetro, pede 7 campos antes de mostrar qualquer resultado.

**2. A calculadora aberta não é exclusiva do iFood. A Pluxee faz isso melhor hoje.** (Testado em 03/12/2026.)
- **Pluxee:** configurador aberto com 7 carteiras (nº de pessoas × valor mensal). Mostra total de créditos por mês, taxa administrativa R$ 0, frete, emissão e disponibilização R$ 0. **Só depois** oferece "Solicitar uma proposta" e "Enviar por email". É o modelo "valor antes, lead depois", só que sem recomendação e sem o valor por pessoa.
- **Flash:** "Simular" com 3 perguntas (porte em vidas, tipo de gestão, outros produtos). Recomenda um **pacote**, sem valores, e não pede contato antes.
- **Caju:** não tem simulador. "Preencha o formulário para montar o plano ideal". Preços além do plano gratuito são "sob consulta".
- **O espaço que continua vazio:** ninguém **recomenda uma combinação de saldos a partir do porte e das prioridades** e mostra, ao mesmo tempo, custo para a empresa e valor por pessoa. A Pluxee calcula, mas não ajuda a decidir. A Flash ajuda a decidir, mas não calcula.

**3. A oportunidade do case** é transformar em protagonista um diferencial que o iFood já tem e não usa: mostrar o valor primeiro e pedir os dados depois, com o RH chegando ao formulário já sabendo o que quer.

**4. Os problemas mais graves (severidade 3):**
- Não existe uma visão consolidada dos 9 saldos.
- O valor está escondido e sem explicação.
- O formulário é frágil: tipos de campo errados e consentimento embutido no envio.
- No celular, a primeira tela é só foto, sem proposta de valor nem formulário.
- No celular, a barra flutuante cobre o botão de contratar da calculadora.

**5. Padrões do mercado que vale adotar:**
- Botão de contato fixo no celular, com rótulo de conversa ("Fale com um especialista").
- Escolha por porte da empresa logo no início.
- Explicação de saldo exclusivo vs. flexível.
- Um assistente que acompanha a navegação (Caju) é uma ideia a explorar, mas na Caju ele cobre o formulário.

**6. Decisões já tomadas:**
- A parte fiscal do PAT entra só como texto explicativo com link para a lei, sem número calculado.
- Os valores de referência são fictícios e marcados como "valor ilustrativo".

**7. Métrica base do "antes":**
- Tarefa: "80 pessoas, refeição + mobilidade: descubra o custo mensal e o valor por pessoa, e chegue ao formulário sem enviar".
- O que medir: sucesso, tempo, passos, nota de facilidade de 1 a 7 e dúvidas que ficaram sem resposta.

---

## 0. Método e limites

| O quê | Como |
|---|---|
| Site do iFood Benefícios | Navegação real no desktop (home, menu, página de VA/VR, Economizômetro), com leitura do DOM para contar links, campos e tipos de input. |
| Concorrentes | Leitura das páginas públicas (home, planos, simulador quando existia). Pluxee conferida também no navegador. |
| Regras do PAT | Lei 14.442/2022 lida na íntegra. Decreto 10.854/2021 e página do gov.br só em parte (resumo). |
| O que **não** fiz | Não enviei nenhum formulário e não cliquei em "Calcular" em sites de terceiros. As etapas que vêm depois de "Continuar" no formulário do iFood não foram observadas. |
| Viewport | Só desktop. O mobile fica para você checar (ver checklist no fim). |

---

## 1. Fluxo atual do RH: do topo ao formulário

### 1.1 O que existe hoje [FATO]

A home (`beneficios.ifood.com.br`) tem cerca de 9.200 px de altura e **118 elementos clicáveis**. O mesmo pedido de contato aparece com **7 rótulos diferentes**:
"Quero saber mais" · "Contrate iFood Benefícios" · "Quero iFood Benefícios" · "Seja iFood Benefícios" · "Conheça o iFood Benefícios" · "Quero ter custo zero" · "Contrate agora".

Na prática, o RH encontra **três caminhos** até o formulário:

```
CAMINHO A — Direto (hero)
Home ─► formulário no hero (e-mail + WhatsApp) ─► "Quero saber mais" ─► [etapas não observadas]
        0 cliques de navegação · 2 campos · 1 envio
        Descobre: "taxa zero", PAT, 11 mi de locais.  Não descobre: nada sobre custo ou combinação.

CAMINHO B — Explorar saldos (o mais próximo do nosso simulador)
Home ─► rola até "Pra todo tipo de saldo" (~60% da página)
     ─► "Saiba mais" em Alimentação e Refeição (1 clique)
     ─► página de produto: rola até "Calcule e comprove"
     ─► ajusta 2 sliders (VR, VA) + nº de funcionários
     ─► lê o resultado ─► "Contrate agora" (1 clique)
     ─► painel lateral: e-mail + WhatsApp ─► "Continuar" ─► [não observado]
        ≈ 3 cliques + 3 controles + 2 campos · 2 páginas
        Descobre: valor por colaborador e uma "economia em encargos".
        Não descobre: os outros 7 saldos, o custo total, as regras de combinação.

CAMINHO C — Economizômetro (calculadora com cadastro antes)
Home ─► menu "Conteúdos" (hover) ─► "Materiais e links úteis" ─► "Economizômetro iFB"
     ─► outro domínio (cloud.relacionamento-empresas.ifood.com.br)
     ─► "Preencha para desbloquear seu resultado": 7 campos obrigatórios
        (nome, e-mail, celular, empresa, departamento, cargo, nº de colaboradores)
     ─► resultado só depois do envio
        2 cliques + 7 campos antes de ver qualquer número.
```

### 1.2 Detalhes que importam para o case [FATO]

**Calculadora da página de VA/VR** (`/produtos/saldo-alimentacao-refeicao`)
- Controles: slider VR (R$ 0–1.000, passo 10, padrão 500), slider VA (R$ 0–1.000, passo 10, padrão 450) e nº de funcionários (input numérico, passo 5, padrão 10).
- Resultado padrão: "R$ 4104 de economia em encargos para a empresa *" e "R$ 950 de benefício por colaborador". O asterisco diz "Pra empresas vinculadas ao PAT".
- A conta implícita é 4.104 ÷ (950 × 10) = **43,2% de "economia em encargos"**. A página não explica de onde vem essa taxa. [FATO no cálculo; a origem da premissa fica A VERIFICAR]
- O número aparece sem separador de milhar ("R$ 4104").
- A calculadora só cobre VA/VR. Nenhum dos outros 7 saldos aparece nela.

**Formulários**
- No hero, e-mail e WhatsApp usam `type="search"`, e não `email`/`tel`. Isso tira o teclado certo no celular, o autocompletar e a validação nativa.
- No painel lateral, o botão "Continuar" indica que há mais etapas. Quantas e quais, não observei.
- O consentimento ("aceita receber comunicações do iFood por e-mail e WhatsApp") vem embutido no envio, sem opção separada.
- Os links "Privacidade" e "Condições" ao lado do form levam às políticas **do Google** (reCAPTCHA), e não às do iFood.

**Preço**
- O único preço em R$ no site é o do **Colab+**: "a partir de R$16,90/mês por colaborador", com mínimo de 10 colaboradores.
- Para os saldos, o site só fala de ausência de tarifa: "zero taxa de adesão / administração / emissão / envio".

**FAQ da home:** 4 perguntas (taxas, aceitação, PAT e Clube iFood). Nenhuma fala de custo total, de como combinar saldos ou de porte de empresa.

### 1.3 O que fica sem resposta para o RH [HIPÓTESE, a validar no teste]

| Pergunta provável do RH | Onde o site responde | Status |
|---|---|---|
| "Quanto isso vai custar por mês para a minha empresa?" | Só "taxa zero" e a calculadora de VA/VR | Parcial (só VA/VR) |
| "Quais saldos faz sentido dar para um time como o meu?" | Lista de 9 saldos, sem recomendação | Sem resposta |
| "Quanto colocar em cada saldo?" | Não há referência | Sem resposta |
| "O que o colaborador recebe no total?" | Calculadora de VA/VR ("benefício por colaborador") | Parcial |
| "Minha empresa ganha o incentivo do PAT?" | "Pra empresas vinculadas ao PAT", sem critério | Sem resposta |
| "Posso mover saldo entre categorias?" | Não encontrado | Sem resposta |
| "Isso serve para o meu porte (20 vs. 2.000 pessoas)?" | Não há segmentação por porte | Sem resposta |
| "O que acontece depois que eu mandar meus dados?" | Não informado | Sem resposta |

> **Insight central [FATO + HIPÓTESE]:** o iFood **já tem duas calculadoras**. O problema não é a falta de simulador. É que o valor está **fragmentado** (uma calculadora cobre só VA/VR e fica numa página de produto), **escondido** (o Economizômetro mora no menu "Conteúdos") e **com cadastro antes do valor** (são 7 campos antes de ver o resultado). Isso deixa o case mais honesto e mais forte: a proposta não é "inventar um simulador". É **consolidar, mostrar o valor antes e qualificar depois**.

### 1.4 Mobile (prints do André, iPhone/Safari, 03/12/2026) [FATO]

| Tela | O que se vê | Leitura |
|---|---|---|
| Home, 1ª dobra | Foto de campanha ("Chief Obvious Officer") ocupa a tela inteira. O título só aparece depois de rolar, e o formulário fica na 2ª tela. | O RH não vê proposta nem ação na primeira tela. A campanha de marca compete com a tarefa. |
| Home, CTA fixo | Botão flutuante "🛒 Quero saber mais" sempre visível. | Padrão bom, porque o contato está sempre a um toque. Mas o **ícone de carrinho** sugere compra de e-commerce numa venda B2B por contato (H2). |
| Página VA/VR, calculadora | Campo "Número de funcionários" + 2 sliders com balão de valor. Resultado "R$ 4104" sem separador de milhar. | Funciona no toque. Os sliders de R$ 0 a 1.000 com passo 10 são imprecisos no dedo e não têm campo para digitar o valor. |
| Página VA/VR, barra fixa | A barra "🛒 Contrate \| Ajuda" fica **por cima do botão preto de contratar** no fim do card de resultado. | Conflito de CTAs no momento de maior intenção (H8, H5). |
| Menu | 7 itens simples (Produtos, Conteúdos, Colab+, Indique e Ganhe, Revenda, Ajuda). | Limpo no 1º nível. A calculadora não aparece no menu. |

### 1.5 Padrões observados nos concorrentes (mobile) [FATO, prints do André]

| Padrão | Quem usa | Vale para o simulador? |
|---|---|---|
| **CTA fixo com rótulo de conversa** | Flash: barra verde inferior "Fale com um especialista" (WhatsApp) + bolha de chat. iFood: "Quero saber mais". Pluxee: "Compre agora" + "Peça uma proposta" no menu, e botão de WhatsApp flutuante. | **Sim.** CTA fixo que muda de rótulo conforme o estágio. Antes do simulador: "Montar meu benefício". Depois do resultado: "Receber essa proposta". |
| **Assistente virtual que acompanha** | Caju: "Juca" abre um aviso, "Conte pra gente o que você está buscando, assim podemos te direcionar melhor". | **Explorar na Etapa 3** (conceito "quiz guiado / conversa"). Risco visto no print: o aviso **cobre os campos do formulário**. |
| **Barra promocional fixa no topo** | Caju: barra laranja "Premiações + Multibenefícios com cartão custo zero e taxa zero. Contrate agora!" | Neutro. Ocupa cerca de 10% da tela o tempo todo. |
| **Segmentação por porte** | Caju: abas "Pequenas e médias empresas / Grandes empresas" nos planos. Pluxee: menu "Soluções para MEIs, Microempresas, PMEs e Corporate". | **Sim.** O porte é a 1ª pergunta do simulador. |
| **Explicar o tipo de saldo** | Flash: "Escolha entre saldos exclusivos ou flexíveis…". Pluxee: "Até 7 carteiras… com transferência de saldo". | **Sim.** Microexplicação dentro do simulador. |
| **Plano montado só após o contato** | Caju: "Preencha o formulário para montar o plano ideal de benefícios para a sua empresa". Formulário com Nome, E-mail, Telefone, Cargo, Empresa, Nº de colaboradores + "Como a Caju pode ajudar o seu time?" (3 opções, a 1ª já marcada). São **6 campos + 1 pergunta**. | É o contraponto do case: valor antes, dados depois. |
| **Preço "sob consulta"** | Caju: Essencial "R$ 0,00/colaborador*". "Essencial + Saúde e Bem-Estar" e módulos "Sob consulta / Fale com vendas". | Reforça que preço transparente é raro no setor. |
| **Prova social em número** | Caju: "+29% aumento de eficiência de tempo nas tarefas operacionais" (em outra página: "até 30%"). Flash: "+50 mil empresas" (na home: "+60 mil"). | Não copiar. Números inconsistentes entre páginas minam a confiança. No nosso conceito não entra nenhum número sem fonte. |
| **Mistura de públicos** | Pluxee: a página de estabelecimentos ("Aumente suas vendas aceitando Pluxee") e o menu de empresas convivem no mesmo fluxo. | Lição: o simulador fala só com o RH. |

**Impressão qualitativa do André** [HIPÓTESE, percepção de 1 avaliador]: Caju e Flash parecem as mais organizadas e com o melhor responsivo. A Caju tem animações e cores mais atrativas. Isso entra como referência de tom na Etapa 4, não como evidência.

---

## 2. Análise heurística (Nielsen)

Escala de severidade (Nielsen): 0 = não é problema · 1 = cosmético · 2 = menor · 3 = maior (prioridade alta) · 4 = catástrofe (corrigir antes de lançar).
As severidades são **meu julgamento como avaliador único** [HIPÓTESE]. O ideal são 3 a 5 avaliadores. No case, apresente como "avaliação preliminar".

| # | Heurística | Achado (com evidência) | Sev. |
|---|---|---|---|
| H1 | Visibilidade do status | No Economizômetro, o RH não sabe o que vai receber antes de preencher 7 campos ("desbloquear seu resultado"). No form lateral, "Continuar" não diz quantas etapas faltam. | 3 |
| H2 | Correspondência com o mundo real | "Multisaldos", "saldo Livre" e "Comer no iFood" estão em linguagem de produto. O RH pensa em "quanto custa" e "o que dar para o time". "Economia em encargos" aparece sem explicar que é encargo trabalhista sobre o valor. | 2 |
| H3 | Controle e liberdade | O Economizômetro abre em outro domínio, sem caminho claro de volta. A calculadora de VA/VR não oferece "comparar cenários" nem "voltar ao padrão". | 2 |
| H4 | Consistência e padrões | 7 rótulos diferentes para a mesma ação de contato. "Calculadora" aparece com 2 nomes e 2 comportamentos (aberta vs. com cadastro antes). | 2 |
| H5 | Prevenção de erros | E-mail e WhatsApp com `type="search"` (sem validação nativa nem teclado adequado). O nº de funcionários tem passo 5 (digitar 12 vira valor inválido ou exige ajuste). | 3 |
| H6 | Reconhecer em vez de lembrar | Para montar um pacote, o RH precisa memorizar 9 saldos em cards e abrir cada "Saiba mais" separadamente. Não há visão consolidada. | 3 |
| H7 | Flexibilidade e eficiência | Não há atalho por porte ("tenho 50 pessoas") nem pacote sugerido. O PME e a grande empresa fazem o mesmo caminho. | 2 |
| H8 | Estética e design minimalista | Home com 118 clicáveis. O menu "Conteúdos" mistura artigos, ferramentas, eventos e e-books (cerca de 17 itens). A calculadora fica a cerca de 60% da página de produto. | 2 |
| H9 | Ajudar a reconhecer e corrigir erros | Não avaliado: não enviei formulários. [A VERIFICAR com valores inválidos, sem enviar] | – |
| H10 | Ajuda e documentação | O FAQ da home não cobre custo, combinação, PAT por regime tributário nem porte. A premissa de 43,2% não tem explicação. | 3 |

**Achados específicos do mobile**

| # | Heurística | Achado | Sev. |
|---|---|---|---|
| M1 | H8 Estética / H1 Visibilidade | A 1ª tela é só foto de campanha. Proposta e formulário ficam abaixo da dobra. | 3 |
| M2 | H8 / H5 Prevenção de erros | A barra fixa "Contrate \| Ajuda" cobre o botão de contratar do card de resultado. | 3 |
| M3 | H2 Mundo real | Ícone de carrinho num CTA de "saber mais", numa venda B2B por contato. | 1 |
| M4 | H7 Eficiência | Sliders de R$ 0 a 1.000 sem campo para digitar o valor. Acertar R$ 37,50 no dedo é difícil. | 2 |

**Achado de acessibilidade (encontrado na Etapa 4)** [FATO, 03/12/2026]: os títulos de grupo do menu ("Produtos", "Benefícios", "Artigos"…, 16 px) e os links do rodapé ("Dúvidas Frequentes", "Acesse a plataforma de gestão"…, 14 px) usam `#7A7A7A` sobre branco, com **contraste de 4,29:1**. Fica abaixo dos 4,5:1 do WCAG 2.1 AA (critério 1.4.3). Severidade 2.

**Top 3 para o case:** H6 (sem visão consolidada), H1/H10 (valor escondido e sem explicação) e H5 (formulário frágil).

---

## 3. Benchmark

| | **iFood Benefícios** | **Caju** | **Flash** | **Swile** | **Pluxee** |
|---|---|---|---|---|---|
| Valor (headline) | "A escolha óbvia para alimentar os colaboradores" [FATO] | "Sua experiência é nosso benefício"; foco em plataforma e NPS [FATO-resumo] | "Uma gestão do trabalho mais leve e inteligente" [FATO-resumo] | "Cartão multibenefício para empresas em um só lugar" [FATO-resumo] | "O cartão de benefícios com emissão TAXA ZERO" [FATO-resumo] |
| Preço público | Taxa zero nos saldos. Colab+ "a partir de R$16,90/mês por colaborador" [FATO] | **Página /planos**: Essencial "R$ 0,00/colaborador*"; demais "sob consulta" [FATO-resumo] | **Página /planos**: "começando com tarifa ZERO"; sem valores [FATO-resumo] | "Sem taxas"; sem valores [FATO-resumo] | Sem valores. "Taxa zero na emissão" [FATO-resumo] |
| Combinação de saldos | 9 saldos em cards, cada um com página própria | "10 categorias em um único cartão"; transferência entre categorias se o RH habilitar [FATO-resumo] | Explica **saldo exclusivo vs. flexível** ("caixinhas") [FATO-resumo] | "Até 8 categorias"; "a empresa define categorias e valores" [FATO-resumo] | "Até 7 carteiras"; regra explícita de transferência (proibida entre VA/VR no PAT) [FATO-resumo] |
| Simulador | Calculadora VA/VR (aberta, só 2 saldos) + Economizômetro (com cadastro antes) [FATO] | Não há simulador aberto. O plano é "montado" **depois** do formulário: "Preencha o formulário para montar o plano ideal" [FATO, print] | "Simular" em /planos: 3 perguntas (porte em vidas: 0–300 / 300–1.000 / 1.000–3.000 / +3.000; tipo de gestão; outros produtos). Recomenda um **pacote**, sem valores, e não pede contato antes [FATO, estrutura da página] | Não encontrado | **Sim, aberto** [FATO, testado com 10 × R$ 500 fictícios]. Mostra "Total de créditos por Mês R$ 5.000,00 · Taxa Administrativa R$ 0,00 · frete, emissão e disponibilização R$ 0,00". Depois: "Solicitar uma proposta" / "Enviar por email". Não recomenda nada e não mostra valor por pessoa |
| Formulário | Hero: 2 campos + etapas extras. Economizômetro: 7 campos | 6 campos (Nome, E-mail, Telefone, Cargo, Empresa, Nº de colaboradores) + "Como a Caju pode ajudar?" com 3 opções, 1ª já marcada [FATO, print] | Form na página, "Etapa 1 de 1" + WhatsApp do vendedor | Contratação self-service "em 5 passos" com CNPJ | Form + telefone + WhatsApp |
| Segmentação por porte | Não | **Sim**: Pequenas / Médias / Grandes, com planos por aba | Página para pequenas empresas; simulador por faixas de vidas (0–300 até +3.000) [FATO-resumo] | Não | **Sim**: MEI, Pequena, Média, Corporate, Startups |

**Leituras para o case [HIPÓTESE]:**
1. **Ninguém junta as três coisas**: porte → combinação de saldos → custo e valor para o colaborador, com resultado aberto e lead depois. A Pluxee calcula custo por carteira, mas não recomenda nada. A Flash recomenda um plano, mas não calcula valores. Esse é o espaço do conceito.
2. "Taxa zero" virou **paridade de mercado**: todos dizem. Não serve mais como diferencial no topo da página. O diferencial possível do iFood é o **ecossistema** (Clube iFood, cupons), que hoje fica escondido atrás do cadastro no Economizômetro.
3. A Caju e a Pluxee usam **porte como primeira pergunta**. Isso reforça porte como entrada do simulador.
4. A regra de transferência de saldo é explicada pela Pluxee e pela Caju, e não pelo iFood. É conteúdo que o simulador precisa ter.
5. **A calculadora aberta não é exclusiva do iFood** (checado em 03/12/2026). A Pluxee tem um configurador de custo aberto e mais completo, com 7 carteiras e o detalhe de todas as tarifas. A Flash tem um recomendador de pacote aberto. Só a Caju exige contato para montar o plano. **O diferencial do conceito não é "ter calculadora". É recomendar uma combinação a partir do porte e das prioridades e mostrar ao mesmo tempo custo e valor por pessoa.** A Pluxee é a referência a superar na seção 6 (Explorações).
6. **A Pluxee valida a ordem "valor → lead":** os CTAs aparecem só depois do resultado ("Solicitar uma proposta", "Enviar por email"). "Enviar por email" é uma ponte de baixo compromisso, porque o RH pode levar o número para a diretoria. Vale considerar no nosso conceito.

---

## 4. Fatos de regra e preço que o simulador pode usar

| Fato | Fonte | Status |
|---|---|---|
| Empresa no PAT pode deduzir do lucro tributável "o dobro das despesas" com o programa | Lei 14.442/2022 (altera a Lei 6.321/1976), planalto.gov.br | [FATO] |
| É vedado ao fornecedor e ao empregador exigir ou receber deságio ou descontos sobre o valor contratado | Lei 14.442/2022 | [FATO] |
| Interoperabilidade e portabilidade gratuita, a partir de 1º/05/2023 | Lei 14.442/2022 | [FATO] |
| Teto de 3,6% de taxa (MDR) e repasse em até 15 dias | Artigo do iFood (11/02/2026) e Decreto 10.854/2021 em redação atualizada | [FATO-resumo]. Confirmar no planalto.gov.br e no Decreto 12.712/2025, que não consegui ler |
| PAT: proibido pagar em dinheiro; mesmo valor para todos os trabalhadores | Decreto 10.854/2021, arts. 172 e 178 | [FATO-resumo] |
| Incentivo de IR só vale para empresas no **lucro real** e tem limite de 4% do IR devido | Conhecimento de mercado (a Pluxee cita "até 4% no IR") | **[A VERIFICAR]**: não achei o texto legal na leitura |
| "Economia em encargos" de 43,2% | Calculadora do iFood (premissa sem explicação) | **[A VERIFICAR]**: não usar como fato |
| Valores de mercado de VR/VA (médias) | Nenhuma fonte pública lida | Usar **valores fictícios marcados** |

**Regra para o protótipo:** o simulador mostra **custo do benefício = soma dos valores escolhidos × pessoas** (é aritmética, não precisa de fonte) e **taxa de contratação R$ 0**, com fonte no site oficial. Qualquer "economia fiscal" entra como texto explicativo com link para a lei, **sem número calculado**, até a gente confirmar as premissas. Os valores de referência por saldo levam o rótulo "valor ilustrativo".

---

## 5. Métrica base do "antes"

### Tarefa (igual nos dois sites)
> "Você é do RH de uma empresa com **80 colaboradores**. A diretoria quer dar **refeição e mobilidade** para o time. Descubra **(1) quanto a empresa vai gastar por mês** e **(2) quanto cada pessoa vai receber**. Quando sentir que tem informação suficiente para pedir uma proposta, **chegue até o formulário de contato e pare (não envie nada)**."

- No site atual, o participante **não deve enviar** o formulário. É um site real e os dados iriam para o iFood. No protótipo, o form não envia nada.
- Limite de 6 minutos. Se o tempo acabar, a tarefa conta como "falha por tempo".
- O 80 é escolhido de propósito: não é múltiplo de 5 e testa o passo do input numérico.

### O que medir

| Métrica | Definição operacional | Como coletar |
|---|---|---|
| **Sucesso** | Completo = diz o custo mensal **e** o valor por pessoa para os 2 saldos, e chega ao form. Parcial = só um dos dois, ou só VA/VR. Falha = nenhum dos dois, ou tempo esgotado. | Observação + resposta verbal |
| **Tempo até a resposta de custo** | Do primeiro frame até o participante dizer o custo mensal | Gravação de tela |
| **Tempo até o formulário** | Até o primeiro foco num campo do form de contato | Gravação |
| **Passos** | Contar **cliques + campos ou controles alterados + trocas de página**. Scroll **não** conta como passo, mas é registrado à parte (nº de inversões de direção, como sinal de busca) | Gravação, contada por você |
| **Facilidade (SEQ)** | "No geral, quão fácil ou difícil foi esta tarefa?" 1 = muito difícil, 7 = muito fácil | Pergunta logo após a tarefa |
| **Perguntas sem resposta** | Quantas dúvidas o participante verbaliza e não resolve ("mas e o PAT?") | Think-aloud + anotação |
| Confiança (opcional) | "Quão confiante você está no número que encontrou?" (1–7) | Após a SEQ |

**Previsão do caminho ótimo hoje [HIPÓTESE, para comparar depois]:** a pergunta pede mobilidade, e a calculadora atual só cobre VA/VR. Por isso a expectativa é **sucesso parcial ou falha** na parte de custo, mesmo com participantes experientes. Se isso se confirmar, é o achado mais forte do "antes". Se não se confirmar, também é dado e entra no case como está.

---

## Onde este material entra no case

| Material | Seção do case |
|---|---|
| Fluxo atual (caminhos A, B e C) e o que fica sem resposta | **1. O desafio** + **4. Comparação antes × depois** (lado "antes") |
| Insight "valor fragmentado, escondido e com cadastro antes" | **1. O desafio** (frase de abertura) |
| Heurísticas de Nielsen | **1. O desafio** (evidência) + **5. Detalhe em cada etapa** (cada decisão de design cita a heurística que resolve) |
| Benchmark | **6. Explorações** (contexto das alternativas) + **2. A solução** (por que o conceito ocupa um espaço vazio) |
| Fatos de regra e preço | **5. Detalhe em cada etapa** (decisão de conteúdo: o que entra como número e o que entra como explicação) |
| Métrica base | **7. Resultado** + **3. Menos esforço até…** (o "esforço" é medido em passos e tempo) |

## Status
- ✅ Mobile checado (prints de 03/12/2026, seções 1.4 e 1.5).
- ✅ Formulário da Caju contado.
- ✅ **Decisão:** a parte fiscal do PAT fica só como texto com link para a lei, sem número calculado.
- ✅ Diagnóstico aprovado pelo André.
- ✅ Pluxee testada: o resultado aparece **sem** pedir contato. O case **não** pode dizer "o único com calculadora".
- ✅ Flash: o "Simular" recomenda pacote, sem valores e sem pedir contato.
- ✅ Caju: sem simulador na home nem em /planos.
- 📸 Sugestão: tire um print do resultado da Pluxee no seu celular para a seção 6.
- 📁 Guardar os prints do mobile na pasta do case. Eles entram nas seções 1 (O desafio) e 6 (Explorações/benchmark).

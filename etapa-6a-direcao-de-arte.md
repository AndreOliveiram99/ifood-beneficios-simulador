# Etapa 6a · Direção de arte e imagens

> **Fase:** Develop → UI (design visual). **Método:** qualitativo (benchmark visual + percepção do designer).
> **Evidência:** seu feedback sobre o benchmark (n = 1, percepção): Caju e Flash têm responsivo bem resolvido; Caju tem cores e animações mais atrativas; a tarja fixa de CTA no mobile funciona bem.
> **Status da evidência:** "o visual novo é mais atrativo e vende mais" é **HIPÓTESE**. Ela vira dado só com o teste de preferência proposto na seção 9.
> **Alimenta o case:** seção 6 (Explorações), seção 5 (Detalhe: decisões visuais) e o bloco "como a IA foi usada".

---

## 1. Ideia central

**"O benefício na vida real, o custo em letras grandes."**

O site vende para o RH, mas o RH compra pensando no time. Por isso a página alterna dois registros:

| Registro | O que mostra | Como aparece |
|---|---|---|
| **Vida real** | Pessoas usando o benefício: almoço, mercado, ônibus, home office | Fotos grandes, sangrando na tela, luz natural |
| **Número** | Quanto custa e quanto cada pessoa recebe | Tipografia condensada enorme sobre blocos de cor da marca |

A foto gera desejo. O número gera confiança. O simulador liga os dois: cada saldo ligado mostra a cena e soma o valor.

---

## 2. Vícios de IA a eliminar (checklist para o Figma e o código)

| Vício | Onde está hoje na base | Substituir por |
|---|---|---|
| Etiqueta pequena em maiúsculas acima do título | Hero ("Simulador de benefícios") | Kicker integrado ao título, ou nenhum |
| Grade de cards iguais, mesmo canto, mesma sombra | Saldos, Por que, Como funciona | Layout editorial: um item grande + menores, tamanhos diferentes, foto em parte deles |
| Tudo centralizado, 3 colunas simétricas | Por que, Como funciona | Grade assimétrica (7/5, 8/4), alinhamento à esquerda |
| Fonte genérica (Inter) | Texto todo | Ver seção 4 |
| Fundo neutro com detalhes coloridos | Página toda | Blocos inteiros de cor da marca alternando com cream |
| Lista com ✓ e ícones de emoji | Fatos do hero, cards | Números e fatos em tipografia, sem ícone decorativo |
| Borda grossa colorida de um lado | Notas (já corrigido) | Fundo tonal |
| Gradiente roxo/azul, bolhas desfocadas, 3D brilhante | Não tem; não deixar entrar | Cor chapada da marca + fotografia |
| Ilustração genérica de pessoas (estilo "Corporate Memphis") | Não tem; não deixar entrar | Fotografia |
| Texto repetido ("Valor ilustrativo" em toda linha) | Configurador | Manter o selo por linha (regra de honestidade), mas menor e no mesmo lugar; ver seção 8 |

Regra de bolso: se um bloco parece que serviria para qualquer SaaS, ele precisa de uma foto, um número ou um recorte de layout que só faça sentido aqui.

---

## 3. Cor: como usar a paleta da marca (já medida na Etapa 4)

| Papel | Cor | Uso | Proporção aproximada |
|---|---|---|---|
| Fundo de destaque | Vinho #69022D | Hero, bloco do número, CTA final | 30% |
| Ação | Magenta escuro #B5004C | Botões primários (6,84:1 com branco) | 5% |
| Acento vivo | Magenta #DA0565 | Destaques gráficos grandes, nunca texto pequeno | 5% |
| Respiro | Cream #FDF8F1 | Fundo das seções de conteúdo | 50% |
| Acento de contraste | Mint #91F5CD | Números e foco sobre vinho | 5% |
| Vermelho #EB0033 | Só logo/marca | 0% no layout | — |

Nas fotos: luz quente e natural, com objetos de cena em vinho ou magenta (uma caneca, uma sacola, uma jaqueta), sem filtrar a foto inteira de rosa.

---

## 4. Tipografia (decidir no Figma)

As fontes da marca (ObviousFood, iFood RC Textos) são proprietárias. Proposta de substitutas gratuitas (Google Fonts), em ordem de preferência:

| Uso | Opção 1 | Opção 2 | Por quê |
|---|---|---|---|
| Display (títulos, números) | **Big Shoulders Display** Black | Barlow Condensed ExtraBold (atual) | Condensada, pesada, com personalidade de cartaz; números grandes cabem no mobile |
| Texto | **Hanken Grotesk** | Figtree | Legível, menos onipresente que Inter, números tabulares |

Teste no Figma: o número "R$ 48.000" em 120 px desktop / 64 px mobile, e um parágrafo de 3 linhas. Escolha a que segura melhor os dois.

---

## 5. Layout e composição

- **Hero:** foto sangrando à direita (ou de fundo no mobile, recortada em cima), bloco vinho à esquerda com o título e o campo de pessoas. O cartão aparece na mão da pessoa da foto.
- **Seção do número:** quando o resumo aparece, o custo mensal ocupa a largura da coluna em display.
- **Saldos:** layout editorial em mosaico; os 6 saldos ligados às prioridades ganham foto; os outros 4 ficam em lista tipográfica.
- **Ritmo:** alternar cream e vinho a cada 1–2 seções; nunca duas seções seguidas com a mesma grade.
- **Mobile:** tarja fixa de resumo + CTA (você gostou disso na Caju), foto em 4:5 no topo das seções de saldo.

---

## 6. Elenco e direção de fotografia

**Elenco fixo** (as mesmas pessoas reaparecem, como uma campanha real):

| Personagem | Descrição para o prompt | Aparece em |
|---|---|---|
| **Ana** | Brazilian woman, early 30s, curly dark hair, warm brown skin, casual office clothes | Hero, refeição, home office |
| **Rafael** | Brazilian man, late 20s, short black hair, light brown skin, denim jacket | Mobilidade, mercado |
| **Dona Célia** | Brazilian woman, late 50s, grey short hair, glasses, cardigan | Saúde, aprender |
| **Time** | Grupo diverso de 4–5 pessoas, 20 a 50 anos | CTA final |

**Direção comum a todas as fotos:**
- Brasil reconhecível: restaurante por quilo, feira, padaria, ônibus urbano, apartamento brasileiro. Nada de café nova-iorquino.
- Luz natural, fim de manhã ou fim de tarde, sombras suaves.
- Momento espontâneo, olhando para o que faz, não para a câmera (exceto o hero).
- Lente 35–50 mm, profundidade de campo rasa, grão leve de filme.
- Espaço vazio planejado para texto (indicado em cada prompt).
- **Proibido:** logo do iFood ou de qualquer marca, texto legível em placas, cartão com marca real, uniforme e mochila de entregador vermelhos (lembram o iFood oficial).

**O cartão conceitual:** cartão liso vinho, cantos arredondados, sem logo e sem texto. Se você quiser a marca, aplique no Figma por cima, com a etiqueta "Conceito".

---

## 7. Lista de imagens e prompts

**Como usar:**
- **Midjourney:** gere primeiro o hero (H1). Use a imagem aprovada como referência de estilo (`--sref <URL>`) em todas as outras, para a série ficar coerente. Para repetir a mesma pessoa, use a referência de personagem da sua versão (`--cref`/`--oref`, conforme a versão [A VERIFICAR]).
- **Nano Banana (Gemini):** use para **editar** o que o Midjourney gerou: colocar o cartão na mão, trocar a cor de um objeto, apagar texto de placa, estender o quadro para outra proporção, manter a mesma pessoa em cenas novas.
- Prompts em inglês, que dão resultado mais estável nas duas ferramentas.

**Sufixo padrão do Midjourney** (adicione ao fim de cada prompt):
```
--style raw --no text, logo, watermark, signage, brand, letters --ar <proporção>
```

### H1 · Hero (desktop 3:2, mobile 4:5)
**Midjourney**
```
Candid photo of a Brazilian woman in her early 30s with curly dark hair and warm brown skin, smiling while paying at the counter of a busy self-service "por quilo" restaurant in São Paulo at lunchtime, holding a plain deep wine-colored payment card with no logo, plate of rice, beans and salad on the tray, natural window light, shallow depth of field, 35mm, subtle film grain, warm cream tones, empty soft-focus space on the left third for headline --style raw --no text, logo, watermark, signage, brand, letters --ar 3:2
```
**Nano Banana (ajuste)**
```
Keep the same woman, pose and lighting. Make the card in her hand a plain matte deep wine color (#69022D) with rounded corners, no logo and no text. Remove any readable text from the background.
```
Repetir o pedido de extensão para 4:5 (mobile): "Extend this image to a 4:5 vertical frame, adding more of the restaurant above her, keeping everything else identical."

### P1 · Comer bem no dia a dia (4:5)
```
Candid photo of a Brazilian man in his late 20s with short black hair and a denim jacket choosing fresh fruit at an open-air street market (feira) in Brazil, morning sunlight, colorful fruit stalls, reusable wine-colored tote bag on his shoulder, shallow depth of field, 50mm, subtle film grain, warm natural tones, negative space at the top --style raw --no text, logo, watermark, signage, brand, letters --ar 4:5
```

### P2 · Ir e voltar do trabalho (4:5)
```
Candid photo of a Brazilian man in his late 20s with short black hair and a denim jacket looking out the window of a city bus in Brazil at golden hour, earphones on, calm expression, warm light on his face, urban blurred background, 35mm, subtle film grain, negative space on the right --style raw --no text, logo, watermark, signage, brand, letters --ar 4:5
```

### P3 · Cuidar da saúde (4:5)
```
Candid photo of a Brazilian woman in her late 50s with short grey hair and glasses, laughing during a stretching class in a bright neighborhood gym in Brazil, other people softly blurred behind her, morning light through large windows, 50mm, subtle film grain, warm natural tones, negative space at the top --style raw --no text, logo, watermark, signage, brand, letters --ar 4:5
```

### P4 · Trabalhar de casa (4:5)
```
Candid photo of a Brazilian woman in her early 30s with curly dark hair working on a laptop at a small wooden table by the window in a typical Brazilian apartment, plants, a wine-colored mug, late afternoon light, relaxed focused expression, 35mm, subtle film grain, warm cream tones, negative space on the left --style raw --no text, logo, watermark, signage, brand, letters --ar 4:5
```

### P5 · Aprender e crescer (4:5)
```
Candid photo of a Brazilian woman in her late 50s with short grey hair and glasses reading in a cozy independent bookstore in Brazil, holding an open book, wooden shelves softly blurred, warm afternoon light, 50mm, subtle film grain, negative space at the top --style raw --no text, logo, watermark, signage, brand, letters --ar 4:5
```

### P6 · Liberdade para escolher (4:5)
```
Candid photo of a young Brazilian person in their 20s with braided hair at a neighborhood bakery counter (padaria) in Brazil, pointing at pastries in the glass display, cheerful, morning light, 35mm, subtle film grain, warm tones, negative space on the right --style raw --no text, logo, watermark, signage, brand, letters --ar 4:5
```

### PAT · Seção explicativa (16:9, discreta)
```
Overhead photo of a simple Brazilian lunch plate (rice, beans, grilled chicken, salad) on a wooden table next to a closed notebook and a pen, soft natural light, calm and organized composition, muted warm tones, large empty space on the right --style raw --no text, logo, watermark, signage, brand, letters --ar 16:9
```

### CTA · Final (21:9 desktop, 4:5 mobile)
```
Candid photo of a diverse group of five Brazilian coworkers aged 20 to 50 sharing lunch at a long table in a bright casual restaurant, laughing mid-conversation, natural light, shallow depth of field, 35mm, subtle film grain, warm tones, deep wine-colored wall in the background --style raw --no text, logo, watermark, signage, brand, letters --ar 21:9
```

### Objeto · Cartão conceitual (1:1, fundo recortável)
```
Studio product photo of a plain matte deep wine-colored payment card with rounded corners, no logo, no text, no chip, floating at a slight angle, soft shadow, seamless cream background, high detail --style raw --no text, logo, watermark, letters --ar 1:1
```

---

## 8. Curadoria (antes de levar para o Figma)

Descarte a imagem se tiver:
- mãos ou dedos deformados, dentes estranhos, olhos desalinhados;
- texto, letras falsas ou logos em placas, embalagens e roupas;
- cenário que não parece Brasil (tomadas, placas, comida, arquitetura);
- cartão com marca, chip estranho ou número;
- pele "plastificada" ou luz de estúdio artificial demais;
- a mesma pessoa com rosto diferente entre cenas da série.

Guarde 2 a 3 finalistas por imagem para mostrar na seção 6 do case (Explorações).

---

## 8b. Referência de nível visual: serasa-conceito.vercel.app (analisada em 03/12/2026)

Conceito não oficial de outro designer. Usamos **princípios**, sem copiar layout, texto ou peças.

| O que eleva o nível | Como aparece lá | Como entra aqui |
|---|---|---|
| Cor da marca em tela cheia + foto recortada de pessoa | Hero magenta, pessoa segurando o celular, palavra destacada em amarelo | Hero vinho/magenta, pessoa com o cartão conceitual, número em mint |
| Supergráfico | Marca gigante cortada na base do hero | Valor "R$" ou "por pessoa" gigante cortado, ligado ao simulador |
| Objetos de produto renderizados | Cartão 3D, moedas e calculadora 3D, telas do app | Cartão conceitual 3D que reage aos saldos, celular com o simulador |
| Chips de interface flutuando sobre fotos | "Score 812", "86%" | "+ R$ 600 Refeição", "Taxa R$ 0" sobre as fotos dos saldos |
| Layout bento e carrossel horizontal | Bloco com acordeão + cartão; cards escuros com foto e contador "01" | Bento de saldos; carrossel das 6 prioridades com foto |
| Cena presa durante o scroll | Cartão gira enquanto a seção fica fixa | O número do custo fica fixo e monta conforme os saldos entram |
| Tipografia arredondada e pesada | Grotesca geométrica, títulos curtos em 3 linhas | Trocar a condensada por uma geométrica arredondada (decidir no Figma) |
| Mesmo stack técnico | GSAP + ScrollTrigger + Lenis, site estático | **Igual ao nosso.** A diferença é de arte e coreografia, não de tecnologia |

## 9. Como validar "atrativo" (aprovado e somado à Etapa 5 em 03/12/2026)

Roteiro completo na [Etapa 5, seção 3.2b](etapa-5-teste-comparativo.md); respostas na aba **Preferência** da planilha. Resumo da proposta original:

Somar ao teste da Etapa 5, antes das tarefas:
- **Teste de 5 segundos** com o hero atual do site e o hero novo (ordem alternada): "O que esse site oferece?" e "Quanto essa página te passa confiança, de 1 a 7?".
- **Preferência:** mostrar os dois lado a lado: "Qual você mostraria para a diretoria? Por quê?".

Custo: cerca de 2 minutos por participante. Resultado no case: "X de 5 preferiram…", com o porquê em citação curta. Sem isso, "mais atrativo" fica como hipótese no case.

---

## 10. Exportação e implementação

| Item | Padrão |
|---|---|
| Nome do arquivo | `h1-hero-desktop.jpg`, `p3-saude-mobile.jpg` |
| Desktop | 2400 px de largura (2x de 1200) |
| Mobile | 1000 px de largura (2x de ~500) |
| Formato que eu gero no site | AVIF + WebP + JPG de reserva, com `<picture>` e `srcset` |
| Peso alvo | hero ≤ 250 KB, demais ≤ 150 KB |
| Texto alternativo | Descreve a cena, não "imagem de pessoa" (eu escrevo) |
| Divulgação | Rodapé e case: "Imagens geradas com IA (Midjourney e Gemini) para este projeto conceitual." |

Licença: verifique se o seu plano do Midjourney permite uso comercial, se o site for apresentado como produto vendável.

---

### Onde colocar as imagens no site (v2, já pronto para recebê-las)

Salve cada imagem em `site/img/` com **exatamente** este nome. A foto aparece sozinha; enquanto não existir, o site mostra um marcador com o nome do arquivo.

| Arquivo | Imagem | Onde aparece |
|---|---|---|
| `h1-hero.jpg` | H1 · Hero | Hero, cena do custo (Refeição), bento (Refeição) |
| `p1-comer.jpg` | P1 · Comer bem | Prioridades, cena do custo (Alimentação), bento |
| `p2-ir.jpg` | P2 · Ir e voltar | Prioridades, cena do custo (Mobilidade), bento |
| `p3-saude.jpg` | P3 · Saúde | Prioridades, bento |
| `p4-casa.jpg` | P4 · Home office | Prioridades, bento |
| `p5-aprender.jpg` | P5 · Aprender | Prioridades, bento (Educação) |
| `p6-liberdade.jpg` | P6 · Liberdade | Prioridades, bento (Livre) |
| `pat.jpg` | PAT | Seção PAT |
| `cta-time.jpg` | CTA · Time | CTA final (tela cheia) |

O cartão conceitual já está feito em CSS (3D, reage ao mouse e ao total). O prompt do cartão vira opcional, só se você quiser uma versão fotográfica.

## 11. Roteiro do Figma (o que eu preciso de volta)

1. Escolha da fonte (seção 4) aplicada nos estilos de texto.
2. **Hero** desktop e mobile, com H1 e o campo de pessoas.
3. **Configurador com resumo** desktop e mobile (incluindo a tarja fixa), com o número em display.
4. Um trecho da **seção Saldos** no layout em mosaico.
5. Exporte os PNGs de tela + as imagens finais separadas (seção 10).

Com isso eu reconstruo a base e levo o movimento para o código: foto entrando com leve zoom de 1,05 para 1, número contando ao mudar, troca de cena quando um saldo é ligado.

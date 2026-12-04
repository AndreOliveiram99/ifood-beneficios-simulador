# Simulador de benefícios · iFood Benefícios (projeto conceitual)

> **Projeto conceitual de portfólio. Não é uma página oficial do iFood Benefícios**, não é afiliado ao iFood e não coleta nem envia dados. iFood e iFood Benefícios são marcas de seus respectivos donos.

Case de Product Design de **André Carvalho**: um simulador "monte o benefício do seu time" para o site de vendas B2B do iFood Benefícios. A pessoa de RH informa quantas pessoas vão receber e o que o time mais precisa, vê a combinação de saldos, o custo para a empresa e o que cada pessoa recebe, e só depois deixa contato.

**Hipótese de negócio:** mostrar o custo antes do cadastro gera leads mais qualificados. Isso é uma hipótese a validar, não um resultado.

*English summary: conceptual portfolio project (not affiliated with iFood). A benefits simulator for HR buyers: enter team size and priorities, see the cost and what each employee receives before leaving contact details. Static site, no data is collected or sent.*

---

## O processo (documentos na raiz)

| Etapa | Fase | Documento |
|---|---|---|
| 1 | Discovery: fluxo atual, análise heurística, benchmark, fontes do PAT | [etapa-1-diagnostico.md](etapa-1-diagnostico.md) |
| 2 | Define: problema, hipótese, métricas e critérios fixados antes do teste | [etapa-2-desafio-hipotese.md](etapa-2-desafio-hipotese.md) |
| 3 | Ideate: 3 conceitos, descartes, wireframes, lógica do simulador | [etapa-3-exploracoes.md](etapa-3-exploracoes.md) |
| 4 | Design: arquitetura, UX writing, tokens, componentes, animações, WCAG | [etapa-4-briefing-design.md](etapa-4-briefing-design.md) |
| 5 | Validate: teste comparativo com 5 profissionais de RH + teste de 5 segundos | [etapa-5-teste-comparativo.md](etapa-5-teste-comparativo.md) |
| 6a | Develop (UI): direção de arte, elenco, prompts de imagem | [etapa-6a-direcao-de-arte.md](etapa-6a-direcao-de-arte.md) |
| — | Mapa: cada etapa ligada a método, tipo de dado e evidência | [mapa-do-processo.md](mapa-do-processo.md) |

Tokens do Figma (formato W3C DTCG): [tokens/figma-variables.json](tokens/figma-variables.json).

## O site (`site/`)

HTML, CSS e JavaScript estáticos, sem build.

- **Movimento:** GSAP + ScrollTrigger + Lenis por CDN. Sem eles, a página funciona igual. Botão **"Pausar animações"** e respeito a "reduzir movimento" do sistema.
- **Acessibilidade (WCAG 2.1 AA):** contrastes calculados e anotados em `css/tokens.css`, foco visível, navegação por teclado, `<dialog>` e `<details>` nativos, total anunciado por `aria-live` só quando a pessoa para de digitar.
- **Regras do projeto:** `noindex` (meta, `robots.txt` e cabeçalho em `vercel.json`), aviso de conceito fixo na tela, formulário sem `action` nem `fetch`.
- **Valores:** taxas R$ 0 e regras do PAT têm fonte pública. Os valores dos saldos são **ilustrativos** e marcados assim na interface.

| Pasta/arquivo | O que é |
|---|---|
| `site/index.html` | Página com hero, simulador, cena do custo e seções |
| `site/css/` | `tokens.css` (variáveis), `base.css`, `components.css`, `sections.css`, `print.css` (resumo em PDF) |
| `site/js/data.js` | Saldos, prioridades e regras (com fonte) |
| `site/js/simulator.js` | Fluxo, cálculo, validação, resumo, proposta |
| `site/js/motion.js` | Coreografia de movimento e botão de pausa |
| `site/js/media.js` | Marcador com o nome do arquivo enquanto a imagem não existe |
| `site/img/` | Imagens geradas com IA (Midjourney e Gemini); nomes em `etapa-6a-direcao-de-arte.md` |

### Rodar localmente

Qualquer servidor estático na pasta `site/`. No Windows, sem instalar nada:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .claude/serve.ps1
```

Depois abra `http://localhost:5173`.

## Ferramentas

Figma, Claude e Claude Code (pesquisa, análise, escrita e código, sempre revisados pelo designer), Midjourney e Gemini (imagens), Vercel (publicação).

## O que não está no repositório

A planilha do teste de usabilidade (`*.xlsx`) e as gravações ficam fora, porque recebem dados de participantes.

/* =========================================================================
   DADOS DO SIMULADOR (Etapa 3, seção 4)
   - Nomes e descrições dos saldos: baseados em beneficios.ifood.com.br (03/12/2026). [FATO]
   - Valores de partida: [ILUSTRATIVO]. Não são preços nem médias de mercado;
     existem só para o RH ter um ponto de partida. A interface marca isso.
   - Regras exibidas: só as que têm fonte pública.
   - img: arquivo esperado em site/img/ (lista e prompts em etapa-6a-direcao-de-arte.md).
     Sem o arquivo, aparece um marcador com o nome dele.
   - tile: tamanho no bento da seção "Saldos" (xl, m, l ou list).
   ========================================================================= */
window.SIM_DATA = {
  balances: [
    { id: 'refeicao',    name: 'Refeição',          desc: 'Restaurantes, padarias, lanchonetes e apps de delivery.', start: 600, img: 'h1-hero', slot: 'H1', tile: 'xl' },
    { id: 'alimentacao', name: 'Alimentação',       desc: 'Supermercados, mercados, açougues e similares.',          start: 300, img: 'p1-comer', slot: 'P1', tile: 'm' },
    { id: 'mobilidade',  name: 'Mobilidade',        desc: 'Postos de combustível, transporte público e apps de transporte.', start: 200, img: 'p2-ir', slot: 'P2', tile: 'm',
      rule: 'Não substitui o Vale-Transporte.', ruleSource: 'iFood Benefícios' },
    { id: 'saude',       name: 'Saúde e Bem-estar', desc: 'Consultas, exames, farmácia, academia e salões de beleza.', start: 150, img: 'p3-saude', slot: 'P3', tile: 'm' },
    { id: 'homeoffice',  name: 'Home office',       desc: 'Contas de internet, energia, telefone e material de escritório.', start: 100, img: 'p4-casa', slot: 'P4', tile: 'm' },
    { id: 'educacao',    name: 'Educação',          desc: 'Cursos de idiomas, formação superior e técnica, plataformas de aprendizagem.', start: 100, img: 'p5-aprender', slot: 'P5', tile: 'l' },
    { id: 'livre',       name: 'Livre',             desc: 'Uso livre, inclusive contas de consumo.', start: 200, img: 'p6-liberdade', slot: 'P6', tile: 'l' },
    { id: 'cultura',     name: 'Cultura',           desc: 'Livrarias, museus, cinema, eventos e streaming.', start: 50, tile: 'list' },
    { id: 'farmacia',    name: 'Farmácia',          desc: 'Medicamentos, cosméticos e outros itens em farmácias.', start: 100, tile: 'list' },
    { id: 'comerifood',  name: 'Comer no iFood',    desc: 'Compras de alimentação e refeição no app iFood.', start: 100, tile: 'list' }
  ],

  /* Prioridades na linguagem do RH → saldos sugeridos */
  priorities: [
    { id: 'comer',     title: 'Comer bem no dia a dia',  desc: 'Refeição e mercado.',             balances: ['refeicao', 'alimentacao'], img: 'p1-comer', slot: 'P1' },
    { id: 'ir',        title: 'Ir e voltar do trabalho', desc: 'Combustível, transporte e apps.', balances: ['mobilidade'],             img: 'p2-ir', slot: 'P2' },
    { id: 'saude',     title: 'Cuidar da saúde',         desc: 'Consultas, farmácia e academia.', balances: ['saude'],                  img: 'p3-saude', slot: 'P3' },
    { id: 'casa',      title: 'Trabalhar de casa',       desc: 'Internet, energia e escritório.', balances: ['homeoffice'],             img: 'p4-casa', slot: 'P4' },
    { id: 'aprender',  title: 'Aprender e crescer',      desc: 'Cursos, livros e cultura.',       balances: ['educacao', 'cultura'],    img: 'p5-aprender', slot: 'P5' },
    { id: 'liberdade', title: 'Liberdade para escolher', desc: 'Saldo de uso livre.',             balances: ['livre'],                  img: 'p6-liberdade', slot: 'P6' }
  ],

  /* Regra com fonte: página de produto VA/VR do iFood Benefícios */
  patRule: 'Empresas no PAT usam saldos separados de Refeição e Alimentação.',
  patBalances: ['refeicao', 'alimentacao'],

  limits: { peopleMin: 1, peopleMax: 100000, valueMax: 100000, valueStep: 10 }
};

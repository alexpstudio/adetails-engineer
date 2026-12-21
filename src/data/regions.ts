export interface RegionInfo {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  cities: string[];
  sectors: string[];
  logistics: string;
  highlights: string[];
}

export const REGIONS: RegionInfo[] = [
  {
    slug: 'grande-abc',
    name: 'Grande ABC',
    title: 'Engenharia Industrial no Grande ABC',
    metaTitle: 'Engenharia Mecânica e NR-12 no Grande ABC | ADETAILS ENGINEER',
    metaDescription:
      'Projetos mecânicos, desenho técnico 2D/3D e adequações NR-12 em Santo André, São Bernardo do Campo, São Caetano, Diadema e Mauá.',
    intro:
      'Atendemos o polo industrial do Grande ABC com levantamentos de campo ágeis para caldeirarias, sistemistas automotivos, fabricantes de máquinas e plantas de transformação.',
    cities: [
      'Santo André',
      'São Bernardo do Campo',
      'São Caetano do Sul',
      'Diadema',
      'Mauá',
      'Ribeirão Pires',
      'Rio Grande da Serra',
    ],
    sectors: [
      'Autopeças, estamparia e usinagem de precisão',
      'Caldeiraria pesada e leve, estruturas metálicas e equipamentos',
      'Indústria química, plástica e de embalagens',
      'Ferramentarias e fabricantes de máquinas especiais',
    ],
    logistics:
      'Visitas técnicas presenciais para levantamento dimensional de máquinas, apreciação de riscos NR-12 e acompanhamento de implantação diretamente na fábrica.',
    highlights: [
      'Levantamento dimensional in loco para engenharia reversa e melhorias',
      'Projetos de proteções fixas e móveis conforme NR-12',
      'Detalhamento rápido para usinagem, corte a laser e caldeiraria',
    ],
  },
  {
    slug: 'grande-sao-paulo',
    name: 'Grande São Paulo',
    title: 'Engenharia Industrial na Grande São Paulo',
    metaTitle: 'Projetos Mecânicos e Adequação NR-12 na Grande SP | ADETAILS ENGINEER',
    metaDescription:
      'Serviços de engenharia mecânica, desenho técnico e adequação à NR-12 em São Paulo, Guarulhos, Osasco, Barueri e região metropolitana.',
    intro:
      'Apoiamos indústrias, centros de manutenção e fabricantes de equipamentos em toda a Região Metropolitana de São Paulo, unindo projeto mecânico, engenharia de processos e segurança.',
    cities: [
      'São Paulo (Capital)',
      'Guarulhos',
      'Osasco',
      'Barueri',
      'Cotia',
      'Taboão da Serra',
      'Itaquaquecetuba',
      'Suzano',
    ],
    sectors: [
      'Indústria alimentícia, farmacêutica e cosmética',
      'Centros logísticos e linhas de envase e embalagem',
      'Metalúrgicas, serralherias industriais e manutenção predial',
      'Fabricantes de equipamentos sob encomenda',
    ],
    logistics:
      'Atendimento híbrido com visitas técnicas agendadas para levantamento em planta e reuniões remotas para validação ágil de modelos 3D e desenhos de fabricação.',
    highlights: [
      'Plataformas, mezaninos, escadas e guarda-corpos industriais',
      'Organização de acervo técnico e digitalização de desenhos 2D/3D',
      'Preparação para fabricação (DFM) e roteiros de montagem',
    ],
  },
  {
    slug: 'estado-de-sao-paulo',
    name: 'Estado de São Paulo',
    title: 'Engenharia Industrial no Interior e Litoral de SP',
    metaTitle: 'Engenharia Mecânica e Desenho Técnico no Estado de SP | ADETAILS',
    metaDescription:
      'Projetos mecânicos, caldeiraria, desenho técnico 2D/3D e NR-12 para indústrias de Campinas, Jundiaí, Sorocaba, Vale do Paraíba, Piracicaba e Baixada Santista.',
    intro:
      'Atendemos polos industriais do interior e litoral paulista com entregas técnicas padronizadas, comunicação direta com a equipe de manutenção e emissão de ART conforme atribuições no CREA.',
    cities: [
      'Campinas e Região',
      'Jundiaí',
      'Sorocaba',
      'São José dos Campos e Vale do Paraíba',
      'Piracicaba e Limeira',
      'Ribeirão Preto',
      'Baixada Santista',
    ],
    sectors: [
      'Agroindústria, sucroenergético e máquinas agrícolas',
      'Papel e celulose, logística portuária e mineração leve',
      'Polos metalmecânicos e bens de capital',
    ],
    logistics:
      'Projetos executados de forma remota a partir de dados, fotos e croquis ou com visitas técnicas programadas conforme o porte e a necessidade do escopo.',
    highlights: [
      'Pacotes completos para cotação e fabricação em terceiros',
      'Modelagem 3D e planificação de chapas (DXF/STEP/PDF)',
      'Apoio técnico para padronização de processos e layout fabril',
    ],
  },
  {
    slug: 'brasil',
    name: 'Todo o Brasil (Remoto)',
    title: 'Engenharia e Desenho Técnico Remoto para todo o Brasil',
    metaTitle: 'Desenho Técnico 2D/3D e Projetos Mecânicos Remotos | ADETAILS ENGINEER',
    metaDescription:
      'Desenvolvimento remoto de projetos mecânicos, modelagem 3D, detalhamento para fabricação e engenharia de processos para empresas em todo o Brasil.',
    intro:
      'Por meio de fluxo digital estruturado, atendemos empresas em qualquer estado brasileiro com modelagem 3D, detalhamento para fabricação, digitalização de acervos e engenharia de processos.',
    cities: [
      'Minas Gerais e Rio de Janeiro',
      'Paraná, Santa Catarina e Rio Grande do Sul',
      'Centro-Oeste, Norte e Nordeste',
    ],
    sectors: [
      'Fabricantes de máquinas que precisam ampliar capacidade de engenharia',
      'Caldeirarias e usinagens que recebem croquis sem detalhamento',
      'Departamentos de manutenção que precisam documentar equipamentos',
    ],
    logistics:
      'Recebimento de croquis, nuvens de pontos, fotos ou modelos existentes por canal seguro, com revisões por videoconferência e entrega em formatos neutros e nativos combinados.',
    highlights: [
      'Redução de retrabalho na fábrica com desenhos claros e tolerâncias definidas',
      'Confidencialidade e termo de sigilo (NDA) mediante solicitação',
      'Comunicação direta com engenheiros durante todo o desenvolvimento',
    ],
  },
];

export const getRegion = (slug: string) => REGIONS.find((r) => r.slug === slug);

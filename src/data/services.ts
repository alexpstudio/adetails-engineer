export type IconName =
  | 'gear' | 'cube' | 'factory' | 'shield' | 'certificate'
  | 'target' | 'lock' | 'handshake' | 'phone' | 'mail' | 'whatsapp'
  | 'arrow' | 'check' | 'map' | 'upload' | 'chat' | 'close' | 'menu';

export interface Service {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  applications: string[];
  deliverables: string[];
  process: { title: string; text: string }[];
  faq: { q: string; a: string }[];
}

/*
 * Textos-base. Revisar com os engenheiros responsáveis antes de publicar:
 * eles conhecem o escopo real e as atribuições profissionais de cada um no CREA.
 */
export const SERVICES: Service[] = [
  {
    slug: 'projetos-mecanicos',
    title: 'Projetos Mecânicos',
    short: 'Máquinas, equipamentos e estruturas.',
    icon: 'gear',
    metaTitle: 'Projetos Mecânicos Industriais em SP e Grande ABC',
    metaDescription:
      'Projeto mecânico de máquinas, equipamentos, dispositivos e estruturas metálicas para a indústria. Atendimento na Grande São Paulo, ABC e todo o Brasil.',
    intro:
      'Desenvolvemos projetos mecânicos completos, da concepção ao detalhamento para fabricação: máquinas especiais, dispositivos, estruturas metálicas, plataformas, mezaninos, escadas, guarda-corpos e componentes de linha de produção.',
    applications: [
      'Máquinas especiais e dispositivos de fixação',
      'Estruturas metálicas, plataformas e mezaninos',
      'Escadas, passarelas e guarda-corpos industriais',
      'Transportadores, suportes e bases de equipamentos',
      'Caldeiraria leve: silos, tremonhas, dutos e coifas',
      'Melhorias e adaptações em equipamentos existentes',
    ],
    deliverables: [
      'Modelo 3D completo do conjunto',
      'Desenhos de conjunto e de fabricação (2D)',
      'Lista de materiais (BOM)',
      'Memorial descritivo e de cálculo, quando aplicável',
      'ART do projeto, conforme atribuições do profissional',
    ],
    process: [
      { title: 'Levantamento', text: 'Visita técnica ou análise de croquis, fotos e medidas do cliente.' },
      { title: 'Concepção', text: 'Estudo de alternativas e validação do conceito com a sua equipe.' },
      { title: 'Detalhamento', text: 'Modelagem 3D, dimensionamento e desenhos de fabricação.' },
      { title: 'Entrega', text: 'Pacote técnico revisado, pronto para cotação e fabricação.' },
    ],
    faq: [
      {
        q: 'Vocês fazem o projeto a partir de um equipamento que já existe?',
        a: 'Sim. Fazemos levantamento de campo e engenharia reversa para documentar, modificar ou reproduzir equipamentos existentes.',
      },
      {
        q: 'Em quais formatos os arquivos são entregues?',
        a: 'Normalmente em PDF, DWG/DXF e formatos 3D neutros como STEP. Combinamos o formato no orçamento conforme a necessidade do fabricante.',
      },
    ],
  },
  {
    slug: 'desenho-tecnico-2d-3d',
    title: 'Desenho Técnico 2D/3D',
    short: 'Modelagem e detalhamento para fabricação.',
    icon: 'cube',
    metaTitle: 'Desenho Técnico Mecânico 2D e Modelagem 3D',
    metaDescription:
      'Desenho técnico mecânico 2D, modelagem 3D, detalhamento e digitalização de desenhos para fabricação. Atendimento remoto em todo o Brasil.',
    intro:
      'Transformamos ideias, croquis, peças e desenhos antigos em documentação técnica clara, padronizada e pronta para a fábrica, com tolerâncias, acabamentos e listas de materiais.',
    applications: [
      'Detalhamento de peças e conjuntos para usinagem e caldeiraria',
      'Modelagem 3D de peças, conjuntos e layouts',
      'Digitalização e atualização de desenhos antigos',
      'Planificação de chapas e desenhos para corte',
      'Padronização de acervo técnico (formatos, carimbos, revisões)',
    ],
    deliverables: [
      'Desenhos 2D em PDF e DWG/DXF',
      'Modelos 3D em formato nativo ou STEP',
      'Planificações e arquivos de corte',
      'Controle de revisões',
    ],
    process: [
      { title: 'Recebimento', text: 'Você envia croquis, fotos, amostras ou arquivos existentes.' },
      { title: 'Modelagem', text: 'Criamos o modelo 3D e conferimos medidas e encaixes.' },
      { title: 'Detalhamento', text: 'Geramos os desenhos com cotas, tolerâncias e notas de fabricação.' },
      { title: 'Revisão', text: 'Ajustes finais com você antes da emissão definitiva.' },
    ],
    faq: [
      {
        q: 'Posso enviar só um croqui à mão?',
        a: 'Pode. Com croqui, fotos e algumas medidas já conseguimos orçar. Se necessário, agendamos um levantamento.',
      },
      {
        q: 'O serviço pode ser feito à distância?',
        a: 'Sim. Boa parte dos trabalhos de desenho é feita remotamente, o que permite atender clientes em todo o Brasil.',
      },
    ],
  },
  {
    slug: 'engenharia-de-processos',
    title: 'Engenharia de Processos',
    short: 'Preparação para fabricação e otimização produtiva.',
    icon: 'factory',
    metaTitle: 'Engenharia de Processos e Preparação para Fabricação',
    metaDescription:
      'Engenharia de produção e de processos: preparação para fabricação, layout industrial, roteiros de fabricação e otimização produtiva.',
    intro:
      'Com a visão da engenharia de produção, ajudamos a transformar o projeto em fabricação eficiente: roteiros, sequências de montagem, layout, padronização e melhoria de fluxo.',
    applications: [
      'Preparação de projetos para fabricação (DFM)',
      'Roteiros de fabricação e sequências de montagem',
      'Layout industrial e fluxo de materiais',
      'Padronização de processos e instruções de trabalho',
      'Estudos de capacidade e redução de desperdícios',
    ],
    deliverables: [
      'Roteiros e folhas de processo',
      'Layout 2D/3D da área produtiva',
      'Instruções de trabalho ilustradas',
      'Relatório de melhorias com prioridades',
    ],
    process: [
      { title: 'Diagnóstico', text: 'Mapeamento do processo atual e dos gargalos.' },
      { title: 'Proposta', text: 'Alternativas com ganhos estimados e investimento necessário.' },
      { title: 'Documentação', text: 'Roteiros, layouts e instruções de trabalho.' },
      { title: 'Acompanhamento', text: 'Apoio na implantação e nos ajustes.' },
    ],
    faq: [
      {
        q: 'Atendem empresas de pequeno porte?',
        a: 'Sim. O escopo é dimensionado para a realidade de cada empresa, de oficinas e caldeirarias a plantas maiores.',
      },
    ],
  },
  {
    slug: 'seguranca-do-trabalho-nr-12',
    title: 'Segurança do Trabalho e Adequações NR-12',
    short: 'Proteções e adequações de máquinas e equipamentos.',
    icon: 'shield',
    metaTitle: 'Adequação de Máquinas à NR-12 em SP e Grande ABC',
    metaDescription:
      'Apreciação de riscos, projeto de proteções e adequação de máquinas e equipamentos à NR-12. Engenharia de segurança do trabalho para a indústria.',
    intro:
      'Avaliamos máquinas e equipamentos com foco em segurança e conformidade com a NR-12, e projetamos as proteções e adequações necessárias para reduzir riscos sem travar a produção.',
    applications: [
      'Inventário e apreciação de riscos de máquinas',
      'Projeto de proteções fixas e móveis (grades, enclausuramentos)',
      'Especificação de dispositivos de segurança e intertravamento',
      'Plataformas, escadas e acessos seguros',
      'Laudos e relatórios técnicos, conforme atribuições profissionais',
    ],
    deliverables: [
      'Relatório de apreciação de riscos',
      'Projeto das proteções para fabricação',
      'Plano de adequação com prioridades',
      'ART, conforme atribuições do profissional',
    ],
    process: [
      { title: 'Inventário', text: 'Levantamento das máquinas e da situação atual.' },
      { title: 'Apreciação de riscos', text: 'Identificação de perigos e definição das medidas de proteção.' },
      { title: 'Projeto', text: 'Proteções e adequações detalhadas para fabricação.' },
      { title: 'Validação', text: 'Verificação após a implantação e documentação final.' },
    ],
    faq: [
      {
        q: 'Toda máquina precisa ser adequada à NR-12?',
        a: 'A NR-12 se aplica a máquinas e equipamentos em geral. A extensão das adequações depende da apreciação de riscos de cada caso, por isso começamos sempre pela avaliação técnica.',
      },
      {
        q: 'Vocês fabricam as proteções?',
        a: 'Nosso foco é a engenharia: avaliação e projeto. Podemos indicar fabricantes parceiros e acompanhar a implantação.',
      },
    ],
  },
  {
    slug: 'art-responsabilidade-tecnica',
    title: 'ART e Responsabilidade Técnica',
    short: 'Emissão conforme atribuições profissionais.',
    icon: 'certificate',
    metaTitle: 'ART e Responsabilidade Técnica em Engenharia',
    metaDescription:
      'Emissão de ART (Anotação de Responsabilidade Técnica) para projetos, laudos e serviços de engenharia, conforme as atribuições profissionais no CREA.',
    intro:
      'Os serviços de engenharia são acompanhados da Anotação de Responsabilidade Técnica (ART) emitida por profissional habilitado, dentro das atribuições registradas no CREA.',
    applications: [
      'ART de projetos mecânicos e estruturas',
      'ART de adequações e laudos de segurança de máquinas',
      'Responsabilidade técnica por serviços executados',
    ],
    deliverables: ['ART registrada no CREA', 'Documentação técnica vinculada ao serviço'],
    process: [
      { title: 'Escopo', text: 'Definição do serviço técnico e do profissional responsável.' },
      { title: 'Execução', text: 'Realização do projeto, laudo ou serviço.' },
      { title: 'Registro', text: 'Emissão da ART vinculada ao trabalho entregue.' },
    ],
    faq: [
      {
        q: 'Vocês emitem ART para serviços feitos por terceiros?',
        a: 'A ART registra a responsabilidade do profissional pelo serviço que ele executa ou acompanha. Avaliamos cada caso para que a emissão seja tecnicamente e legalmente correta.',
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

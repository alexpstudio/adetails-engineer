/**
 * Configuração central (NAP: Nome, Endereço, Telefone).
 * Tudo que aparece no site, no JSON-LD e no Google Business Profile
 * deve vir daqui, para manter os dados IDÊNTICOS em todos os lugares
 * (consistência de NAP é fator de ranqueamento local).
 *
 * >>> REVISAR ANTES DE PUBLICAR: campos marcados com TODO. <<<
 */
export const SITE = {
  name: 'ADETAILS ENGINEER',
  legalName: 'ADETAILS ENGINEER LTDA',
  tagline: 'Engenharia • Projetos • Desenho Técnico',
  slogan: 'Engenharia com precisão. Soluções com confiança.',
  // TODO: confirmar o domínio definitivo (os mockups citam adetails.com.br e adetailsengineer.com.br)
  url: 'https://www.adetailsengineer.com.br',
  locale: 'pt-BR',
  foundingYear: 2025,

  // TODO: confirmar. Os mockups trazem (11) 96815-6183 e (11) 94461-9487.
  phone: { display: '(11) 96815-6183', e164: '+5511968156183' },
  whatsapp: {
    display: '(11) 94461-9487',
    e164: '5511944619487',
    message: 'Olá! Vim pelo site da ADETAILS ENGINEER e gostaria de solicitar um orçamento.',
  },
  // TODO: confirmar (mockups: contato@adetails.com.br e contato@adetailsengineer.com.br)
  email: 'contato@adetailsengineer.com.br',

  // TODO: preencher CNPJ e endereço. Se a empresa atende sem receber clientes
  // no local, use "área de atendimento" no Google Business e deixe showStreet=false.
  cnpj: '',
  address: {
    showStreet: false,
    street: '',
    district: '',
    city: 'São Paulo',
    region: 'SP',
    postalCode: '',
    country: 'BR',
  },
  geo: { lat: -23.6639, lng: -46.5383 }, // TODO: ajustar ao endereço real (padrão: Santo André/ABC)

  openingHours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '08:00', closes: '18:00' }],

  social: {
    linkedin: '', // TODO: https://www.linkedin.com/company/...
    instagram: '',
    youtube: '',
  },

  // Áreas atendidas (SEO local + JSON-LD areaServed)
  areaServed: [
    'São Paulo',
    'Grande São Paulo',
    'Santo André',
    'São Bernardo do Campo',
    'São Caetano do Sul',
    'Diadema',
    'Mauá',
    'Ribeirão Pires',
    'Rio Grande da Serra',
    'Guarulhos',
    'Osasco',
    'Barueri',
    'Estado de São Paulo',
    'Brasil',
  ],

  // CNAEs da empresa (usados em textos institucionais e no knowsAbout do JSON-LD)
  cnaes: [
    { code: '7112-0/00', label: 'Serviços de engenharia' },
    { code: '7119-7/03', label: 'Serviços de desenho técnico relacionados à arquitetura e engenharia' },
    { code: '7119-7/99', label: 'Atividades técnicas relacionadas à engenharia e arquitetura' },
  ],
} as const;

export const NAV = [
  { href: '/', label: 'Início' },
  { href: '/quem-somos/', label: 'Quem somos' },
  { href: '/solucoes/', label: 'Soluções e serviços' },
  { href: '/portfolio/', label: 'Portfólio' },
  { href: '/institucional/', label: 'Institucional' },
] as const;

export const whatsappLink = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.e164}?text=${encodeURIComponent(text)}`;

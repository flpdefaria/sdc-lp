/**
 * Todo o conteúdo da landing page fica aqui.
 * Os textos entre colchetes são provisórios: substitua antes de publicar.
 */
export const site = {
  name: 'Street Dog Crew',

  nav: [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Destaques', href: '#destaques' },
    { label: 'Contato', href: '#contato' },
  ],

  hero: {
    title: 'Street Dog Crew',
    text: '[Uma frase que diga o que é a Street Dog Crew e para quem.]',
    cta: { label: 'Fale com a gente', href: '#contato' },
  },

  about: {
    title: 'Quem somos',
    paragraphs: [
      '[Conte a história: como a crew começou e o que ela faz hoje.]',
      '[Explique o que a torna diferente.]',
    ],
  },

  highlights: {
    title: 'Destaques',
    items: [
      { title: '[Destaque 1]', text: '[Benefício, produto ou serviço em uma ou duas frases.]' },
      { title: '[Destaque 2]', text: '[Benefício, produto ou serviço em uma ou duas frases.]' },
      { title: '[Destaque 3]', text: '[Benefício, produto ou serviço em uma ou duas frases.]' },
    ],
  },

  contact: {
    title: 'Cola com a crew',
    text: '[Convite para a ação principal da página.]',
    // Troque pelo link real: https://wa.me/55..., mailto:..., Instagram etc.
    cta: { label: '[Canal de contato]', href: '#contato' },
  },
}

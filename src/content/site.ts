import heroTrio from '@/assets/images/hero-trio.webp'
import heroLogo from '@/assets/images/hero-b.webp'
import heroShades from '@/assets/images/hero-c.webp'
import stray1 from '@/assets/images/stray1.webp'
import stray2 from '@/assets/images/stray2.webp'
import stray3 from '@/assets/images/stray3.webp'
import trio from '@/assets/images/trio.webp'
import pack1 from '@/assets/images/pack1.webp'
import pack2 from '@/assets/images/pack2.webp'
import pack3 from '@/assets/images/pack3.webp'
import pack4 from '@/assets/images/pack4.webp'
import pack5 from '@/assets/images/pack5.webp'
import pack6 from '@/assets/images/pack6.webp'
import story from '@/assets/images/story.webp'
import wall1 from '@/assets/images/wall1.webp'
import wall3 from '@/assets/images/wall3.webp'
import wall4 from '@/assets/images/wall4.webp'
import wall5 from '@/assets/images/wall5.webp'
import wall6 from '@/assets/images/wall6.webp'
import wall7 from '@/assets/images/wall7.webp'

/** Link do site. Sem `href`, aparece na página mas ainda não leva a lugar nenhum. */
export interface SiteLink {
  label: string
  href?: string
}

/** Adesivo de uma colagem: posição, tamanho (px do Figma) e rotação em graus. */
export interface CollageItem {
  src: string
  x: number
  y: number
  width: number
  height: number
  rotate: number
}

const footerColumns: { title: string; links: SiteLink[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'Streetwear', href: '#shop' },
      { label: 'Accessories', href: '#shop' },
      { label: 'Stickers', href: '#pack' },
    ],
  },
  {
    title: 'Crew',
    links: [
      { label: 'Stray 01', href: '#crew' },
      { label: 'Stray 02', href: '#crew' },
      { label: 'Stray 03', href: '#crew' },
    ],
  },
  // Preencha o `href` de cada link quando a página ou o perfil existir.
  { title: 'Help', links: [{ label: 'Shipping' }, { label: 'Returns' }, { label: 'Contact' }] },
  { title: 'Follow', links: [{ label: 'Instagram' }, { label: 'TikTok' }, { label: 'YouTube' }] },
]

// Enquanto não há loja online, os botões de compra levam ao cadastro de e-mail.
// Troque pelo endereço da loja (ou por links individuais nos produtos abaixo).
const storeUrl = '#join'

/** Todo o conteúdo da landing page fica aqui. */
export const site = {
  name: 'Street Dog Crew',

  // Abertura animada, exibida uma vez por visita.
  intro: { text: 'The street is home', image: heroTrio },

  nav: [
    { label: 'Streetwear', href: '#shop' },
    { label: 'The crew', href: '#crew' },
    { label: 'Accessories', href: '#shop' },
    { label: 'The wall', href: '#wall' },
    { label: 'About', href: '#about' },
  ],
  navCta: { label: 'Shop now', href: '#shop' },

  hero: {
    kicker: 'Born in Australia · Since 2025',
    title: 'Living the freedom',
    text: 'Streetwear and accessories for boys 6–12, starring three golden strays with no names yet and no leashes ever.',
    primary: { label: 'Shop the drop', href: '#shop' },
    secondary: { label: 'Meet the crew', href: '#crew' },
    proof: '★ 4.9 · 2,300+ crew members · Shipping from Australia to the world',
    collage: [
      { src: heroTrio, x: 83.3, y: 15.5, width: 460, height: 463, rotate: 4 },
      { src: heroLogo, x: 334.3, y: 348, width: 300, height: 226, rotate: -8 },
      { src: heroShades, x: 18.2, y: 335.6, width: 200, height: 234, rotate: 10 },
    ],
  },

  marquee: [
    'No leash',
    'The street is home',
    'Purebred mutt',
    'Living the freedom',
    'Dogs not allowed? Too bad.',
  ],

  story: {
    kicker: 'Our story · Born in 2025',
    title: 'No script. No rules. The street is home.',
    paragraphs: [
      'Born in 2025 in Australia, The Street Dog Crew is streetwear and accessories for boys 6 to 12. Three stray dogs with no names yet, always together, enjoying freedom without leashes around the world.',
      'Cruising round the world in their van, they spread their lifestyle with no rules, just enjoying the freedom and painting THE STREET DOG CREW on every wall.',
    ],
    facts: ['Est. 2025 · Australia', 'Boys 6–12', 'Streetwear & accessories', 'Cruising the world'],
    image: { src: story, alt: 'The three dogs in their van at sunset, city skyline behind them' },
  },

  crew: {
    kicker: 'The crew',
    title: 'Three strays. One crew.',
    text: 'Three stray dogs with no names yet, each with his own personality, always together and living without a leash.',
    members: [
      {
        name: 'Stray 01',
        text: 'The protector. Always on alert and always the first to stand in front of the crew.',
        image: stray1,
        alt: 'Golden stray in dark sunglasses, baring his teeth',
      },
      {
        name: 'Stray 02',
        text: 'The business guy and the brains. Nobody knows what comes out of his bag.',
        image: stray2,
        alt: 'Chubby golden stray with an earring and a cross-body bag',
      },
      {
        name: 'Stray 03',
        text: 'The funny one. Head always in the clouds, the peaceful guy of the crew.',
        image: stray3,
        alt: 'Skinny golden stray in a backwards green cap',
      },
    ],
  },

  shop: {
    kicker: 'Shop',
    title: 'Best sellers',
    cta: { label: 'View all', href: storeUrl },
    productCta: '+ Crew',
    products: [
      {
        name: 'Stray 01 — Tee',
        detail: 'Cotton tee · Kids 6–12',
        price: '$34.90',
        sticker: 'Stray 01',
        image: stray1,
        href: storeUrl,
      },
      {
        name: 'Stray 02 — Hoodie',
        detail: 'Fleece hoodie · Kids 6–12',
        price: '$59.90',
        sticker: 'Stray 02',
        image: stray2,
        href: storeUrl,
      },
      {
        name: 'Stray 03 — Snapback',
        detail: 'Snapback · Kids fit',
        price: '$29.90',
        sticker: 'Stray 03',
        image: stray3,
        href: storeUrl,
      },
      {
        name: 'Crew — Fanny Pack',
        detail: 'Cross-body bag · Kids',
        price: '$39.90',
        sticker: 'The crew',
        image: trio,
        href: storeUrl,
      },
    ],
  },

  pack: {
    kicker: 'The pack',
    title: '12 stickers. Zero leashes.',
    text: 'The full Living the Freedom pack: every character, every logo and the crew slogans in one envelope.',
    price: '$29.90',
    oldPrice: '$58.80',
    cta: { label: 'Get the pack', href: storeUrl },
    collage: [
      { src: pack1, x: 20.3, y: 81.4, width: 300, height: 305, rotate: 8 },
      { src: pack2, x: 298, y: 15.5, width: 300, height: 302, rotate: -6 },
      { src: pack3, x: 471.4, y: 123.7, width: 280, height: 254, rotate: 5 },
      { src: pack4, x: 93, y: 333.9, width: 210, height: 272, rotate: -9 },
      { src: pack5, x: 246.6, y: 380.5, width: 330, height: 236, rotate: 3 },
      { src: pack6, x: 535.3, y: 356.6, width: 240, height: 217, rotate: -7 },
    ],
  },

  wall: {
    kicker: 'The wall',
    title: 'The crew on the street',
    text: 'Cruising round the world with no rules, just enjoying the freedom. Tag us and get on the wall.',
    // A ordem importa: cada posição tem um tamanho próprio na grade.
    images: [
      { src: wall1, alt: 'The crew sitting in front of a graffiti-covered brick wall' },
      { src: story, alt: 'The crew riding in their van at sunset' },
      { src: wall3, alt: 'The crew next to a “Dogs not allowed” sign' },
      { src: wall4, alt: 'The crew cruising in a graffiti-painted convertible' },
      { src: wall5, alt: 'The crew outside a Street Dog Crew storefront' },
      { src: wall6, alt: 'The crew in a black convertible covered in colourful graffiti' },
      { src: wall7, alt: 'The crew looking out of the windows of their van' },
    ],
  },

  slogans: {
    kicker: 'Say it loud',
    title: 'Slogan stickers',
    items: [
      { text: 'No leash', look: 'golden' },
      { text: 'The street is home', look: 'pill' },
      { text: 'Purebred mutt', look: 'asphalt' },
      { text: 'Living the freedom', look: 'card' },
    ],
  },

  join: {
    kicker: 'Newsletter',
    title: 'Join the crew',
    text: 'New drops, secret stickers and 10% off your first order. No spam, just barks.',
    placeholder: 'your@email.com',
    button: 'Join the crew',
    // Endereço do serviço de newsletter (Mailchimp, Klaviyo, Formspree...) que
    // recebe o campo `email`. Vazio: o formulário avisa que o cadastro não abriu.
    action: '',
    closedMessage: 'Sign-ups aren’t open yet, so your email wasn’t saved. Check back soon!',
    image: heroTrio,
  },

  footer: {
    tagline: 'Living the freedom · Australia, since 2025',
    columns: footerColumns,
    legal: 'Street Dog Crew. All rights reserved. Dogs not allowed? Too bad.',
  },
}

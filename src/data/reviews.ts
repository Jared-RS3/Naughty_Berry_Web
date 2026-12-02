/**
 * Every customer review on the site. The home page's Reviews stage shows a
 * rotating handful of these; /reviews lists them all. Add new ones here and
 * both pick them up.
 */
export type Review = {
  quote: string
  name: string
  handle: string
}

export const REVIEWS: Review[] = [
  {
    quote: 'The strawberry cups look so yummy. Definitely a balanced diet.',
    name: 'Quaanitah',
    handle: '@quaanitah',
  },
  {
    quote: 'The strawberries are always so so fresh and juicy and chocolate is just too good 😊',
    name: 'Milkshaikk',
    handle: '@milkshaikk_',
  },
  {
    quote: 'My favourite sweet treat ever!!',
    name: 'Milkshaikk',
    handle: '@milkshaikk_',
  },
  {
    quote: 'NEVER DISAPPOINTS! Always so fresh and tasty! ❤️',
    name: 'Naailah H.',
    handle: '@naailah_h',
  },
  {
    quote: "Also, AMAZING service. Just chef's kiss 🤌",
    name: 'Aadielah Solomon',
    handle: '@aadielahsolomon',
  },
  {
    quote: 'super friendly staff! strawberries & brownies are ALWAYS covered in a generous amount of chocolate 🥰',
    name: 'Aadielah Solomon',
    handle: '@aadielahsolomon',
  },
  {
    quote: 'Most delicious strawberries I’ve ever tasted! 😋',
    name: 'Ammaarah B.',
    handle: '@ammaarah.b',
  },
  {
    quote: 'It was an absolute pleasure having you as part of our wedding. Thank you for your wonderful service and yummy treats(as always) it was definitely a hit among the guests! 😊',
    name: 'S Mia',
    handle: '',
  },
]

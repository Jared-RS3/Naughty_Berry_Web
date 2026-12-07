/**
 * Every customer review on the site. The home page's Reviews stage shows a
 * rotating handful of these; /reviews lists them all. Long testimonials can
 * opt out of the home page's small cards with allReviewsOnly.
 */
export type Review = {
  quote: string
  name: string
  handle: string
  allReviewsOnly?: boolean
  /** Existing reviews are five stars; null means no numeric rating was supplied. */
  rating?: 5 | null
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
  {
    quote: `It was awesome 🤣🤣 you guys pulled through, super professional and I’ve heard from so many guests they loved the naughty berry

Thank you 🙏`,
    name: 'Event client',
    handle: '',
    allReviewsOnly: true,
    rating: null,
  },
  {
    quote: 'We had the pleasure of having Naughty Berry at my son’s wedding yesterday, and they were absolutely amazing! Their service was fantastic, and the staff were so friendly and welcoming. The stand added such a fun, interactive element to the wedding and really brought the atmosphere to life. It was a wonderful experience, and I would highly recommend Naughty Berry to anyone looking to add something special to their event!',
    name: 'Wedding parent',
    handle: '',
    allReviewsOnly: true,
    rating: null,
  },
  {
    quote: `Hey!

We absolutely loved having Naughty Berry there, and I’m so glad we got to experience it on such a special day! 🥹

I knew from the beginning that I wanted Naughty Berry at our wedding. You guys have become such a Cape Town staple that it almost felt wrong having a wedding without you 😂 And after having you there, I can definitely say the hype is very much deserved.

The station was such a hit with our guests, not only did everyone love it, but there was something about having Naughty Berry there that made it feel like a proper celebration. It became one of those things people naturally gravitated towards, and we had so many guests commenting on it throughout the day.

But beyond the treats, I really appreciated the experience of dealing with you guys. You were so warm, accommodating and easy to work with, and I never felt like I was just another booking. You genuinely wanted to make sure we were happy, and that meant a lot to me during such a hectic time.

Thank you for adding your own little bit of magic to our day. 💘`,
    name: 'Wedding client',
    handle: '',
    allReviewsOnly: true,
    rating: null,
  },
]

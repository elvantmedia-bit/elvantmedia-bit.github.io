export type InstagramPost = {
  url: string
  date: string
  headline: string
  caption: string
}

export type InstagramFeed = {
  profile: string
  handle: string
  updatedAt: string
  posts: InstagramPost[]
}

export const INSTAGRAM_FALLBACK: InstagramFeed = {
  profile: 'https://www.instagram.com/elvantmedia2026/',
  handle: '@elvantmedia2026',
  updatedAt: '2026-12-23',
  posts: [
    {
      url: 'https://www.instagram.com/elvantmedia2026/p/DhRb91rxvO5AK5dfbCCkK-RxfThCYWXVlEGwJg0/',
      date: '2026-12-23',
      headline: 'Your studio has a feeling',
      caption:
        "Every studio has a feeling: the light, the calm, the way a class settles in. Your Instagram should carry that feeling too. We create social content for independent UK Pilates and yoga studios, designed around each studio's own look.",
    },
    {
      url: 'https://www.instagram.com/elvantmedia2026/p/DhRcA0mRfUds18rCSLtv_t1mcyHJbf9KcqOAb00/',
      date: '2026-12-23',
      headline: 'Two custom posts, free',
      caption:
        "Two custom posts, designed around your studio's aesthetic. Free, no strings. If you run an independent Pilates or yoga studio in the UK and would like a pair made for you, send us a DM with your studio name.",
    },
  ],
}

export type StudioTheme = 'reformer' | 'botanical' | 'loft'
export type FeedMode = 'before' | 'after'

export type StudioThemePack = {
  id: StudioTheme
  label: string
  studioName: string
  location: string
}

export const STUDIO_THEME_PACKS: Record<StudioTheme, StudioThemePack> = {
  reformer: {
    id: 'reformer',
    label: 'Warm Reformer',
    studioName: 'Solis Reformer',
    location: 'London, UK',
  },
  botanical: {
    id: 'botanical',
    label: 'Botanical Yoga',
    studioName: 'Solis Botanical',
    location: 'London, UK',
  },
  loft: {
    id: 'loft',
    label: 'Minimalist Loft',
    studioName: 'Solis Loft',
    location: 'London, UK',
  },
}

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
    studioName: 'Mira Reformer',
    location: 'Bristol, UK',
  },
  botanical: {
    id: 'botanical',
    label: 'Heated Yoga',
    studioName: 'Noor Heat',
    location: 'Manchester, UK',
  },
  loft: {
    id: 'loft',
    label: 'Community Yoga',
    studioName: 'Field & Form',
    location: 'Leeds, UK',
  },
}

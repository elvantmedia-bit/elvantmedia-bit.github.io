export type StudioImageName =
  | 'hero-poster'
  | 'hero-composite'
  | 'hero-studio'
  | 'reformers-warm'
  | 'reformer-arches'
  | 'reformer-plant'
  | 'straps-reformer'
  | 'studio-windows'
  | 'rolled-mat'
  | 'window-practice'
  | 'mats-light'
  | 'dark-reformer'
  | 'mat-detail'
  | 'yoga-studio'
  | 'yoga-candle'

const SMALL: Partial<Record<StudioImageName, true>> = {
  'hero-poster': true,
  'hero-composite': true,
  'reformers-warm': true,
  'reformer-arches': true,
  'studio-windows': true,
  'mats-light': true,
  'dark-reformer': true,
  'straps-reformer': true,
  'yoga-studio': true,
  'yoga-candle': true,
}

export function imageSrc(name: StudioImageName, size: 'full' | 'sm' = 'full') {
  if (size === 'sm' && SMALL[name]) return `./images/${name}-sm.webp`
  return `./images/${name}.webp`
}

export function imageAvif(name: StudioImageName) {
  return `./images/${name}.avif`
}

export function imageSrcSet(name: StudioImageName) {
  if (!SMALL[name]) return undefined
  return `${imageSrc(name, 'sm')} 800w, ${imageSrc(name)} 1400w`
}

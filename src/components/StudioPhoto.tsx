import { imageAvif, imageSrc, imageSrcSet, type StudioImageName } from '../data/images'

type StudioPhotoProps = {
  name: StudioImageName
  alt: string
  className?: string
  sizes?: string
  eager?: boolean
}

export function StudioPhoto({
  name,
  alt,
  className,
  sizes = '(max-width: 759px) 100vw, 50vw',
  eager = false,
}: StudioPhotoProps) {
  const srcSet = imageSrcSet(name)

  return (
    <picture>
      <source type="image/avif" srcSet={imageAvif(name)} />
      {srcSet ? <source type="image/webp" srcSet={srcSet} sizes={sizes} /> : null}
      <img
        className={className}
        src={imageSrc(name)}
        alt={alt}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </picture>
  )
}

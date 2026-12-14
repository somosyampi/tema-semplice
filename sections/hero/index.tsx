import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { Actions, Art, exampleBanner, isFirst, type Props } from '../../src/shared'

export default function Hero({ id, settings, store, model, preview }: Props) {
  const banners: Banner[] = settings.banners.length || !preview ? settings.banners : [exampleBanner(-1)]
  const layout: string = banners.length ? settings.layout : 'text'
  const priority = isFirst(model, id)
  const split = layout === 'split'
  const sizes = split ? '(min-width: 900px) 55vw, 100vw' : '100vw'
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const media = banners.length > 0 && (
    <div className="hero-media">
      {/* ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver. */}
      <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
        {banners.map((banner, index) => (
          <li key={banner.id}>
            <Art banner={banner} store={store} sizes={sizes} priority={priority && index === 0} link={layout === 'full'} portrait={split} />
          </li>
        ))}
      </ul>
    </div>
  )
  const text = layout !== 'full' && (settings.eyebrow || settings.title || settings.text || settings.cta_label || settings.cta2_label) && (
    <div className="hero-text">
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      {settings.title && <h2>{settings.title}</h2>}
      {settings.text && <p className="lede">{settings.text}</p>}
      <Actions settings={buttons} store={store} />
    </div>
  )
  if (!media && !text) return null

  return (
    <section
      className="hero"
      data-layout={layout}
      data-flip={settings.flip || undefined}
      data-height={settings.height}
      data-align={settings.align}
      data-wide={settings.full_width || undefined}
      data-scheme={layout === 'overlay' ? 'overlay' : settings.scheme || 'bg'}
      style={{ '--shade': `${settings.overlay ?? 35}%` } as CSSProperties}
    >
      <div className="hero-inner">
        {media}
        {text}
      </div>
    </section>
  )
}

import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Intro, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; product: { name: string; slug: string } | null }

const EXAMPLES: Quote[] = [1, 2, 3].map(() => ({ rating: 5, message: 'O depoimento de quem comprou aparece aqui, com a nota que deu à loja.', name: 'Nome do cliente', detail: 'Cidade', product: null }))

export default function Testimonials({ settings, preview }: Props) {
  const written = (settings.items as Settings[]).filter((item) => item.quote).map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, product: null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, product: review.product }))
  const quotes = [...reviews, ...written]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null

  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <div className="rail-frame">
        <ul
          className={settings.layout === 'rail' ? 'quotes rail' : 'quotes'}
          data-layout={settings.layout}
          style={{ '--cols': Math.min(Number(settings.columns) || 3, shown.length) } as CSSProperties}
          tabIndex={settings.layout === 'rail' ? 0 : undefined}
          aria-label={settings.layout === 'rail' ? 'Depoimentos' : undefined}
        >
          {shown.map((quote, index) => (
            <li key={index} className="quote">
              {settings.stars !== false && quote.rating > 0 && <Rating value={quote.rating} />}
              <blockquote>{quote.message}</blockquote>
              <p className="quote-by">
                <strong>{quote.name}</strong>
                {quote.detail && <span>{quote.detail}</span>}
                {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
              </p>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </Block>
  )
}

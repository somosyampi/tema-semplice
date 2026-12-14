import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter(Boolean).join(' · ')
}

export default function Announcement({ settings, store, model }: Props) {
  const text: string = settings.text || payment(store)
  if (!text || (settings.only_home && model.page !== 'home')) return null
  const colors = { '--bar-bg': settings.background ?? undefined, '--bar-fg': settings.color ?? undefined } as CSSProperties

  return (
    <aside className="announcement" style={colors} aria-label="Aviso da loja">
      <p className="wrap">{settings.link ? <Link href={route(settings.link, store)}>{text}</Link> : text}</p>
    </aside>
  )
}

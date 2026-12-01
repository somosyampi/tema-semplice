import { Block, Icon, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} name="perks">
      <ul className="perks-list wrap" data-count={items.length} data-boxed={settings.boxed || undefined}>
        {items.map((item, index) => (
          <li key={index}>
            <Icon name={item.icon} />
            <p>
              {item.title && <strong>{item.title}</strong>}
              {item.text && <span>{item.text}</span>}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

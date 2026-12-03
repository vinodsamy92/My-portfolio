import { slugify } from '@/lib/slug'
import type { ReactNode } from 'react'

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <div className="placeholder" role="note">
      <p>
        <span className="stamp">Placeholder</span>
      </p>
      <div className="text-sm leading-relaxed text-ink">{children}</div>
    </div>
  )
}

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    const props = node.props as { children?: ReactNode }
    return textOf(props.children)
  }
  return ''
}

export function DocHeading({ children }: { children?: ReactNode }) {
  const id = slugify(textOf(children))
  return <h2 id={id}>{children}</h2>
}

export const mdxComponents = {
  Placeholder,
  h2: DocHeading,
}

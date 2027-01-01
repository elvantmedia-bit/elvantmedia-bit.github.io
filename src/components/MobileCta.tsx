import { useEffect, useState } from 'react'
import { LINKS } from '../content'

export function MobileCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const covered = ['concept-work', 'experience', 'how-it-works', 'pricing', 'enquire'].some((id) => {
        const node = document.getElementById(id)
        if (!node) return false
        const rect = node.getBoundingClientRect()
        return rect.top < window.innerHeight - 80 && rect.bottom > 120
      })
      setVisible(window.scrollY > 860 && !covered)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="mobile-cta">
      <a className="btn btn-primary" href={LINKS.enquiry} target="_blank" rel="noreferrer">
        Get your free website preview
      </a>
    </div>
  )
}

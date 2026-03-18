// ============================================
// LEVEL SELECTOR — choose knowledge level
// ============================================

export const LEVELS = [
  { id: 0, name: 'Aqeedah',       arabic: 'عقيدة', desc: 'Foundation of Belief'      },
  { id: 1, name: 'Fiqh & Hadith', arabic: 'فقه',   desc: 'Law & Prophetic Tradition'  },
  { id: 2, name: 'Tafseer',       arabic: 'تفسير', desc: 'Quran Illuminated'          },
  { id: 3, name: 'Ala Hazrat',    arabic: 'رضا',   desc: 'Ishq-e-Mustafa ﷺ'          },
]

export function createLevelSelector(onSelect) {
  const wrapper = document.createElement('div')
  wrapper.id = 'level-selector'
  wrapper.style.cssText = `
    position: fixed;
    top: 22px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
    z-index: 60;
    pointer-events: auto;
  `

  let activeLevel = 0

  LEVELS.forEach((level) => {
    const btn = document.createElement('button')
    btn.id = `level-btn-${level.id}`
    btn.style.cssText = `
      background: rgba(200, 160, 60, 0.08);
      border: 1px solid rgba(200, 160, 60, 0.25);
      color: rgba(200, 160, 70, 0.6);
      font-size: 10px;
      padding: 7px 16px;
      border-radius: 20px;
      cursor: pointer;
      letter-spacing: 1.5px;
      font-family: Georgia, serif;
      transition: all 0.35s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    `

    const arabic = document.createElement('span')
    arabic.textContent = level.arabic
    arabic.style.cssText = `
      font-size: 13px;
      color: rgba(220, 175, 80, 0.7);
      font-family: 'Times New Roman', serif;
    `

    const name = document.createElement('span')
    name.textContent = level.name
    name.style.letterSpacing = '1.5px'

    btn.appendChild(arabic)
    btn.appendChild(name)

    btn.addEventListener('mouseenter', () => {
      if (level.id !== activeLevel) {
        btn.style.background  = 'rgba(200, 160, 60, 0.14)'
        btn.style.borderColor = 'rgba(200, 160, 60, 0.45)'
        btn.style.color       = 'rgba(220, 180, 80, 0.85)'
      }
    })
    btn.addEventListener('mouseleave', () => {
      if (level.id !== activeLevel) {
        btn.style.background  = 'rgba(200, 160, 60, 0.08)'
        btn.style.borderColor = 'rgba(200, 160, 60, 0.25)'
        btn.style.color       = 'rgba(200, 160, 70, 0.6)'
      }
    })

    btn.addEventListener('click', () => {
      activeLevel = level.id
      updateActive()
      onSelect(level.id)
    })

    wrapper.appendChild(btn)
  })

  function updateActive() {
    LEVELS.forEach((l) => {
      const b = document.getElementById(`level-btn-${l.id}`)
      if (!b) return
      if (l.id === activeLevel) {
        b.style.background    = 'rgba(200, 160, 60, 0.22)'
        b.style.borderColor   = 'rgba(220, 180, 80, 0.7)'
        b.style.color         = 'rgba(240, 200, 100, 0.95)'
        b.style.boxShadow     = '0 0 16px rgba(200,150,40,0.25)'
      } else {
        b.style.background    = 'rgba(200, 160, 60, 0.08)'
        b.style.borderColor   = 'rgba(200, 160, 60, 0.25)'
        b.style.color         = 'rgba(200, 160, 70, 0.6)'
        b.style.boxShadow     = 'none'
      }
    })
  }

  updateActive()
  document.body.appendChild(wrapper)

  return { wrapper }
}
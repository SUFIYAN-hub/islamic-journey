// ============================================
// KNOWLEDGE PANEL — Beautiful parchment UI
// ============================================

export function createKnowledgePanel() {
  // ── Overlay backdrop ──
  const overlay = document.createElement('div')
  overlay.id = 'knowledge-overlay'
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    pointer-events: none;
    transition: background 0.8s ease;
  `

  // ── Parchment panel ──
  const panel = document.createElement('div')
  panel.id = 'knowledge-panel'
  panel.style.cssText = `
    width: min(680px, 90vw);
    max-height: 88vh;
    overflow-y: auto;
    background: linear-gradient(160deg, #2c2010 0%, #1e1608 50%, #2a1e0c 100%);
    border: 1px solid rgba(200, 160, 60, 0.5);
    border-radius: 4px;
    padding: 48px 52px;
    position: relative;
    opacity: 0;
    transform: scale(0.88) translateY(30px);
    transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    pointer-events: none;
    box-shadow:
      0 0 80px rgba(180, 130, 30, 0.3),
      0 0 200px rgba(180, 130, 30, 0.1),
      inset 0 0 60px rgba(0, 0, 0, 0.6);
  `

  // ── Aged paper texture lines ──
  const texture = document.createElement('div')
  texture.style.cssText = `
    position: absolute;
    inset: 0;
    background-image:
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 30px,
        rgba(180, 140, 50, 0.04) 30px,
        rgba(180, 140, 50, 0.04) 31px
      );
    border-radius: 4px;
    pointer-events: none;
  `
  panel.appendChild(texture)

  // ── Corner ornaments ──
  const corners = [
    { top: '14px',  left: '14px',  borderWidth: '2px 0 0 2px' },
    { top: '14px',  right: '14px', borderWidth: '2px 2px 0 0' },
    { bottom: '14px', left: '14px',  borderWidth: '0 0 2px 2px' },
    { bottom: '14px', right: '14px', borderWidth: '0 2px 2px 0' },
  ]
  corners.forEach((c) => {
    const el = document.createElement('div')
    el.style.cssText = `
      position: absolute;
      width: 32px;
      height: 32px;
      border-color: rgba(200, 160, 60, 0.55);
      border-style: solid;
      border-width: ${c.borderWidth};
      top: ${c.top || 'auto'};
      left: ${c.left || 'auto'};
      right: ${c.right || 'auto'};
      bottom: ${c.bottom || 'auto'};
      pointer-events: none;
    `
    panel.appendChild(el)
  })

  // ── Inner border ──
  const innerBorder = document.createElement('div')
  innerBorder.style.cssText = `
    position: absolute;
    inset: 10px;
    border: 1px solid rgba(180, 140, 50, 0.12);
    border-radius: 3px;
    pointer-events: none;
  `
  panel.appendChild(innerBorder)

  // ── Bismillah header ──
  const bismillah = document.createElement('div')
  bismillah.textContent = '﷽'
  bismillah.style.cssText = `
    text-align: center;
    font-size: 28px;
    color: rgba(220, 175, 80, 0.95);
    letter-spacing: 4px;
    margin-bottom: 6px;
    font-family: 'Times New Roman', serif;
  `
  panel.appendChild(bismillah)

  // ── Level badge ──
  const levelBadge = document.createElement('div')
  levelBadge.id = 'panel-level'
  levelBadge.style.cssText = `
    text-align: center;
    font-size: 10px;
    color: rgba(180, 140, 60, 0.65);
    letter-spacing: 5px;
    text-transform: uppercase;
    margin-bottom: 4px;
    font-family: Georgia, serif;
  `
  panel.appendChild(levelBadge)

  // ── Masjid name ──
  const masjidName = document.createElement('div')
  masjidName.id = 'panel-masjid'
  masjidName.style.cssText = `
    text-align: center;
    font-size: 12px;
    color: rgba(200, 160, 70, 0.5);
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-bottom: 18px;
    font-family: Georgia, serif;
  `
  panel.appendChild(masjidName)

  // ── Top gold divider ──
  panel.appendChild(makeDivider())

  // ── Arabic ayah / hadith ──
  const arabic = document.createElement('div')
  arabic.id = 'panel-arabic'
  arabic.style.cssText = `
    text-align: center;
    font-size: 22px;
    color: rgba(220, 185, 90, 0.9);
    line-height: 2;
    margin: 20px 0 16px;
    font-family: 'Times New Roman', serif;
    direction: rtl;
    letter-spacing: 2px;
  `
  panel.appendChild(arabic)

  // ── Divider ──
  panel.appendChild(makeDivider())

  // ── Knowledge title ──
  const title = document.createElement('div')
  title.id = 'panel-title'
  title.style.cssText = `
    text-align: center;
    font-size: 20px;
    color: rgba(230, 195, 110, 0.95);
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
    font-weight: normal;
    letter-spacing: 1px;
    margin: 22px 0 18px;
  `
  panel.appendChild(title)

  // ── Main knowledge text ──
  const text = document.createElement('div')
  text.id = 'panel-text'
  text.style.cssText = `
    font-size: 15px;
    line-height: 2.1;
    color: rgba(235, 215, 175, 0.92);
    text-align: justify;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
    font-style: italic;
    white-space: pre-line;
    margin-bottom: 24px;
  `
  panel.appendChild(text)

  // ── Source line ──
  const source = document.createElement('div')
  source.id = 'panel-source'
  source.style.cssText = `
    text-align: right;
    font-size: 11px;
    color: rgba(180, 140, 60, 0.6);
    letter-spacing: 1px;
    font-style: normal;
    font-family: Georgia, serif;
    margin-bottom: 20px;
  `
  panel.appendChild(source)

  // ── Bottom divider ──
  panel.appendChild(makeDivider())

  // ── Continue button ──
  const btn = document.createElement('button')
  btn.id    = 'panel-continue'
  btn.textContent = 'Continue the Journey  ›'
  btn.style.cssText = `
    display: block;
    margin: 24px auto 0;
    background: transparent;
    border: 1px solid rgba(200, 160, 60, 0.45);
    color: rgba(210, 170, 80, 0.85);
    font-size: 12px;
    padding: 11px 36px;
    border-radius: 24px;
    cursor: pointer;
    letter-spacing: 3px;
    font-family: Georgia, serif;
    transition: all 0.3s ease;
  `
  btn.addEventListener('mouseenter', () => {
    btn.style.background     = 'rgba(200, 160, 60, 0.15)'
    btn.style.borderColor    = 'rgba(200, 160, 60, 0.8)'
    btn.style.color          = 'rgba(240, 200, 100, 1)'
    btn.style.letterSpacing  = '4px'
  })
  btn.addEventListener('mouseleave', () => {
    btn.style.background     = 'transparent'
    btn.style.borderColor    = 'rgba(200, 160, 60, 0.45)'
    btn.style.color          = 'rgba(210, 170, 80, 0.85)'
    btn.style.letterSpacing  = '3px'
  })
  panel.appendChild(btn)

  overlay.appendChild(panel)
  document.body.appendChild(overlay)

  // ── Public API ──
  return {
    show(data) {
      // Fill content
      document.getElementById('panel-level').textContent   = data.level
      document.getElementById('panel-masjid').textContent  = data.masjid
      document.getElementById('panel-arabic').textContent  = data.arabic
      document.getElementById('panel-title').textContent   = data.title
      document.getElementById('panel-text').textContent    = data.text
      document.getElementById('panel-source').textContent  = '— ' + data.source

      // Animate in
      overlay.style.pointerEvents = 'auto'
      overlay.style.background    = 'rgba(0, 0, 0, 0.75)'
      panel.style.opacity         = '1'
      panel.style.transform       = 'scale(1) translateY(0)'
      panel.style.pointerEvents   = 'auto'
      panel.scrollTop             = 0
    },

    hide() {
      overlay.style.background = 'rgba(0, 0, 0, 0)'
      panel.style.opacity      = '0'
      panel.style.transform    = 'scale(0.88) translateY(30px)'
      panel.style.pointerEvents = 'none'
      setTimeout(() => {
        overlay.style.pointerEvents = 'none'
      }, 700)
    },

    onContinue(callback) {
      btn.addEventListener('click', callback)
    },
  }
}

// ── Helper ──
function makeDivider() {
  const d = document.createElement('div')
  d.style.cssText = `
    width: 100%;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(200, 160, 60, 0.5),
      rgba(220, 180, 80, 0.8),
      rgba(200, 160, 60, 0.5),
      transparent
    );
    margin: 4px 0;
  `
  return d
}
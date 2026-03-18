// ============================================
// HUD — Drive button + progress dots + title
// ============================================

export function createHUD(totalStops) {
  // ── Wrapper ──
  const hud = document.createElement('div')
  hud.style.cssText = `
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 50;
    font-family: Georgia, serif;
  `

  // ── Top title ──
  const topTitle = document.createElement('div')
  topTitle.style.cssText = `
    position: absolute;
    top: 22px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
  `
  const titleMain = document.createElement('div')
  titleMain.textContent = '﷽  The Road of Deen'
  titleMain.style.cssText = `
    font-size: 15px;
    color: rgba(220, 180, 80, 0.85);
    letter-spacing: 4px;
    text-shadow: 0 0 20px rgba(200, 150, 40, 0.5);
  `
  const titleSub = document.createElement('div')
  titleSub.id = 'hud-station'
  titleSub.style.cssText = `
    font-size: 10px;
    color: rgba(180, 140, 60, 0.5);
    letter-spacing: 5px;
    text-transform: uppercase;
    margin-top: 4px;
  `
  topTitle.appendChild(titleMain)
  topTitle.appendChild(titleSub)
  hud.appendChild(topTitle)

  // ── Drive button ──
  const driveBtn = document.createElement('button')
  driveBtn.id = 'drive-btn'
  driveBtn.textContent = '▶  Begin the Journey'
  driveBtn.style.cssText = `
    position: absolute;
    bottom: 52px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(200, 160, 60, 0.12);
    border: 1px solid rgba(200, 160, 60, 0.45);
    color: rgba(220, 180, 80, 0.9);
    font-size: 12px;
    padding: 12px 40px;
    border-radius: 28px;
    cursor: pointer;
    letter-spacing: 3px;
    font-family: Georgia, serif;
    pointer-events: auto;
    transition: all 0.3s ease;
    text-shadow: 0 0 12px rgba(200, 150, 40, 0.4);
  `
  driveBtn.addEventListener('mouseenter', () => {
    driveBtn.style.background  = 'rgba(200, 160, 60, 0.22)'
    driveBtn.style.borderColor = 'rgba(220, 180, 80, 0.8)'
    driveBtn.style.letterSpacing = '4px'
  })
  driveBtn.addEventListener('mouseleave', () => {
    driveBtn.style.background  = 'rgba(200, 160, 60, 0.12)'
    driveBtn.style.borderColor = 'rgba(200, 160, 60, 0.45)'
    driveBtn.style.letterSpacing = '3px'
  })
  hud.appendChild(driveBtn)

  // ── Progress dots ──
  const progressBar = document.createElement('div')
  progressBar.style.cssText = `
    position: absolute;
    bottom: 22px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 10px;
  `

  const dots = []
  for (let i = 0; i < totalStops; i++) {
    const dot = document.createElement('div')
    dot.style.cssText = `
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 1.5px solid rgba(200, 160, 60, 0.4);
      background: transparent;
      transition: all 0.5s ease;
    `
    progressBar.appendChild(dot)
    dots.push(dot)

    if (i < totalStops - 1) {
      const line = document.createElement('div')
      line.style.cssText = `
        width: 28px;
        height: 1px;
        background: rgba(200, 160, 60, 0.2);
      `
      progressBar.appendChild(line)
    }
  }
  hud.appendChild(progressBar)

  // ── Controls hint ──
  const hint = document.createElement('div')
  hint.style.cssText = `
    position: absolute;
    bottom: 22px;
    right: 24px;
    font-size: 10px;
    color: rgba(180, 140, 60, 0.35);
    letter-spacing: 2px;
    line-height: 1.8;
    text-align: right;
  `
  hint.innerHTML = '↑ W &nbsp; Drive forward<br>↓ S &nbsp; Reverse'
  hud.appendChild(hint)

  document.body.appendChild(hud)

  // ── Public API ──
  return {
    setDriveText(text) {
      driveBtn.textContent = text
    },

    setStation(name) {
      document.getElementById('hud-station').textContent = name
    },

    setDot(index, state) {
      // state: 'future' | 'current' | 'visited'
      const dot = dots[index]
      if (!dot) return
      if (state === 'visited') {
        dot.style.background    = 'rgba(200, 160, 60, 0.7)'
        dot.style.borderColor   = 'rgba(220, 180, 80, 0.9)'
        dot.style.boxShadow     = 'none'
      } else if (state === 'current') {
        dot.style.background    = '#f5dfa0'
        dot.style.borderColor   = '#f5dfa0'
        dot.style.boxShadow     = '0 0 10px rgba(245, 223, 160, 0.8)'
      } else {
        dot.style.background    = 'transparent'
        dot.style.borderColor   = 'rgba(200, 160, 60, 0.4)'
        dot.style.boxShadow     = 'none'
      }
    },

    onDrive(callback) {
      driveBtn.addEventListener('click', callback)
    },
  }
}

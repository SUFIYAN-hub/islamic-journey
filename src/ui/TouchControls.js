// ============================================
// TOUCH CONTROLS — Mobile driving
// ============================================

export function createTouchControls(keys) {
  // Only show on touch devices
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0)

  const wrapper = document.createElement('div')
  wrapper.id = 'touch-controls'
  wrapper.style.cssText = `
    position: fixed;
    bottom: 90px;
    left: 50%;
    transform: translateX(-50%);
    display: ${isTouch ? 'flex' : 'none'};
    gap: 20px;
    z-index: 60;
    pointer-events: auto;
  `

  function makeBtn(label, keyName) {
    const btn = document.createElement('button')
    btn.textContent = label
    btn.style.cssText = `
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: rgba(200, 160, 60, 0.12);
      border: 1px solid rgba(200, 160, 60, 0.4);
      color: rgba(220, 180, 80, 0.9);
      font-size: 22px;
      cursor: pointer;
      touch-action: none;
      user-select: none;
      transition: all 0.15s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    `

    btn.addEventListener('touchstart', (e) => {
      e.preventDefault()
      keys[keyName] = true
      btn.style.background = 'rgba(200, 160, 60, 0.3)'
      btn.style.boxShadow  = '0 0 20px rgba(200,150,40,0.4)'
    })

    btn.addEventListener('touchend', (e) => {
      e.preventDefault()
      keys[keyName] = false
      btn.style.background = 'rgba(200, 160, 60, 0.12)'
      btn.style.boxShadow  = 'none'
    })

    btn.addEventListener('touchcancel', (e) => {
      e.preventDefault()
      keys[keyName] = false
      btn.style.background = 'rgba(200, 160, 60, 0.12)'
      btn.style.boxShadow  = 'none'
    })

    return btn
  }

  const backBtn    = makeBtn('↓', 'ArrowDown')
  const forwardBtn = makeBtn('↑', 'ArrowUp')

  wrapper.appendChild(backBtn)
  wrapper.appendChild(forwardBtn)
  document.body.appendChild(wrapper)

  return wrapper
}
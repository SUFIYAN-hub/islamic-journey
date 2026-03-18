// ============================================
// LOADING SCREEN — shown before journey starts
// ============================================

export function createLoadingScreen() {
  const screen = document.createElement('div')
  screen.id = 'loading-screen'
  screen.style.cssText = `
    position: fixed;
    inset: 0;
    background: #05040f;
    z-index: 999;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: opacity 1.2s ease;
    font-family: Georgia, serif;
  `

  // Stars in loading screen
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div')
    const size = Math.random() * 2 + 1
    star.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255, 248, 220, ${0.3 + Math.random() * 0.7});
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite;
      animation-delay: ${Math.random() * 3}s;
    `
    screen.appendChild(star)
  }

  // Add twinkle keyframes
  const style = document.createElement('style')
  style.textContent = `
    @keyframes twinkle {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50%       { opacity: 1;   transform: scale(1.4); }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse-ring {
      0%   { transform: scale(0.95); opacity: 0.7; }
      50%  { transform: scale(1.05); opacity: 1;   }
      100% { transform: scale(0.95); opacity: 0.7; }
    }
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes glow-pulse {
      0%, 100% { text-shadow: 0 0 20px rgba(200,150,40,0.4); }
      50%       { text-shadow: 0 0 40px rgba(200,150,40,0.9),
                               0 0 80px rgba(200,150,40,0.3); }
    }
  `
  document.head.appendChild(style)

  // Crescent and star emblem
  const emblem = document.createElement('div')
  emblem.style.cssText = `
    font-size: 52px;
    margin-bottom: 24px;
    animation: pulse-ring 3s ease-in-out infinite, glow-pulse 3s ease-in-out infinite;
    color: rgba(220, 175, 80, 0.95);
  `
  emblem.textContent = '☽'
  screen.appendChild(emblem)

  // Bismillah
  const bismillah = document.createElement('div')
  bismillah.textContent = '﷽'
  bismillah.style.cssText = `
    font-size: 32px;
    color: rgba(220, 175, 80, 0.9);
    margin-bottom: 16px;
    animation: fadeUp 1s ease forwards;
    animation-delay: 0.3s;
    opacity: 0;
    letter-spacing: 3px;
  `
  screen.appendChild(bismillah)

  // Main title
  const title = document.createElement('div')
  title.textContent = 'The Road of Deen'
  title.style.cssText = `
    font-size: 28px;
    color: rgba(230, 190, 100, 0.95);
    letter-spacing: 6px;
    margin-bottom: 8px;
    animation: fadeUp 1s ease forwards;
    animation-delay: 0.6s;
    opacity: 0;
  `
  screen.appendChild(title)

  // Subtitle
  const subtitle = document.createElement('div')
  subtitle.textContent = 'A Journey Through Islamic Knowledge'
  subtitle.style.cssText = `
    font-size: 12px;
    color: rgba(180, 140, 60, 0.6);
    letter-spacing: 4px;
    text-transform: uppercase;
    margin-bottom: 48px;
    animation: fadeUp 1s ease forwards;
    animation-delay: 0.9s;
    opacity: 0;
  `
  screen.appendChild(subtitle)

  // Gold divider
  const divider = document.createElement('div')
  divider.style.cssText = `
    width: 200px;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(200, 160, 60, 0.6),
      transparent
    );
    margin-bottom: 40px;
    animation: fadeUp 1s ease forwards;
    animation-delay: 1s;
    opacity: 0;
  `
  screen.appendChild(divider)

  // Sources note
  const sources = document.createElement('div')
  sources.style.cssText = `
    font-size: 10px;
    color: rgba(160, 120, 50, 0.5);
    letter-spacing: 2px;
    text-align: center;
    line-height: 2;
    margin-bottom: 40px;
    animation: fadeUp 1s ease forwards;
    animation-delay: 1.1s;
    opacity: 0;
  `
  sources.innerHTML = `
    Knowledge from Sahih Bukhari · Sahih Muslim<br>
    Ala Hazrat Imam Ahmad Raza Khan رحمه الله
  `
  screen.appendChild(sources)

  // Begin button
  const beginBtn = document.createElement('button')
  beginBtn.textContent = '☽  Begin the Journey'
  beginBtn.style.cssText = `
    background: transparent;
    border: 1px solid rgba(200, 160, 60, 0.5);
    color: rgba(220, 180, 80, 0.9);
    font-size: 13px;
    padding: 14px 48px;
    border-radius: 32px;
    cursor: pointer;
    letter-spacing: 4px;
    font-family: Georgia, serif;
    transition: all 0.4s ease;
    animation: fadeUp 1s ease forwards, glow-pulse 3s ease-in-out infinite;
    animation-delay: 1.3s, 1.3s;
    opacity: 0;
    pointer-events: none;
  `
  // Enable button after animations settle
  setTimeout(() => {
    beginBtn.style.pointerEvents = 'auto'
  }, 2400)

  beginBtn.addEventListener('mouseenter', () => {
    beginBtn.style.background     = 'rgba(200, 160, 60, 0.18)'
    beginBtn.style.borderColor    = 'rgba(220, 180, 80, 0.9)'
    beginBtn.style.letterSpacing  = '6px'
    beginBtn.style.color          = 'rgba(240, 205, 100, 1)'
    beginBtn.style.boxShadow      = '0 0 30px rgba(200,150,40,0.3)'
  })
  beginBtn.addEventListener('mouseleave', () => {
    beginBtn.style.background     = 'transparent'
    beginBtn.style.borderColor    = 'rgba(200, 160, 60, 0.5)'
    beginBtn.style.letterSpacing  = '4px'
    beginBtn.style.color          = 'rgba(220, 180, 80, 0.9)'
    beginBtn.style.boxShadow      = 'none'
  })
  screen.appendChild(beginBtn)

  document.body.appendChild(screen)

  return {
    onBegin(callback) {
      beginBtn.addEventListener('click', () => {
        // Fade out loading screen
        screen.style.opacity = '0'
        setTimeout(() => {
          screen.style.display = 'none'
          callback()
        }, 1200)
      })
    },
  }
}
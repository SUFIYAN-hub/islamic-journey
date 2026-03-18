// ============================================
// GLOW & POST EFFECTS — CSS canvas overlay
// ============================================

export function createGlowEffects() {
  const style = document.createElement('style')
  style.textContent = `

    /* Vignette — dark edges like a cinematic lens */
    #vignette {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 10;
      background: radial-gradient(
        ellipse at center,
        transparent 55%,
        rgba(0, 0, 0, 0.55) 100%
      );
    }

    /* Top fade — sky blends into UI */
    #top-fade {
      position: fixed;
      top: 0; left: 0; right: 0;
      height: 120px;
      pointer-events: none;
      z-index: 11;
      background: linear-gradient(
        to bottom,
        rgba(5, 4, 15, 0.6),
        transparent
      );
    }

    /* Bottom fade */
    #bottom-fade {
      position: fixed;
      bottom: 0; left: 0; right: 0;
      height: 100px;
      pointer-events: none;
      z-index: 11;
      background: linear-gradient(
        to top,
        rgba(5, 4, 15, 0.5),
        transparent
      );
    }

    /* Masjid arrival flash */
    #arrival-flash {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 20;
      background: rgba(220, 170, 50, 0);
      transition: background 0.3s ease;
    }

    /* Scrollbar styling for knowledge panel */
    #knowledge-panel::-webkit-scrollbar {
      width: 4px;
    }
    #knowledge-panel::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.2);
    }
    #knowledge-panel::-webkit-scrollbar-thumb {
      background: rgba(200, 160, 60, 0.4);
      border-radius: 2px;
    }

    /* Smooth font rendering */
    * {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    /* Drive button pulse when available */
    @keyframes btn-ready {
      0%, 100% {
        box-shadow: 0 0 0px rgba(200, 160, 60, 0);
      }
      50% {
        box-shadow: 0 0 18px rgba(200, 160, 60, 0.35),
                    0 0 40px rgba(200, 160, 60, 0.1);
      }
    }

    #drive-btn {
      animation: btn-ready 3s ease-in-out infinite;
    }

    /* Masjid name appears with glow */
    #hud-station {
      transition: all 0.5s ease;
    }
  `
  document.head.appendChild(style)

  // Vignette overlay
  const vignette = document.createElement('div')
  vignette.id = 'vignette'
  document.body.appendChild(vignette)

  // Top fade
  const topFade = document.createElement('div')
  topFade.id = 'top-fade'
  document.body.appendChild(topFade)

  // Bottom fade
  const bottomFade = document.createElement('div')
  bottomFade.id = 'bottom-fade'
  document.body.appendChild(bottomFade)

  // Arrival flash element
  const flash = document.createElement('div')
  flash.id = 'arrival-flash'
  document.body.appendChild(flash)

  return {
    // Golden flash when arriving at masjid
    triggerArrivalFlash() {
      flash.style.background = 'rgba(220, 170, 50, 0.18)'
      setTimeout(() => {
        flash.style.background = 'rgba(220, 170, 50, 0)'
      }, 350)
    },

    // Screen shake on arrival
    triggerShake() {
      document.body.style.transition = 'none'
      let count = 0
      const shake = setInterval(() => {
        const x = (Math.random() - 0.5) * 5
        const y = (Math.random() - 0.5) * 3
        document.body.style.transform = `translate(${x}px, ${y}px)`
        count++
        if (count > 5) {
          clearInterval(shake)
          document.body.style.transform = 'none'
        }
      }, 40)
    },
  }
}
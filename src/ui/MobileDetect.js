// ============================================
// MOBILE DETECTION + RESPONSIVE HELPERS
// ============================================

export function isMobile() {
  return window.innerWidth < 768
}

export function applyMobileStyles() {
  if (!isMobile()) return

  const style = document.createElement('style')
  style.textContent = `

    /* Smaller level buttons on mobile */
    #level-selector {
      gap: 6px !important;
      top: 14px !important;
    }

    #level-selector button {
      padding: 5px 10px !important;
      font-size: 9px !important;
    }

    /* Knowledge panel full screen on mobile */
    #knowledge-panel {
      width: 96vw !important;
      padding: 28px 22px !important;
      max-height: 82vh !important;
    }

    #knowledge-panel .arabic-header,
    #panel-arabic {
      font-size: 18px !important;
    }

    #panel-title {
      font-size: 16px !important;
    }

    #panel-text {
      font-size: 13px !important;
      line-height: 1.9 !important;
    }

    /* HUD adjustments */
    #drive-btn {
      font-size: 11px !important;
      padding: 10px 28px !important;
      bottom: 160px !important;
    }

    /* Loading screen on mobile */
    #loading-screen button {
      font-size: 11px !important;
      padding: 12px 32px !important;
    }
  `
  document.head.appendChild(style)
}
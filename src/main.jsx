import * as THREE from 'three'
import { createSky }                         from './world/Sky.js'
import { createRoad }                        from './world/Road.js'
import { createLighting, createStreetLamps } from './world/Lights.js'
import { buildCity }                         from './world/City.js'
import { buildVillage }                      from './world/Village.js'
import { buildNature }                       from './world/Nature.js'
import { createCar }                         from './car/Car.js'
import { buildMasjids, STOP_POSITIONS }      from './world/Masjid.js'
import { createMasjidParticles }             from './world/Particles.js'
import { createKnowledgePanel }              from './ui/KnowledgePanel.js'
import { createHUD }                         from './ui/HUD.js'
import { createSoundSystem }                 from './ui/Sound.js'
import { createLoadingScreen }               from './ui/LoadingScreen.js'
import { createGlowEffects }                 from './ui/GlowEffects.js'
import { createLevelSelector }               from './ui/LevelSelector.js'
import { createTouchControls }               from './ui/TouchControls.js'
import { applyMobileStyles }                 from './ui/MobileDetect.js'
import { KNOWLEDGE }                         from './data/knowledge.js'

// ============================================
// SCENE
// ============================================

const scene = new THREE.Scene()
scene.fog   = new THREE.FogExp2(0x0a0812, 0.008)

// ============================================
// CAMERA
// ============================================

const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  300
)
camera.position.set(0, 5, 12)
camera.lookAt(0, 1, -10)

// ============================================
// RENDERER
// ============================================

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled   = true
renderer.shadowMap.type      = THREE.PCFSoftShadowMap
renderer.toneMapping         = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 0.85
document.body.appendChild(renderer.domElement)

// ============================================
// BUILD THE WORLD
// ============================================

const { stars, moon }                        = createSky(scene)
createRoad(scene)
createLighting(scene)
const lampLights                             = createStreetLamps(scene)
buildCity(scene)
buildVillage(scene)
buildNature(scene)
const { mesh: car,
        spotL, spotR,
        targetL, targetR,
        roadLight }                          = createCar(scene)
const { masjids, markers }                   = buildMasjids(scene)
const particles                              = createMasjidParticles(scene, STOP_POSITIONS)

// ============================================
// UI
// ============================================

applyMobileStyles()
const glowFx  = createGlowEffects()
const loading = createLoadingScreen()
const panel   = createKnowledgePanel()
const hud     = createHUD(STOP_POSITIONS.length)
const sound   = createSoundSystem()

// Keyboard state (shared with touch)
const keys = {
  ArrowUp: false, ArrowDown: false,
  w: false,       s: false,
}

// Touch controls (shows on mobile)
createTouchControls(keys)

window.addEventListener('keydown', (e) => {
  if (e.key in keys) keys[e.key] = true
})
window.addEventListener('keyup', (e) => {
  if (e.key in keys) keys[e.key] = false
})

// Level selector
let currentLevel = 0
createLevelSelector((levelId) => {
  currentLevel = levelId
  resetJourney()
})

// ============================================
// JOURNEY STATE
// ============================================

let currentStop    = -1
let panelOpen      = false
let driving        = false
let carSpeed       = 0
let journeyStarted = false
let visited        = new Array(STOP_POSITIONS.length).fill(false)

const MAX_SPEED = 0.22
const ACCEL     = 0.007
const DECEL     = 0.005

// ── Progress dots ──
function refreshDots() {
  for (let i = 0; i < STOP_POSITIONS.length; i++) {
    if (visited[i])                 hud.setDot(i, 'visited')
    else if (i === currentStop + 1) hud.setDot(i, 'current')
    else                            hud.setDot(i, 'future')
  }
}
refreshDots()

// ── Reset journey ──
function resetJourney() {
  currentStop = -1
  panelOpen   = false
  driving     = false
  carSpeed    = 0
  visited     = new Array(STOP_POSITIONS.length).fill(false)
  car.position.set(0, 0, 4)
  panel.hide()
  hud.setDriveText('▶  Begin the Journey')
  hud.setStation('')
  refreshDots()
}

// ── Arrive at masjid ──
function arriveAt(index) {
  driving        = false
  carSpeed       = 0
  visited[index] = true
  currentStop    = index

  glowFx.triggerArrivalFlash()
  glowFx.triggerShake()
  sound.onArrive()

  const levelData = KNOWLEDGE[currentLevel] ?? KNOWLEDGE[0]
  const data      = levelData[index]

  hud.setStation(data.masjid)
  hud.setDriveText('📖  Reading...')
  refreshDots()

  setTimeout(() => {
    panelOpen = true
    sound.onPageOpen()
    panel.show(data)
  }, 700)
}

// ── Drive button ──
hud.onDrive(() => {
  if (panelOpen || driving) return
  sound.init()
  const next = currentStop + 1
  if (next >= STOP_POSITIONS.length) return
  driving = true
  hud.setDriveText('⋯  Travelling to Masjid...')
  hud.setStation('')
})

// ── Panel continue ──
panel.onContinue(() => {
  sound.onPageClose()
  panel.hide()
  panelOpen = false
  const next = currentStop + 1
  if (next >= STOP_POSITIONS.length) {
    hud.setDriveText('✓  Alhamdulillah — Journey Complete')
    hud.setStation('May Allah accept · آمين')
  } else {
    hud.setDriveText('▶  Drive to Next Masjid')
    hud.setStation('')
  }
  refreshDots()
})

// ── Loading begin ──
loading.onBegin(() => {
  journeyStarted = true
  sound.init()
})

// ============================================
// RESIZE
// ============================================

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// ============================================
// ANIMATION LOOP
// ============================================

const clock = new THREE.Clock()

function animate() {
  requestAnimationFrame(animate)
  const elapsed = clock.getElapsedTime()
  clock.getDelta()

  // ── Sky ──
  stars.material.opacity = 0.75 + Math.sin(elapsed * 0.5) * 0.15
  moon.position.x        = -60  + Math.sin(elapsed * 0.05) * 2

  // ── Lamps ──
  lampLights.forEach((l, i) => {
    l.intensity = 1.8 + Math.sin(elapsed * 3 + i * 0.7) * 0.3
  })

  // ── Masjid lights ──
  masjids.forEach((m, i) => {
    m.masjidLight.intensity = 3.0 + Math.sin(elapsed * 1.2 + i * 1.5) * 0.8
    m.groundGlow.intensity  = 1.8 + Math.sin(elapsed * 1.8 + i * 2.1) * 0.5
  })

  // ── Road markers ──
  markers.forEach((m, i) => {
    m.ring.material.opacity = 0.5  + Math.sin(elapsed * 2.2 + i) * 0.28
    m.dot.material.opacity  = 0.15 + Math.sin(elapsed * 2.2 + i) * 0.1
  })

  // ── Golden particles ──
  particles.update(elapsed)

  // ── Car movement ──
  if (!panelOpen && journeyStarted) {
    const goForward = driving || keys.ArrowUp || keys.w
    const goBack    = keys.ArrowDown || keys.s

    if (goForward) {
      carSpeed = Math.min(carSpeed + ACCEL, MAX_SPEED)
    } else if (goBack) {
      carSpeed = Math.max(carSpeed - ACCEL, -MAX_SPEED * 0.4)
    } else {
      if (carSpeed > 0) carSpeed = Math.max(0, carSpeed - DECEL)
      if (carSpeed < 0) carSpeed = Math.min(0, carSpeed + DECEL)
    }

    car.position.z -= carSpeed
    car.rotation.x  = carSpeed * 0.25

    // Wheel spin
    car.children.forEach((child) => {
      if (child.geometry?.type === 'CylinderGeometry') {
        child.rotation.x += carSpeed * 1.5
      }
    })

    // Check arrival
    if (driving) {
      const nextIdx = currentStop + 1
      if (nextIdx < STOP_POSITIONS.length) {
        if (car.position.z <= STOP_POSITIONS[nextIdx].z + 4) {
          arriveAt(nextIdx)
        }
      }
    }

    // Sound
    sound.update(Math.abs(carSpeed) / MAX_SPEED)
    if (car.position.z < -160) sound.onPassTree()
  }

  // ── Headlights ──
  const frontZ = car.position.z - 2.0
  spotL.position.set(car.position.x - 0.62, car.position.y + 0.68, frontZ)
  spotR.position.set(car.position.x + 0.62, car.position.y + 0.68, frontZ)
  targetL.position.set(car.position.x - 1.8, car.position.y - 0.3, car.position.z - 28)
  targetR.position.set(car.position.x + 1.8, car.position.y - 0.3, car.position.z - 28)
  roadLight.position.set(car.position.x, 0.5, frontZ - 3)
  spotL.intensity = 18 + Math.sin(elapsed * 30) * 0.4
  spotR.intensity = 18 + Math.sin(elapsed * 30 + 0.3) * 0.4

  // ── Camera ──
  camera.position.x += (car.position.x       - camera.position.x) * 0.08
  camera.position.y += (car.position.y + 3.2 - camera.position.y) * 0.08
  camera.position.z += (car.position.z + 8   - camera.position.z) * 0.08
  camera.lookAt(
    car.position.x,
    car.position.y + 1,
    car.position.z - 10
  )

  renderer.render(scene, camera)
}

animate()
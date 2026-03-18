import * as THREE from 'three'

// ============================================
// CRESCENT MOON SYMBOL
// ============================================

function createCrescent(parent, x, y, z, scale = 0.5) {
  const shape = new THREE.Shape()
  shape.absarc(0, 0, 1, 0, Math.PI * 2, false)

  const hole = new THREE.Path()
  hole.absarc(0.35, 0.1, 0.78, 0, Math.PI * 2, true)
  shape.holes.push(hole)

  const geo = new THREE.ShapeGeometry(shape, 32)
  const mat = new THREE.MeshBasicMaterial({
    color: 0xf5d060,
    side: THREE.DoubleSide,
  })
  const crescent = new THREE.Mesh(geo, mat)
  crescent.scale.setScalar(scale)
  crescent.position.set(x, y, z)
  parent.add(crescent)
}

// ============================================
// MINARET BUILDER
// ============================================

function buildMinaret(parent, x, y, z) {
  const group = new THREE.Group()

  // Base block
  const baseGeo = new THREE.BoxGeometry(1.4, 1.8, 1.4)
  const baseMat = new THREE.MeshLambertMaterial({ color: 0x5a4e32 })
  const base    = new THREE.Mesh(baseGeo, baseMat)
  base.position.y = 0.9
  group.add(base)

  // Main shaft
  const shaftGeo = new THREE.CylinderGeometry(0.42, 0.5, 10, 12)
  const shaftMat = new THREE.MeshLambertMaterial({ color: 0x4a4028 })
  const shaft    = new THREE.Mesh(shaftGeo, shaftMat)
  shaft.position.y = 6.8
  group.add(shaft)

  // Balcony ring
  const balconyGeo = new THREE.TorusGeometry(0.68, 0.16, 10, 24)
  const balconyMat = new THREE.MeshLambertMaterial({ color: 0x8a7440 })
  const balcony    = new THREE.Mesh(balconyGeo, balconyMat)
  balcony.rotation.x = Math.PI / 2
  balcony.position.y = 10.5
  group.add(balcony)

  // Upper thin shaft
  const upperGeo = new THREE.CylinderGeometry(0.22, 0.38, 3.5, 10)
  const upperMat = new THREE.MeshLambertMaterial({ color: 0x4a4028 })
  const upper    = new THREE.Mesh(upperGeo, upperMat)
  upper.position.y = 13.5
  group.add(upper)

  // Pointed tip
  const tipGeo = new THREE.ConeGeometry(0.25, 1.8, 10)
  const tipMat = new THREE.MeshLambertMaterial({ color: 0xd4a020 })
  const tip    = new THREE.Mesh(tipGeo, tipMat)
  tip.position.y = 16
  group.add(tip)

  // Crescent on top
  createCrescent(group, 0, 17.2, 0, 0.3)

  // Minaret warm light
  const mLight = new THREE.PointLight(0xffd060, 1.5, 16)
  mLight.position.y = 10
  group.add(mLight)

  group.position.set(x, y, z)
  parent.add(group)
}

// ============================================
// SINGLE MASJID BUILDER
// ============================================

function createMasjid(scene, x, z, side) {
  const group = new THREE.Group()

  // ── Main hall ──
  const hallGeo = new THREE.BoxGeometry(14, 7, 12)
  const hallMat = new THREE.MeshLambertMaterial({ color: 0x5a4e32 })
  const hall    = new THREE.Mesh(hallGeo, hallMat)
  hall.position.set(0, 3.5, 0)
  hall.castShadow    = true
  hall.receiveShadow = true
  group.add(hall)

  // ── Front facade ──
  const facadeGeo = new THREE.BoxGeometry(14, 7, 0.5)
  const facadeMat = new THREE.MeshLambertMaterial({ color: 0x7a6a42 })
  const facade    = new THREE.Mesh(facadeGeo, facadeMat)
  facade.position.set(0, 3.5, 6.25)
  group.add(facade)

  // ── Three arch panels on facade ──
  for (let i = -1; i <= 1; i++) {
    // Arch rect base
    const aGeo = new THREE.BoxGeometry(2.4, 4, 0.3)
    const aMat = new THREE.MeshLambertMaterial({ color: 0x9a8650 })
    const a    = new THREE.Mesh(aGeo, aMat)
    a.position.set(i * 4, 2.5, 6.45)
    group.add(a)

    // Arch top semicircle
    const archGeo = new THREE.CylinderGeometry(
      1.2, 1.2, 0.3, 16, 1, false, 0, Math.PI
    )
    const archMat = new THREE.MeshLambertMaterial({ color: 0x9a8650 })
    const arch    = new THREE.Mesh(archGeo, archMat)
    arch.rotation.x = Math.PI / 2
    arch.position.set(i * 4, 4.7, 6.45)
    group.add(arch)

    // Arch inner dark void
    const voidGeo = new THREE.BoxGeometry(1.9, 3.5, 0.35)
    const voidMat = new THREE.MeshLambertMaterial({ color: 0x1a1408 })
    const archVoid = new THREE.Mesh(voidGeo, voidMat)
    archVoid.position.set(i * 4, 2.3, 6.55)
    group.add(archVoid)
  }

  // ── Main central dome ──
  const domeGeo = new THREE.SphereGeometry(
    3.8, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2
  )
  const domeMat = new THREE.MeshLambertMaterial({ color: 0x2a5a3a })
  const dome    = new THREE.Mesh(domeGeo, domeMat)
  dome.position.set(0, 7, -1)
  dome.castShadow = true
  group.add(dome)

  // Dome drum (base cylinder)
  const drumGeo = new THREE.CylinderGeometry(3.8, 3.8, 1.2, 24)
  const drumMat = new THREE.MeshLambertMaterial({ color: 0x6a5c3a })
  const drum    = new THREE.Mesh(drumGeo, drumMat)
  drum.position.set(0, 6.4, -1)
  group.add(drum)

  // Dome ring decoration
  const ringGeo = new THREE.TorusGeometry(3.85, 0.22, 10, 36)
  const ringMat = new THREE.MeshLambertMaterial({ color: 0xb09040 })
  const ring    = new THREE.Mesh(ringGeo, ringMat)
  ring.rotation.x = Math.PI / 2
  ring.position.set(0, 7, -1)
  group.add(ring)

  // Dome finial
  const finGeo = new THREE.ConeGeometry(0.22, 1.5, 8)
  const finMat = new THREE.MeshLambertMaterial({ color: 0xd4a020 })
  const fin    = new THREE.Mesh(finGeo, finMat)
  fin.position.set(0, 11, -1)
  group.add(fin)

  // Main crescent
  createCrescent(group, 0, 12.8, -1, 0.65)

  // ── Two side domes ──
  ;[-4.5, 4.5].forEach((dx) => {
    const sdGeo = new THREE.SphereGeometry(
      1.8, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2
    )
    const sdMat = new THREE.MeshLambertMaterial({ color: 0x2a5a3a })
    const sd    = new THREE.Mesh(sdGeo, sdMat)
    sd.position.set(dx, 7.2, -0.5)
    group.add(sd)

    const sdDrumGeo = new THREE.CylinderGeometry(1.8, 1.8, 0.8, 16)
    const sdDrum    = new THREE.Mesh(sdDrumGeo, drumMat)
    sdDrum.position.set(dx, 6.8, -0.5)
    group.add(sdDrum)

    const sfGeo = new THREE.ConeGeometry(0.15, 1.0, 8)
    const sf    = new THREE.Mesh(sfGeo, finMat)
    sf.position.set(dx, 9.4, -0.5)
    group.add(sf)

    createCrescent(group, dx, 10.6, -0.5, 0.35)
  })

  // ── Four minarets ──
  ;[-6.5, 6.5].forEach((dx) => {
    buildMinaret(group, dx, 0, 5)
    buildMinaret(group, dx, 0, -5)
  })

  // ── Courtyard floor ──
  const yardGeo = new THREE.PlaneGeometry(18, 16)
  const yardMat = new THREE.MeshLambertMaterial({ color: 0x3a3020 })
  const yard    = new THREE.Mesh(yardGeo, yardMat)
  yard.rotation.x = -Math.PI / 2
  yard.position.set(0, 0.02, 0)
  group.add(yard)

  // Courtyard tile pattern (cross lines)
  for (let ti = -3; ti <= 3; ti++) {
    const tileGeo = new THREE.PlaneGeometry(0.08, 14)
    const tileMat = new THREE.MeshBasicMaterial({
      color: 0x5a4a28,
      transparent: true,
      opacity: 0.5,
    })
    const tileH = new THREE.Mesh(tileGeo, tileMat)
    tileH.rotation.x = -Math.PI / 2
    tileH.position.set(ti * 2.5, 0.03, 0)
    group.add(tileH)

    const tileV = new THREE.Mesh(tileGeo, tileMat)
    tileV.rotation.x = -Math.PI / 2
    tileV.rotation.z = Math.PI / 2
    tileV.position.set(0, 0.03, ti * 2.2)
    group.add(tileV)
  }

  // ── Courtyard boundary walls ──
  const wallMat = new THREE.MeshLambertMaterial({ color: 0x5a4e32 })

  ;[-8, 8].forEach((wx) => {
    const wGeo = new THREE.BoxGeometry(0.5, 2, 16)
    const w    = new THREE.Mesh(wGeo, wallMat)
    w.position.set(wx, 1, 0)
    group.add(w)
  })

  // Front wall with gate gap
  ;[-5, 5].forEach((wx) => {
    const wGeo = new THREE.BoxGeometry(5, 2, 0.5)
    const w    = new THREE.Mesh(wGeo, wallMat)
    w.position.set(wx > 0 ? 6.5 : -6.5, 1, 8)
    group.add(w)
  })

  // Gate pillars
  ;[-1.4, 1.4].forEach((gx) => {
    const gpGeo = new THREE.CylinderGeometry(0.25, 0.3, 3.2, 10)
    const gpMat = new THREE.MeshLambertMaterial({ color: 0x9a8650 })
    const gp    = new THREE.Mesh(gpGeo, gpMat)
    gp.position.set(gx, 1.6, 8)
    group.add(gp)

    // Pillar cap
    const capGeo = new THREE.SphereGeometry(0.32, 10, 8)
    const capMat = new THREE.MeshLambertMaterial({ color: 0xd4a020 })
    const cap    = new THREE.Mesh(capGeo, capMat)
    cap.position.set(gx, 3.4, 8)
    group.add(cap)
  })

  // ── Lighting ──
  // Golden dome light
  const domeLight = new THREE.PointLight(0xffd060, 3.5, 40)
  domeLight.position.set(0, 10, 0)
  group.add(domeLight)

  // Ground courtyard glow
  const groundGlow = new THREE.PointLight(0xf0a820, 2.0, 25)
  groundGlow.position.set(0, 2, 4)
  group.add(groundGlow)

  // Front entrance spotlight
  const entranceLight = new THREE.SpotLight(0xffd080, 4, 30, Math.PI / 5, 0.4)
  entranceLight.position.set(0, 12, 8)
  entranceLight.target.position.set(0, 0, 6)
  group.add(entranceLight)
  group.add(entranceLight.target)

  // Wall wash lights
  ;[-5, 5].forEach((lx) => {
    const wl = new THREE.PointLight(0xffcc60, 1.5, 18)
    wl.position.set(lx, 5, 5)
    group.add(wl)
  })

  group.position.set(x, 0, z)
  scene.add(group)

  return { group, masjidLight: domeLight, groundGlow }
}

// ============================================
// STOP MARKER ON ROAD
// ============================================

function createStopMarker(scene, z) {
  const ringGeo = new THREE.RingGeometry(1.2, 1.6, 32)
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xf0c040,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8,
  })
  const ring = new THREE.Mesh(ringGeo, ringMat)
  ring.rotation.x = -Math.PI / 2
  ring.position.set(0, 0.05, z)
  scene.add(ring)

  const dotGeo = new THREE.CircleGeometry(0.8, 32)
  const dotMat = new THREE.MeshBasicMaterial({
    color: 0xf0c040,
    transparent: true,
    opacity: 0.25,
  })
  const dot = new THREE.Mesh(dotGeo, dotMat)
  dot.rotation.x = -Math.PI / 2
  dot.position.set(0, 0.05, z)
  scene.add(dot)

  return { ring, dot }
}

// ============================================
// STOP POSITIONS
// ============================================

export const STOP_POSITIONS = [
  { z: -55,  side: 'right', x:  18 },
  { z: -115, side: 'left',  x: -18 },
  { z: -175, side: 'right', x:  18 },
  { z: -235, side: 'left',  x: -18 },
]

// ============================================
// BUILD ALL MASJIDS
// ============================================

export function buildMasjids(scene) {
  const masjids = []
  const markers = []

  STOP_POSITIONS.forEach((stop) => {
    const masjid = createMasjid(scene, stop.x, stop.z, stop.side)
    masjids.push(masjid)

    const marker = createStopMarker(scene, stop.z)
    markers.push(marker)
  })

  return { masjids, markers }
}
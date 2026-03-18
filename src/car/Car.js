import * as THREE from 'three'

export function createCar(scene) {
  const group = new THREE.Group()

  // ── Main body ──
  const bodyGeo = new THREE.BoxGeometry(1.8, 0.7, 4)
  const bodyMat = new THREE.MeshLambertMaterial({ color: 0x1a3a5c })
  const body = new THREE.Mesh(bodyGeo, bodyMat)
  body.position.y = 0.6
  body.castShadow = true
  group.add(body)

  // ── Cabin / roof ──
  const cabGeo = new THREE.BoxGeometry(1.5, 0.6, 2.2)
  const cabMat = new THREE.MeshLambertMaterial({ color: 0x112840 })
  const cab = new THREE.Mesh(cabGeo, cabMat)
  cab.position.set(0, 1.2, 0.1)
  group.add(cab)

  // ── Windshield ──
  const windGeo = new THREE.PlaneGeometry(1.4, 0.55)
  const windMat = new THREE.MeshBasicMaterial({
    color: 0x4488aa,
    transparent: true,
    opacity: 0.4,
  })
  const windshield = new THREE.Mesh(windGeo, windMat)
  windshield.position.set(0, 1.22, -1.12)
  windshield.rotation.x = 0.25
  group.add(windshield)

  // ── Wheels ──
  const wheelPositions = [
    { x: -1.0, z: -1.3 },
    { x:  1.0, z: -1.3 },
    { x: -1.0, z:  1.3 },
    { x:  1.0, z:  1.3 },
  ]

  wheelPositions.forEach(({ x, z }) => {
    const tireGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.28, 14)
    const tireMat = new THREE.MeshLambertMaterial({ color: 0x111111 })
    const tire = new THREE.Mesh(tireGeo, tireMat)
    tire.rotation.z = Math.PI / 2
    tire.position.set(x, 0.42, z)
    group.add(tire)

    const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.3, 10)
    const rimMat = new THREE.MeshLambertMaterial({ color: 0x888888 })
    const rim = new THREE.Mesh(rimGeo, rimMat)
    rim.rotation.z = Math.PI / 2
    rim.position.set(x, 0.42, z)
    group.add(rim)
  })

  // ── Headlight glass (glowing bulbs on front) ──
  for (let side = -1; side <= 1; side += 2) {
    // Outer lens housing
    const housingGeo = new THREE.BoxGeometry(0.38, 0.22, 0.12)
    const housingMat = new THREE.MeshLambertMaterial({ color: 0x222222 })
    const housing = new THREE.Mesh(housingGeo, housingMat)
    housing.position.set(side * 0.62, 0.68, -2.01)
    group.add(housing)

    // Inner bright bulb
    const bulbGeo = new THREE.SphereGeometry(0.13, 10, 10)
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfffde8 })
    const bulb = new THREE.Mesh(bulbGeo, bulbMat)
    bulb.position.set(side * 0.62, 0.68, -2.03)
    group.add(bulb)

    // Lens flare ring
    const ringGeo = new THREE.RingGeometry(0.13, 0.19, 16)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfff0a0,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.position.set(side * 0.62, 0.68, -2.06)
    group.add(ring)
  }

  // ── Tail lights ──
  for (let side = -1; side <= 1; side += 2) {
    const tlGeo = new THREE.BoxGeometry(0.3, 0.18, 0.08)
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xdd1100 })
    const tl = new THREE.Mesh(tlGeo, tlMat)
    tl.position.set(side * 0.65, 0.65, 2.02)
    group.add(tl)
  }

  // ── Add car to scene first ──
  group.position.set(0, 0, 4)
  scene.add(group)

  // ── Headlight SpotLights (added to SCENE, not group) ──
  // These must be in scene so targets work correctly

  const spotSettings = {
    color: 0xfff8e0,
    intensity: 18,
    distance: 55,
    angle: Math.PI / 10,
    penumbra: 0.35,
    decay: 1.2,
  }

  // Left headlight
  const spotL = new THREE.SpotLight(
    spotSettings.color,
    spotSettings.intensity,
    spotSettings.distance,
    spotSettings.angle,
    spotSettings.penumbra,
    spotSettings.decay
  )
  spotL.position.set(-0.62, 0.68, 2)  // offset from car front
  scene.add(spotL)

  const targetL = new THREE.Object3D()
  targetL.position.set(-2, -0.4, -30)
  scene.add(targetL)
  spotL.target = targetL

  // Right headlight
  const spotR = new THREE.SpotLight(
    spotSettings.color,
    spotSettings.intensity,
    spotSettings.distance,
    spotSettings.angle,
    spotSettings.penumbra,
    spotSettings.decay
  )
  spotR.position.set(0.62, 0.68, 2)
  scene.add(spotR)

  const targetR = new THREE.Object3D()
  targetR.position.set(2, -0.4, -30)
  scene.add(targetR)
  spotR.target = targetR

  // ── Road illumination light (pool of light under car front) ──
  const roadLight = new THREE.PointLight(0xfff0cc, 1.5, 12)
  roadLight.position.set(0, 0.5, 2)
  scene.add(roadLight)

  // Return group + lights so main.js can update them every frame
  return {
    mesh: group,
    spotL,
    spotR,
    targetL,
    targetR,
    roadLight,
  }
}
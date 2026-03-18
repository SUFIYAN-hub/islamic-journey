import * as THREE from 'three'

export function createSky(scene) {
  // Sky sphere
  const skyGeo = new THREE.SphereGeometry(250, 32, 16)
  const skyMat = new THREE.MeshBasicMaterial({
    color: 0x05040f,
    side: THREE.BackSide,
  })
  const sky = new THREE.Mesh(skyGeo, skyMat)
  scene.add(sky)

  // Moon
  const moonGeo = new THREE.SphereGeometry(4, 32, 32)
  const moonMat = new THREE.MeshBasicMaterial({ color: 0xf5e8c0 })
  const moon = new THREE.Mesh(moonGeo, moonMat)
  moon.position.set(-60, 55, -150)
  scene.add(moon)

  const moonLight = new THREE.PointLight(0xd4c9a0, 0.8, 300)
  moonLight.position.set(-60, 55, -150)
  scene.add(moonLight)

  // Stars
  const starGeo = new THREE.BufferGeometry()
  const starCount = 3000
  const positions = new Float32Array(starCount * 3)

  for (let i = 0; i < starCount; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 400
    positions[i * 3 + 1] = 10 + Math.random() * 150
    positions[i * 3 + 2] = (Math.random() - 0.5) * 400
  }

  starGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  )

  const starMat = new THREE.PointsMaterial({
    color: 0xfff8e8,
    size: 0.35,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.9,
  })

  const stars = new THREE.Points(starGeo, starMat)
  scene.add(stars)

  // Return things we need to animate
  return { stars, moon }
}
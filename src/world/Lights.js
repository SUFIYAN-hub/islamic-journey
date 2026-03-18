import * as THREE from 'three'

export function createLighting(scene) {
  // Strong ambient so everything is visible
  const ambient = new THREE.AmbientLight(0x8899cc, 1.8)
  scene.add(ambient)

  // Main moonlight — brighter
  const dirLight = new THREE.DirectionalLight(0xddd5c0, 1.2)
  dirLight.position.set(-50, 80, 50)
  dirLight.castShadow = true
  dirLight.shadow.mapSize.width  = 2048
  dirLight.shadow.mapSize.height = 2048
  scene.add(dirLight)

  // Second fill light from opposite side
  const fillLight = new THREE.DirectionalLight(0x8899bb, 0.6)
  fillLight.position.set(50, 40, -80)
  scene.add(fillLight)

  // Soft ground bounce light
  const groundBounce = new THREE.HemisphereLight(0x334466, 0x221a10, 0.8)
  scene.add(groundBounce)
}

export function createStreetLamps(scene) {
  const lampLights = []

  function createLamp(x, z) {
    const group = new THREE.Group()

    // Pole
    const poleGeo = new THREE.CylinderGeometry(0.06, 0.08, 6, 8)
    const poleMat = new THREE.MeshLambertMaterial({ color: 0x2a2a30 })
    const pole    = new THREE.Mesh(poleGeo, poleMat)
    pole.position.y = 3
    group.add(pole)

    // Arm
    const armGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.5, 8)
    const armMat = new THREE.MeshLambertMaterial({ color: 0x2a2a30 })
    const arm    = new THREE.Mesh(armGeo, armMat)
    arm.rotation.z = Math.PI / 2
    arm.position.set(x > 0 ? -0.75 : 0.75, 6.1, 0)
    group.add(arm)

    // Lamp head
    const headGeo = new THREE.SphereGeometry(0.3, 10, 10)
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff0c0 })
    const head    = new THREE.Mesh(headGeo, headMat)
    head.position.set(x > 0 ? -1.5 : 1.5, 6.1, 0)
    group.add(head)

    // Light
    const light = new THREE.PointLight(0xffd080, 2.0, 28)
    light.position.set(x > 0 ? -1.5 : 1.5, 6.0, 0)
    group.add(light)

    group.position.set(x, 0, z)
    scene.add(group)

    return light
  }

  for (let i = 0; i < 40; i++) {
    const z = -i * 9 - 5
    lampLights.push(createLamp(-6.5, z))
    lampLights.push(createLamp(6.5, z))
  }

  return lampLights
}
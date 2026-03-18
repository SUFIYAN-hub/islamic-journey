import * as THREE from 'three'

function createHouse(scene, x, z) {
  const group = new THREE.Group()

  // Body
  const bodyGeo = new THREE.BoxGeometry(4, 3, 4)
  const bodyMat = new THREE.MeshLambertMaterial({ color: 0x2a1f14 })
  const body = new THREE.Mesh(bodyGeo, bodyMat)
  body.position.y = 1.5
  group.add(body)

  // Roof
  const roofGeo = new THREE.ConeGeometry(3.2, 2, 4)
  const roofMat = new THREE.MeshLambertMaterial({ color: 0x3a1a10 })
  const roof = new THREE.Mesh(roofGeo, roofMat)
  roof.rotation.y = Math.PI / 4
  roof.position.y = 4
  group.add(roof)

  // Door
  const doorGeo = new THREE.PlaneGeometry(0.8, 1.4)
  const doorMat = new THREE.MeshBasicMaterial({ color: 0x5a3520 })
  const door = new THREE.Mesh(doorGeo, doorMat)
  door.position.set(0, 0.7, 2.01)
  group.add(door)

  // Window
  const winGeo = new THREE.PlaneGeometry(0.7, 0.6)
  const winMat = new THREE.MeshBasicMaterial({ color: 0xf5c840 })
  const win = new THREE.Mesh(winGeo, winMat)
  win.position.set(1.2, 1.8, 2.01)
  group.add(win)

  // Warm light inside
  const houseLight = new THREE.PointLight(0xf5c030, 0.6, 10)
  houseLight.position.set(0, 2, 2.5)
  group.add(houseLight)

  group.position.set(x, 0, z)
  scene.add(group)
}

export function buildVillage(scene) {
  for (let i = 0; i < 10; i++) {
    const z = -220 - i * 14
    createHouse(scene, -10 - Math.random() * 4, z)
    createHouse(scene, 10 + Math.random() * 4, z)
  }
}
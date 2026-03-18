import * as THREE from 'three'

const cityColors = [0x16141c, 0x12121a, 0x14161e, 0x181420, 0x101018]

function createBuilding(scene, x, z, width, height, depth, color) {
  const group = new THREE.Group()

  const bGeo = new THREE.BoxGeometry(width, height, depth)
  const bMat = new THREE.MeshLambertMaterial({ color })
  const building = new THREE.Mesh(bGeo, bMat)
  building.position.y = height / 2
  building.castShadow = true
  group.add(building)

  // Windows
  const winColors = [0xc8a840, 0x282215, 0xfff0c0, 0x282215, 0xc8a840]
  const cols = Math.floor(width / 1.4)
  const rows = Math.floor(height / 2.5)

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() > 0.3) {
        const wGeo = new THREE.PlaneGeometry(0.55, 0.7)
        const wMat = new THREE.MeshBasicMaterial({
          color: winColors[Math.floor(Math.random() * winColors.length)],
        })
        const win = new THREE.Mesh(wGeo, wMat)
        win.position.set(
          -width / 2 + c * 1.4 + 0.9,
          r * 2.5 + 1.5,
          depth / 2 + 0.01
        )
        group.add(win)
      }
    }
  }

  group.position.set(x, 0, z)
  scene.add(group)
}

export function buildCity(scene) {
  for (let i = 0; i < 18; i++) {
    const z = -i * 12 - 10
    const h1 = 10 + Math.random() * 18
    const h2 = 8 + Math.random() * 14

    createBuilding(
      scene,
      -10 - Math.random() * 3, z,
      4 + Math.random() * 3, h1,
      4 + Math.random() * 2,
      cityColors[Math.floor(Math.random() * cityColors.length)]
    )
    createBuilding(
      scene,
      10 + Math.random() * 3, z,
      4 + Math.random() * 3, h2,
      4 + Math.random() * 2,
      cityColors[Math.floor(Math.random() * cityColors.length)]
    )
  }
}
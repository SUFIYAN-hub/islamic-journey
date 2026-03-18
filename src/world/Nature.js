import * as THREE from 'three'

function createTree(scene, x, z, scale = 1) {
  const group = new THREE.Group()

  // Trunk
  const trunkGeo = new THREE.CylinderGeometry(
    0.15 * scale, 0.22 * scale, 2 * scale, 7
  )
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x2a1a0a })
  const trunk = new THREE.Mesh(trunkGeo, trunkMat)
  trunk.position.y = scale
  group.add(trunk)

  // Layered cones
  const layers = [
    { r: 1.4 * scale, h: 2.5 * scale, y: 2.2 * scale },
    { r: 1.1 * scale, h: 2.2 * scale, y: 3.5 * scale },
    { r: 0.7 * scale, h: 1.8 * scale, y: 4.8 * scale },
  ]

  layers.forEach(({ r, h, y }) => {
    const cGeo = new THREE.ConeGeometry(r, h, 8)
    const cMat = new THREE.MeshLambertMaterial({
      color: new THREE.Color(
        0.04 + Math.random() * 0.03,
        0.14 + Math.random() * 0.06,
        0.04 + Math.random() * 0.02
      ),
    })
    const cone = new THREE.Mesh(cGeo, cMat)
    cone.position.y = y
    group.add(cone)
  })

  group.position.set(x, 0, z)
  group.rotation.y = Math.random() * Math.PI
  scene.add(group)
}

function createMountain(scene, x, z, width, height, color) {
  const shape = new THREE.Shape()
  shape.moveTo(-width / 2, 0)
  shape.lineTo(0, height)
  shape.lineTo(width / 2, 0)
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 18,
    bevelEnabled: false,
  })
  const mat = new THREE.MeshLambertMaterial({ color })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(x - width / 2, 0, z)
  scene.add(mesh)
}

export function buildNature(scene) {
  // Trees near village
  for (let i = 0; i < 30; i++) {
    const z = -180 - Math.random() * 80
    createTree(scene, -8 - Math.random() * 12, z, 0.8 + Math.random() * 0.5)
    createTree(scene, 8 + Math.random() * 12, z, 0.8 + Math.random() * 0.5)
  }

  // Dense forest
  for (let i = 0; i < 50; i++) {
    const z = -300 - Math.random() * 60
    createTree(scene, -7 - Math.random() * 18, z, 1 + Math.random() * 0.8)
    createTree(scene, 7 + Math.random() * 18, z, 1 + Math.random() * 0.8)
  }

  // Mountains
  const mColors = [0x0e1218, 0x0c1015, 0x10141a, 0x0a0e12]
  createMountain(scene, -35, -280, 40, 35, mColors[0])
  createMountain(scene, -55, -300, 35, 28, mColors[1])
  createMountain(scene, -20, -310, 30, 22, mColors[2])
  createMountain(scene, -70, -290, 45, 40, mColors[3])
  createMountain(scene, 35,  -280, 40, 35, mColors[1])
  createMountain(scene, 55,  -300, 35, 28, mColors[2])
  createMountain(scene, 20,  -310, 30, 22, mColors[0])
  createMountain(scene, 70,  -290, 45, 40, mColors[3])

  // Snow caps
  const snowMat = new THREE.MeshBasicMaterial({
    color: 0xe8e0d0,
    transparent: true,
    opacity: 0.7,
  })
  ;[
    { x: -35, z: -280, h: 35 },
    { x: -70, z: -290, h: 40 },
    { x: 35,  z: -280, h: 35 },
    { x: 70,  z: -290, h: 40 },
  ].forEach(({ x, z, h }) => {
    const sGeo = new THREE.ConeGeometry(4, 6, 4)
    const snow = new THREE.Mesh(sGeo, snowMat)
    snow.position.set(x, h - 1, z + 9)
    scene.add(snow)
  })
}
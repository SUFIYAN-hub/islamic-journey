import * as THREE from 'three'

export function createRoad(scene) {
  // Main road
  const roadGeo = new THREE.PlaneGeometry(7, 350)
  const roadMat = new THREE.MeshLambertMaterial({ color: 0x1a1a22 })
  const road = new THREE.Mesh(roadGeo, roadMat)
  road.rotation.x = -Math.PI / 2
  road.position.set(0, 0.01, -170)
  scene.add(road)

  // Center dashes
  for (let i = 0; i < 60; i++) {
    const dashGeo = new THREE.PlaneGeometry(0.15, 3)
    const dashMat = new THREE.MeshBasicMaterial({
      color: 0xf5e0a0,
      transparent: true,
      opacity: 0.5,
    })
    const dash = new THREE.Mesh(dashGeo, dashMat)
    dash.rotation.x = -Math.PI / 2
    dash.position.set(0, 0.02, -i * 6 - 4)
    scene.add(dash)
  }

  // Sidewalks
  for (let side = -1; side <= 1; side += 2) {
    const swGeo = new THREE.PlaneGeometry(2.5, 350)
    const swMat = new THREE.MeshLambertMaterial({ color: 0x1e1e24 })
    const sw = new THREE.Mesh(swGeo, swMat)
    sw.rotation.x = -Math.PI / 2
    sw.position.set(side * 4.75, 0.005, -170)
    scene.add(sw)
  }

  // Ground
  const groundGeo = new THREE.PlaneGeometry(200, 400)
  const groundMat = new THREE.MeshLambertMaterial({ color: 0x0d0d10 })
  const ground = new THREE.Mesh(groundGeo, groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.position.set(0, 0, -195)
  scene.add(ground)
}
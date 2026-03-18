import * as THREE from 'three'

export function createMasjidParticles(scene, stopPositions) {
  const allParticles = []

  stopPositions.forEach((stop, i) => {
    const count    = 120
    const geo      = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const speeds    = new Float32Array(count)

    for (let j = 0; j < count; j++) {
      positions[j * 3]     = stop.x + (Math.random() - 0.5) * 18
      positions[j * 3 + 1] = Math.random() * 14
      positions[j * 3 + 2] = stop.z + (Math.random() - 0.5) * 14
      speeds[j]            = 0.008 + Math.random() * 0.015
    }

    geo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    )

    const mat = new THREE.PointsMaterial({
      color:       0xf5d060,
      size:        0.18,
      transparent: true,
      opacity:     0.55,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    allParticles.push({
      points,
      positions,
      speeds,
      count,
      baseX:  stop.x,
      baseZ:  stop.z,
    })
  })

  // Update every frame
  function update(elapsed) {
    allParticles.forEach((p, pi) => {
      const pos = p.points.geometry.attributes.position

      for (let j = 0; j < p.count; j++) {
        // Float upward
        pos.array[j * 3 + 1] += p.speeds[j]

        // Gentle sway
        pos.array[j * 3]     += Math.sin(elapsed * 0.8 + j * 0.3) * 0.003

        // Reset when too high
        if (pos.array[j * 3 + 1] > 16) {
          pos.array[j * 3 + 1] = 0
          pos.array[j * 3]     = p.baseX + (Math.random() - 0.5) * 18
          pos.array[j * 3 + 2] = p.baseZ + (Math.random() - 0.5) * 14
        }
      }

      pos.needsUpdate = true

      // Pulse opacity
      p.points.material.opacity = 0.4 + Math.sin(elapsed * 1.5 + pi) * 0.2
    })
  }

  return { update }
}
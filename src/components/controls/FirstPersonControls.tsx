import { useRef, useEffect, useState } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SCENE_CONFIG } from '../../utils/sceneConfig'

export function FirstPersonControls() {
  const { camera, gl } = useThree()
  const keys = useRef<Record<string, boolean>>({})
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))
  const isLocked = useRef(false)
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const [showLockHint, setShowLockHint] = useState(true)

  useEffect(() => {
    camera.position.set(0, SCENE_CONFIG.playerHeight, 3)
    euler.current.set(0, 0, 0)

    const onKeyDown = (event: KeyboardEvent) => {
      keys.current[event.code] = true
    }

    const onKeyUp = (event: KeyboardEvent) => {
      keys.current[event.code] = false
    }

    const onMouseMove = (event: MouseEvent) => {
      if (!isLocked.current) return
      const sensitivity = 0.002
      euler.current.setFromQuaternion(camera.quaternion)
      euler.current.y -= event.movementX * sensitivity
      euler.current.x -= event.movementY * sensitivity
      euler.current.x = Math.max(-Math.PI / 2 + 0.1, Math.min(Math.PI / 2 - 0.1, euler.current.x))
      camera.quaternion.setFromEuler(euler.current)
    }

    const onPointerLockChange = () => {
      isLocked.current = document.pointerLockElement === gl.domElement
      if (isLocked.current) {
        setShowLockHint(false)
      }
    }

    const onClick = () => {
      if (!isLocked.current) {
        gl.domElement.requestPointerLock()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('keyup', onKeyUp)
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('pointerlockchange', onPointerLockChange)
    gl.domElement.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('pointerlockchange', onPointerLockChange)
      gl.domElement.removeEventListener('click', onClick)
    }
  }, [camera, gl])

  useFrame((_, delta) => {
    const speed = SCENE_CONFIG.playerMoveSpeed
    const damping = 10

    velocity.current.x -= velocity.current.x * damping * delta
    velocity.current.z -= velocity.current.z * damping * delta

    direction.current.z = Number(keys.current['KeyW'] || 0) - Number(keys.current['KeyS'] || 0)
    direction.current.x = Number(keys.current['KeyD'] || 0) - Number(keys.current['KeyA'] || 0)
    direction.current.normalize()

    if (keys.current['KeyW'] || keys.current['KeyS']) {
      velocity.current.z -= direction.current.z * speed * delta * 50
    }
    if (keys.current['KeyA'] || keys.current['KeyD']) {
      velocity.current.x -= direction.current.x * speed * delta * 50
    }

    const moveVector = new THREE.Vector3(velocity.current.x, 0, velocity.current.z)
    moveVector.applyEuler(new THREE.Euler(0, euler.current.y, 0))
    moveVector.multiplyScalar(delta)

    camera.position.add(moveVector)

    camera.position.x = Math.max(
      -SCENE_CONFIG.corridorWidth / 2 + 0.5,
      Math.min(SCENE_CONFIG.corridorWidth / 2 - 0.5, camera.position.x)
    )
    camera.position.z = Math.max(
      -SCENE_CONFIG.corridorLength + 5,
      Math.min(5, camera.position.z)
    )
    camera.position.y = SCENE_CONFIG.playerHeight
  })

  if (showLockHint) {
    return null
  }

  return null
}

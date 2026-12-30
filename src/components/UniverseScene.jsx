import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, useAnimations, Environment } from '@react-three/drei'
import * as THREE from 'three'

// ---- easy settings ----
const FACING = -0.1         // astronaut faces the wrong way? try Math.PI or Math.PI / 2
const LENGTH = 90         // tunnel length
const FOV = 48
const TUNNEL = 'waves'    // 'waves' = glowing wavy rings, 'shapes' = the earlier tunnel
const SPIN = 0.4          // how fast the wavy tunnel rotates (0 = no rotation)

const { clamp, lerp, damp } = THREE.MathUtils
const smooth = (t) => t * t * (3 - 2 * t)

// put an object at a screen position (in pixels), with a height in pixels
function place(obj, size, camZ, depth, x, y, height) {
  const unit = (2 * depth * Math.tan((FOV * Math.PI) / 360)) / size.height
  obj.position.set((x - size.width / 2) * unit, (size.height / 2 - y) * unit, camZ - depth)
  obj.scale.setScalar(height * unit)
}

function Astronaut({ flail }) {
  const { scene, animations } = useGLTF('/models/astronaut.glb')
  const { actions, names } = useAnimations(animations, scene)

  useEffect(() => {
    if (names[0]) actions[names[0]]?.play()
  }, [actions, names])

  // gentle weightless movement of arms and legs (only if the model has bones)
  const bones = useMemo(() => {
    const list = []
    scene.traverse((o) => {
      if (o.isBone && /arm|leg|thigh|shin|knee|elbow/i.test(o.name)) {
        list.push({ bone: o, rest: o.quaternion.clone() })
      }
    })
    return list
  }, [scene])

  useFrame(({ clock }) => {
    if (names.length) return
    bones.forEach(({ bone, rest }, i) => {
      bone.quaternion.copy(rest)
      bone.rotateX(Math.sin(clock.elapsedTime * 1.3 + i * 1.7) * (0.1 + 0.3 * flail.current))
      bone.rotateZ(Math.cos(clock.elapsedTime * 0.9 + i) * 0.06)
    })
  })

  // resize any model to height 1 and centre it
  const fit = useMemo(() => {
    scene.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(scene)
    const s = 1 / box.getSize(new THREE.Vector3()).y
    const c = box.getCenter(new THREE.Vector3())
    return { scale: s, position: [-c.x * s, -c.y * s, -c.z * s] }
  }, [scene])

  return (
    <group scale={fit.scale} position={fit.position}>
      <primitive object={scene} />
    </group>
  )
}

// each part of the tunnel has its own colour and wall pattern
const zones = ['#3fa9ff', '#a855f7', '#2dd4bf', '#f472b6']
const shapes = [6, 4, 3, 8] // hexagon, square, triangle, octagon
const inner = [7, 6.5, 5, 7] // distance from the centre to each wall
const outer = shapes.map((n, i) => inner[i] / Math.cos(Math.PI / n))

function wallTexture(color, type) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  g.fillStyle = '#0a0d22'
  g.fillRect(0, 0, 256, 256)
  // metal panels
  for (let x = 0; x < 4; x++) {
    for (let y = 0; y < 4; y++) {
      g.fillStyle = (x + y) % 2 ? '#141a38' : '#0f1430'
      g.fillRect(x * 64 + 3, y * 64 + 3, 58, 58)
    }
  }
  // glowing lights
  g.fillStyle = g.strokeStyle = color
  g.shadowColor = color
  g.shadowBlur = 16
  g.lineWidth = 4
  if (type === 0) {
    g.fillRect(60, 0, 8, 256)
    g.fillRect(188, 40, 8, 100)
  } else if (type === 1) {
    g.beginPath()
    g.moveTo(128, 20)
    g.lineTo(230, 128)
    g.lineTo(128, 236)
    g.lineTo(26, 128)
    g.closePath()
    g.stroke()
  } else if (type === 2) {
    g.beginPath()
    g.moveTo(32, 0)
    g.lineTo(32, 100)
    g.lineTo(160, 160)
    g.lineTo(160, 256)
    g.stroke()
    g.fillRect(150, 50, 22, 22)
  } else {
    for (let y = 16; y < 256; y += 64) g.fillRect(100, y, 56, 10)
  }
  const texture = new THREE.CanvasTexture(c)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(shapes[type] * 2, 21)
  return texture
}

// ---- wavy tunnel: glowing dotted rings that ripple and swirl ----
const WAVE_RADIUS = 7
// how strong the ripples and the swirl are in each of the four parts
const ripple = [0.09, 0.05, 0.13, 0.08]
const swirl = [0.2, 0.22, 0.2, 0.22]

const waveShape = `
  float waveRadius(float a, float z, float t, float amp) {
    return 1.0 + amp * (0.55 * sin(a * 3.0 + z * 0.31 + t * 0.6)
                      + 0.30 * sin(a * 5.0 - z * 0.53 - t * 0.4)
                      + 0.15 * sin(a * 9.0 + z * 0.91 + t));
  }
`

const waveColor = `
  vec3 waveColor(float a, float z, float dist, float t, float amp, float twist, vec3 tint) {
    float b = a + z * twist + t * ${SPIN.toFixed(2)};
    float w = z * 1.25 + t * 1.4
            + amp * 9.0 * sin(b * 3.0 + z * 0.22)
            + amp * 5.0 * sin(b * 7.0 - z * 0.47 + t * 0.5);
    float ridge = 0.5 + 0.5 * sin(w * 3.0);
    float line = pow(ridge, 14.0);
    float big = pow(0.5 + 0.5 * sin(w * 0.55), 18.0);
    float dots = 0.55 + 0.45 * sin((a + z * twist) * 190.0);
    dots = mix(dots, 0.7, smoothstep(10.0, 30.0, dist));
    vec3 col = tint * 0.035 + tint * line * dots * 0.9 + mix(tint, vec3(1.0), 0.45) * big * 0.9;
    col *= mix(1.0, 0.35, smoothstep(18.0, 45.0, dist));
    col = mix(col, tint * 0.5, smoothstep(30.0, 62.0, dist)); // melts into the light
    return col;
  }
`

const waveVertex = `
  uniform float uTime;
  uniform float uAmp;
  uniform float uTwist;
  varying vec3 vPos;
  ${waveShape}
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    float a = atan(world.y, world.x);
    world.xy *= waveRadius(a + world.z * uTwist + uTime * ${SPIN.toFixed(2)}, world.z, uTime, uAmp);
    vPos = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const waveFragment = `
  uniform float uTime;
  uniform float uAmp;
  uniform float uTwist;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec3 vPos;
  ${waveColor}
  void main() {
    float a = atan(vPos.y, vPos.x);
    float dist = cameraPosition.z - vPos.z;
    gl_FragColor = vec4(waveColor(a, vPos.z, dist, uTime, uAmp, uTwist, uColor), uOpacity);
    #include <colorspace_fragment>
  }
`

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const light = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  light.addColorStop(0, 'rgba(255,255,255,1)')
  light.addColorStop(0.12, 'rgba(220,240,255,0.9)')
  light.addColorStop(0.4, 'rgba(120,170,255,0.3)')
  light.addColorStop(1, 'rgba(120,170,255,0)')
  g.fillStyle = light
  g.fillRect(0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(c)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function Journey({ wrapper, flash, burst, core, fill }) {
  const astro = useRef()
  const planet = useRef()
  const flail = useRef(0)
  const shell = useRef()
  const tubes = useRef()
  const tunnel = useRef()
  const rocks = useRef()
  const scroll = useRef(window.scrollY)
  const busy = useRef(0)
  const content = useRef(0)
  const speedLines = useRef()
  const rim = useRef()
  const dust = useRef()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const walls = useMemo(() => zones.map(wallTexture), [])
  const wave = useRef()
  const endCap = useRef()
  const waveTube = useRef()
  const waveGlow = useRef()
  const glow = useMemo(glowTexture, [])
  const tints = useMemo(() => zones.map((z) => new THREE.Color(z)), [])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: ripple[0] },
      uTwist: { value: swirl[0] },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color(zones[0]) },
    }),
    []
  )
  const streaks = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => {
        const a = i * 2.399
        const r = 1.8 + (i % 9) * 0.45
        return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: (i * 7.3) % 40 }
      }),
    []
  )

  const stones = useMemo(() => {
    const count = window.innerWidth < 1000 ? 35 : 90
    return Array.from({ length: count }, (_, i) => {
      const a = i * 2.399
      const r = 5 + (i % 7)
      return {
        position: [Math.cos(a) * r, Math.sin(a) * r * 0.7, -4 - (i / count) * LENGTH],
        scale: 0.08 + (i % 5) * 0.05,
      }
    })
  }, [])

  const planetMap = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 512
    const g = c.getContext('2d')
    g.fillStyle = '#4a4670'
    g.fillRect(0, 0, 1024, 512)
    // craters of many sizes
    for (let i = 0; i < 700; i++) {
      const x = (i * 613) % 1024
      const y = (i * 397) % 512
      const r = 2 + ((i * i) % 23) * (i % 17 === 0 ? 2.2 : 0.6)
      g.fillStyle = 'rgba(20, 16, 45, 0.45)'
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.fill()
      g.strokeStyle = 'rgba(190, 180, 240, 0.35)'
      g.lineWidth = 1.5
      g.beginPath()
      g.arc(x, y, r, 0.2, Math.PI * 1.1)
      g.stroke()
    }
    const texture = new THREE.CanvasTexture(c)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.wrapS = THREE.RepeatWrapping
    return texture
  }, [])

  useFrame((state, delta) => {
    const { size, camera, clock } = state
    const W = size.width
    const H = size.height
    const wide = W >= 1000
    const contact = document.getElementById('contact')
    const spot = document.getElementById('earth')
    if (!contact || !spot) return

    scroll.current = damp(scroll.current, window.scrollY, 5, delta)
    const s = scroll.current
    const start = H * 0.6
    const contactTop = contact.getBoundingClientRect().top
    const end = contactTop + window.scrollY
    const travel = calm ? 0 : clamp((s - start) / Math.max(end - start, 1), 0, 1)
    const dive = calm ? 0 : clamp(s / (H * 1.2), 0, 1)
    const box = spot.getBoundingClientRect()

    // arrival: q goes 0 -> 1 after the contact section has scrolled away
    const bottom = document.documentElement.scrollHeight - H
    // the flash starts here: a bit more than two screens above the planet
    const flashStart = Math.min(box.top + window.scrollY - H * 2.1, bottom - H)
    const vanishStart = flashStart - H * 0.55
    const q =
      window.scrollY < flashStart
        ? 0.22 * clamp((window.scrollY - vanishStart) / (H * 0.55), 0, 1)
        : 0.22 + 0.78 * clamp((window.scrollY - flashStart) / Math.max(bottom - flashStart, 1), 0, 1)
    const velocity = Math.min(Math.abs(window.scrollY - s) / H, 1)
    const phase = (a, b) => smooth(clamp((q - a) / (b - a), 0, 1))
    const land = calm ? 1 : phase(0.78, 1)

    // vanish -> spark -> flash fills the screen -> astronaut appears
    const grow = clamp((q - 0.22) / 0.33, 0, 1) // bigger number = longer flash
    const covering = !calm && q > 0.22 && q < 0.55
    const bright = !calm && q >= 0.55 && q < 0.86

    // the growing flash sits on top of everything
    burst.current.style.display = covering ? 'block' : 'none'
    const pulse = 1 + 0.35 * Math.sin(grow * Math.PI * 7) * (1 - grow)
    core.current.style.transform = `translate(-50%, -50%) scale(${(0.03 + grow ** 3) * pulse})`
    fill.current.style.opacity = smooth(clamp((grow - 0.75) / 0.25, 0, 1))

    // once the screen is white, the astronaut is drawn in front of the light
    flash.current.style.opacity = bright ? 1 - phase(0.74, 0.86) : 0
    wrapper.current.style.zIndex = bright ? 7 : 1

    const camZ = -travel * LENGTH
    camera.position.z = camZ

    // solid tunnel appears after the portal and ends before the light
    const show = clamp((dive - 0.4) * 2, 0, 1) * (calm || q < 0.55 ? 1 : 0)
    tunnel.current.visible = show > 0.01
    tunnel.current.traverse((o) => {
      if (o.material) o.material.opacity = show
    })
    shell.current.position.z = camZ

    // only the current tunnel is visible; it dims briefly while changing shape
    const at = clamp(travel / 0.9, 0, 1) * 4
    const now = Math.min(3, Math.floor(at))
    const local = at - now
    const edge = Math.min(now === 0 ? 1 : local, now === 3 ? 1 : 1 - local)
    const fade = smooth(clamp(edge / 0.15, 0, 1))
    const waves = TUNNEL === 'waves'
    if (!waves) endCap.current.material.color.set('#070a1c')
    tubes.current.visible = !waves
    wave.current.visible = waves && show > 0.01
    if (wave.current.visible) {
      // one endless tunnel that slowly morphs from one part to the next
      const next = Math.min(3, now + 1)
      const blend = now === 3 ? 0 : smooth(clamp((local - 0.7) / 0.3, 0, 1))
      const u = waveTube.current.material.uniforms
      u.uTime.value = calm ? 0 : clock.elapsedTime
      u.uOpacity.value = show
      u.uAmp.value = lerp(ripple[now], ripple[next], blend)
      u.uTwist.value = lerp(swirl[now], swirl[next], blend)
      u.uColor.value.copy(tints[now]).lerp(tints[next], blend)
      // the far end has exactly the colour of the distant walls, so no edge shows
      endCap.current.material.color.copy(u.uColor.value).multiplyScalar(0.5)
      waveTube.current.position.z = camZ - 35
      waveGlow.current.position.z = camZ - 60
      waveGlow.current.material.opacity = show * (0.9 + 0.1 * Math.sin(clock.elapsedTime * 2))
      waveGlow.current.material.color.copy(u.uColor.value).lerp(new THREE.Color('#ffffff'), 0.5)
    }
    tubes.current.children.forEach((group, i) => {
      group.visible = i === now && show > 0.01
      if (!group.visible) return
      const [tube, ...rings] = group.children
      tube.position.z = camZ - 35 // the tube travels with you, so it never ends
      tube.material.opacity = show * fade
      walls[i].offset.y = (camZ * 21) / 90 - clock.elapsedTime * 0.08
      const first = Math.floor((camZ + 6) / 4)
      rings.forEach((ring, n) => {
        const k = first - n // rings passed by are reused far ahead
        ring.position.z = k * 4
        ring.rotation.z = -Math.PI / 2 + Math.PI / shapes[i] - (i === 3 ? k * 0.12 : 0)
        ring.material.opacity = show * fade
      })
    })

    // astronaut: turn its back -> dive in -> fall freely, always in the centre
    const step = (a, b) => (calm ? 0 : smooth(clamp((s / H - a) / (b - a), 0, 1)))
    const turn = step(0, 0.45)
    const plunge = step(0.45, 1)
    const fall = step(1, 1.7)
    const wander = (s / H) * 1.7 + clock.elapsedTime * 0.3

    const hero = wide ? [W * 0.76, H * 0.54, H * 0.6] : [W * 0.5, H * 0.8, H * 0.26]
    let x = lerp(hero[0], W / 2, turn)
    let y = lerp(hero[1], H / 2, turn)
    let h = lerp(hero[2], wide ? H * 0.55 : H * 0.32, turn)
    // gets smaller and smaller the deeper it goes
    const deep = calm ? 0 : clamp((s - H * 0.45) / Math.max(vanishStart - H * 0.45, 1), 0, 1)
    h = lerp(h, H * 0.06, deep ** 0.8)
    x += Math.sin(wander * 0.8) * W * 0.012 * fall // very slight drift
    y += Math.sin(wander * 1.1) * H * 0.015 * fall

    // fly into the distance, then burst out of the light
    const away = calm ? 0 : phase(0, 0.22) // shrinks into the far end until gone
    x = lerp(x, W / 2, away)
    y = lerp(y, H / 2, away)
    h = lerp(h, 0, away)
    if (!calm && q >= 0.55) h = H * 0.55 * phase(0.62, 0.74) // comes out of the light
    astro.current.visible = h > 2
    y += Math.sin(clock.elapsedTime * 1.5) * 7 * (1 - land)

    // descend and touch down on the surface
    const ground = box.top + box.height * 0.72
    const standing = H * 0.25
    const touch = Math.sin(clamp((land - 0.82) / 0.18, 0, 1) * Math.PI) // small knee bend
    h = lerp(h, standing, land)
    x = lerp(x, box.left + box.width / 2, land)
    y = lerp(y, ground - standing * 0.47, land) - Math.sin(land * Math.PI) * H * 0.12
    y += touch * standing * 0.04

    place(astro.current, size, camZ, 6, x, y, h)
    astro.current.scale.y *= 1 - touch * 0.07

    // pose: back to the screen, then a head-first dive that it holds smoothly
    const free = 1 - phase(0.28, 0.42) // stands upright again for the arrival
    astro.current.rotation.set(
      (-1.4 - velocity * 0.2) * plunge * free,
      FACING + (Math.PI * turn + Math.sin(wander * 0.6) * 0.12 * fall) * free,
      Math.sin(wander * 0.8) * 0.08 * fall * free
    )
    flail.current = 0

    // coloured light on the suit, matching the tunnel
    rim.current.color.set(zones[now])
    rim.current.intensity = 60 * show
    rim.current.position.set(2.5, 1.5, camZ - 8)

    // speed lines rushing past
    speedLines.current.visible = show > 0.01
    speedLines.current.children.forEach((line, i) => {
      const d = (((streaks[i].z - clock.elapsedTime * 7) % 40) + 40) % 40
      line.position.set(streaks[i].x, streaks[i].y, camZ - d)
      line.scale.z = 0.4 + velocity * 8
      line.material.opacity = 0.5 * show
    })

    // the new world: a wide curved surface
    planet.current.visible = q > 0.76 || (calm && box.top < H)
    const radius = Math.max(W * 0.75, H)
    place(planet.current, size, camZ, 10, W / 2, ground + radius, radius)
    planet.current.scale.z *= 0.15
    planetMap.offset.x += delta * 0.004

    // dust kicked up on landing
    const puff = phase(0.93, 1)
    dust.current.visible = puff > 0.01 && puff < 0.99
    place(dust.current, size, camZ, 5.8, box.left + box.width / 2, ground, lerp(20, H * 0.3, puff))
    dust.current.material.opacity = (1 - puff) * 0.8

    rocks.current.visible = !bright && show <= 0.01 // no rocks inside the tunnel
    rocks.current.children.forEach((rock, i) => {
      rock.rotation.x += delta * 0.1 * ((i % 3) + 1)
      rock.rotation.y += delta * 0.08
    })

    // content arrives from deep space, then flies past the camera
    content.current = 0
    document
      .querySelectorAll(
        '.about-container, .projects-heading, .project-card, .skills-heading, .skill-card, .journey-heading, .journey-item'
      )
      .forEach((el) => {
        const r = el.getBoundingClientRect()
        const centreY = r.top + r.height / 2
        const centreX = r.left + r.width / 2 - (el._dx || 0)
        const top = centreY - el.offsetHeight / 2
        const bottom = centreY + el.offsetHeight / 2
        const enter = calm ? 1 : smooth(clamp((H - top) / (H * 0.55), 0, 1))
        const leave = calm ? 0 : smooth(clamp((H * 0.4 - bottom) / (H * 0.35), 0, 1))
        el._dx = (W / 2 - centreX) * (1 - enter) * 0.9
        el.style.translate = `${el._dx}px 0px`
        el.style.scale = 0.25 + 0.75 * enter + 0.8 * leave
        el.style.opacity = enter * (1 - leave)
        const central = r.left < W * 0.6 && r.right > W * 0.4 && r.top < H * 0.85 && r.bottom > H * 0.3
        if (central) content.current = Math.max(content.current, enter * (1 - leave))
      })
  })

  return (
    <>
      <group ref={astro}>
        <Suspense fallback={null}>
          <Astronaut flail={flail} />
        </Suspense>
      </group>

      <group ref={tunnel}>
        {/* dark outer shell and far end, so the page background never shows through */}
        <group ref={shell}>
          <mesh position={[0, 0, -25]} rotation={[Math.PI / 2, 0, 0]} renderOrder={-2}>
            <cylinderGeometry args={[30, 30, 90, 32, 1, true]} />
            <meshBasicMaterial color="#070a1c" side={THREE.BackSide} fog={false} transparent opacity={0} />
          </mesh>
          <mesh ref={endCap} position={[0, 0, -64]} renderOrder={-1}>
            <circleGeometry args={[32, 48]} />
            <meshBasicMaterial color="#070a1c" fog={false} toneMapped={false} transparent opacity={0} />
          </mesh>
        </group>
        <group ref={wave}>
          <mesh ref={waveTube} rotation={[Math.PI / 2, 0, 0]} frustumCulled={false}>
            <cylinderGeometry args={[WAVE_RADIUS, WAVE_RADIUS, 90, 180, 260, true]} />
            <shaderMaterial
              uniforms={uniforms}
              vertexShader={waveVertex}
              fragmentShader={waveFragment}
              side={THREE.BackSide}
              transparent
            />
          </mesh>
          <mesh ref={waveGlow}>
            <planeGeometry args={[18, 18]} />
            <meshBasicMaterial
              map={glow}
              transparent
              opacity={0}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              fog={false}
              toneMapped={false}
            />
          </mesh>
        </group>
        <group ref={tubes}>
          {shapes.map((sides, i) => (
            <group key={sides} visible={false}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[outer[i], outer[i], 90, sides, 1, true, Math.PI / sides]} />
                <meshBasicMaterial map={walls[i]} side={THREE.BackSide} transparent opacity={0} />
              </mesh>
              {Array.from({ length: 18 }, (_, n) => (
                <mesh key={n}>
                  <torusGeometry args={[outer[i] * 0.96, 0.13, 6, sides]} />
                  <meshBasicMaterial color={zones[i]} transparent opacity={0} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </group>

      <group ref={speedLines}>
        {streaks.map((_, i) => (
          <mesh key={i}>
            <boxGeometry args={[0.012, 0.012, 0.6]} />
            <meshBasicMaterial color="#cfe6ff" transparent opacity={0} />
          </mesh>
        ))}
      </group>

      <pointLight ref={rim} intensity={0} />

      <mesh ref={dust}>
        <ringGeometry args={[0.7, 1, 48, 1, 0, Math.PI]} />
        <meshBasicMaterial color="#d9d4ff" transparent opacity={0} />
      </mesh>

      <group ref={rocks}>
        {stones.map((stone, i) => (
          <mesh key={i} position={stone.position} scale={stone.scale}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={i % 3 ? '#3c466b' : '#7d88ad'} roughness={0.9} flatShading />
          </mesh>
        ))}
      </group>

      <group ref={planet}>
        <mesh>
          <sphereGeometry args={[1, 96, 96]} />
          <meshStandardMaterial map={planetMap} roughness={0.95} />
        </mesh>
        <mesh scale={1.025}>
          <sphereGeometry args={[1, 96, 96]} />
          <meshBasicMaterial color="#8fb8ff" transparent opacity={0.3} side={THREE.BackSide} />
        </mesh>
      </group>
    </>
  )
}

const LIGHT = 'radial-gradient(circle, #ffffff 0%, #d9efff 30%, #8fb8ff 65%, #6d4bd1 100%)'
const ray = {
  position: 'absolute',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  borderRadius: '50%',
  background: 'radial-gradient(closest-side, #fff, rgba(190,220,255,0.8) 40%, transparent)',
}

function UniverseScene() {
  const wrapper = useRef(null)
  const flash = useRef(null)
  const burst = useRef(null)
  const core = useRef(null)
  const fill = useRef(null)

  return (
    <>
    <div className="universe-scene" ref={wrapper}>
      {/* the bright space */}
      <div
        ref={flash}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          background: LIGHT,
        }}
      />
      <Canvas
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        camera={{ position: [0, 0, 0], rotation: [0, 0, 0], fov: FOV, near: 0.1, far: 150 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={['#070a1c', 14, 60]} />
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 6, 5]} intensity={2} />
        <Journey wrapper={wrapper} flash={flash} burst={burst} core={core} fill={fill} />
        <Suspense fallback={null}>
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>

    {/* the sharp flash that grows until it fills the screen */}
    <div
      ref={burst}
      style={{ position: 'fixed', inset: 0, zIndex: 6, overflow: 'hidden', pointerEvents: 'none', display: 'none' }}
    >
      <div
        ref={core}
        style={{ position: 'absolute', left: '50%', top: '50%', width: '260vmax', height: '260vmax' }}
      >
        <div style={{ ...ray, width: '100%', height: '0.5%' }} />
        <div style={{ ...ray, width: '0.5%', height: '100%' }} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #fff 0 14%, #d9efff 24%, rgba(143,184,255,0.55) 36%, transparent 62%)',
          }}
        />
      </div>
      <div ref={fill} style={{ position: 'absolute', inset: 0, opacity: 0, background: LIGHT }} />
    </div>
    </>
  )
}

useGLTF.preload('/models/astronaut.glb')

export default UniverseScene
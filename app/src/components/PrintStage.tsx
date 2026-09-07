import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { maxRadius, sliceVase } from '../print/vase'
import { WHATSAPP } from '../site'

const LAYER_COUNT = 140
const PIECE_HEIGHT = 2.3
/** fracao da rolagem em que a impressao comeca e termina */
const PRINT_START = 0.08
const PRINT_END = 0.8
/** quantas gotas ainda aparecem quentes logo depois de sair do bico */
const HOT_BEADS = 240

type Phase = 'intro' | 'printing' | 'done'

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a))

export default function PrintStage() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const phaseRef = useRef<Phase>('intro')

  const [layer, setLayer] = useState(0)
  const [phase, setPhase] = useState<Phase>('intro')
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    } catch {
      setSupported(false)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // em dev, ?p=0.45 trava o progresso numa fase para inspecionar.
    // get() devolve null quando o parametro nao existe e Number(null) e 0,
    // por isso o teste explicito
    const rawForced = import.meta.env.DEV
      ? new URLSearchParams(window.location.search).get('p')
      : null
    const forced = rawForced === null || rawForced === '' ? null : clamp01(Number(rawForced))

    /**
     * Progresso 0..1 da secao, lido a cada quadro. Ler aqui, e nao num listener
     * de scroll, evita depender de quando o evento dispara.
     */
    const readProgress = () => {
      if (forced !== null) return forced
      const wrap = wrapRef.current
      if (!wrap) return 0
      const total = wrap.offsetHeight - window.innerHeight
      if (total <= 0) return 0
      return clamp01(-wrap.getBoundingClientRect().top / total)
    }

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x0c0d10, 9, 18)
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)

    const disposables: { dispose: () => void }[] = []
    function track<T extends { dispose: () => void }>(o: T): T {
      disposables.push(o)
      return o
    }

    // luzes
    scene.add(new THREE.AmbientLight(0x39435a, 2))

    const key = new THREE.DirectionalLight(0xffffff, 2.1)
    key.position.set(3.2, 5.5, 3.4)
    scene.add(key)

    // recortes de cor da marca: limao de um lado, roxo do outro
    const limeLight = new THREE.DirectionalLight(0xb8f75a, 1.5)
    limeLight.position.set(-4.5, 2.6, 2.2)
    scene.add(limeLight)

    const violetLight = new THREE.DirectionalLight(0x8f57ff, 0.8)
    violetLight.position.set(3.6, 1.4, -4)
    scene.add(violetLight)

    const nozzleLight = new THREE.PointLight(0xff6a1a, 5, 2.4, 2)
    scene.add(nozzleLight)

    // luz de dentro da peca: e a luminaria acendendo no final
    const lampLight = new THREE.PointLight(0xffb457, 0, 6, 2)
    lampLight.position.set(0, PIECE_HEIGHT * 0.42, 0)
    scene.add(lampLight)

    // impressora
    const machineMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x525a6b,
        roughness: 0.34,
        metalness: 0.72,
        transparent: true,
      }),
    )

    const plateMat = track(
      new THREE.MeshStandardMaterial({ color: 0x262b33, roughness: 0.72, metalness: 0.2 }),
    )
    const plate = new THREE.Mesh(track(new THREE.CylinderGeometry(1.05, 1.05, 0.09, 64)), plateMat)
    plate.position.y = -0.045
    scene.add(plate)

    const grid = new THREE.GridHelper(11, 44, 0x5d7a3a, 0x2a3242)
    const gridMat = grid.material as THREE.Material
    gridMat.transparent = true
    gridMat.opacity = 0.3
    grid.position.y = -0.1
    scene.add(grid)

    const railGeo = track(new THREE.CylinderGeometry(0.05, 0.05, 4.6, 12))
    for (const x of [-2.05, 2.05]) {
      const rail = new THREE.Mesh(railGeo, machineMat)
      rail.position.set(x, 2.2, -1.05)
      scene.add(rail)
    }

    const head = new THREE.Group()
    head.add(new THREE.Mesh(track(new THREE.BoxGeometry(4.2, 0.1, 0.15)), machineMat))

    const carriage = new THREE.Group()
    const bodyMesh = new THREE.Mesh(track(new THREE.BoxGeometry(0.3, 0.26, 0.26)), machineMat)
    bodyMesh.position.y = 0.21
    const blockMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x5e6773,
        roughness: 0.35,
        metalness: 0.9,
        transparent: true,
      }),
    )
    const block = new THREE.Mesh(track(new THREE.BoxGeometry(0.22, 0.15, 0.2)), blockMat)
    block.position.y = 0.04
    const tipMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xd9a662,
        roughness: 0.28,
        metalness: 0.95,
        emissive: new THREE.Color(0xff4d00),
        emissiveIntensity: 1,
        transparent: true,
      }),
    )
    const tip = new THREE.Mesh(track(new THREE.ConeGeometry(0.055, 0.14, 20)), tipMat)
    tip.position.y = -0.09
    tip.rotation.x = Math.PI

    const strandMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xc9f271,
        roughness: 0.45,
        emissive: new THREE.Color(0x6f9c25),
        emissiveIntensity: 0.4,
        transparent: true,
      }),
    )
    const strand = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.026, 0.026, 0.5, 10)),
      strandMat,
    )
    strand.position.y = 0.58
    carriage.add(bodyMesh, block, tip, strand)
    head.add(carriage)
    scene.add(head)

    // bobina de filamento
    const spool = new THREE.Group()
    const flangeGeo = track(new THREE.CylinderGeometry(0.52, 0.52, 0.045, 40))
    for (const z of [-0.16, 0.16]) {
      const flange = new THREE.Mesh(flangeGeo, machineMat)
      flange.position.z = z
      spool.add(flange)
    }
    spool.add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 40)), strandMat))
    spool.rotation.set(Math.PI / 2, 0, 0)
    spool.rotation.y = 0.5
    spool.position.set(-2.35, 2.9, -2.1)
    scene.add(spool)

    // cordao de filamento da bobina ate o carro
    const strandPoints = 26
    const lineGeo = track(new THREE.BufferGeometry())
    const linePos = new Float32Array(strandPoints * 3)
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
    const lineMat = track(
      new THREE.LineBasicMaterial({ color: 0xb8f75a, transparent: true, opacity: 0.8 }),
    )
    scene.add(new THREE.Line(lineGeo, lineMat))

    // a peca
    const slices = sliceVase(LAYER_COUNT, PIECE_HEIGHT)
    const beadGeo = track(new THREE.SphereGeometry(1, 8, 6))
    const printMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.55,
        metalness: 0.02,
        emissive: new THREE.Color(0xffa64d),
        emissiveIntensity: 0,
      }),
    )
    const printed = new THREE.InstancedMesh(beadGeo, printMat, slices.total)
    printed.count = 0
    // a bounding sphere padrao fica na origem e a camera sobe junto com a peca,
    // entao o frustum culling descartaria a malha inteira
    printed.frustumCulled = false
    scene.add(printed)

    const colors = new Float32Array(slices.total * 3)
    printed.instanceColor = new THREE.InstancedBufferAttribute(colors, 3)

    const dummy = new THREE.Object3D()
    const base = new THREE.Color('#f2ead6')
    const hot = new THREE.Color('#ff4b05')
    const warm = new THREE.Color('#ffb45c')
    const tmp = new THREE.Color()

    const { positions, beadRadius, layerHeight } = slices
    for (let i = 0; i < slices.total; i++) {
      dummy.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
      dummy.scale.set(beadRadius, layerHeight * 0.78, beadRadius)
      dummy.updateMatrix()
      printed.setMatrixAt(i, dummy.matrix)
      base.toArray(colors, i * 3)
    }
    printed.instanceMatrix.needsUpdate = true
    printed.instanceColor.needsUpdate = true

    /** repinta a faixa quente logo atras do bico */
    let paintedFrom = 0
    const paintHeat = (revealed: number) => {
      const first = Math.max(0, revealed - HOT_BEADS)
      const from = Math.min(first, paintedFrom)
      for (let i = from; i < revealed; i++) {
        const age = (revealed - 1 - i) / HOT_BEADS
        if (age >= 1) {
          base.toArray(colors, i * 3)
        } else {
          tmp.copy(hot).lerp(warm, clamp01(age * 2.4))
          if (age > 0.42) tmp.lerp(base, clamp01((age - 0.42) / 0.58))
          tmp.toArray(colors, i * 3)
        }
      }
      paintedFrom = first
      printed.instanceColor!.needsUpdate = true
    }

    // animacao
    let smoothed = 0
    let elapsed = 0
    let raf = 0
    let lastRevealed = -1
    let cooled = false
    const clock = new THREE.Clock()

    // em tela estreita a camera precisa afastar para a peca caber na largura
    let aspectBoost = 1
    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth
      const h = canvas.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      aspectBoost = camera.aspect < 1 ? 1 + (1 - camera.aspect) * 0.95 : 1
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const pieceR = maxRadius()

    const frame = () => {
      raf = requestAnimationFrame(frame)
      // passo de tempo limitado: a suavizacao nao pode depender do frame rate
      // (aba em segundo plano roda a ~1 quadro por segundo)
      const dt = Math.min(clock.getDelta(), 0.1)
      elapsed += dt
      const t = elapsed

      const target = readProgress()
      smoothed += (target - smoothed) * (reduced || forced !== null ? 1 : 1 - Math.exp(-dt * 7))

      const nextPhase: Phase = target < 0.11 ? 'intro' : target > 0.86 ? 'done' : 'printing'
      if (nextPhase !== phaseRef.current) {
        phaseRef.current = nextPhase
        setPhase(nextPhase)
      }

      const printProgress = range(smoothed, PRINT_START, PRINT_END)
      const revealed = Math.round(printProgress * slices.total)
      const currentLayer = revealed > 0 ? slices.layerOfBead[revealed - 1] + 1 : 0
      const builtY = (currentLayer / LAYER_COUNT) * PIECE_HEIGHT

      if (revealed !== lastRevealed) {
        printed.count = revealed
        paintHeat(revealed)
        lastRevealed = revealed
        cooled = false
        setLayer(currentLayer)
      }

      const done = printProgress >= 1

      // peca pronta: tudo esfria e a luminaria acende
      if (done && !cooled) {
        for (let i = 0; i < slices.total; i++) base.toArray(colors, i * 3)
        printed.instanceColor!.needsUpdate = true
        paintedFrom = 0
        cooled = true
      }
      const lampOn = range(smoothed, PRINT_END + 0.02, 0.97)
      lampLight.intensity = lampOn * 7
      printMat.emissiveIntensity = lampOn * 0.42

      // o bico fica exatamente sobre a ultima gota depositada
      const bi = Math.max(0, revealed - 1) * 3
      const approach = range(smoothed, 0, PRINT_START)
      const printY = builtY + 0.11
      const headY = done
        ? builtY + 0.45 + range(smoothed, PRINT_END, 1) * 1.2
        : 2.75 + (printY - 2.75) * approach
      const hx = done || revealed === 0 ? 0 : positions[bi]
      const hz = done || revealed === 0 ? -0.2 : positions[bi + 2]

      head.position.y = headY
      head.position.z = hz
      carriage.position.x = hx
      nozzleLight.position.set(hx, headY - 0.06, hz)
      nozzleLight.intensity = done ? 0 : 5

      const fade = 1 - range(smoothed, PRINT_END, 0.95)
      machineMat.opacity = fade
      blockMat.opacity = fade
      tipMat.opacity = fade
      strandMat.opacity = fade
      lineMat.opacity = 0.8 * fade

      // filamento: bobina -> carro
      const ax = spool.position.x + 0.56
      const ay = spool.position.y
      const az = spool.position.z
      const cy = headY + 1.2
      const bx = (ax + hx) / 2
      const by = Math.min(ay, cy) - 0.55
      const bz = (az + hz) / 2
      for (let i = 0; i < strandPoints; i++) {
        const s = i / (strandPoints - 1)
        const inv = 1 - s
        linePos[i * 3] = inv * inv * ax + 2 * inv * s * bx + s * s * hx
        linePos[i * 3 + 1] = inv * inv * ay + 2 * inv * s * by + s * s * cy
        linePos[i * 3 + 2] = inv * inv * az + 2 * inv * s * bz + s * s * hz
      }
      lineGeo.attributes.position.needsUpdate = true
      if (!reduced) spool.rotation.y = -t * 0.5

      // camera: abre na maquina, fecha na peca, gira devagar no final
      const orbit = -0.45 + smoothed * 1.3
      const endPull = range(smoothed, PRINT_END, 1)
      const mix = (a: number, b: number) => a + (b - a) * printProgress
      const dist = (mix(6.6, 4.9) + endPull * 2.2 + Math.max(0, pieceR - 0.7)) * aspectBoost
      const camY = mix(2.3, 1.05) + builtY * 0.45
      const lookY = mix(1.4, 0.15) + builtY * 0.18
      camera.position.set(Math.sin(orbit) * dist, camY, Math.cos(orbit) * dist)
      camera.lookAt(0, lookY, 0)

      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      for (const d of disposables) d.dispose()
      printed.dispose()
      renderer.dispose()
    }
  }, [])

  const pct = Math.round((layer / LAYER_COUNT) * 100)

  return (
    <section ref={wrapRef} className="relative h-[420vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

        {!supported && (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-slate-300">
            Seu navegador não suporta a animação 3D desta página.
          </div>
        )}

        {/* painel da impressora */}
        <div
          className={`absolute left-6 bottom-6 md:left-10 md:bottom-10 text-left transition-opacity duration-500 ${
            phase === 'intro' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="text-[11px] tracking-[0.22em] text-lime uppercase font-bold">
            Camada {String(layer).padStart(3, '0')} / {LAYER_COUNT}
          </div>
          <div className="mt-2 h-[3px] w-40 md:w-56 rounded-full bg-white/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lime to-lime-soft"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* texto de abertura */}
        <div
          className={`absolute inset-x-0 bottom-0 px-6 pb-16 md:pb-24 text-center max-w-4xl mx-auto transition-all duration-700 ease-entrance ${
            phase === 'intro'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6 pointer-events-none'
          }`}
        >
          <span className="tag">Estúdio de impressão 3D</span>
          <h1 className="mt-5 font-display font-extrabold tracking-tight text-white text-[2.5rem] leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
            Sua ideia sai da tela
            <br className="hidden sm:block" />{' '}
            <span className="text-gradient">camada por camada.</span>
          </h1>
          <p className="mt-5 text-slate-300 text-base md:text-lg max-w-md mx-auto">
            Role a página e veja uma luminária nascer do filamento.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 text-lime/80 text-xs tracking-[0.25em] uppercase font-bold">
            <span>Role para imprimir</span>
            <span className="inline-block w-8 h-px bg-lime/50" />
          </div>
        </div>

        {/* texto do final */}
        <div
          className={`absolute inset-x-0 bottom-0 px-6 pb-16 md:pb-24 text-center max-w-4xl mx-auto transition-all duration-700 ease-entrance ${
            phase === 'done'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-6 pointer-events-none'
          }`}
        >
          <h2 className="font-display font-extrabold tracking-tight text-white text-[2.25rem] leading-[0.95] sm:text-5xl md:text-6xl">
            Pronta em <span className="text-gradient">140 camadas.</span>
          </h2>
          <p className="mt-5 text-slate-300 text-base md:text-lg max-w-md mx-auto">
            Manda a ideia, a foto ou o arquivo. A gente cuida do resto.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lime mt-8 inline-flex"
          >
            Pedir orçamento no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

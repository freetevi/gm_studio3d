/**
 * Fatiador da luminaria espiral.
 *
 * Impressora de verdade em "modo vaso" extruda um cordao continuo, subindo em
 * espiral. Aqui e igual: cada camada e uma volta de gotas de material, e as
 * gotas ficam guardadas na ordem em que sao depositadas. Revelar as N primeiras
 * mostra exatamente o que a impressora ja imprimiu.
 */

const TWO_PI = Math.PI * 2

/** perfil do vaso: pares (altura normalizada, raio) */
const PROFILE: [number, number][] = [
  [0.0, 0.34],
  [0.05, 0.42],
  [0.18, 0.61],
  [0.34, 0.7],
  [0.52, 0.62],
  [0.68, 0.46],
  [0.8, 0.42],
  [0.92, 0.53],
  [1.0, 0.6],
]

/** quantas voltas as ondas dao da base ao topo */
const TWIST_TURNS = 0.9
/** numero de ondas na secao */
const LOBES = 6
/** profundidade das ondas, em fracao do raio */
const LOBE_DEPTH = 0.13

/** espacamento entre gotas ao longo do perimetro */
const BEAD_SPACING = 0.075
const MIN_BEADS = 28
const MAX_BEADS = 72

const smooth = (t: number) => t * t * (3 - 2 * t)

/** raio do perfil na altura normalizada h */
function radiusAt(h: number) {
  if (h <= PROFILE[0][0]) return PROFILE[0][1]
  for (let i = 1; i < PROFILE.length; i++) {
    const [h1, r1] = PROFILE[i]
    if (h <= h1) {
      const [h0, r0] = PROFILE[i - 1]
      return r0 + (r1 - r0) * smooth((h - h0) / (h1 - h0))
    }
  }
  return PROFILE[PROFILE.length - 1][1]
}

export type VaseSlices = {
  /** x, y, z de cada gota, na ordem de impressao */
  positions: Float32Array
  /** camada a que cada gota pertence */
  layerOfBead: Int32Array
  /** quantas gotas existem ate o fim de cada camada */
  cumulative: Int32Array
  total: number
  layerCount: number
  height: number
  layerHeight: number
  beadRadius: number
}

export function sliceVase(layerCount: number, height: number): VaseSlices {
  const layerHeight = height / layerCount
  const positions: number[] = []
  const layerOfBead: number[] = []
  const cumulative = new Int32Array(layerCount)

  for (let i = 0; i < layerCount; i++) {
    const h = (i + 0.5) / layerCount
    const y = (i + 0.5) * layerHeight
    const r = radiusAt(h)
    const twist = TWIST_TURNS * TWO_PI * h

    const circumference = TWO_PI * r * (1 + LOBE_DEPTH)
    const beads = Math.min(
      MAX_BEADS,
      Math.max(MIN_BEADS, Math.round(circumference / BEAD_SPACING)),
    )

    for (let b = 0; b < beads; b++) {
      // a espiral avanca meia gota por camada, como no modo vaso
      const theta = (b / beads) * TWO_PI + (i / layerCount) * (TWO_PI / beads)
      const wave = 1 + LOBE_DEPTH * Math.cos(LOBES * (theta + twist))
      const rr = r * wave
      positions.push(Math.cos(theta) * rr, y, Math.sin(theta) * rr)
      layerOfBead.push(i)
    }
    cumulative[i] = layerOfBead.length
  }

  return {
    positions: new Float32Array(positions),
    layerOfBead: new Int32Array(layerOfBead),
    cumulative,
    total: layerOfBead.length,
    layerCount,
    height,
    layerHeight,
    beadRadius: BEAD_SPACING * 0.86,
  }
}

/** maior raio da camada, usado para a base e para o enquadramento */
export function maxRadius() {
  let r = 0
  for (const [, value] of PROFILE) r = Math.max(r, value)
  return r * (1 + LOBE_DEPTH)
}

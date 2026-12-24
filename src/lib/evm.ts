export type EvmInputs = {
  bac: number
  pv: number
  ev: number
  ac: number
}

export type EvmResult = {
  sv: number
  cv: number
  spi: number | null
  cpi: number | null
  eac: number | null
  etc: number | null
  vac: number | null
  tcpi: number | null
}

export function calculateEvm({ bac, pv, ev, ac }: EvmInputs): EvmResult {
  const sv = ev - pv
  const cv = ev - ac
  const spi = pv === 0 ? null : ev / pv
  const cpi = ac === 0 ? null : ev / ac
  const eac = cpi === null || cpi === 0 ? null : bac / cpi
  const etc = eac === null ? null : eac - ac
  const vac = eac === null ? null : bac - eac
  const tcpi = bac === ac ? null : (bac - ev) / (bac - ac)

  return { sv, cv, spi, cpi, eac, etc, vac, tcpi }
}

export const evmPresets = {
  onTrack: { bac: 1_000_000, pv: 420_000, ev: 420_000, ac: 420_000 },
  behindOver: { bac: 1_000_000, pv: 520_000, ev: 390_000, ac: 470_000 },
  ahead: { bac: 1_000_000, pv: 400_000, ev: 485_000, ac: 450_000 },
} as const

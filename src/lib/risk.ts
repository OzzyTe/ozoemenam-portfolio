export type RiskItem = {
  id: string
  name: string
  probability: number
  costImpact: number
}

export type RiskResult = {
  items: Array<RiskItem & { expectedMonetaryValue: number }>
  totalExpectedMonetaryValue: number
  contingencyReserve: number
  managementReserve: number
  totalReserve: number
}

export function calculateRiskRegister(
  risks: RiskItem[],
  managementReserveRate: number,
): RiskResult {
  const items = risks.map((risk) => ({
    ...risk,
    expectedMonetaryValue: (risk.probability / 100) * risk.costImpact,
  }))
  const totalExpectedMonetaryValue = items.reduce(
    (sum, risk) => sum + risk.expectedMonetaryValue,
    0,
  )
  const contingencyReserve = totalExpectedMonetaryValue
  const managementReserve = contingencyReserve * managementReserveRate
  return {
    items,
    totalExpectedMonetaryValue,
    contingencyReserve,
    managementReserve,
    totalReserve: contingencyReserve + managementReserve,
  }
}

export const defaultRisks: RiskItem[] = [
  {
    id: 'R1',
    name: 'Long-lead equipment arrives after the baseline need date',
    probability: 35,
    costImpact: 180_000,
  },
  {
    id: 'R2',
    name: 'Design change after the schedule baseline is approved',
    probability: 25,
    costImpact: 90_000,
  },
  {
    id: 'R3',
    name: 'Specialist resource shortfall during integrated testing',
    probability: 20,
    costImpact: 60_000,
  },
  {
    id: 'R4',
    name: 'Supplier cost escalation on remaining packages',
    probability: 15,
    costImpact: 120_000,
  },
]

export type CurvePoint = {
  period: string
  plannedValue: number
  earnedValue: number
  actualCost: number
}

export const defaultCurve: CurvePoint[] = [
  { period: 'M1', plannedValue: 80_000, earnedValue: 70_000, actualCost: 75_000 },
  { period: 'M2', plannedValue: 190_000, earnedValue: 165_000, actualCost: 180_000 },
  { period: 'M3', plannedValue: 340_000, earnedValue: 300_000, actualCost: 335_000 },
  { period: 'M4', plannedValue: 520_000, earnedValue: 470_000, actualCost: 515_000 },
  { period: 'M5', plannedValue: 710_000, earnedValue: 660_000, actualCost: 705_000 },
  { period: 'M6', plannedValue: 900_000, earnedValue: 860_000, actualCost: 910_000 },
  { period: 'M7', plannedValue: 1_000_000, earnedValue: 980_000, actualCost: 1_020_000 },
]

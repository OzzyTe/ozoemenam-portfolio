import { useMemo, useState } from 'react'
import {
  calculateRiskRegister,
  defaultCurve,
  defaultRisks,
  type CurvePoint,
  type RiskItem,
} from '../lib/risk'

const euro = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

function cloneRisks(): RiskItem[] {
  return defaultRisks.map((risk) => ({ ...risk }))
}

function cloneCurve(): CurvePoint[] {
  return defaultCurve.map((point) => ({ ...point }))
}

export function RiskCurveTracker() {
  const [risks, setRisks] = useState<RiskItem[]>(cloneRisks)
  const [managementReserveRate, setManagementReserveRate] = useState(0.1)
  const [curve, setCurve] = useState<CurvePoint[]>(cloneCurve)
  const result = useMemo(
    () => calculateRiskRegister(risks, managementReserveRate),
    [risks, managementReserveRate],
  )

  const maxCurve = Math.max(
    1,
    ...curve.flatMap((point) => [point.plannedValue, point.earnedValue, point.actualCost]),
  )

  function updateRisk(id: string, field: 'probability' | 'costImpact', value: number) {
    setRisks((current) =>
      current.map((risk) =>
        risk.id === id
          ? {
              ...risk,
              [field]:
                field === 'probability'
                  ? Math.min(100, Math.max(0, value))
                  : Math.max(0, value),
            }
          : risk,
      ),
    )
  }

  function updateCurve(
    period: string,
    field: 'plannedValue' | 'earnedValue' | 'actualCost',
    value: number,
  ) {
    setCurve((current) =>
      current.map((point) =>
        point.period === period ? { ...point, [field]: Math.max(0, value) } : point,
      ),
    )
  }

  function pathFor(field: 'plannedValue' | 'earnedValue' | 'actualCost') {
    return curve
      .map((point, index) => {
        const x = 36 + (index * 520) / Math.max(curve.length - 1, 1)
        const y = 188 - (point[field] / maxCurve) * 150
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
      })
      .join(' ')
  }

  return (
    <div className="card p-6 sm:p-8">
      <p className="text-sm font-semibold text-navy">Risk and progress control</p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
        Risk register, contingency, and S-curve
      </h3>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate">
        This is a sample project controls model. Adjust each risk probability and cost impact
        to calculate Expected Monetary Value (EMV), then inspect cumulative Planned Value
        (PV), Earned Value (EV), and Actual Cost (AC). It is not a client register.
      </p>

      <div className="mt-6 space-y-3 md:hidden">
        {result.items.map((risk) => (
          <article key={risk.id} className="rounded-2xl bg-wash p-4">
            <p className="text-sm font-semibold text-navy">{risk.id}</p>
            <p className="mt-1 text-sm text-charcoal">{risk.name}</p>
            <label className="mt-3 block text-sm text-slate" htmlFor={`${risk.id}-m-probability`}>
              Probability for {risk.id}
              <input
                id={`${risk.id}-m-probability`}
                type="range"
                min={0}
                max={100}
                value={risk.probability}
                onChange={(event) =>
                  updateRisk(risk.id, 'probability', Number(event.target.value))
                }
                className="mt-2 w-full"
              />
              <span className="mt-1 block font-semibold text-charcoal">{risk.probability}%</span>
            </label>
            <label className="mt-3 block text-sm text-slate" htmlFor={`${risk.id}-m-impact`}>
              Cost impact for {risk.id}
              <input
                id={`${risk.id}-m-impact`}
                type="number"
                min={0}
                step={5000}
                value={risk.costImpact}
                onChange={(event) =>
                  updateRisk(risk.id, 'costImpact', Number(event.target.value))
                }
                className="field mt-2"
              />
            </label>
            <p className="mt-3 text-sm text-slate">Expected Monetary Value (EMV)</p>
            <p className="text-lg font-bold tabular-nums text-charcoal">
              {euro.format(risk.expectedMonetaryValue)}
            </p>
          </article>
        ))}
      </div>

      <div className="relative mt-6 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-stone text-sm font-semibold text-slate">
              <th className="py-2 pr-3">Risk</th>
              <th className="py-2 pr-3">Probability</th>
              <th className="py-2 pr-3">Cost impact</th>
              <th className="py-2">Expected Monetary Value (EMV)</th>
            </tr>
          </thead>
          <tbody>
            {result.items.map((risk) => (
              <tr key={risk.id} className="border-b border-line align-top">
                <td className="py-3 pr-3">
                  <p className="text-sm font-semibold text-navy">{risk.id}</p>
                  <p className="mt-1 text-charcoal">{risk.name}</p>
                </td>
                <td className="py-3 pr-3">
                  <label className="sr-only" htmlFor={`${risk.id}-probability`}>
                    Probability for {risk.name}
                  </label>
                  <input
                    id={`${risk.id}-probability`}
                    type="range"
                    min={0}
                    max={100}
                    value={risk.probability}
                    onChange={(event) =>
                      updateRisk(risk.id, 'probability', Number(event.target.value))
                    }
                    className="w-36"
                  />
                  <p className="mt-1 font-semibold text-charcoal">{risk.probability}%</p>
                </td>
                <td className="py-3 pr-3">
                  <label className="sr-only" htmlFor={`${risk.id}-impact`}>
                    Cost impact for {risk.name}
                  </label>
                  <input
                    id={`${risk.id}-impact`}
                    type="number"
                    min={0}
                    step={5000}
                    value={risk.costImpact}
                    onChange={(event) =>
                      updateRisk(risk.id, 'costImpact', Number(event.target.value))
                    }
                    className="field w-32"
                  />
                </td>
                <td className="py-3 font-semibold tabular-nums text-charcoal">
                  {euro.format(risk.expectedMonetaryValue)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl bg-wash p-5">
          <p className="text-sm text-slate">Total Expected Monetary Value (EMV)</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-charcoal">
            {euro.format(result.totalExpectedMonetaryValue)}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate">
            Sum of Probability × Cost impact across the register.
          </p>
        </article>
        <article className="rounded-2xl bg-wash p-5">
          <p className="text-sm text-slate">Contingency reserve</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-navy">
            {euro.format(result.contingencyReserve)}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate">
            Set equal to Total Expected Monetary Value (EMV) for known risks.
          </p>
        </article>
        <article className="rounded-2xl bg-wash p-5">
          <label className="text-sm text-slate" htmlFor="management-reserve-rate">
            Management reserve rate
          </label>
          <input
            id="management-reserve-rate"
            type="range"
            min={0}
            max={0.25}
            step={0.01}
            value={managementReserveRate}
            onChange={(event) => setManagementReserveRate(Number(event.target.value))}
            className="mt-3 w-full"
          />
          <p className="mt-2 font-semibold text-charcoal">
            {(managementReserveRate * 100).toFixed(0)}% of contingency reserve
          </p>
          <p className="mt-1 text-xl font-bold tabular-nums text-charcoal">
            {euro.format(result.managementReserve)}
          </p>
        </article>
        <article className="rounded-2xl bg-wash p-5">
          <p className="text-sm text-slate">Total reserve</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-teal">
            {euro.format(result.totalReserve)}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate">
            Contingency reserve plus management reserve.
          </p>
        </article>
      </div>

      <div className="mt-10">
        <h4 className="text-xl font-bold tracking-tight text-charcoal">Cumulative S-curve</h4>
        <p className="mt-2 text-base leading-7 text-slate">
          Planned Value (PV), Earned Value (EV), and Actual Cost (AC) are cumulative. Edit a
          month and the curve updates.
        </p>
        <div className="relative mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 580 220"
            className="h-56 w-full"
            role="img"
            aria-label="Cumulative Planned Value, Earned Value, and Actual Cost"
          >
            <line x1="36" y1="188" x2="556" y2="188" stroke="var(--slate)" strokeOpacity="0.55" />
            <line x1="36" y1="38" x2="36" y2="188" stroke="var(--slate)" strokeOpacity="0.55" />
            <path d={pathFor('plannedValue')} fill="none" stroke="var(--navy)" strokeWidth="2.5" />
            <path d={pathFor('earnedValue')} fill="none" stroke="var(--teal)" strokeWidth="2.5" />
            <path d={pathFor('actualCost')} fill="none" stroke="var(--brick)" strokeWidth="2.5" />
            {curve.map((point, index) => {
              const x = 36 + (index * 520) / Math.max(curve.length - 1, 1)
              return (
                <text
                  key={point.period}
                  x={x}
                  y="208"
                  textAnchor="middle"
                  fill="var(--slate)"
                  fontSize="13"
                >
                  {point.period}
                </text>
              )
            })}
          </svg>
        </div>
        <div className="mt-2 flex flex-wrap gap-4 text-sm">
          <span className="inline-flex items-center gap-2 text-navy">
            <span className="h-0.5 w-5 bg-navy" />
            Planned Value (PV)
          </span>
          <span className="inline-flex items-center gap-2 text-teal">
            <span className="h-0.5 w-5 bg-teal" />
            Earned Value (EV)
          </span>
          <span className="inline-flex items-center gap-2 text-brick-ink">
            <span className="h-0.5 w-5 bg-brick" />
            Actual Cost (AC)
          </span>
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {curve.map((point) => (
            <article key={point.period} className="rounded-2xl bg-wash p-4">
              <p className="text-sm font-semibold text-navy">{point.period}</p>
              {(
                [
                  ['plannedValue', 'Planned Value (PV)'],
                  ['earnedValue', 'Earned Value (EV)'],
                  ['actualCost', 'Actual Cost (AC)'],
                ] as const
              ).map(([field, label]) => (
                <label key={field} className="mt-3 block text-sm text-slate">
                  {label}
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={point[field]}
                    onChange={(event) =>
                      updateCurve(point.period, field, Number(event.target.value))
                    }
                    className="field mt-1"
                  />
                </label>
              ))}
            </article>
          ))}
        </div>

        <div className="relative mt-4 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-stone text-sm font-semibold text-slate">
                <th className="py-2 pr-3">Period</th>
                <th className="py-2 pr-3">Planned Value (PV)</th>
                <th className="py-2 pr-3">Earned Value (EV)</th>
                <th className="py-2">Actual Cost (AC)</th>
              </tr>
            </thead>
            <tbody>
              {curve.map((point) => (
                <tr key={point.period} className="border-b border-line">
                  <td className="py-2 pr-3 font-semibold text-navy">{point.period}</td>
                  {(
                    [
                      ['plannedValue', 'Planned Value (PV)'],
                      ['earnedValue', 'Earned Value (EV)'],
                      ['actualCost', 'Actual Cost (AC)'],
                    ] as const
                  ).map(([field, label]) => (
                    <td key={field} className="py-2 pr-3">
                      <label className="sr-only" htmlFor={`${point.period}-${field}`}>
                        {label} for {point.period}
                      </label>
                      <input
                        id={`${point.period}-${field}`}
                        type="number"
                        min={0}
                        step={5000}
                        value={point[field]}
                        onChange={(event) =>
                          updateCurve(point.period, field, Number(event.target.value))
                        }
                        className="field w-32"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setRisks(cloneRisks())
          setManagementReserveRate(0.1)
          setCurve(cloneCurve())
        }}
        className="btn btn-secondary mt-6"
      >
        Reset risk register and S-curve
      </button>
    </div>
  )
}

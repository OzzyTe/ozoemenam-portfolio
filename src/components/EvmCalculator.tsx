import { useMemo, useState } from 'react'
import { calculateEvm, evmPresets, type EvmInputs } from '../lib/evm'

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function formatIndex(value: number | null) {
  return value === null ? '—' : value.toFixed(2)
}

function formatMoney(value: number | null) {
  return value === null ? '—' : money.format(value)
}

function tone(value: number | null, goodWhen: 'high' | 'positive') {
  if (value === null) return 'text-slate'
  if (goodWhen === 'high') return value >= 1 ? 'text-ok' : 'text-bad'
  return value >= 0 ? 'text-ok' : 'text-bad'
}

export function EvmCalculator() {
  const [inputs, setInputs] = useState<EvmInputs>(evmPresets.onTrack)
  const result = useMemo(() => calculateEvm(inputs), [inputs])

  function setField(field: keyof EvmInputs, value: number) {
    setInputs((current) => ({ ...current, [field]: Math.max(0, value) }))
  }

  const fields: { key: keyof EvmInputs; label: string; max: number }[] = [
    { key: 'bac', label: 'Budget at Completion (BAC)', max: 2_000_000 },
    { key: 'pv', label: 'Planned Value (PV)', max: 2_000_000 },
    { key: 'ev', label: 'Earned Value (EV)', max: 2_000_000 },
    { key: 'ac', label: 'Actual Cost (AC)', max: 2_000_000 },
  ]

  const outputs = [
    {
      label: 'Schedule Variance (SV)',
      formula: 'Earned Value (EV) − Planned Value (PV)',
      value: formatMoney(result.sv),
      className: tone(result.sv, 'positive'),
    },
    {
      label: 'Cost Variance (CV)',
      formula: 'Earned Value (EV) − Actual Cost (AC)',
      value: formatMoney(result.cv),
      className: tone(result.cv, 'positive'),
    },
    {
      label: 'Schedule Performance Index (SPI)',
      formula: 'Earned Value (EV) ÷ Planned Value (PV)',
      value: formatIndex(result.spi),
      className: tone(result.spi, 'high'),
    },
    {
      label: 'Cost Performance Index (CPI)',
      formula: 'Earned Value (EV) ÷ Actual Cost (AC)',
      value: formatIndex(result.cpi),
      className: tone(result.cpi, 'high'),
    },
    {
      label: 'Estimate at Completion (EAC)',
      formula: 'Budget at Completion (BAC) ÷ Cost Performance Index (CPI)',
      value: formatMoney(result.eac),
      className: 'text-charcoal',
    },
    {
      label: 'Estimate to Complete (ETC)',
      formula: 'Estimate at Completion (EAC) − Actual Cost (AC)',
      value: formatMoney(result.etc),
      className: 'text-charcoal',
    },
    {
      label: 'Variance at Completion (VAC)',
      formula: 'Budget at Completion (BAC) − Estimate at Completion (EAC)',
      value: formatMoney(result.vac),
      className: tone(result.vac, 'positive'),
    },
    {
      label: 'To-Complete Performance Index (TCPI)',
      formula:
        '(Budget at Completion (BAC) − Earned Value (EV)) ÷ (Budget at Completion (BAC) − Actual Cost (AC))',
      value: formatIndex(result.tcpi),
      className: result.tcpi !== null && result.tcpi > 1 ? 'text-warn' : 'text-charcoal',
    },
  ]

  return (
    <div className="rounded-3xl border border-stone bg-card p-5 sm:p-7">
      <p className="font-mono text-[11px] tracking-[0.18em] text-navy uppercase">
        Cost control calculator
      </p>
      <h3 className="mt-2 font-display text-2xl text-charcoal">
        Earned Value Management (EVM)
      </h3>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate">
        Adjust Budget at Completion (BAC), Planned Value (PV), Earned Value (EV), and Actual
        Cost (AC). Every result is shown with its full name. These figures are a sample
        control model.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setInputs(evmPresets.onTrack)}
          className="rounded-full border border-ok/30 bg-ok/10 px-3 py-1.5 text-sm text-ok"
        >
          On Track
        </button>
        <button
          type="button"
          onClick={() => setInputs(evmPresets.behindOver)}
          className="rounded-full border border-brick/30 bg-brick/10 px-3 py-1.5 text-sm text-brick-ink"
        >
          Behind Schedule / Over Budget
        </button>
        <button
          type="button"
          onClick={() => setInputs(evmPresets.ahead)}
          className="rounded-full border border-navy/30 bg-navy/8 px-3 py-1.5 text-sm text-navy"
        >
          Ahead of Schedule
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {fields.map((field) => (
          <label key={field.key} className="block">
            <span className="flex items-center justify-between gap-3 text-sm text-charcoal">
              {field.label}
              <input
                type="number"
                min={0}
                step={1000}
                value={inputs[field.key]}
                onChange={(event) => setField(field.key, Number(event.target.value))}
                className="w-32 rounded-md border border-stone bg-card px-2 py-1 text-right font-mono text-sm text-charcoal"
              />
            </span>
            <input
              type="range"
              min={0}
              max={field.max}
              step={5000}
              value={Math.min(inputs[field.key], field.max)}
              onChange={(event) => setField(field.key, Number(event.target.value))}
              className="mt-3 w-full"
            />
          </label>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {outputs.map((item) => (
          <article key={item.label} className="rounded-2xl border border-stone bg-canvas p-4">
            <p className="text-sm text-slate">{item.label}</p>
            <p className={`mt-1 font-mono text-2xl ${item.className}`}>{item.value}</p>
            <p className="mt-2 text-xs leading-5 text-slate">{item.formula}</p>
          </article>
        ))}
      </div>
    </div>
  )
}

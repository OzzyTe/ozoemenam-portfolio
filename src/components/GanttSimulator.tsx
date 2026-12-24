import { useMemo, useState } from 'react'
import { defaultWbs } from '../data/profile'
import { calculateSchedule, type ActivityInput } from '../lib/cpm'

function cloneWbs(): ActivityInput[] {
  return defaultWbs.map((activity) => ({
    ...activity,
    predecessors: [...activity.predecessors],
  }))
}

function DurationField({
  id,
  name,
  duration,
  onCommit,
}: {
  id: string
  name: string
  duration: number
  onCommit: (id: string, duration: number) => void
}) {
  const [draft, setDraft] = useState(String(duration))

  function commit(raw: string) {
    const parsed = Number(raw)
    const next = Number.isFinite(parsed) ? Math.min(60, Math.max(1, Math.round(parsed))) : duration
    setDraft(String(next))
    onCommit(id, next)
  }

  return (
    <>
      <label className="sr-only" htmlFor={`dur-${id}`}>
        Duration for {name}
      </label>
      <input
        id={`dur-${id}`}
        type="text"
        inputMode="numeric"
        value={draft}
        onChange={(event) => {
          const raw = event.target.value
          setDraft(raw)
          if (raw.trim() === '') return
          const parsed = Number(raw)
          if (Number.isFinite(parsed) && parsed >= 1) {
            const next = Math.min(60, Math.round(parsed))
            if (parsed > 60) setDraft(String(next))
            onCommit(id, next)
          }
        }}
        onBlur={() => commit(draft)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') commit(draft)
        }}
        className="w-16 rounded-md border border-stone bg-card px-2 py-1 font-mono text-charcoal"
      />
    </>
  )
}

export function GanttSimulator() {
  const [activities, setActivities] = useState<ActivityInput[]>(cloneWbs)
  const [resetKey, setResetKey] = useState(0)
  const schedule = useMemo(() => calculateSchedule(activities), [activities])
  const scale = Math.max(schedule.projectDuration, 1)

  function updateDuration(id: string, duration: number) {
    const next = Math.min(60, Math.max(1, Math.round(duration)))
    setActivities((current) =>
      current.map((activity) => (activity.id === id ? { ...activity, duration: next } : activity)),
    )
  }

  return (
    <div className="rounded-3xl border border-stone bg-card p-5 sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-navy uppercase">
            Primavera P6-style simulator
          </p>
          <h3 className="mt-2 font-display text-2xl text-charcoal">
            Critical path and live Gantt
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">
            This is a sample data-centre fit-out with nine Finish-to-Start activities. Change
            any duration and the forward pass, backward pass, float, and critical path
            recalculate immediately. It is a planning model, not a client engagement.
          </p>
        </div>
        <div className="rounded-2xl border border-navy/20 bg-navy/6 px-4 py-3 text-right">
          <p className="font-mono text-[11px] tracking-[0.16em] text-navy uppercase">
            Project completion
          </p>
          <p className="font-mono text-2xl text-navy">Day {schedule.projectDuration}</p>
          <p className="mt-1 font-mono text-xs text-slate">
            Critical path: {schedule.criticalIds.join(' → ')}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {schedule.activities.map((activity) => (
          <div
            key={activity.id}
            className="grid gap-2 md:grid-cols-[220px_1fr] md:items-center md:gap-3"
          >
            <div>
              <p className="text-sm text-charcoal">
                <span className="font-mono text-navy">{activity.id}</span> {activity.name}
              </p>
              <p className="font-mono text-[11px] text-slate">
                Pred: {activity.predecessors.join(', ') || '—'} · Float {activity.tf}d
              </p>
            </div>
            <div className="relative h-8 rounded-md bg-line">
              <div
                className={`absolute top-1 h-6 rounded-sm ${
                  activity.critical ? 'bg-brick' : 'bg-teal'
                }`}
                style={{
                  left: `${(activity.es / scale) * 100}%`,
                  width: `${Math.max((activity.duration / scale) * 100, 1.5)}%`,
                }}
                title={`${activity.id}: ES ${activity.es}, EF ${activity.ef}`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3 md:hidden">
        {schedule.activities.map((activity) => (
          <article
            key={activity.id}
            className={`rounded-2xl border p-4 ${
              activity.critical ? 'border-brick/30 bg-brick/6' : 'border-stone bg-card'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-charcoal">
                  <span className="font-mono text-navy">{activity.id}</span> {activity.name}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate">
                  Pred: {activity.predecessors.join(', ') || '—'}
                </p>
              </div>
              <DurationField
                key={`m-${resetKey}-${activity.id}`}
                id={`m-${activity.id}`}
                name={activity.name}
                duration={activity.duration}
                onCommit={(_, duration) => updateDuration(activity.id, duration)}
              />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px] text-slate">
              <div>
                <dt>Early Start</dt>
                <dd className="text-charcoal">{activity.es}</dd>
              </div>
              <div>
                <dt>Early Finish</dt>
                <dd className="text-charcoal">{activity.ef}</dd>
              </div>
              <div>
                <dt>Total Float</dt>
                <dd className="text-charcoal">{activity.tf}</dd>
              </div>
              <div>
                <dt>Late Start</dt>
                <dd className="text-charcoal">{activity.ls}</dd>
              </div>
              <div>
                <dt>Late Finish</dt>
                <dd className="text-charcoal">{activity.lf}</dd>
              </div>
              <div>
                <dt>Path</dt>
                <dd className={activity.critical ? 'text-navy' : 'text-charcoal'}>
                  {activity.critical ? 'Critical' : 'Float'}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone font-mono text-[11px] tracking-wide text-slate uppercase">
              <th className="py-2 pr-3">ID</th>
              <th className="py-2 pr-3">Activity</th>
              <th className="py-2 pr-3">Duration</th>
              <th className="py-2 pr-3">Early Start</th>
              <th className="py-2 pr-3">Early Finish</th>
              <th className="py-2 pr-3">Late Start</th>
              <th className="py-2 pr-3">Late Finish</th>
              <th className="py-2 pr-3">Total Float</th>
              <th className="py-2">Path</th>
            </tr>
          </thead>
          <tbody>
            {schedule.activities.map((activity) => (
              <tr
                key={activity.id}
                className={`border-b border-line ${activity.critical ? 'bg-brick/6' : ''}`}
              >
                <td className="py-2 pr-3 font-mono text-navy">{activity.id}</td>
                <td className="py-2 pr-3 text-charcoal">{activity.name}</td>
                <td className="py-2 pr-3">
                  <DurationField
                    key={`${resetKey}-${activity.id}`}
                    id={activity.id}
                    name={activity.name}
                    duration={activity.duration}
                    onCommit={updateDuration}
                  />
                </td>
                <td className="py-2 pr-3 font-mono text-charcoal">{activity.es}</td>
                <td className="py-2 pr-3 font-mono text-charcoal">{activity.ef}</td>
                <td className="py-2 pr-3 font-mono text-charcoal">{activity.ls}</td>
                <td className="py-2 pr-3 font-mono text-charcoal">{activity.lf}</td>
                <td className="py-2 pr-3 font-mono text-charcoal">{activity.tf}</td>
                <td className="py-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                      activity.critical
                        ? 'bg-brick/10 text-brick-ink'
                        : 'bg-line text-charcoal'
                    }`}
                  >
                    {activity.critical ? 'Critical' : 'Float'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={() => {
          setActivities(cloneWbs())
          setResetKey((value) => value + 1)
        }}
        className="mt-5 rounded-full border border-stone px-4 py-2 text-sm text-slate transition hover:border-navy/30 hover:text-charcoal"
      >
        Reset baseline schedule
      </button>
    </div>
  )
}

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
        className="field w-16"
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
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-navy">Primavera P6-style simulator</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Critical path and live Gantt
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate">
            This is a sample data-centre fit-out with nine Finish-to-Start activities. Change
            any duration and the forward pass, backward pass, float, and critical path
            recalculate immediately. It is a planning model, not a client engagement.
          </p>
        </div>
        <div className="rounded-2xl bg-forest px-5 py-4 text-right text-on-forest">
          <p className="text-sm font-semibold text-accent">Project completion</p>
          <p className="mt-1 text-2xl font-bold tabular-nums">Day {schedule.projectDuration}</p>
          <p className="mt-1 text-sm text-forest-muted">
            Critical path: {schedule.criticalIds.join(' → ')}
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {schedule.activities.map((activity) => (
          <div
            key={activity.id}
            className="grid gap-2 md:grid-cols-[220px_1fr] md:items-center md:gap-3"
          >
            <div>
              <p className="text-sm text-charcoal">
                <span className="font-semibold text-navy">{activity.id}</span> {activity.name}
              </p>
              <p className="text-sm text-slate">
                Pred: {activity.predecessors.join(', ') || '—'} · Float {activity.tf}d
              </p>
            </div>
            <div className="relative h-8 rounded-full bg-line">
              <div
                className={`absolute top-1 h-6 rounded-full ${
                  activity.critical ? 'bg-brick' : 'bg-accent'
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
              activity.critical ? 'border-brick/30 bg-brick/8' : 'border-stone bg-wash'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-charcoal">
                  <span className="font-semibold text-navy">{activity.id}</span> {activity.name}
                </p>
                <p className="mt-1 text-sm text-slate">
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
            <dl className="mt-3 grid grid-cols-3 gap-2 text-sm text-slate">
              <div>
                <dt>Early Start</dt>
                <dd className="font-semibold text-charcoal">{activity.es}</dd>
              </div>
              <div>
                <dt>Early Finish</dt>
                <dd className="font-semibold text-charcoal">{activity.ef}</dd>
              </div>
              <div>
                <dt>Total Float</dt>
                <dd className="font-semibold text-charcoal">{activity.tf}</dd>
              </div>
              <div>
                <dt>Late Start</dt>
                <dd className="font-semibold text-charcoal">{activity.ls}</dd>
              </div>
              <div>
                <dt>Late Finish</dt>
                <dd className="font-semibold text-charcoal">{activity.lf}</dd>
              </div>
              <div>
                <dt>Path</dt>
                <dd className={activity.critical ? 'font-semibold text-navy' : 'text-charcoal'}>
                  {activity.critical ? 'Critical' : 'Float'}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-8 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone text-sm font-semibold text-slate">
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
                className={`border-b border-line ${activity.critical ? 'bg-brick/8' : ''}`}
              >
                <td className="py-3 pr-3 font-semibold text-navy">{activity.id}</td>
                <td className="py-3 pr-3 text-charcoal">{activity.name}</td>
                <td className="py-3 pr-3">
                  <DurationField
                    key={`${resetKey}-${activity.id}`}
                    id={activity.id}
                    name={activity.name}
                    duration={activity.duration}
                    onCommit={updateDuration}
                  />
                </td>
                <td className="py-3 pr-3 tabular-nums text-charcoal">{activity.es}</td>
                <td className="py-3 pr-3 tabular-nums text-charcoal">{activity.ef}</td>
                <td className="py-3 pr-3 tabular-nums text-charcoal">{activity.ls}</td>
                <td className="py-3 pr-3 tabular-nums text-charcoal">{activity.lf}</td>
                <td className="py-3 pr-3 tabular-nums text-charcoal">{activity.tf}</td>
                <td className="py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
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
        className="btn btn-secondary mt-6"
      >
        Reset baseline schedule
      </button>
    </div>
  )
}

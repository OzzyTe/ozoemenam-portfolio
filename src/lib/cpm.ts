export type ActivityInput = {
  id: string
  name: string
  duration: number
  predecessors: string[]
}

export type ScheduledActivity = ActivityInput & {
  es: number
  ef: number
  ls: number
  lf: number
  tf: number
  critical: boolean
}

export type ScheduleResult = {
  activities: ScheduledActivity[]
  projectDuration: number
  criticalIds: string[]
}

function topologicalOrder(activities: ActivityInput[]): ActivityInput[] {
  const byId = new Map(activities.map((activity) => [activity.id, activity]))
  const remaining = new Map(
    activities.map((activity) => [activity.id, activity.predecessors.length]),
  )
  const successors = new Map<string, string[]>()

  for (const activity of activities) {
    for (const predecessor of activity.predecessors) {
      const list = successors.get(predecessor) ?? []
      list.push(activity.id)
      successors.set(predecessor, list)
    }
  }

  const queue = activities
    .filter((activity) => activity.predecessors.length === 0)
    .map((activity) => activity.id)
  const ordered: ActivityInput[] = []

  while (queue.length > 0) {
    const id = queue.shift()
    if (!id) break
    const activity = byId.get(id)
    if (!activity) continue
    ordered.push(activity)
    for (const successor of successors.get(id) ?? []) {
      const next = (remaining.get(successor) ?? 0) - 1
      remaining.set(successor, next)
      if (next === 0) queue.push(successor)
    }
  }

  if (ordered.length !== activities.length) {
    throw new Error('The schedule contains a circular dependency.')
  }

  return ordered
}

export function calculateSchedule(activities: ActivityInput[]): ScheduleResult {
  const ordered = topologicalOrder(activities)
  const es = new Map<string, number>()
  const ef = new Map<string, number>()

  for (const activity of ordered) {
    const start =
      activity.predecessors.length === 0
        ? 0
        : Math.max(...activity.predecessors.map((id) => ef.get(id) ?? 0))
    es.set(activity.id, start)
    ef.set(activity.id, start + activity.duration)
  }

  const projectDuration = Math.max(0, ...ordered.map((activity) => ef.get(activity.id) ?? 0))
  const successors = new Map<string, string[]>()
  for (const activity of ordered) {
    for (const predecessor of activity.predecessors) {
      const list = successors.get(predecessor) ?? []
      list.push(activity.id)
      successors.set(predecessor, list)
    }
  }

  const ls = new Map<string, number>()
  const lf = new Map<string, number>()

  for (const activity of [...ordered].reverse()) {
    const next = successors.get(activity.id) ?? []
    const finish =
      next.length === 0
        ? projectDuration
        : Math.min(...next.map((id) => ls.get(id) ?? projectDuration))
    lf.set(activity.id, finish)
    ls.set(activity.id, finish - activity.duration)
  }

  const scheduled = activities.map((activity) => {
    const earlyStart = es.get(activity.id) ?? 0
    const earlyFinish = ef.get(activity.id) ?? activity.duration
    const lateStart = ls.get(activity.id) ?? 0
    const lateFinish = lf.get(activity.id) ?? activity.duration
    const totalFloat = lateStart - earlyStart
    return {
      ...activity,
      es: earlyStart,
      ef: earlyFinish,
      ls: lateStart,
      lf: lateFinish,
      tf: totalFloat,
      critical: totalFloat === 0,
    }
  })

  return {
    activities: scheduled,
    projectDuration,
    criticalIds: scheduled.filter((activity) => activity.critical).map((activity) => activity.id),
  }
}

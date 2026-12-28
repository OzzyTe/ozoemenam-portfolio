import { Reveal } from './Reveal'

const points = [
  {
    title: 'Logic-driven P6 and MS Project schedules',
    body: 'I build Primavera P6 and Microsoft Project baselines, load resources, track the critical path, and send weekly updates from kickoff to handover.',
  },
  {
    title: 'Early variance, never a surprise',
    body: 'I use Earned Value, Power BI, and Excel S-curves to flag slips early, then I put a practical recovery plan in front of the people who need it.',
  },
  {
    title: 'Close to the work',
    body: 'I work directly with engineers, delivery teams, and stakeholders so the reports leadership sees match what is actually happening on the ground.',
  },
] as const

export function HowIWork() {
  return (
    <section id="how-i-work" className="bg-wash">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <Reveal>
          <h2 className="display max-w-3xl text-4xl text-charcoal sm:text-5xl">
            How I work
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {points.map((point, index) => (
            <Reveal key={point.title} className="h-full" delay={index * 40}>
              <article className="card h-full p-7">
                <h3 className="text-xl font-bold tracking-tight text-charcoal">{point.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate">{point.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

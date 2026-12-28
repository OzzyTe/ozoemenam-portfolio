import { testimonials } from '../data/profile'
import { Reveal } from './Reveal'

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-wash">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <Reveal>
          <h2 className="display max-w-3xl text-4xl text-charcoal sm:text-5xl lg:text-6xl">
            What colleagues and leaders said
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} className="h-full" delay={(index % 2) * 40}>
              <blockquote className="card h-full p-7">
                <p className="text-base leading-8 text-charcoal">“{item.quote}”</p>
                <footer className="mt-6">
                  <p className="font-semibold text-charcoal">{item.name}</p>
                  <p className="mt-1 text-sm text-navy">{item.role}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

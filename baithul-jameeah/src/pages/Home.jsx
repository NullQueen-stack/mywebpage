import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import ClientLogos from '../components/ClientLogos'
import ContactCTA from '../components/ContactCTA'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { IconArrowRight, IconCheck } from '../components/icons'

const stats = [
  { label: 'Years of Experience', value: '19+' },
  { label: 'Projects Delivered', value: '340+' },
  { label: 'Certified Technicians', value: '85+' },
  { label: 'Client Satisfaction', value: '98%' },
]

const whyUs = [
  'Licensed engineers & certified technicians',
  'On-time, on-budget project delivery',
  '24/7 emergency response for critical systems',
  'Full compliance with international safety codes',
]

const Home = () => {
  return (
    <>
      <Hero />

      {/* Company Introduction */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80"
                alt="Engineering team reviewing site plans"
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -right-8 rounded-2xl bg-navy-900 text-white p-6 shadow-xl max-w-[220px]">
              <p className="font-display font-bold text-3xl text-signal-500">19+</p>
              <p className="text-sm text-steel-300 mt-1">
                Years delivering engineering &amp; contracting excellence
              </p>
            </div>
          </div>

          <div>
            <span className="eyebrow mb-3 block">Who We Are</span>
            <h2 className="section-heading mb-5">
              Engineering Trust Into Every Project We Build
            </h2>
            <p className="text-steel-600 leading-relaxed mb-6">
              Baithul Jameeah is a multidisciplinary engineering and
              contracting company serving commercial, industrial, and
              residential clients. We combine technical expertise with
              disciplined project management to deliver engineering,
              electrical, IT, and generator maintenance services that stand
              the test of time.
            </p>
            <ul className="space-y-3 mb-8">
              {whyUs.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <IconCheck className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm sm:text-base text-steel-700">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-outline-navy">
              More About Us
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-brand-700 py-10">
        <div className="container-page grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                {stat.value}
              </p>
              <p className="text-brand-100 text-xs sm:text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-28 bg-steel-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Do"
            title="Comprehensive Services, One Reliable Partner"
            description="From ground-up construction to critical facility maintenance, our four core service lines cover the full lifecycle of your project."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Our Work"
              title="Featured Projects"
              description="A selection of recent projects across engineering, electrical, IT, and power infrastructure."
            />
            <Link
              to="/projects"
              className="btn-outline-navy shrink-0 mb-1 hidden sm:inline-flex"
            >
              View All Projects
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/projects" className="btn-outline-navy">
              View All Projects
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-20 sm:py-24 bg-steel-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Trusted By"
            title="Clients Who Rely On Us"
            description="We're proud to support organizations across construction, logistics, hospitality, and industry."
            align="center"
          />
        </div>
        <ClientLogos />
      </section>

      <ContactCTA />
    </>
  )
}

export default Home

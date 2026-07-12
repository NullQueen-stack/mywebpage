import { Link } from 'react-router-dom'

const ContactCTA = () => {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(27,111,184,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(27,111,184,0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-signal-500/20 blur-3xl" />
      <div className="container-page relative py-16 sm:py-20 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-left max-w-xl">
          <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-4xl leading-tight mb-3">
            Ready to start your next project?
          </h2>
          <p className="text-steel-300 text-sm sm:text-base leading-relaxed">
            Talk to our team about engineering, electrical, IT, or generator
            maintenance needs — we&rsquo;ll respond within one business day.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 shrink-0">
          <Link to="/contact" className="btn-primary">
            Contact Us
          </Link>
          <Link to="/services" className="btn-outline">
            View Services
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA

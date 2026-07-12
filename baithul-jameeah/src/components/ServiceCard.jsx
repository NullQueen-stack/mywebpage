import { Link } from 'react-router-dom'
import { serviceIconMap, IconArrowRight } from './icons'

const ServiceCard = ({ service }) => {
  const Icon = serviceIconMap[service.icon]

  return (
    <div className="card group overflow-hidden flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
        <div className="absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-signal-500 text-white shadow-lg">
          {Icon && <Icon className="w-6 h-6" />}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg text-navy-900 mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-steel-600 leading-relaxed mb-5 flex-1">
          {service.shortDescription}
        </p>
        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-signal-500 transition-colors duration-200 group/link"
        >
          Learn More
          <IconArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}

export default ServiceCard

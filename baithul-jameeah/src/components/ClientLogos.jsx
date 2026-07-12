import { clients } from '../data/clients'

const ClientLogos = () => {
  const track = [...clients, ...clients]

  return (
    <div className="overflow-hidden relative py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="flex w-max gap-10 marquee-track">
        {track.map((client, i) => (
          <div
            key={`${client.id}-${i}`}
            className="flex h-20 w-48 shrink-0 items-center justify-center rounded-xl border border-steel-200 bg-steel-50 px-6 text-center transition-colors duration-300 hover:border-brand-300 hover:bg-brand-50"
          >
            <span className="font-display font-semibold text-steel-500 text-sm tracking-wide">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ClientLogos

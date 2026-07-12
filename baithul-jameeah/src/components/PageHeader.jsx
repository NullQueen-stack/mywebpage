// Compact hero/banner used on every inner page for a consistent, professional feel.
const PageHeader = ({ eyebrow, title, description, image }) => {
  return (
    <section className="relative pt-36 pb-20 sm:pt-40 sm:pb-24 bg-navy-950 overflow-hidden">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/80 to-navy-950" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(27,111,184,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(27,111,184,0.15)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
      <div className="container-page relative text-center">
        {eyebrow && <span className="eyebrow mb-4 block">{eyebrow}</span>}
        <h1 className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl mx-auto text-steel-300 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHeader

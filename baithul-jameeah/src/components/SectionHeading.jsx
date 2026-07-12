const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) => {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex flex-col ${alignment} max-w-2xl mb-12`}>
      {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
      <h2 className={`section-heading ${light ? 'text-white' : ''}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-steel-300' : 'text-steel-600'}`}>
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading

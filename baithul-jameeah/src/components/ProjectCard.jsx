const ProjectCard = ({ project }) => {
  return (
    <div className="card overflow-hidden group">
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
        <span className="absolute top-4 left-4 rounded-full bg-signal-500 px-3 py-1 text-xs font-semibold text-white">
          {project.category}
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display font-semibold text-white text-lg leading-snug">
            {project.title}
          </h3>
          <p className="text-steel-200 text-xs mt-1">{project.location}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm text-steel-600 leading-relaxed">{project.description}</p>
      </div>
    </div>
  )
}

export default ProjectCard

type PluginCardProps = {
  logo: string
  name: string
  description: string
  link: string
}

export default function PluginCard({ logo, name, description, link }: PluginCardProps) {
  return (
    <a
      className="relative flex cursor-pointer gap-2 rounded-lg p-2 text-foreground transition-all duration-200 hover:bg-field"
      href={link}
      target="_blank"
    >
      <img className="mt-1 size-8" src={logo} alt="" />
      <div>
        <h4>{name}</h4>
        <p className="text-subtle-foreground">{description}</p>
      </div>
    </a>
  )
}

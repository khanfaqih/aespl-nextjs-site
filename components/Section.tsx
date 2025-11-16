export default function Section({ id, title, subtitle, children }: { id: string, title: string, subtitle?: string, children?: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">{title}</h2>
          {subtitle && <p className="mt-2 max-w-3xl text-gray-600">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

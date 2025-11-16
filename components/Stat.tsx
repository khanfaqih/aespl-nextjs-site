export default function Stat({ k, v, icon: Icon }: { k: string; v: string; icon: any }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="rounded-xl bg-gray-50 p-3">{Icon && <Icon className="h-6 w-6" />}</div>
      <div>
        <div className="text-sm text-gray-500">{k}</div>
        <div className="text-xl font-semibold text-gray-900">{v}</div>
      </div>
    </div>
  )
}

interface RequestRecents{
    name:string
    description:string
    status:string
}
interface Props {
    requestRecents:RequestRecents[]
}
export function MetricsOrders({requestRecents}:Props){
    return (
  <main className="rounded-2xl bg-white shadow-sm border border-zinc-200">
    <header className="border-b p-5">
      <h1 className="text-lg font-semibold text-zinc-900">
        Requisições Recentes
      </h1>
      <p className="mt-1 text-sm text-zinc-500">
        Últimas solicitações realizadas.
      </p>
    </header>

    <section className="divide-y divide-zinc-200">
      {requestRecents.map((item,index) => (
        <section
          key={index}
          className="p-5 transition-colors hover:bg-zinc-50"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-zinc-900">
              {item.name}
            </h2>

            <span
              className="
                rounded-full
                bg-yellow-100
                px-3
                py-1
                text-xs
                font-medium
                text-yellow-700
              "
            >
              {item.status}
            </span>
          </div>

          <p className="mt-2 text-sm text-zinc-600">
            {item.description}
          </p>
        </section>
      ))}
    </section>
  </main>
)
}
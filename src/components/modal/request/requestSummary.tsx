interface RequestSummaryProps {
  items: {
    material: string;
    quantity: number;
    unit: string;
    description: string;
  }[];
}

export function RequestSummary({ items }: RequestSummaryProps) {
  const validItems = items.filter((item) => item.material);

  return (
    <section className="rounded-xl border bg-zinc-50 p-5">
      <h3 className="text-lg font-semibold text-zinc-900">
        Resumo da solicitação
      </h3>

      {validItems.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-500">
          Nenhum material adicionado.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          {validItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border bg-white p-4"
            >
              <div>
                <h4 className="font-medium text-zinc-900">
                  {item.material}
                </h4>

                {item.description && (
                  <p className="mt-1 text-sm text-zinc-500">
                    {item.description}
                  </p>
                )}
              </div>

              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                {item.quantity} {item.unit}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
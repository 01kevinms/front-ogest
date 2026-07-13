"use client"
import { useDebounce } from "@/src/hooks/stock/useDebounce";
import { useGetStock } from "@/src/hooks/stock/useStock";
import { ItemData } from "@/src/types/manytypes";
import { useState } from "react";
import { UseFormRegister, UseFormSetValue, UseFormWatch } from "react-hook-form";
import { Trash2 } from "lucide-react";
import { CardInput } from "../../cards/request/search";

interface RequestItemProps {
  index: number;
  register: UseFormRegister<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  remove: (index: number) => void;
  canRemove: boolean;
}

// local form types to avoid colliding with the DOM FormData type
type FormValues = {
  request: {
    items: Array<{
      quantity?: number;
      material?: string;
      unit?: string;
      codigo?: string;
      description?: string;
    }>;
  };
};

export function RequestItem({
  index,
  register,
  watch,
  setValue,
  remove,
  canRemove,
}: RequestItemProps) {
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<ItemData | null>(null);

  const debounced = useDebounce(search, 500);

  const { data: stock = { items: [] } } = useGetStock(debounced);

  const quantity = watch(`request.items.${index}.quantity`);

  function handleSelected(item: ItemData) {
    setSelectedItem(item);

    setValue(`request.items.${index}.material`, item.name);
    setValue(`request.items.${index}.unit`, item.unit);
    setValue(`request.items.${index}.codigo`, item.codigo!);

    setSearch("");
  }

  return (
    <section className="rounded-xl border border-zinc-200 p-5 space-y-5">

      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          Material {index + 1}
        </h3>

        {canRemove && (
          <button
            type="button"
            onClick={() => remove(index)}
            className="flex items-center gap-2 text-red-500 hover:text-red-700"
          >
            <Trash2 size={18} />
            Remover
          </button>
        )}
      </div>

      {/* Pesquisa */}

      <div>
        <label className="block text-sm font-medium mb-2">
          Material
        </label>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pesquisar material..."
          className="w-full rounded-xl border px-4 py-3"
        />

        {!selectedItem && search.length > 0 && (
          <div className="mt-2 max-h-64 overflow-y-auto rounded-xl border bg-white shadow-sm">

            {stock.items.length === 0 ? (
              <p className="p-4 text-center text-sm text-zinc-500">
                Nenhum material encontrado.
              </p>
            ) : (
              stock.items.map((item: ItemData) => (
                <CardInput
                  key={item.id}
                  item={item}
                  onClick={() => handleSelected(item)}
                />
              ))
            )}

          </div>
        )}
      </div>

      {/* Card do material */}

      {selectedItem && (
        <>
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">

            <div className="flex justify-between">

              <div>
                <h3 className="font-semibold text-green-800">
                  {selectedItem.name}
                </h3>

                <p className="text-sm text-zinc-600">
                  Unidade: {selectedItem.unit}
                </p>

                <p className="text-sm text-zinc-600">
                  Código: {selectedItem.codigo}
                </p>

                <p className="text-sm text-zinc-600">
                  Estoque:
                  <span className="ml-1 font-semibold">
                    {selectedItem.stockActual}
                  </span>
                </p>
              </div>

              <button
                type="button"
                className="text-red-500 hover:text-red-700"
                onClick={() => {
                  setSelectedItem(null);
                  setSearch("");

                  setValue(`request.items.${index}.material`, "");
                  setValue(`request.items.${index}.codigo`, "");
                  setValue(`request.items.${index}.unit`, "");
                }}
              >
                Trocar
              </button>

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="text-sm font-medium">
                Quantidade
              </label>

              <input
                type="number"
                min={1}
                max={selectedItem.stockActual}
                {...register(`request.items.${index}.quantity`, {
                  valueAsNumber: true,
                })}
                className="mt-1 w-full rounded-xl border px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Observação
              </label>

              <input
                {...register(`request.items.${index}.description`)}
                className="mt-1 w-full rounded-xl border px-4 py-3"
                placeholder="Ex: Material para concretagem"
              />
            </div>

          </div>

          <input
            type="hidden"
            {...register(`request.items.${index}.codigo`)}
          />

          <input
            type="hidden"
            {...register(`request.items.${index}.material`)}
          />

          <input
            type="hidden"
            {...register(`request.items.${index}.unit`)}
          />

          <div className="rounded-lg bg-zinc-50 border p-4">

            <h4 className="font-medium mb-2">
              Resumo
            </h4>

            <div className="flex justify-between text-sm">
              <span>Material</span>
              <strong>{watch(`request.items.${index}.material`)}</strong>
            </div>

            <div className="mt-2 flex justify-between text-sm">
              <span>Quantidade</span>
              <strong>
                {quantity} {watch(`request.items.${index}.unit`)}
              </strong>
            </div>

          </div>
        </>
      )}

    </section>
  );
}
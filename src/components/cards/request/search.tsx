import { ArrowRight, Boxes } from "lucide-react";
import { ItemCategoryLabel } from "@/src/utils/utilitys";
import { ItemData } from "@/src/types/manytypes";

type CardInputProps = {
  item: ItemData;
  onClick: () => void;
};

export function CardInput({ item, onClick }: CardInputProps) {
  const lowStock = item.stockActual! <= 10;

  return (
    <button
      type="button"
      onClick={onClick}
      className="
        w-full mt-3
        rounded-xl
        border
        border-zinc-200
        bg-white
        p-4
        text-left
        transition-all
        hover:border-green-500
        hover:bg-green-50
        hover:shadow-md
        group
      "
    >
      <div  className="flex items-start justify-between">
        <div className="space-y-2">

          <div className="flex items-center gap-2">
            <Boxes size={18} className="text-green-600" />

            <h3 className="font-semibold text-zinc-900">
              {item.name}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">

            <span className="rounded-full bg-zinc-100 px-2 py-1">
              {ItemCategoryLabel[
                item.category as unknown as keyof typeof ItemCategoryLabel
              ]}
            </span>

            <span className="rounded-full bg-zinc-100 px-2 py-1">
              Código: {item.codigo}
            </span>

          </div>

          <div className="flex gap-6 text-sm">

            <div>
              <p className="text-zinc-500">
                Estoque
              </p>

              <p
                className={`font-semibold ${
                  lowStock
                    ? "text-red-600"
                    : "text-green-600"
                }`}
              >
                {item.stockActual} {item.unit}
              </p>
            </div>

            <div>
              <p className="text-zinc-500">
                Unidade
              </p>

              <p className="font-medium">
                {item.unit}
              </p>
            </div>

          </div>
        </div>

        <div className="flex items-center gap-2 text-green-600 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="text-sm font-medium">
            Selecionar
          </span>

          <ArrowRight size={18} />
        </div>
      </div>
    </button>
  );
}
"use client"
import { SearchInput } from "@/src/components/buttons/inputSearch"
import { HeaderItem } from "@/src/components/cards/generics/headerItems"
import { TableCard } from "@/src/components/cards/stock/table"
import { CreateItemModal } from "@/src/components/modal/stock/createItem"
import { ModalUpdateItem } from "@/src/components/modal/stock/updateItem"
import { useDebounce } from "@/src/hooks/stock/useDebounce"
import { UseDeleteItem } from "@/src/hooks/stock/usedelete"
import { useGetStock } from "@/src/hooks/stock/useStock"
import { useConfirm } from "@/src/providers/confirmProvider"
import { useAuth } from "@/src/services/auth.guard"
import {   ItemData } from "@/src/types/manytypes"
import { ItemCategoryLabel } from "@/src/utils/utilitys"
import { CheckCircle, Package, Pen, Plus, Trash, XCircle } from "lucide-react"
import { useState } from "react"

export default function Stock(){
    const[activeModal, setActiveModal]=useState< "CreateItem" | "UpdateItem" | null>(null)
    const [selectedItem, setSelectedItem] = useState<ItemData | null>(null);
    const [search, setSearch] = useState("")
    const{user}=useAuth()
    const{mutate}= UseDeleteItem()
    const debounced = useDebounce(search, 300)
    const {data:stock = [],isLoading }= useGetStock(debounced)
    const confirm = useConfirm()
    if(isLoading)return <p>carregando itens</p>
    async function HandleDelete(itemId:string) {
         const ok = await confirm({
        title:"Deseja deletar esse item?",
        description:"essa acao nao podera ser desfeita"
    })
    if(!ok)return
    mutate(itemId)
    }
const totalActives = stock.items.filter((i:ItemData)=> i.status === true).length
const totalInatives = stock.items.filter((i:ItemData)=> i.status === false).length
return (
<main>
  <section className="flex justify-between">
 
    <article>
      <h1 className="text-black font-semibold text-2xl">Estoque</h1>
      <p className="text-gray-500">
        Controle de materiais -
      </p>
    </article>

    <section className="flex flex-col items-end gap-1">
     <SearchInput
  value={search}
  onChange={setSearch}
  onSearch={(value) => console.log(value)}
  placeholder="Pesquisar material..."
  historyKey="search-history"
  maxHistory={5}
/>
      {search && (
        <span className="text-xs text-gray-500">
          Buscando por: <strong>{search}</strong>
        </span>
      )}
      
    </section>
    
  </section>
<section className="flex gap-10">
<HeaderItem
  title="Total de materias"
  description="materiais cadastrados"
  value={stock.items?.length}
  icon={<Package size={35} className="text-blue-500" />}
/>

<HeaderItem
  title="Ativos"
  description="em uso"
  value={totalActives}
  icon={<CheckCircle size={35} className="text-green-500"/>}
  color="text-green-600"
/>

<HeaderItem
  title="Inativos"
  description="fora de uso"
  value={totalInatives}
  icon={<XCircle size={35} className="text-red-500" />}
  color="text-red-500"
/>
</section>
  <nav className="flex p-2 w-full justify-between">
    <section className="flex gap-4 text-black">
      <button className="bg-gray-300 rounded-xl px-3 py-1 text-sm">
        Baixo estoque
      </button>
      <button className="bg-gray-300 rounded-xl px-3 py-1 text-sm">
        Categoria
      </button>
      <button className="bg-gray-300 rounded-xl px-3 py-1 text-sm">
        Área da obra
      </button>
    </section>

    <button
      className="bg-green-700 rounded-md px-4 py-2 gap-2 flex text-white text-sm hover:scale-105 transition"
      onClick={() => setActiveModal("CreateItem")}
    >
      <Plus size={18} />
      Adicionar Material
    </button>
  </nav>

  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

    <div className="px-4 py-2 text-sm text-gray-500 border-b">
      {stock.items?.length
        ? `${stock.items.length} item(ns) encontrado(s)`
        : "Nenhum item carregado"}
    </div>

    <TableCard
  columns={[
    { title: "Material", className: "text-left" },
    { title: "Categoria", className: "text-left" },
    { title: "Status", className: "text-center" },
    { title: "Unidade", className: "text-left" },
    { title: "Variação", className: "text-left" },
    { title: "Estoque", className: "text-center" },
    { title: "Ações", className: "text-center" },
  ]}
  data={stock.items ?? []}
  emptyMessage="Nenhum item encontrado para sua busca"
  renderRow={(item: ItemData) => {
    const statusItem = item.status
      ? {
          label: "Ativo",
          className: "bg-green-100 text-green-700",
        }
      : {
          label: "Inativo",
          className: "bg-red-100 text-red-700",
        };

    return (
      <tr
        key={item.id}
        className="border-b text-black border-gray-100 hover:bg-gray-50 transition"
      >
        <td className="px-4 py-4 font-medium">{item.name}</td>

        <td className="px-4 py-4">
          {
            ItemCategoryLabel[
              item.category as unknown as keyof typeof ItemCategoryLabel
            ]
          }
        </td>

        <td className="px-4 py-4 text-center">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusItem.className}`}
          >
            {statusItem.label}
          </span>
        </td>

        <td className="px-4 py-4">{item.unit}</td>

        <td className="px-4 py-4">{item.variant}</td>

        <td className="px-4 py-4 text-center">
          {item.stockActual}
        </td>

        <td className="px-4 py-4">
          <div className="flex justify-center gap-2">
            <button
              onClick={() => {
                setSelectedItem(item);
                setActiveModal("UpdateItem");
              }}
              className="p-2 text-blue-500 hover:bg-blue-50 rounded"
            >
              <Pen size={18} />
            </button>

            <button
              onClick={() => HandleDelete(item.id!)}
              className="p-2 text-red-500 hover:bg-red-50 rounded"
            >
              <Trash size={18} />
            </button>
          </div>
        </td>
      </tr>
    );
  }}
/>
  </div>

  {activeModal === "CreateItem" && (
    <CreateItemModal
      onClose={() => setActiveModal(null)}
      open
      anyId={user.companyId}
    />
  )}

  {activeModal === "UpdateItem" && selectedItem && (
    <ModalUpdateItem
      open
      onClose={() => setActiveModal(null)}
      item={selectedItem}
    />
  )}
</main>
);
}
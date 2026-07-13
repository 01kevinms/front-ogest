
import { ReactNode } from "react";


interface Colums {
    title:string
    className:string
}
interface TableProps<T>{
    columns:Colums[]
    data:T[]
    emptyMessage?:string
    renderRow:(item:T)=>ReactNode
}

export function TableCard<T>({data,emptyMessage, renderRow,columns}:TableProps<T>){

    return(
        <main>
            <table className="w-full">
      <thead>
        <tr className="border-b bg-gray-50">
         {columns.map((column)=>(
            <th
            key={column.title}
            className={`px-4 py-3 text-center text-sm font-semibold text-gray-700 ${column.className}`}>
                {column.title}
            </th>
         ))}
        </tr>
      </thead>

      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="text-center py-10 text-gray-500">
              {emptyMessage}
            </td>
          </tr>
        ) : (
          data.map(renderRow)
        )}
      </tbody>
    </table>
        </main>
    )
}
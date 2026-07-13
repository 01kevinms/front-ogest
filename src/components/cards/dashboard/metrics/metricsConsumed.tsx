interface topConsumed {
    
        name:string
        quantity:number
        codigo:string
    
}
interface Props {
    topConsumedItems: topConsumed[]
}
export function MetricsTopConsumed({topConsumedItems}:Props){
const colorsRank = ["border-green-400","border-blue-400","border-orange-400","border-yellow-400"]

    return (
        <main className="bg-white rounded-2xl p-5 text-black">
            <h1 className="font-semibold">
                Materiais mais Consumidos
            </h1>
            <section>
            {topConsumedItems.map((item,index)=>(
                <section key={item.codigo}>
                    <section className={`bg-zinc-200 p-2 border-l-8 rounded m-2 ${colorsRank[index] ? colorsRank[index] : "bg-red-400"}`}>
                    <h2>{item.name}</h2>                    
                    <p>{item.quantity}</p>
                    </section>
                </section>
            ))}
            </section>
        </main>
    )
}
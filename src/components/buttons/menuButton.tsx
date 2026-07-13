

export function MenuButton({open,setOpen}:any){
return(
    <button
    onClick={()=>setOpen((prev:any)=>!prev)}
    className={`
        fixed top-4 left-4 z-9999
        w-10 h-10 flex items-center justify-center
        rounded-lg
        
        bg-white dark:bg-zinc-900
        border border-zinc-200 dark:border-zinc-800
        shadow-md
        
        hover:bg-zinc-100 dark:hover:bg-zinc-800
        transition
      `}
    >
        <span className={`absolute h-0.5 w-6 bg-zinc-800 dark:bg-white transition-all duration-300 
            ${open  ?  "rotate-45":"-translate-y-2"}`}/>
        <span 
        className={`absolute h-0.5 w-6 bg-zinc-800 dark:bg-white transition-all duration-300
            ${open ?  "-rotate-45":"translate-y-2"}
            `}
        />
    </button>
)
}
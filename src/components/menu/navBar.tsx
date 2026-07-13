 
import { Bell, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function NavBar(){
    const pathName= usePathname()
    const routeName:Record<string,string>={
        "/": "Dashboard",
        "/works": "Obras",
        "Pedidos": "/orders",
       "Requisições": "/requests",
       "Areas da Obra": "/location",
       "Relatorios": "/reports",
       "Configurações": "/settings",

    }
  const [notification,setNotification]= useState(false)
//   const {data}= useNotifications()
//   const unreadCount=data?.filter((notify:any)=>!notify.isRead).length || 0;

return (
  <header className="h-16 px-4 sm:px-6 flex items-center justify-around bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0">
    
    {/* LEFT */}
    <div className="flex items-center gap-3">
     <h1 className="text-lg font-semibold ">
      {routeName[pathName] || "Página"}
      </h1>
    </div>

    {/* RIGHT */}
    <div className="flex items-center gap-3 sm:gap-4">
      <button
        onClick={() => setNotification(true)}
        className="relative p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
      >
        <Bell size={20} className="text-zinc-700 dark:text-zinc-200" />

        {/* {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white text-[10px] px-1 rounded-full font-semibold">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )} */}
      </button>

      {/* {notification && (
        <NotificationList
          open={notification}
          close={() => setNotification(false)}
        />
      )} */}

      <button>
        <User/>
      </button>
    </div>
  </header>
);
}

"use client";

import { MenuButton } from "@/src/components/buttons/menuButton";
import { SideBar } from "@/src/components/menu/sideBar";
import { NavBar } from "@/src/components/menu/navBar";
import { ReactQueryProvider } from "@/src/providers/react-query";
import { useAuth } from "@/src/services/auth.guard";
import { redirect } from "next/navigation";
import { useState } from "react";
import { Toaster } from "sonner";
import { ConfirmProvider } from "@/src/providers/confirmProvider";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
    const {user, loading } = useAuth()
    const [open,setOpen]= useState(false)
  if(loading) return null
  if(!user) return redirect("/login")
  return (
    <main className="flex h-screen">
      <MenuButton open={open} setOpen={setOpen} />
      <SideBar open={open} setOpen={setOpen}/>
      <section className="flex-1 flex flex-col">
     <ReactQueryProvider>
      <NavBar/>
      <section className="flex-1 p-6 bg-gray-200">
        <ConfirmProvider>
     {children}
        </ConfirmProvider>
     <Toaster richColors/>
      </section>
     </ReactQueryProvider>
      </section>
    </main>
  );
}

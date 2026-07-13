"use client"
import { useRouter } from "next/navigation"
import  bglogin  from "../../../assets/bglogin.jpg"
import { useState } from "react"
import { useLogin } from "@/src/hooks/login/login"
import { toast } from "sonner"


export default function Login(){
    const [loginInput, setLoginInput] = useState({
        email:"",
        password:""
    })
    const [isLoading, setLoading]= useState(false)
    const router = useRouter()
    const loginMutation = useLogin()
    async function HandleSubmit(e: React.SyntheticEvent<HTMLElement>) {
        e.preventDefault()
        setLoading(true)
        loginMutation.mutate({
            email: loginInput.email,
            password: loginInput.password},
            {
                onSuccess:()=>{
                    toast.success("login feito com sucesso")
                    router.push("/")
                    setLoading(false)
                },
                onError:()=>{
                    toast.error("Erro ao fazer login")
                }
            }
        )
    }
    return (
        <main>
            <form onSubmit={HandleSubmit} className="flex justify-between">
            <section className="flex flex-col items-center w-full h-dvh bg-gray-800/50">
                <img className="w-full h-full absolute -z-5 blur-xs" src={bglogin.src} alt="background" />
                
                <section className="flex flex-col items-center h-full mt-[50%] gap-4">
                    <h1 className="text-4xl font-semibold">OBRAMASTER</h1>
                    <p className="text-sm font-black">Gestao inteligente de materiais e produtos de obra</p>
                </section>
            </section>
            <section className="bg-white text-black  flex flex-col justify-center items-center w-full h-dvh border">
                <h1 className="text-2xl font-semibold">Bem-Vindo</h1>
                <section className="grid gap-4 w-full max-w-sm mt-4">
                <input 
                id="email" 
                value={loginInput.email}
                onChange={(e)=> setLoginInput({...loginInput,email:e.target.value})}
                type="email" 
                placeholder="email" 
                className="border p-3 rounded"/>

                <input 
                id="password" 
                value={loginInput.password}
                onChange={(e)=> setLoginInput({...loginInput,password: e.target.value})}
                type="password" 
                placeholder="senha" 
                className="border p-3 rounded"/>
                <button
                type="submit"
                 className={`bg-blue-500 text-white rounded p-3 cursor-pointer hover:bg-blue-600 transition-all
                 ${isLoading ? "opacity-50 cursor-not-allowed" : "hover:scale-90"}`}>
                   {isLoading ? "Carregando..." : "Entrar" }
                </button>
                </section>
                <p className="text-sm text-blue-500 hover:underline cursor-pointer">
                    esqueci a senha
                </p>
                
            <p className="text-sm text-gray-800">Nao tem uma conta? <span></span>
                    <span
                    onClick={() => router.push("/register")}
                    className="text-blue-500 underline cursor-pointer">
                     Cadastre-se
                    </span>
                </p>
            </section>
            </form>
        </main>
    )
}
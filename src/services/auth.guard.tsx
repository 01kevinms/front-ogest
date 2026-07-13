"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AuthContextType, User } from "../types/manytypes";
import { jwtDecode } from "jwt-decode";
import { loginUser, registerUser, RefreshToken} from "../routes/post.route";


type jwtPayload = {
    sub: string;
    name:string;
    email:string;
    companyId:string;
    exp:number;
}

const authContext = createContext<AuthContextType | null>(null)

export function AuthProvider({children}:{children: React.ReactNode}){
    const [token,setToken] = useState<string | null>(null)
    const [user,setUser] = useState<User | null>(null)
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        async function loadingSession(){
            
            const accessToken = localStorage.getItem("accessToken")
            const refreshToken = localStorage.getItem("refreshToken")

            if(!accessToken || !refreshToken){
                setLoading(false)
                return
            }

            try {
                const decodedToken = jwtDecode<jwtPayload>(accessToken)
                if(decodedToken.exp * 1000 > Date.now()){
                    setToken(accessToken)
                    setUser({
                        id:decodedToken.sub,
                        name:decodedToken.name,
                        email:decodedToken.email,
                        companyId:decodedToken.companyId
                    })
                    setLoading(false)
                    return;
                 
                }
                const res = await RefreshToken(refreshToken)
            
                localStorage.setItem("accessToken",res.accessToken)
                localStorage.setItem("refreshToken",res.refreshToken)

                const newDecodedToken = jwtDecode<jwtPayload>(res.accessToken)

                setToken(res.accessToken)
                setUser({
                        id:newDecodedToken.sub,
                        name:newDecodedToken.name,
                        email:newDecodedToken.email,
                        companyId:newDecodedToken.companyId
                    })
            } catch (error) {
                 console.error("loadingSession error", error)
                localStorage.removeItem("accessToken")
                localStorage.removeItem("refreshToken")
                setToken(null)
                setUser(null)

            } finally{
                setLoading(false)
            }
        }
        loadingSession()
    },[])

    async function login(email:string,password:string) {
        const {accessToken,refreshToken  } = await loginUser(email,password)
        localStorage.setItem("accessToken",accessToken)
        localStorage.setItem("refreshToken",refreshToken)

        const decodedToken = jwtDecode<jwtPayload>(accessToken)
        setToken(accessToken)
        setUser({
            id:decodedToken.sub,
            email:decodedToken.email,
            name:decodedToken.name,
            companyId: decodedToken.companyId
        })
    }

    async function register(name:string,email:string,password:string) {
        await registerUser(name,email,password)
    }
    
    function logout(){
        setUser(null)
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        setToken(null)
    }
    return(
        <authContext.Provider value={{
            token,
            user,
            loading,
            login,
            register,
            logout
        }}>
            {children}
        </authContext.Provider>
    )
}
export const useAuth=()=>{
    const ctx = useContext(authContext)
    if(!ctx){
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
    }
    return ctx
}
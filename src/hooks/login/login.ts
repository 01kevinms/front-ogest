import { useAuth } from "@/src/services/auth.guard";
import { useMutation } from "@tanstack/react-query";

interface LoginData {
  email: string;
  password: string;
}
interface RegisterData {
  name: string;
  email: string;
  password: string;
}
export function useLogin(){
    const{login}= useAuth()
    return useMutation<void,any,LoginData>({
        mutationFn: async ({email,password})=>{
            return await login(email,password)
        }
    })
}

export function useRegister(){
    const { register} = useAuth()

    const mutation= useMutation<void,any,RegisterData>({
        mutationFn:async ({name,email,password})=>{
            return await register(name,email,password)
        }
    })

    return {
        mutate:mutation.mutate,
        error:mutation.error
    }
}
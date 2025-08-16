"use client"
import { Icons } from "@/components/Icons";
import { Anvil } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { signIn } from "next-auth/react";

export default function SignIn(){
    const [loading, setLoading] = useState(false);
    const onSignin = async () =>{
        try{
            setLoading(true);
            await signIn('google');
        } catch(error){
            console.log(error);
            toast.error("Failed to sign in");
        }finally{
            setLoading(false);
        }
    }
    return (
        <section className="w-full flex h-screen justify-center items-center">
            <div className="w-full sm:w-1/2 mx-4 p-4 md:w-1/5 rounded-lg items-center flex flex-col bg-zinc-800 gap-5">
                <Anvil className="size-16 text-gray-300"/>
                <p>Welcome to CMS</p>
                <button className="flex items-center gap-2 bg-gray-500/50 px-3 py-1 font-semibold hover:bg-gray-500/40 transition-all hover:cursor-pointer duration-200 rounded text-md" onClick={onSignin}><Icons.GoogleLogo className="size-8"/>{loading ? 'Loading...' : 'Sign in with Google'}</button>
            </div>
        </section>
    )
}
import { Anvil } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getAuthSession } from "@/lib/auth";
import Image from "next/image";
import SignOut from "./signout";
export default async function Navbar(){
    const session = await getAuthSession();
    

    
    return (
        <div className="flex w-full justify-between items-center px-4 md:px-8 h-12">
            <Link href="/" className="flex gap-2">
                <Anvil/> <span className="font-extrabold">CMS</span>
            </Link>
            {session ? (
                <UserModelComponent user={session?.user}/>
            ) : <Link href="/sign-in">
                Sign in
            </Link>}
            
        </div>
    )
}

const UserModelComponent = ({user}) =>{
    return <DropdownMenu>
        <DropdownMenuTrigger>
            <Image src={user.image} alt={user.name} width={40} height={40} className="rounded-full border-2 border-[greenyellow]"/>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuLabel>Hi, {user.name}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
                <Link href={`/profile/${user.username}`}>Go to Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
                <SignOut/>
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
}
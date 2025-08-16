
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Layers, Pencil, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Landing() {
  return (
    <main>
      <section className="flex justify-center w-full h-[50vh] sm:h-[70vh] ">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">Manage your content with Ease</h1>
            <p className="text-gray-400 max-w-[700px] mx-auto">Streamline your content workflow. publish with confidence.</p>
          </div>

          <div className="flex gap-3">
            <Link href="/sign-in" className="bg-gray-200 text-black px-2 py-1 hover:bg-gray-300 transition-all delay-100 rounded duration-200">Try it out!</Link>
            <Button variant={"outline"}>Learn more</Button>
          </div>
        </div>
      </section>
      <section className="min-h-screen sm:min-h-[50vh] bg-gray-600/10 flex justify-center items-center w-full px-4">
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
          <span  className="flex flex-col items-center gap-2">
            <Icons.BlogCustomIcon className="w-20 h-20 text-white"/>
            <h3 className="text-xl font-bold text-gray-100">Intuitive Editor</h3>
            <p className="text-gray-400 text-center w-[70%]">Create and edit content with user friendly interface</p>
          </span>
          <span className="flex flex-col items-center gap-2">
            <Layers size={50}/>
            <h3 className="text-xl font-bold text-gray-100">Intuitive Editor</h3>
            <p className="text-gray-400 text-center w-[70%]">Create and edit content with user friendly interface</p>
          </span>
          <span  className="flex flex-col items-center gap-2">
            <Zap size={50}/>
            <h3 className="text-xl font-bold text-gray-100">Intuitive Editor</h3>
            <p className="text-gray-400 text-center w-[70%]">Create and edit content with user friendly interface</p>
          </span>
        </div>
      </section>
      <section className="h-[60vh] sm:h-[50vh] flex flex-col items-start justify-center w-full">
        <div className="max-w-[50%] mx-auto space-y-3">
          <h4 className="font-bold text-2xl">
            Ready to Transform you Content Journey?
          </h4>
          <p className="text-gray-400 max-w-[700px]">Streamline your content workflow. publish with confidence.</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <input type="email" className="bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 focus:ring-zinc-400 rounded-lg px-4 py-2" placeholder="Enter your email"></input>
            <Button variant={"outline"}>Submit</Button>
          </div>
        </div>
        
        
      </section>
    </main>
  );
}

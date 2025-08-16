import dateFormat from "@/utils/dateFormat";
import { Calendar } from "lucide-react";
import Image from "next/image";

const tempTags = "SpaceX, Nasa, Exploration";

export default function SingleBlog(){
    

    return (
        <section>
            <div className="flex flex-col items-center gap-4">
                <Image className="rounded border w-[90%] md:w-[700px]" src="/thumbnails/hidream-dev-full-demo.png" width={500} height={250} alt="page title"/>
                
                <div className="meta-of-a-blog space-y-2">
                    <div className="flex gap-2 items-center">
                        <Calendar className="text-gray-400 size-4"/>
                        <p className="text-gray-400 text-xs">Created on : {dateFormat(new Date())}</p>
                    </div>
                    <div className="text-xs flex items-center gap-2">
                        <p>Categories : </p>
                        <p className="badge bg-gray-600/30 border w-fit border-gray-700 px-2 py-1 rounded">Space exploration</p>
                    </div>
                    <div className="text-xs flex items-center gap-2">
                        <p>Tags : </p>
                        {tempTags.split(",").map((tag, index) => (
                            <p key={index} className="badge bg-gray-600/30 border w-fit border-gray-700 px-2 py-1 rounded">{tag}</p>
                        ))}
                    </div>
                    
                </div>
                <p className="text-sm w-[90%] md:w-2/3 text-gray-300">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione laudantium praesentium natus qui at quae, ad a vero quia quasi nostrum et ullam impedit labore. Nihil rem amet, aspernatur mollitia repellendus quibusdam modi nobis quasi deleniti reprehenderit nemo quam blanditiis similique voluptatum unde rerum magni aut labore saepe eum. Voluptatem aliquid odit minima dolores nisi similique eum quod optio eveniet ipsa unde, nam esse vitae laborum expedita doloribus incidunt, soluta deserunt error sequi quam iusto dignissimos. Ipsam at, nostrum aliquam cumque accusamus eveniet minima id assumenda qui voluptatem, fuga dicta, eligendi quisquam vel repellendus dignissimos culpa. Laboriosam mollitia voluptatibus voluptate corporis fugiat. Quam suscipit ullam perspiciatis necessitatibus alias aliquid. Iure, repellendus. Assumenda ab fugit animi. Molestias impedit, unde sint id, pariatur ea accusantium, ab quia consequuntur aspernatur quam deserunt magnam! Mollitia est cum quia commodi alias architecto dolor nemo in, unde nihil eum reiciendis quidem modi illum nisi soluta iste quos quas saepe aspernatur dignissimos itaque omnis rem! Possimus, ea veniam minus natus nobis inventore eum quae laudantium nihil blanditiis fugit vel accusantium, provident nam ut earum, magni dolor dicta molestiae ducimus similique hic! Laboriosam alias velit iure facere natus qui. Eius blanditiis ratione quae. Necessitatibus minima iste iusto eum?
                </p>
            </div>
        </section>
    )
}
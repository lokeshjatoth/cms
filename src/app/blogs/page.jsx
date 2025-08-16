import Image from "next/image";
import Link from "next/link";

const blogConfig = [
    {
        "title": "React vs NextJS",
        "excerpt" : "NextJS is the ultimate development framework...",
        "image": "/thumbnails/React-vs.-Next.js-Choosing-the-Right-Framework.png",
        "url": "blog-slug"
    },
    {
        "title": "Dreams to be a Remote Developer",
        "excerpt" : "NextJS is the ultimate development ...",
        "image": "/thumbnails/hidream-dev-full-demo.png",
        "url": "blog-slug"
    },
    {
        "title": "Become a backend dev in no time",
        "excerpt" : "How to become a backend ...",
        "image": "/thumbnails/Good-Coding-Practices-For-Backend-Developers.png",
        "url": "blog-slug"
    },
]


export default function Blogs(){
    return (
        <section className="grid gap-3 grid-cols-2 md:grid-cols-3 p-2">
            {
                blogConfig.map((blog, index)=>{
                    return <BlogCard title={blog.title} excerpt={blog.excerpt} image={blog.image} url={blog.url}/>
                })
            }
        </section>
    )
}


const BlogCard = ({title, excerpt, image, url}) =>{
    return <div className="bg-gray-600/20 rounded-lg flex flex-col p-1 gap-1 hover:scale-[1.03] transition-all delay-100 duration-300">
        <Image className="w-full rounded-md " src={image} width={300} height={300} alt={title}/>
        <h2 className="text-xl font-bold text-gray-200">{title}</h2>
        <p className="text-sm text-gray-400">{excerpt}</p>
        <Link className="bg-zinc-600/70 py-2 px-3 rounded w-fit text-xs" href={`/blog/${url}`}>Read More</Link>
    </div>
}
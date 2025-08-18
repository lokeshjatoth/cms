"use client"
import Edtior from "@/components/Editor";

export default function Draft(){
    const savePost = ({title, content, ogImage, excerpt, category, keywords, metaDescription, status, slug}) =>{
        console.log({title, content, excerpt, category, keywords, metaDescription, status, slug, ogImage});
    }
    return <div className="p-8">
        
        <Edtior onSave = {savePost}/>
    </div>
}
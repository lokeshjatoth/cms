import { storage } from "@/static/firebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useState } from "react";



export default function ImageUpload({returnImage}) {
    const [imageFile, setImageFile] = useState();
    const [loading, setLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState(null);
    const handleImageAsFile = (e) => {
        const image = e.target.files[0];
        setImageFile(image);
        if(image){
            uploadToFireBase(image);
        }
    }

    const uploadToFireBase = async (image) => {
        setLoading(true);
        const storageRef = ref(storage, `images/${image.name}`);
        try{
            await uploadBytes(storageRef, image).then((snapshot) => {
                getDownloadURL(snapshot.ref).then((url) => {
                    setImageUrl(url);
                    returnImage(url);
                    console.log("uploaded to firebase successfully", url);
                })
            })
        }catch(error){
            console.log("failed to upload to firebase", error);
        }finally{
            setLoading(false);
        }
        
    }

    return <div>
        <label>
            <span className="bg-gray-500/10 border border-dashed border-gray-500/30 px-2 py-1 rounded">Upload cover image</span>
            <input type="file" hidden onChange={handleImageAsFile}/>
        </label>
        
    </div>
}
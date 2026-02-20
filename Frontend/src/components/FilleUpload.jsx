import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';







const FileUpload = ()=>{
    const[file,setFile]=useState();
    const [date,setDate]=useState([]);

    const fileHandler=(e)=>{
        setFile(e.target.files[0])

    }
    useEffect(()=>{
        axios.get("http://localhost:8001/")
        .then(res=>{
            setDate(res.date[0])
        }
        //console.log(res)
        )

},[])




const UploadHander=() =>{
    const formdata=new FormData();
    formdata.append('image',file)
    axios.post('http://localhost:8081/upload',formdata)
    .then(res=>{
        if (res.data.status ==="Success"){
            console.log("succeeded.")
        }else{
            console.log("failled.")
        }
        }
        //console.log(res)
    )
    .catch(err=>console.log(err))
    }
    return(
        <div className='bg-red-600 h-20'>
            <input type='file' onChange={fileHandler}/>
            <button className='btn' onChange={UploadHander}>Upload</button><br/><br/><br/><br/><br/>
            <div className='h-64 w-64 border m-auto'>
                <img src={'http://localhost:8081/images/' +data.image} alt=''/>
            </div>
        </div>
    )
}
export default FileUpload


import React, { useState, type FormEvent } from 'react'
import Cookies from 'js-cookie'
import axios from 'axios'
import './Login.css'
const SchedulePost = () => {
  const token=Cookies.get('jwt');
    const[post,Setpost]=useState<File|null>(null)
    const[content,SetContent]=useState("")
    const[time,setTime]=useState(new Date())
    const handleGenerate=(event:FormEvent)=>{
      event.preventDefault();
      if(!post){alert("Please upload an image");return ;}
      const formdata=new FormData()
      formdata.append("image",post);
      axios.post("http://127.0.0.1:5000/gencap",formdata,)
      .then((resp)=>{console.log(resp.data);
        SetContent(resp.data)})
      .catch((err)=>{console.log(err)})
    }
    const handleSubmit=(event:FormEvent)=>{
        event.preventDefault()
        if(!post) {alert("Please upload your post"); return;}
        const formdata=new FormData()
        formdata.append("image",post)
        formdata.append("caption",content)
        formdata.append("scheduled_time",new Date(time).toISOString())
        formdata.append("status","pending")
        axios.post("http://localhost:8000/schedule-post",formdata,{ headers: {
          Authorization:`Bearer ${token}`
        , "Content-Type": "multipart/form-data" ,withCredentials:true}})
        .then((resp)=>{
            console.log(resp);
            alert("Your post has been saved to db")
             Setpost(null)
        SetContent("")
        setTime(new Date())
        })
        .catch((error)=>{
            console.log(error);
        })
    }
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 w-100 sch">
      <div className='d-flex flex-column align-items-center rounded justify-content-center h-75 w-50 bg-white bg-opacity-50 p-2'>
      <form onSubmit={handleSubmit} >
        <div className='mb-3'>
            <label className='form-label'>Upload your post</label>
            <input className='form-control' type='file' onChange={(e)=>Setpost(e.target.files?.[0] || null)}></input>
        </div>
         <div className='mb-3'>
            <label className='form-label'>Content Generation</label>
            <input className='form-control' value={content} type='text' onChange={(e)=>SetContent(e.target.value)}></input><button  type="button" className='btn btn-primary' onClick={handleGenerate}>Generate Content</button>
       
        </div>
         <div className='mb-3'>
            <label className='form-label'>Time Slot</label>
           <input type="datetime-local" className='form-control' onChange={(e)=>setTime(new Date(e.target.value))}/>
       
        </div>
        <button type='submit' className='btn btn-primary'>Schedule</button>
      </form>
    </div></div>
  )
}

export default SchedulePost

import axios from 'axios'
import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast, Toaster } from 'sonner'

const Login = () => {

    const [email,setEmail] = useState('')
    const [password , setPassword] = useState("")


    const navigate =  useNavigate()

    const handleSubmit = async (event)=> {

        try {
            event.preventDefault()



            const result = await axios.post('http://localhsot:3000/auth/login',{email,password})

            console.log(result.data.data);

            if(result.status != 200){
                toast.error("error occured !")
            }

            if(result.status == 200){

            localStorage.setItem('user',JSON.stringify(result.data.data))
            localStorage.setItem('token',result.data.token)

            toast.success("login successfull")

            // if(result.data.role == 'admin'){

            // }
            setTimeout(() => {
                 navigate('/display')
            }, 300);

            }

        } catch (error) {
            console.log(error);
            toast.error("error occured to login")
        }
    }


  return (
    <div className='h-screen w-screen flex justify-center items-center'>
        <Toaster/>

        <form className='border-2 border-white rounded-[50px] gap-7 flex flex-col p-20 justify-center items-center'>

        <label htmlFor="email">Enter Your Email</label>
        <input className='outline-2 outline-white rounded-4xl p-3' type="text" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <label htmlFor="">Enter Your Password</label>
        <input className='outline-2 outline-white rounded-4xl p-3' type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />

        <button className='outline-2 outline-white rounded-4xl px-7 py-3' onClick={handleSubmit} >Sbumit</button>
        

        </form>


 
    </div>
  )
}

export default Login
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Toaster, toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';


const CreateProduct = () => {

    const [name,setName] = useState('')

    const [brand,setBrand] = useState('')
    const [description , setDescription] = useState('')
    const [price , setPrice] = useState('')
    const [image,setImage] = useState('')

    const nameChange = (event)=>{

        setName(event.target.value)
    }

    const navigate = useNavigate()

const checkLogin = ()=>{
  const user = JSON.parse( localStorage.getItem('user'))
if(!user){
  toast.error("login required to create")
  navigate('/login')
  return 
}
if(user?.data?.role != "Admin"){
  toast.error("login as admin")  
  navigate('/login')
  return
}
}

useEffect(()=>{
  // checkLogin()
},[])



// localStorage.clear()

// localStorage.removeItem('user')

    const handleSubmit = async (e)=>{
      e.preventDefault();
      // const body = {name,description,brand,price}

      console.log(image);

      const body = new FormData()

      body.append('name',name)
      body.append('price',price)
      body.append('image',image)
      body.append('price',price)
      body.append('brand',brand)
     

    const response =  await axios.post('http://localhost:3000/product/createProduct',body )

      if(response.status != 200){
        toast.error('error occured to create')
      }

      if(response.status == 200){
     setBrand('')

        toast.success("successfully created")
      }

    }

  return (
    <div>
      <Navbar/>

    <div className='h-screen w-screen flex justify-center items-center'>
        <form className='border-2 border-white rounded-[50px  ] gap-5 flex flex-col p-20 justify-center items-center'>

            <label htmlFor="name">Name</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={nameChange} name='name' value={name} type="text" />
            <label>Brand</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setBrand(e.target.value)} value={brand} name='brand' type='text'></input>
            <label htmlFor="price">Price</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setPrice(e.target.value)} vlaue={price} name='price' type="number" />
            <label htmlFor="description">description</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setDescription(e.target.value)} vlaue={description} name='description' type="text" />

            <label htmlFor="image">Select the Image</label>
            <input type="file"  onChange={(e)=>setImage(e.target.files[0])} />


            <button className='outline-2 outline-white rounded-4xl p-3' onClick={handleSubmit}>Submit</button>
        </form>
    </div>
     <Toaster />

    </div>
  )
}

export default CreateProduct
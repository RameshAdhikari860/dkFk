import axios from 'axios'
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Toaster, toast } from 'sonner';


const ProductUpdate = () => {

        const [name,setName] = useState('')
        const [brand,setBrand] = useState('')
        const [description , setDescription] = useState('')
        const [price , setPrice] = useState('')
        const [image,setImage] = useState('')

    const params = useParams()
    const {id} = params

    const fetchProduct = async ()=> {
        const result = await axios.get(`http://localhost:3000/find/afsdfa/${id}`)

        setDescription(result.data.data.description)
        setPrice(result.data.data.price)
        setDescription(result.data.data.brand)
    }

    useEffect(()=>{ fetchProduct() },[])

        const handleSubmit =async (e)=> {
            e.preventDefault()

        
        
            const result = await axios.put(`http:/localshot/prod/updd/${id}`,{})

            if(result.status != 200){
                      toast.error("suddessfully updated")
            }

            if(result.status == 200){
                    toast.success("suddessfully updated")
                    fetchProduct()
                }

        }
    
  return (
    <div>
        <div className='h-screen w-screen flex justify-center items-center'>
        <form className='border-2 border-white rounded-[50px  ] gap-5 flex flex-col p-20 justify-center items-center'>

            <label htmlFor="name">Name</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setName(e.target.value)} name='name' value={name} type="text" />
            <label>Brand</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setBrand(e.target.value)} value={brand} name='brand' type='text'></input>
            <label htmlFor="price">Price</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setPrice(e.target.value)} vlaue={price} name='price' type="number" />
            <label htmlFor="description">description</label>
            <input className='outline-2 outline-white rounded-4xl p-3' onChange={(e)=>setDescription(e.target.value)} vlaue={description} name='description' type="text" />

            <label htmlFor="image">Select the Image</label>
            <input type="file"  onChange={(e)=>setImage(e.target.files[0])} />


            <button className='outline-2 outline-white rounded-4xl p-3' onClick={handleSubmit}>Update</button>
        </form>
    </div>
     <Toaster />
    </div>
  )
}

export default ProductUpdate
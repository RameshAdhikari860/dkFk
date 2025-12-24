import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'

const Navbar = () => {
  return (
    <div className='h-16 flex items-center justify-between gap-6 px-[220px]'>

        <div>
           <img className='h-12 w-12 rounded-full' src="./dpLogo.png" alt="logo" />
        </div>

        <div className='flex items-center justify-center gap-6'>
 
        <Link className='h-8 p-3  bg-amber-600 flex items-center justify-center rounded-3xl' to='/'>Home</Link>
        <Link className='h-8 p-3  bg-amber-600 flex items-center justify-center rounded-3xl' to='/product'>Products</Link>
        <Link className='h-8 p-3  bg-amber-600 flex items-center justify-center rounded-3xl' to='/createProduct'>Create Product</Link>
  
        </div>

        <div>
             <Link className='h-8 p-3  bg-amber-600 flex items-center justify-center rounded-3xl' to='/login'>Login</Link>
             <Button variant='destructive' >Login</Button>

        </div>

    </div>
  )
}

export default Navbar
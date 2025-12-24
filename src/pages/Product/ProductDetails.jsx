import React from 'react'
import { Link, useParams } from 'react-router-dom'

const ProductDetails = () => {
    const params = useParams()
    const {id} = params


  return (
    <div>ProductDetails afaf

    <Link to={`/product/update/${id}`} >Updatte</Link>

    </div>
  )
}

export default ProductDetails
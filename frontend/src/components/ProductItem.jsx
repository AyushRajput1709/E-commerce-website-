import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import {Link} from 'react-router-dom'
//id,image,name.price from the props
const ProductItem = ({ id, image, name, price }) => {
    const {currency}=useContext(ShopContext)
    console.log('Product image:', image && Array.isArray(image) ? image[0] : 'No image array');
  return (
     <Link className='text-gray-700 cursor-pointer' to={`/product/${id}`}>
      <div className='overflow-hidden'>
        
        {image && Array.isArray(image) && image.length > 0 ? (
          <img className='hover:scale-110 transition ease-in-out' src={image[0]} alt={name} />
        ) : (
          <div className='w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500'>No Image</div>
        )}
        </div>  
        <p className='pt-3 pb-1 text-sm'>{name}</p>
        <p className='text-sm font-medium'>{currency}{price}</p>


    </Link>
  )
}

export default ProductItem
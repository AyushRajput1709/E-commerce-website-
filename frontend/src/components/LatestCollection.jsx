import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './title'
import Collection from '../pages/Collection'
import ProductItem from './ProductItem'

const LatestCollection = () => {
  const {products}=useContext(ShopContext)
const[latestProducts,setLatestProducts]=useState([]);
useEffect(()=>{
  setLatestProducts(products.slice(0,10))

},[products])
  
  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"LATEST"} text2={"COLLECTIONS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
          Explore the freshest additions to our store—handpicked for style,
          quality, and value. Whether you’re searching for trendy essentials or
          unique finds, our latest collection brings you the newest designs and
          must-have products of the season. Shop now to stay ahead of the curve
          and update your wardrobe (or home) with the newest arrivals, available
          while supplies last!
        </p>
      </div>
      {/* Rendering Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {latestProducts.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}

export default LatestCollection

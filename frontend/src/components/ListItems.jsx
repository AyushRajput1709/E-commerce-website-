import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

const ListItems = () => {
  const { products } = useContext(ShopContext);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">All Products List</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2 text-left">Image</th>
            <th className="border border-gray-300 p-2 text-left">Name</th>
            <th className="border border-gray-300 p-2 text-left">Category</th>
            <th className="border border-gray-300 p-2 text-left">Price</th>
            <th className="border border-gray-300 p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {products && products.map((product) => (
            <tr key={product._id} className="border border-gray-300">
              <td className="border border-gray-300 p-2">
                <img src={product.image} alt={product.name} className="w-16 h-16 object-cover" />
              </td>
              <td className="border border-gray-300 p-2">{product.name}</td>
              <td className="border border-gray-300 p-2">{product.category}</td>
              <td className="border border-gray-300 p-2">${product.price}</td>
              <td className="border border-gray-300 p-2 cursor-pointer text-center text-red-600 font-bold">X</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListItems;

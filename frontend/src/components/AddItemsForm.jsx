import React, { useState } from 'react';

const AddItemsForm = () => {
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productCategory, setProductCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [productPrice, setProductPrice] = useState('');
  const [sizes, setSizes] = useState([]);
  const [isBestseller, setIsBestseller] = useState(false);

  const toggleSize = (size) => {
    if (sizes.includes(size)) {
      setSizes(sizes.filter(s => s !== size));
    } else {
      setSizes([...sizes, size]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log({
      productName,
      productDescription,
      productCategory,
      subCategory,
      productPrice,
      sizes,
      isBestseller
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
      <div>
        <label className="block mb-1 font-semibold">Upload Image</label>
        <div className="flex gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-20 h-20 border border-gray-300 flex items-center justify-center cursor-pointer">
              <span className="text-gray-400">Upload</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block mb-1 font-semibold" htmlFor="productName">Product name</label>
        <input
          id="productName"
          type="text"
          placeholder="Type here"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          className="w-full border border-gray-300 rounded p-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold" htmlFor="productDescription">Product description</label>
        <textarea
          id="productDescription"
          placeholder="Write content here"
          value={productDescription}
          onChange={(e) => setProductDescription(e.target.value)}
          className="w-full border border-gray-300 rounded p-2"
          rows={4}
        />
      </div>

      <div className="flex gap-4">
        <div>
          <label className="block mb-1 font-semibold" htmlFor="productCategory">Product category</label>
          <select
            id="productCategory"
            value={productCategory}
            onChange={(e) => setProductCategory(e.target.value)}
            className="border border-gray-300 rounded p-2"
          >
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold" htmlFor="subCategory">Sub category</label>
          <select
            id="subCategory"
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            className="border border-gray-300 rounded p-2"
          >
            <option>Topwear</option>
            <option>Bottomwear</option>
            <option>Winterwear</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold" htmlFor="productPrice">Product Price</label>
          <input
            id="productPrice"
            type="number"
            placeholder="25"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            className="border border-gray-300 rounded p-2 w-24"
          />
        </div>
      </div>

      <div>
        <label className="block mb-1 font-semibold">Product Sizes</label>
        <div className="flex gap-2">
          {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
            <button
              type="button"
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-3 py-1 border rounded ${sizes.includes(size) ? 'bg-gray-300' : 'bg-white'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={isBestseller}
            onChange={() => setIsBestseller(!isBestseller)}
          />
          Add to bestseller
        </label>
      </div>

      <button type="submit" className="bg-black text-white px-6 py-2 rounded">
        ADD
      </button>
    </form>
  );
};

export default AddItemsForm;

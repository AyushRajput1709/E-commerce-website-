import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <>
      <footer className="flex flex-col sm:flex-row justify-between items-start py-10 px-6 sm:px-20 border-t border-gray-200">
        <div className="mb-6 sm:mb-0 max-w-xs">
          <img src={assets.logo} alt="Forever Logo" className="w-32 mb-4" />
          <p className="text-gray-600 text-sm leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>
        <div>
          <p className="text-lg font-semibold mb-4">COMPANY</p>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li className="cursor-pointer hover:text-gray-900">Home</li>
            <li className="cursor-pointer hover:text-gray-900">About us</li>
            <li className="cursor-pointer hover:text-gray-900">Delivery</li>
            <li className="cursor-pointer hover:text-gray-900">Privacy policy</li>
          </ul>
        </div>
        <div>
          <p className="text-lg font-semibold mb-4">GET IN TOUCH</p>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li>+1-212-456-7890</li>
            <li>contact@foreveryou.com</li>
          </ul>
        </div>
      </footer>
      <div className="border-t border-gray-200 text-center py-4 text-xs text-gray-500">
        Copyright 2024 © forever.com - All Right Reserved
      </div>
    </>
  )
}

export default Footer

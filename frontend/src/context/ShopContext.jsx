import React, { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { auth, provider } from "../firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
export const ShopContext= createContext();
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ShopContextProvider=(props)=>{

    const currency='$';
    const delivery_fee=10;
    const[search,setSearch]=useState('');
    const[showSearch,setShowSearch]=useState(false)

    const[cartItems,setCartItems]=useState({});

    // const [user, setUser] = useState(null);
    const navigate=useNavigate()

    useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
      });
      return () => unsubscribe();
    }, []);

    const signInWithGoogle = async () => {
      try {
        await signInWithPopup(auth, provider);
        toast.success("Logged in successfully");
      } catch (error) {
        toast.error("Login failed");
      }
    };

    const logout = async () => {
      try {
        await signOut(auth);
        toast.success("Logged out successfully");
      } catch (error) {
        toast.error("Logout failed");
      }
    };

    const addToCart= async(itemId,size)=>{

        if(!size){
            toast.error('Select product Size');
            return;
        }
        let cartData=structuredClone(cartItems)
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size]+=1
            }
            else{
                cartData[itemId][size]=1;


            }
        }
        else{
            cartData[itemId]={}
            cartData[itemId][size]=1
        }
        setCartItems(cartData)

    }
    

   const getCartCount=()=>{
    let totalCount=0
    for(const items in cartItems){
        for(const item in cartItems[items]){
            try{
                if(cartItems[items][item]>0){
                    totalCount+=cartItems[items][item]
                }
            }catch(error){

            }
        }
    }
    return totalCount
   }

   const updateQuantity=async(itemId,size,quantity)=>{
     let cartData=structuredClone(cartItems)
     cartData[itemId][size]=quantity;
     setCartItems(cartData);
   }

   const getCartAmount = () => {
      let total = 0;
      for (const itemId in cartItems) {
        for (const size in cartItems[itemId]) {
          const quantity = cartItems[itemId][size];
          if (quantity > 0) {
            const product = products.find(p => p._id === itemId);
            if (product) {
              total += product.price * quantity;
            }
          }
        }
      }
      return total;
    }
  
   const value={
    products,currency,delivery_fee,
    search,setSearch,showSearch,setShowSearch,
    cartItems,addToCart,getCartCount,updateQuantity,getCartAmount,navigate
    // user, signInWithGoogle, logout

   }

   return (
    <ShopContext.Provider value={value}>
        {props.children}
    </ShopContext.Provider>
   )
}

export default ShopContextProvider

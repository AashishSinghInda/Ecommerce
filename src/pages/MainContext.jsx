import React, { createContext, useEffect, useState } from 'react'

// iska use usestate() ko pure app me globaly use karne ke liye kiya gaya hai 

 export let counterContext=createContext() // context create function
export  function MainContext({children}) {

    let [count,setcount] = useState(1)
    let [cart,setCart] =  useState(JSON.parse(localStorage.getItem("CART")))

    let obj={
        count,
        setcount,
        cart,
        setCart
    }

    useEffect(()=>{
        localStorage.setItem("CART",JSON.stringify(cart))
    },[cart])

  return (
    
       <counterContext.Provider value={obj}>
         {children}
       </counterContext.Provider>
    
  )
}

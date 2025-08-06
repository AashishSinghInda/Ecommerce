import React, { useContext, useEffect, useState } from 'react'
import Header from '../common/Header'
import { FaArrowLeft } from "react-icons/fa6";
import { Link } from 'react-router';
import { Footer } from '../common/Footer';
import { counterContext } from './MainContext';
import { ToastContainer } from 'react-toastify';

export  function Cart() {

 let {cart,setCart} = useContext(counterContext)

let total = 0;
cart.forEach((items)=>{

    total += items.qty*items.price

})


let cartItems = []
  return (
    <div>
      <Header/>
      <div className='grid grid-cols-[auto_30%] my-[40px] ms-[30px] gap-[50px]'>
        <div>
            <div className='flex justify-between border-b-2 border-[#ccc] py-[40px]'>
                <h1 className='text-3xl font-semibold'>Shopping Cart</h1>
                <h1 className='text-3xl font-semibold'>0 Items</h1>
            </div>
            <div>
                <ul className='flex py-[30px] justify-between font-bold text-2xl'>
                   <li>PRODUCT</li> 
                   <li>QUNATY</li>
                   <li>PRICE</li>
                   <li>TOTAL PRICE</li>
                   <li>DELETE</li>
                </ul>   
                {cart.map((item) =>(
                    <CarRow item={item} key={item.id}/>
                 ))}
            </div>
            <div>
                <h1 className='py-[50px] text-blue-800 font-bold flex gap-[10px]'><FaArrowLeft className='mt-[5px]' /><Link to={'/'}>Continue Shoping </Link></h1>
            </div>
        </div>

        <div>
        <div className=' font-semibold text-3xl pt-[40px] pb-[40px] '>Order Summary</div>
        <div className='flex border-t-2 border-[#ccc] pt-[30px] justify-between px-[30px] font-semibold'>
            <h1>ITEMS 0</h1>
            <h1>RS. O</h1>
        </div>
        <h1 className='font-semibold px-[30px] py-[20px]'>SHIPPING</h1>
        <div>
            <form action="">
                <select name="" id="" className='px-[15px] py-[15px] text-gray-600
                 w-[90%]'>
                    <option value="Standard shipping- Rs. 100 " className='px-[15px]'>Standard shipping- Rs. 100</option>
                </select>
                <label className='text-[15px] font-semibold px-[25px]'>PROMO CODE</label><br/>
                 <input type="text" name='' placeholder='Enter the code' className='w-[90%] py-[10px] my-[10px] ms-[25px] ps-[10px]' /><br/>
                <button className='mx-[25px] my-[15px] bg-red-500 px-[15px] py-[10px]   rounded-sm text-white cursor-pointer'>Apply</button>
                <div className='flex font-semibold border-t-2 border-[#ccc] ms-[25px]  justify-between py-[25px] pe-[25px]'>
                    <p>TOTAL COST</p> 
                    <p>{total}</p>
                </div>
                <div className='w-[90%] text-center bg-blue-700 text-white py-[10px] cursor-pointer mx-[25px] rounded-sm' ><button>CHECKOUT</button></div>
            </form>
        </div>
        </div>
      </div>
      <Footer/>
      <ToastContainer/>
    </div>
  )
}


function CarRow({item}){

    let {id,name,image,price,qty} = item

    let [currentQty,setCurrentQty] = useState(qty)

    let {cart,setCart} = useContext(counterContext)

     let removeCart=()=>{
            if(confirm("Are You Sure Want to Delete Item in Cart")){
            let finalData = cart.filter((items)=>items.id!=id)
    
            setCart(finalData)
            toast.warn("Your Item Deleted in Cart !")
            
            }
        }

       useEffect(()=>{
        let finalCart = cart.filter((items)=>{
            if(items.id==id){
                items['qty']=currentQty
            }
            return items
        })
        setCart(finalCart)
       },[currentQty])

        return(
      <ul className='flex py-[30px] justify-between text-gray-600'>
                    
                    <li><img src={image} width={50}/>
                        {name}
                    </li>
                    <li>
                     <input type="number" className="border-1 w-20 text-center" value={currentQty} min={1} max={10} onChange={(e)=> setCurrentQty(e.target.value)}/>   
                        </li>
                    <li>Rs {price}</li>
                    <li>Rs {price*qty}</li>
                    <li><button onClick={removeCart} className='p-3 bg-red-500 text-white'>Delete</button></li>
                       
                </ul>
        )
}

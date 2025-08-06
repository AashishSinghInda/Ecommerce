import React from 'react'
import Header from '../common/Header'
import { FaArrowRight } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { Footer } from '../common/Footer';

export default function Home() {
  return (
    <div>
      <Header/>

      <section className='experience dark:bg-gray-900  py-[100px]'>
        <div className="grid grid-cols-2 max-w-[1320px] mx-auto text-white ">
            <div>
                <h1 className='text-6xl font-bold'>The experience makes<br/> all the difference.</h1>
                <p className='dark:text-gray-400 text-[20px] py-[20px]'>From checkout to global sales tax compliance, companies around the world use<br/> Flowbite to simplify their payment stack.</p>
                <div className='flex gap-[20px] py-[10px]'>
                    <button className='text-white bg-red-500 px-[15px] py-[8px] rounded-sm flex gap-[10px] items-center cursor-pointer'>Get started <FaArrowRight/></button>
                    <button className='text-white border border-white rounded-sm px-[15px] py-[8px] cursor-pointer'>OFFERS</button> 
                    </div>   
            </div>   
            <div>
               <img src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/hero/phone-mockup.png" alt="" className='w-[70%] ml-[100px]' /> 
            </div>   
        </div>
      </section>

      <section className='longimage'>
        <div className='grid grid-cols-3 my-[80px] gap-[30px]'>
            <div className='relative'><img src="https://i.ibb.co/ThPFmzv/omid-armin-m-VSb6-PFk-VXw-unsplash-1-1.png" alt="" className='h-[108vh]'/>
            <button className='absolute top-[92%] left-[40%] dark:bg-gray-900 px-[30px] py-[5px] text-white cursor-pointer duration-500 hover:shadow-[0px_0px_0px_10px_white] border-none'>Women</button></div>
        <div>
            <div className='relative'><img src="https://i.ibb.co/SXZvYHs/irene-kredenets-DDqx-X0-7v-KE-unsplash-1.png" alt="" className='mb-[30px]'/>
            <button className='absolute top-[85%] left-[40%] dark:bg-gray-900 px-[30px] py-[5px] text-white cursor-pointer duration-500 hover:shadow-[0px_0px_0px_10px_white] border-none'>Shoes</button></div>

             <div className='relative'><img src="https://i.ibb.co/SXZvYHs/irene-kredenets-DDqx-X0-7v-KE-unsplash-1.png" alt="" />
            <button className='absolute top-[85%] left-[40%] dark:bg-gray-900 px-[30px] py-[5px] text-white cursor-pointer duration-500 hover:shadow-[0px_0px_0px_10px_white] border-none'>Watches</button></div>
         </div>

         <div className='relative'><img src="https://i.ibb.co/PTtRBLL/olive-tatiane-Im-Ez-F9-B91-Mk-unsplash-1.png" alt="" className='h-[108vh] w-[100%]'/>
            <button className='absolute top-[92%] left-[40%] dark:bg-gray-900 px-[30px] py-[5px] text-white cursor-pointer duration-500 hover:shadow-[0px_0px_0px_10px_white] border-none'>Accessories</button></div>
        </div>
      </section>

      <section className='Homeitems'>
        <div className='mx-[20px] grid grid-cols-5 gap-[20px] my-[20px]'>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>    
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                <Items/>
                
            
        </div>
      </section>
      <Footer/>
    </div>
    
  ) 
}


function Items(){
    return(
            <div className='p-[10px] shadow-[0px_0px_10px_2px_#ccc] rounded-sm'>
                <img src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp" alt="" />
            <p className='font-medium'>Essence Mascara Lash Princess</p>
            <p className='font-bold text-orange-500'>Rs 19.99</p>
            <h5 className='text-[10px] py-[5px]'>Essence</h5>
            <div className='flex justify-between'>
                <h1 className='flex text-[15px] py-[5px] text-orange-500'><FaStar/><FaStar/><FaStar/><FaStar/><FaStar/><span className='text-black pl-[5px]'>(2,56)</span></h1>
                <button className='bg-blue-500 px-[15px] text-white font-bold cursor-pointer rounded-sm'>ADD</button>
            </div>
            </div>
    )
}

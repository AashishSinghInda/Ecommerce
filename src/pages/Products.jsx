import React, { useContext, useEffect, useState } from 'react'
import Header from '../common/Header'
import {FaStar} from "react-icons/fa6";
import axios from 'axios';
import { useParams } from 'react-router';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';
import { Footer } from '../common/Footer';
import { counterContext } from './MainContext';
import { ToastContainer, toast } from 'react-toastify';


/* react me api ko use karne ke liye package install  karna hai uski command hai (npm i axios)*/

export default function Products() {
    // axios me get method ka use kiya hai iska use item ko display karne ke liye use hota hai .then me res ak parameter lena important hai res ki jagha kuch bhi name ho sakta hai 
    // yadi ham console.log(res) ye type kareghe tho ye hame object return karegha
    // yadi ham console.log(res.data) ye type kareghe tho ye hame object me data name ki key per jo data hai wo return karegha data name ki key fix haa
    // console.log(finalRes.data) isme data name ki key fixed nahi hai hame dekh na hai ki api me data konsi key per hai 
    // useEffect ak tarah se hooks hai jiska use ki items ko kitni baar chalana hai isliye use hota hai 
    // react me responsive pagination ke liye package install karna hai pagination me bottom me is tarah se aate hai 1 2 3 4 5 6 ... ise hi pagination kahte hai
    // command name ye responsive pagination ke liye hai (npm i react-responsive-pagination)

    let [products,setProducts]=useState([])
    let [category,setCategory]=useState([])
    let [brand,setBrand] = useState([])
    let [dropdown,setDropdown]= useState(false)
    let [sorting,setSorting] = useState(null)
    let [isLoading,setisloading] =useState(true)
    let [caregoryfilter,setCategoryfilter] = useState([])
    let [brandfilter,setbrandfilter] = useState([])
    let [pricefilter,setpricefilter] = useState([null,null])
    let [totalPage,setTotalpage] = useState(null)
    let [currentPage,setCurrentPage] = useState(1)


    let getCategories=()=>{
        axios.get('https://wscubetech.co/ecommerce-api/categories.php')
        .then((axiosRes)=>axiosRes.data)
        .then((finalRes)=>{
            setCategory(finalRes.data)
        })
    }

    let getbrand=()=>{
         axios.get('https://wscubetech.co/ecommerce-api/brands.php')
        .then((axiosRes)=>axiosRes.data)
        .then((finalRes)=>{
            setBrand(finalRes.data)
        })
    }


    let getProducts=()=>{
        setisloading(true)
        // params ye key fixed hai ise change nahi karna hai  

        axios.get("https://wscubetech.co/ecommerce-api/products.php", {
            params:{
            page: currentPage, // 1
            limit: 12,
            categories: caregoryfilter.join(','), // join ka kaam hai array ko string me convert karo
            brands:brandfilter.join(','),
            price_from : pricefilter[0],
            price_to: pricefilter[1],
            discount_from : '',
            discount_to: '',
            rating: null,
            sorting: sorting,
        }
    })
       .then((axiosRes)=>axiosRes.data)
       .then((finalRes)=>{
        setProducts(finalRes.data)
        setTotalpage(finalRes.total_pages) // 14
        setisloading(false)
       })  
    }   
    

    useEffect(()=>{
        getCategories()
        getbrand()
    },[])

    useEffect(()=>{
        getProducts()
    },[sorting,caregoryfilter,brandfilter,pricefilter,currentPage])

    let getmyCheckCategory=(event)=>{
        if(event.target.checked){
            if(!caregoryfilter.includes(event.target.value)){
                setCategoryfilter([...caregoryfilter,event.target.value])
                //...caregoryfilter() is ka meaning hai ki caretory me jo hai use bhi copy karo and jo or aa raha hai use me useme add karo 
                
            }
    }
        else{
            let finalData = caregoryfilter.filter((v)=> v!=event.target.value)
            setCategoryfilter(finalData)

            
    }
        }


    let getmyCheckBrand=(event)=>{
        if(event.target.checked){
            if(!brandfilter.includes(event.target.value)){
                setbrandfilter([...brandfilter,event.target.value])
                //...caregoryfilter() is ka meaning hai ki caretory me jo hai use bhi copy karo and jo or aa raha hai use me useme add karo 
                
            }
    }
        else{
            let finalData = brandfilter.filter((v)=> v!=event.target.value)
            setbrandfilter(finalData)

            
    }
        }

    

    return (
        <div>
            <Header />

            <section className='product-section'>
                <div className='grid grid-cols-[20%_auto] my-[100px] gap-[20px]'>
                    <div>
                        <div className='h-[280px] border-2 border-[black] p-[20px] overflow-y-scroll'>
                            <h3 className=' font-bold text-[20px]'>Categories</h3>
                            <ul>
                                {category.map((value,index)=>{
                                    return(
                                <li className='py-[3px] flex gap-[10px] text-[17px]' key={index}>
                                <input type="checkbox" onChange={getmyCheckCategory} value={value.slug} />
                                {value.name}</li>
                                      )
                                })}    
                           
                           
                            {/*   <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Fragrances</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Furniture</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Groceries</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Home Decoration</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Kitchen Accessories</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Laptops</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Mens Shirts</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Mens Watches</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Mobile Accessories</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Motorcycle</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Skin Care</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Smartphones</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Sports Accessories</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Sunglasses</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Tablets</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Tops</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Vehicle</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Womens Bags</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Womens Dresses</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Womens Jewellery</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Womens Shoes</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Women Watches</li>

                                */} 

                            </ul>
                        </div>

                        <div className='h-[280px] border-2 border-[black] border-t-none p-[20px] overflow-y-scroll'>
                            <h3 className=' font-bold text-[20px]'>BRAND</h3>
                            <ul>

                                {brand.map((items,index)=>{
                                    return(
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" onChange={getmyCheckBrand} value={items.slug} />{items.name}</li>
                                    )
                                })}

                            {/*    <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Glamour Beauty</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Vlevet Touch</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Chic Cosmetics</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Nail Couture</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Calvin Klein</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Chanel</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Gucci</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Annibale Colombo</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Furniture Co.</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Knoll</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Bath Trends</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Apple</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Asus</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Huawei</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Lenovo</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Dell</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Fashion Trends</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Gigabyte</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Classic Wear</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Casual Wear</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Casual Comfort</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Urban Chic</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Nike</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Puma</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Off White</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Fashion Timepieces</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Longines</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Rolex</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Amazon</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Beats</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Techgear</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Gadgetmaster</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Snaptech</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Provision</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Generic Motors</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Kawasaki</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Motoqp</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Scootmaster</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Speedmaster</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Attitude</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Olay</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Vaseline</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Oppo</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Realme</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Samsung</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Vivo</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Fashion Shades</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Fashion Fun</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Chrysler</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />
                                    Dodge</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="checkbox" value="" />Fashionista</li>
                                    */}


                            </ul>
                        </div>

                        <div className='h-[250px] border-2 border-[black] border-t-none p-[20px]'>
                            <h3 className='font-bold text-[20px]'>PRICE</h3>
                            <ul>
                                {/* input type radio me name attribute ka use isliye kiya hai taki radio button ak time per ak hi bar check ho sake*/}

                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" name="priceFilter" onClick={()=> setpricefilter([10,250])} />Rs. 10 to Rs. 250</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" name="priceFilter" onClick={()=> setpricefilter([250,500])}/>Rs. 250 to Rs. 500</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" name="priceFilter" onClick={()=> setpricefilter([500,1000])}/>Rs. 500 to Rs. 1000</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" name="priceFilter" onClick={()=> setpricefilter([1000,50000])}/>Rs. 1000 to Above</li>
                                </ul>
                        </div>


                        <div className='h-[250px] border-2 border-[black] border-t-none p-[20px]'>
                            <h3 className=' font-bold text-[20px]'>DISCOUNT RANGE</h3>
                            <ul>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />5% and above</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />10% and above</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />15% and above</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />20% and above</li>
                                </ul>
                        </div>

                         <div className='h-[250px] border-2 border-[black] border-t-none p-[20px]'>
                            <h3 className=' font-bold text-[20px]'>RATING</h3>
                            <ul>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />4 <FaStar/>& above</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />3 <FaStar/> & above</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />2 <FaStar/> & above</li>
                                <li className='py-[3px] flex gap-[10px] text-[17px]'><input type="radio" value="" />1 <FaStar/> & above</li>
                                </ul>
                        </div>


                        

                    
                    </div>
                <div>
                    <div className='flex justify-between items-center p-3 border-[1px] border-gray-500'>
                    <h3 className='font-bold text-2xl'>Products</h3>
                    
      <div className='relative'>              
    <button onClick={()=> setDropdown(!dropdown)} id="dropdownDefaultButton" data-dropdown-toggle="dropdown" 
className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 cursor-pointer font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">Dropdown button <svg 
className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
</svg>
</button>
                                

<div id="dropdown" 
className={` absolute top-[100%] z-10  bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 ${dropdown ? '' : 'hidden'}`}>
    <ul 
    className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
      <li onClick={()=>{
     setSorting(1)  
     setDropdown(false)
        }}>
        <a href="#" 
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Name A to Z</a>
      </li>
      <li onClick={()=>{
     setSorting(2)
     setDropdown(false)
        }}>
        <a href="#" 
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Name Z to A</a>
      </li>
      <li onClick={()=>{
     setSorting(3)
     setDropdown(false)
        }}>
        <a href="#" 
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Price Low to High</a>
      </li>
      <li onClick={()=>{
     setSorting(4)
     setDropdown(false)
        }}>
        <a href="#" 
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Price High to Low</a>
      </li>
    </ul>
</div>
</div>


                    </div>
                    <div>
                    <div className='grid grid-cols-4 gap-[20px]'>

                        {
                            isLoading ?
                            <div> Loading...</div>
                        :
                        products.map((items,index)=><Productitems  pdata={items}/>)

                        }
                   </div>
                    <ResponsivePagination
                        current={currentPage}
                        total={totalPage}
                        onPageChange={setCurrentPage}
                    />
                   </div>
                </div>
                </div>
            </section>
              <ToastContainer/>
            <Footer/>
        </div>
    )
}


function Productitems({pdata}){

    let {cart,setCart} = useContext(counterContext)

    let {id,name,image,price,description,rating} = pdata

    let addtoCart=()=>{
    
        // react tostify ka use tostify lagane ke liye liya jata hai 

        let cartObj = {
            name,
            id,
            image,
            price,
            qty : 1
        }
      //  console.log(cartObj)

      setCart([...cart,cartObj])
      toast.success("Your Item Saved in Cart !")
    }

    let removeCart=()=>{
        if(confirm("Are You Sure Want to Delete Item in Cart")){
        let finalData = cart.filter((items)=>items.id!=id)

        setCart(finalData)
        toast.warn("Your Item Deleted in Cart !")
        
        }
    }

    let checkmyProductinCart = cart.filter((items)=>items.id==id)
     console.log(checkmyProductinCart)

    return(
        <div className='shadow-[0px_0px_10px_2px_#ccc] p-[10px]'>
                <img src={image} alt=""/>
                <p className='font-bold text-[20px]'>{name}</p>
                <p className='text-[13px] py-[5px]'>{description}</p>
                <p><span className='font-bold'>{price}</span> <span className='text-[12px] text-[gray-4   00]'>Rs. {rating}</span> <span className='text-orange-500'>(7)</span></p>

                {
                    checkmyProductinCart.length==1
                    ?
                     <button onClick={removeCart} className='p-3 cursor-pointer bg-red-400'>Remove Cart</button>
                    :
                     <button onClick={addtoCart} className='p-3 cursor-pointer bg-green-400'>Add to Cart</button>
                }


               
        </div>
    )  
}   
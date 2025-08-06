import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './common/Header.jsx'
import Home from './pages/Home.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Products from './pages/Products.jsx'
import {Cart} from './pages/Cart.jsx'
import {Register} from './pages/Register.jsx'
import {Login} from './pages/Login.jsx'
import Demo from './pages/demo.jsx'
import {MainContext} from './pages/MainContext.jsx'

createRoot(document.getElementById('root')).render(
 //   </StrictMode> by default ak baar console ko chalata hai  
    <MainContext>
       <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/product" element={<Products/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/register" element={<Register/>}/>
         <Route path="/login" element={<Login/>}/>
    </Routes>
        </BrowserRouter>
   </MainContext>
 
)

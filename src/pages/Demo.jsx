import React from 'react'
import Header from '../common/Header'
import {Footer} from '../common/Footer'

export default function Demo() {

    let textInput1 = useRef()
    let textInput2 = useRef()
    let textInput3  = useRef()

    function addData(){
            let output = Number(textInput1.current.value)+Number(textInput2.current.value)
            textInput3.current.value=output

    }

  return (
    <>
    <Header/>
    <div className='max-w-[1320px] mx-auto'>
          <h1 className='text-3xl text-center py-4'>Home</h1>

        {/* ye ancontrolled components ka example hai */} 

          <input type="text" className='border-1' ref={textInput1}/>
          <input type="text" className='border-1' ref={textInput2}/>
          <button onclick={addData}>Save</button>
          <input type="text"className='border-1' ref={textInput3}/>


          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          <p className='text-2xl mb-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit fugit dolore voluptatum cumque voluptatem saepe sed rerum asperiores dicta dolorum modi hic sit omnis fugiat quaerat, a magnam reiciendis eius!
          </p>
          
    </div>
    <Footer/>
    </>
  )
}

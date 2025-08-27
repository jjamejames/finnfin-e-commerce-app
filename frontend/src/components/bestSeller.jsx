import React, { useContext, useEffect, useState } from 'react'
import { shopContext } from '../context/shopContext'
import Title from './title'
import ProductItem from './productItem'

function BestSeller() {
    const { products } = useContext(shopContext)
    const [bestSeller, setBestSeller] = useState([])
    useEffect(() => {
        const bestProduct = products.filter((item) => (item.bestseller === true)) // filter return เฉพาะ item.bestseller ที่มีค่า true เท่านั้น
        setBestSeller(bestProduct.slice(0, 5))
    }, [products])
    return (
        <div className='my-10'>
            <div className='text-center text-3xl py-8'>
                <Title text1={'BEST'} text2={'SELLER'}></Title>
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo nam, repudiandae sunt velit a totam soluta est veniam nesciunt ducimus inventore hic voluptatem praesentium illum tempore molestiae beatae vero dolorum.</p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {bestSeller.map((item,index)=>(
                    <ProductItem key={index} name={item.name} id={item._id} image={item.image} price={item.price}></ProductItem>
                ))}
            </div>
        </div>
    )
}

export default BestSeller

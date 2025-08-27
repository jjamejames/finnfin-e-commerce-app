import React, { useContext, useEffect, useState } from 'react'
import { shopContext } from '../context/shopContext'
import Title from './title'
import ProductItem from './productItem'

function LatestCollection() {
    const { products } = useContext(shopContext)
    const [latestProducts, setLatestProducts] = useState([])
    useEffect(() => {
        setLatestProducts(products.slice(0, 10))
    }, [products])
    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={'LATEST'} text2={'COLLECTIONS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit mollitia in error nisi sed quas eaque unde labore blanditiis quam cumque odit ratione tempore assumenda adipisci quisquam, quis eveniet dolores?</p>
            </div>
            {/* Rendering product */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {latestProducts.map((item, index) =>
                    (<ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}></ProductItem>)
                )}
            </div>
        </div>
    )
}

export default LatestCollection

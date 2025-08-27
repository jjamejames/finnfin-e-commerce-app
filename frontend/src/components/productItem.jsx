import React, { useContext } from 'react'
import { shopContext } from '../context/shopContext'
import { Link } from 'react-router-dom'

function ProductItem({ id, image, name, price }) {
  const { currency } = useContext(shopContext)
  return (
    <Link to={`/product/${id}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className='text-gray-700 cursor-pointer'>
      <div className='overflow-hidden'>
        <img src={image[0]} alt="" className='hover:scale-110 transition ease-in-out duration-300' />
      </div>
      <p className='pt-3 pb-1 text-sm'>{name}</p>
      <p className='text-sm font-medium'>{currency} {price}</p>
    </Link>
  )
}

export default ProductItem

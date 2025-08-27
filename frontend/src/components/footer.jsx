import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
    return (
        <div>
            <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm mr-5'>
                <div>
                    <img src={assets.logo} className='mb-5 w-32' alt="" />
                    <p className='w-full md:w-2/3 text-gray-600 ml-5'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero numquam assumenda aspernatur similique iusto officiis blanditiis nisi temporibus error rem voluptatum officia, cumque impedit quae unde! Modi sed vel adipisci.</p>
                </div>
                <div className='ml-5'>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className='ml-5'>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+66 91-009-8624</li>
                        <li>jameanurak.wa@gmail.com</li>
                        <li><a target='_blank' href="https://www.instagram.com/jamejamejamejamess/">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div>
                <hr className='text-gray-300'/>
                <p className='py-5 text-sm text-center'>Copyright 2025 @ finnfin.com - All Right Reserved.</p>
            </div>
        </div>
    )
}

export default Footer

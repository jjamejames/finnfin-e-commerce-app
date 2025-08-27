import React, { useContext, useState } from 'react'
import Title from '../components/title'
import CartTotal from '../components/cartTotal'
import { assets } from '../assets/assets'
import { shopContext } from '../context/shopContext'
import axios from 'axios'
import { toast } from 'react-toastify'


function
  PlaceOrder() {
  const [method, setMethod] = useState('cod')
  const { navigate, backendURL, token, cartItems, getCartAmount, delivery_fee, products, setCartItems } = useContext(shopContext)
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })
  const onChangeHandler = (e) => { // ทำ function สำหรับ onChange แต่ละตัว
    const name = e.target.name
    const value = e.target.value
    setFormData(data => ({ ...data, [name]: value }))
  }
  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY, // Enter the Key ID generated from the Dashboard
      amount: order.amount,
      currency: order.currency,
      name: "Order Payment",
      description: "Order Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => { // callback หลังจากจ่ายเสร็จ response ที่ได้เป็น razorpay_payment_id,razorpay_order_id,razorpay_signature
        console.log(response);
        try {
          const { data } = await axios.post(backendURL + '/api/order/verifyRazorpay', response, { headers: { token } })
          if (data.success) {
            navigate('/orders')
            setCartItems({})
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }
      }
    };
    const rzp = new window.Razorpay(options);
    rzp.open(); // เปิดหน้า pay โดยเอาข้อมูลมาจาก backend
  }
  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      let orderItems = [] // [{},{},{}]
      for (const productID in cartItems) {
        for (const eachsize in cartItems[productID]) {
          if (cartItems[productID][eachsize] > 0) {
            const itemInfo = structuredClone(products.find(products => products._id === productID)) // ได้ products ที่มี id ตรงกับที่ส่งมา
            if (itemInfo) {
              itemInfo.size = eachsize // เพิ่ม key
              itemInfo.quantity = cartItems[productID][eachsize] // เพิ่ม key
              orderItems.push(itemInfo) // ได้ข้อมูล product + size + quantity
            }
          }
        }
      }
      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      }
      //       console.log(orderData)
      switch (method) {
        // API call for COD
        case 'cod':
          const response = await axios.post(backendURL + '/api/order/place', orderData, { headers: { token } })
          if (response.data.success) {
            setCartItems({})
            navigate('/orders')
          }
          else {
            toast.error(response.data.message)
          }
          break
        case 'stripe':
          const responseStripe = await axios.post(backendURL + '/api/order/stripe', orderData, { headers: { token } })
          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data
            window.location.replace(session_url)
          }
          else {
            toast.error(responseStripe.data.message)
          }
          break
        case 'razorpay':
          toast.error("Razorpay payment method is currently unavailable.")
          // const responseRazorpay = await axios.post(backendURL + '/api/order/razorpay', orderData, { headers: { token } })
          // if (responseRazorpay.data.success) {
          //   initPay(responseRazorpay.data.order)
          // }
          // break
        default:
          break
      }


    } catch (error) {

    }
  }
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t border-gray-400'>
      {/* left-side */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}></Title>
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='firstname' value={formData.firstname} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Firstname' />
          <input required onChange={onChangeHandler} name='lastname' value={formData.lastname} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Lastname' />
        </div>
        <input required onChange={onChangeHandler} name='email' value={formData.email} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="email" placeholder='Email address' />
        <input required onChange={onChangeHandler} name='street' value={formData.street} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Street' />
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='city' value={formData.city} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="text" placeholder='City' />
          <input required onChange={onChangeHandler} name='state' value={formData.state} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="text" placeholder='State' />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Zipcode' min={0} />
          <input required onChange={onChangeHandler} name='country' value={formData.country} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Country' />
        </div>
        <input required onChange={onChangeHandler} name='phone' value={formData.phone} className='border border-gray-400 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Phone' />
      </div>
      {/* right side */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal></CartTotal>
        </div>
        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'}></Title>
          {/* Payment method selection */}
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={() => setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
            </div>
            <div onClick={() => setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className='w-full text-end mt-8'>
            <button type='submit' className='bg-black text-white px-16 py-3 text-sm'>PLACE ORDER</button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
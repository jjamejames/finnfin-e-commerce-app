import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { shopContext } from "../context/shopContext";

function Navbar() {
    const [visible, setVisible] = useState(false);
    const { setShowSearch, getCartCount, navigate, token, setToken, setCartItems } = useContext(shopContext)
    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
    }
    return (
        <div className="flex items-center justify-between py-5 font-medium">
            <Link to={'/'}><img src={assets.logo} className="w-36" alt="" /></Link>
            <ul className="hidden sm:flex gap-5 text-sm text-[#0A2438]">
                <NavLink to="/" className="flex flex-col items-center justify-center gap-1">
                    <p className="uppercase">Home</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-[#0A2438] hidden" />
                </NavLink>
                <NavLink to="/collection" className="flex flex-col items-center justify-center gap-1">
                    <p className="uppercase">Collection</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-[#0A2438] hidden" />
                </NavLink>
                <NavLink to="/aboutus" className="flex flex-col items-center justify-center gap-1">
                    <p className="uppercase">About Us</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-[#0A2438] hidden" />
                </NavLink>
                <NavLink to="/contact" className="flex flex-col items-center justify-center gap-1">
                    <p className="uppercase">Contact</p>
                    <hr className="w-2/4 border-none h-[1.5px] bg-[#0A2438] hidden" />
                </NavLink>
                <a href="http://localhost:5174/admin" target="_blank" onClick={() => setVisible(false)} 
                className="flex flex-col justify-center items-center gap-1 border-1 py-2 px-5 rounded-full border-gray-400">
                    <p className="uppercase text-[10px]">Admin Panel</p>
                </a>
            </ul>
            <div className="flex items-center gap-6">
                <Link to={'/collection'}><img src={assets.search_icon} className="w-5 cursor-pointer" onClick={() => setShowSearch(true)} alt="" /></Link>
                {/* group เป็น marker เพื่อนำมาใช้กับ group-hover */}
                <div className="group relative">
                    <img onClick={() => token ? null : navigate('/login')}
                        src={assets.profile_icon}
                        className="w-5 cursor-pointer"
                        alt=""
                    />
                    {/* Dropdown Menu */}
                    {/* group-hover เป็นการทำให้เมื่อเอาเม้าส์ชี้ไปที่ element พ่อ โดย element พ่อต้องมี classname เป็น group  */}
                    {token && (
                        <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
                            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
                                <p className="cursor-pointer hover:text-[#0A2438]">My Profile</p>
                                <p onClick={() => navigate('/orders')} className="cursor-pointer hover:text-[#0A2438]">Orders</p>
                                <p onClick={logout} className="cursor-pointer hover:text-[#0A2438]">Logout</p>
                            </div>
                        </div>)}
                </div>
                <Link to="/cart" className="relative">
                    <img src={assets.cart_icon} className="w-5 min-w-5" alt="" />
                    <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-[#0A2438] text-[#FAF6EE] aspect-square rounded-full text-[8px]">
                        {getCartCount()}
                    </p>
                </Link>
                <img
                    onClick={() => setVisible(true)}
                    src={assets.menu_icon}
                    className="w-5 cursor-pointer sm:hidden"
                    alt=""
                />
            </div>
            {/* Sidebar menu for small screen */}
            <div
                className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-[#FAF6EE] transition-all duration-400 ease-in-out ${visible ? "w-full" : "w-0"}`}
            >
                <div className="flex flex-col text-[#0A2438]">
                    <div onClick={() => setVisible(false)} className="flex items-center gap-4 p-3">
                        <img className="h-4 rotate-180 cursor-pointer" src={assets.dropdown_icon} alt="" />
                        <p className="cursor-pointer">Back</p>
                    </div>
                    <NavLink onClick={() => setVisible(false)} to={'/'} className={'py-2 pl-2 border hover:bg-[#bab5ab]'}>
                        <p className="uppercase ">Home</p>
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} to="/collection" className="py-2 pl-2 border-b hover:bg-[#bab5ab]">
                        <p className="uppercase">Collection</p>
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} to="/aboutus" className="py-2 pl-2 border-b hover:bg-[#bab5ab]">
                        <p className="uppercase">About Us</p>
                    </NavLink>
                    <NavLink onClick={() => setVisible(false)} to="/contact" className="py-2 pl-2 border-b hover:bg-[#bab5ab]   ">
                        <p className="uppercase">Contact</p>
                    </NavLink>
                    <a href="http://localhost:5174/admin" target="_blank" onClick={() => setVisible(false)} className="py-2 pl-2 border-b hover:bg-[#bab5ab]   ">
                        <p className="uppercase">Admin Panel</p>
                    </a>

                </div>
            </div>
        </div>
    );
}

export default Navbar;

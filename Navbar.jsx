"use client"
import React from "react";
import { useCart } from "./context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
const Navbar=()=>{


    const {totalitems}=useCart()
    return(
    <nav className=" bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 px-5 py-5" >
        <ul className="flex items-center justify-between w-full">
            <li className="text-xl font-bold text-blue-600 dark:text-blue-600">Explore new books</li>
            <div className="flex  gap-2">
            <li className="text-lg"><FaShoppingCart /></li>
            {totalitems>0 && (<span className="text-sm border border-gray-200 dark:border border-gray-800 px-2 rounded-lg" >{totalitems}</span>)}
            </div>

        </ul>
    </nav>
    )
}

export default Navbar
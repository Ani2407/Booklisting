"use client"
import React, { useMemo, useState } from "react";
import booksdata from "./data/Books.json"
import { useCart } from "./context/CartContext";
import { FaMagnifyingGlass } from "react-icons/fa6";




const Bookcard=()=>{
    const[searchedData,setsearchedData]= useState("")
    const[currentpage,setcurrentpage]=useState(1)
    const[categorydata,setcategorydata]=useState("ALL")


    const {addToCart}=useCart()


   

const filtereddata= useMemo(()=>{
    return (
        booksdata.filter((book)=>{

            

            const matchessearch=
            book.title.toLowerCase().includes(searchedData.toLowerCase()) ||
            book.author.toLowerCase().includes(searchedData.toLowerCase())

            const matchescategory=
            categorydata==="ALL" || book.category===categorydata

            return matchessearch && matchescategory
        
        })
    )
},[searchedData,categorydata])



 const perpageitem=4;
    const totalpages=Math.ceil(filtereddata.length/perpageitem)

    const displaybooks=useMemo(()=>{
        
            const startset= (currentpage-1)*perpageitem 

            return(
            filtereddata.slice(startset,startset+perpageitem)
            )
            
},[filtereddata,currentpage])

const handlechange=(e)=>{
    setsearchedData(e.target.value)
    setcurrentpage(1)
}

const handlecategorychange=(e)=>{
    setcategorydata(e.target.value)
    setcurrentpage(1)
}

const pagenum=[]

for (let i=1 ;i<=totalpages;i++)
{
    pagenum.push(i)
}









    return(

        
        <>

     <div>  

        <div className="flex justify-end m-5 ">
            <form className="space-x-6">
                <div className="flex items-center relative">
                <FaMagnifyingGlass className="absolute left-2.5" />
                <input className="w-60 pl-12 shadow-sm bg-white focus:outline-none focus-ring-2 focus-ring-indigo-500 text-sm text-gray-800 dark:text-black  dark:bg-white  rounded-sm p-1 border border-gray-300 dark:bg-gray-900 dark: text-gray-200 dark:border border-gray-900" type="text" placeholder="Search Here" value={searchedData} onChange={handlechange}
                ></input>
                </div>

                <select className=" mt-4 shadow-sm px-2 py-1 border border-gray-300 dark:text-black  dark:bg-white dark:border border-gray-500  rounded-lg text-sm text-gray-500 dark:text-gray-800" value={categorydata} onChange={handlecategorychange} >
                    <option value="ALL">All Categories</option>
                    <option value="Scince fiction">Fiction</option>
                    <option value="tech">Tech</option>
                    <option value="Biography">Biography</option>
 
                </select>
            </form>
        </div>

        {displaybooks.length===0 ?(
    <div>
        <p className="font-bold txt-lg px-5">No Book Match your searched querys</p>
    </div>
        ):(

         <div className="m-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
           {displaybooks.map((book)=>{
            return(
                <div key={book.id} className="flex flex-col justify-between overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm p-4 dark:bg-gray-900 dark:border-gray-800">
                 <img
                 className="rounded-xl h-60 w-full object-contain object-center"
                 src={book.image}
                 alt={book.title}/>

                 <div className="flex flex-grow flex-col justify-between mt-5 px-3">
                    <h3 className="font-bold text-gray-800 dark:text-gray-100">{book.title}</h3> <p>by {book.author}</p>

                 </div>

                 <div className="flex justify-between mt-5 items-center">
                    <span className="text-lg font-black text-gray-900 dark:text-white">${book.price}</span>
                    <span className="text-sm text-amber">{book.rating}☆</span>
                    <button onClick={()=>{addToCart(book)}} className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold p-2 rounded-lg">Add to cart</button>
                 </div>
                </div>
            )
           })}


         

         </div>

         
         )}
       {totalpages>1 && 
          
           <div className="flex justify-center items-center gap-2 p-6">
            {currentpage>1 &&
            <button className="border border-gray-200 dark:text-black  dark:border border-gray-800 bg-white py-1 px-3 txt-sm rounded-sm hover:bg-gray-100 dark:hover: bg-gray-800 "  onClick={()=>{setcurrentpage(prev=>prev-1)}}>
                  Prev
            </button>
            }

            {pagenum.map((p)=>{
                return(
                    <button className="border border-gray-200 dark:text-black  dark:border border-gray-800 bg-white py-1 px-3 txt-sm rounded-sm hover:bg-gray-100 dark:hover: bg-gray-800 " onClick={()=>setcurrentpage(p)} key={p}>{p}</button>
                )
            })}
           {currentpage<totalpages && 
            <button className="border border-gray-200 dark:text-black dark:border border-gray-800 bg-white py-1 px-3 txt-sm rounded-sm hover:bg-gray-100 dark:hover: bg-gray-800 " onClick={()=>setcurrentpage(prev=>prev+1)}>
                Next
            </button>
            }
          </div>

          }

         </div> 
        
        </>
    )
}

export default Bookcard
"use client"

import { Children, createContext,useContext,useState } from "react"

const CartContext=createContext()
export function Cartprovider({children}){
    const [cart,setCart]=useState([])


     const addToCart=(book)=>{

        setCart((prevCart)=>{

         const existingbook= prevCart.find((item)=>{
        return(
        item.id===book.id
        )
        })

       if(existingbook){
             return(
              prevCart.map((item)=>{
                return(
                item.id===book.id? {...item,quantity:item.quantity+1}:item
                )
            })
          )}
        

         return(
               [...prevCart,{...book,quantity:1}]
          )})
    }

    const totalitems=cart.reduce((total,item)=>total+item.quantity,0)
    return(
        <CartContext.Provider value={{cart,addToCart,totalitems}}>
            {children}
        </CartContext.Provider>
    )

    

}

export function useCart(){
        return useContext(CartContext)
    }


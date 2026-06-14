
import Navbar from "./components/Navbar";
import Bookcard from "./components/Bookcard";
import { Cartprovider } from "./components/context/CartContext";

export default function Home() {
  return (

    <>
        <Cartprovider>
        <Navbar/>
         <Bookcard/>
        </Cartprovider>
       
        

        </>
  );
}

import { Route, Routes } from "react-router-dom"
import Navbar from "./components/navbar/Navbar"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import Seller from "./pages/Seller"

const App = ()=>{
  return(
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route  path="/cart" element={<Cart/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/seller" element={<Seller/>} />
    </Routes>
    </>
  )
   
}

export default App
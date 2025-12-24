
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home/Home"
import About from "./pages/About/About"
import Contact from "./pages/Contact/Contact"
import CreateProduct from "./pages/CreateProduct/CreateProduct"
import Product from "./pages/Product/Product"
import ProductDetails from "./pages/Product/ProductDetails"
import ProductUpdate from "./pages/Product/ProductUpdate"
import Login from "./pages/Auth/Login"
import { Toaster } from "sonner"
import MainLayout from "./components/MainLayout"
import AdminLayout from "./components/AdminLayout"
import ProductCreate from "./pages/admin/Product/ProductCreate"
import Test2 from "./pages/test/Test2"


function App() {


  return (
    <>
  

    <BrowserRouter>
    <Routes>
    {/* <Route element={<Toaster/>}> */}

  
    <Route path="/" element={<Home/>} /> 
    <Route path='/about' element={<About/>} />


    <Route path="" element={<MainLayout/>}>
              <Route path="/product" element={<Product/>} />

    </Route>

    <Route element={<AdminLayout/>} >
      <Route path="/admin/product/create" element={<ProductCreate/>} />

    </Route>

    
    <Route path='/contact' element={<Contact/>} />
    <Route path="/createProduct" element={<CreateProduct/>} />

    <Route path="/product/:id"  element={<ProductDetails/>} />
    <Route path="/product/update/:id" element= {<ProductUpdate/>} />
    <Route path="/login" element={<Login/>}  />

      {/* </Route> */}

       <Route path="/test2" element={<Test2/>}  />


    </Routes>
     
    </BrowserRouter>


    </>
  )
}

export default App

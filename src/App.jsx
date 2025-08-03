import { Outlet } from "react-router";
import Nav from "../Component/NAv/Nav";
import Footer from "../Component/Footer/Footer";


function App() {


  return (
    <>
 <Nav/>



<div className="min-h-[35rem]">
  
  <Outlet></Outlet></div>

<Footer></Footer>

    </>
  )
}

export default App

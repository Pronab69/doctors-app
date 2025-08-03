import { createBrowserRouter } from "react-router";
import App from "../src/App";
import Home from "../Component/Home.jsx/Home";
import Detailes from "../Component/detail/Detailes";
import Bokkings from "../Component/bokings/Bokkings";
import Blogs from "../Component/blogs/Blogs";
import Error from "../Component/Error/Error";
export const router = createBrowserRouter([
  {
    path: "/",
    Component:App,
  hydrateFallbackElement:<h1>Loding ..................</h1>,
  
    children:[
        {

            index:true,
            Component:Home,
            loader:()=> fetch("../doctors.json")
        },
        {
            path:"/book/:reg",
            Component:Detailes,
            loader:()=> fetch("../doctors.json")
        },
       {
        path:"/bookings",
        Component:Bokkings
       },
       {

        path:"/blogs",
        Component:Blogs
       }
    ]
  },
  {
    path:"*",
    Component:Error
  }
]);
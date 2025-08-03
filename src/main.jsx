import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer,Bounce } from "react-toastify";

import './index.css'


import {

  RouterProvider,
} from "react-router";
import { router } from '../Routes/Routes.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
  


<><RouterProvider router={router} />
<ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
containerId={"toast1"}
/>
<ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
containerId={"toast2"}
/>
       <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
containerId={"3"}
/>
      
</>
  </StrictMode>,
)

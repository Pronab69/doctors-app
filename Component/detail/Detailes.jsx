

import {  useLoaderData, useParams } from 'react-router';
import { setitems} from '../../localstoraage/storage';

import {  toast,Bounce,ToastContainer } from 'react-toastify';

  import { useNavigate } from "react-router";


const Detailes = () => {  
let navigate  = useNavigate();

const aldata= useLoaderData()
const para=useParams()

 const details=aldata.find(d=>d.registrationNumber==para.reg)



 const notify = () =>toast.success(`Appoinment sheduled for ${name} succesfully`, {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
containerId:"toast1"
});
 const notify2 = () =>toast.error('Alredy added', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
containerId:"toast2"
}); 

if(!details){
    return (
<div>

    no doctor found {para.reg}
</div>
        
    )
}   

 const {

  name,
  education,
  speciality,

  registrationNumber,
  designation,
  workplace,
  fee,
  availability,
  image
} = details




     return (
        <div className='  bg-[#ddd6d6] p-8'>
            <div className='py-20 px-20 bg-white  rounded-2xl text-center'>    <h1 className='font-bold text-3xl mb-4'>Doctor’s Profile Details</h1>
            <p>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. <br /> Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p></div>
        

<div className='mt-10 '>



    <div className="rounded-md  flex gap-10 flex-col md:flex-row bg-base-100 shadow-sm">
  <figure>
    <img
      src={image}
      alt="Movie" className='w-full h-full' />
    
  </figure>
  <div className="py-10 flex flex-col gap-2">
    <h2 className="card-title">{name}</h2>
    <p>{education}</p>
    <p>{speciality}</p>
    <p> <b>Designation:</b> {designation}</p>
<p><b>Working at: </b>

{
    workplace
}
</p>

<p className='bg-blue-200 p-1 rounded'> Reg No: {registrationNumber}</p>


<p><b>availability :  </b>{availability.join(" | ")}</p>

<p> <b>Consultation Fee:</b> <span className='text-blue-600'>Taka: {fee} </span> (inc Vat)  Per consultation  </p>

    <div className="card-actions justify-end">
    
    </div>
  </div>
</div>
</div>

<div className='mt-10 bg-white p-5 rounded-md'>
    <h3 className='text-center text-xl font-bold'>Book an Appointment</h3>
    <span className='flex justify-between'>
        <p>Availability</p>
        <p className='bg-blue-200 p-1 rounded'>Doctor Available Today</p>
      
    </span>
      <p className='bg-amber-200 mt-2 px-3 py-0.5'>🚧 Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>

     <button onClick={() => {
  const result = setitems(details, notify, notify2);
  if (result) {
    navigate("/bookings");
  }
}} className='bg-[#176AE5] btn rounded-3xl text-white font-bold mt-2 w-full'> Book Appointment Now </button>


</div>

        </div>
   );


    
};

export default Detailes;
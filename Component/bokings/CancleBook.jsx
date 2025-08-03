import { ToastContainer, toast,Bounce } from 'react-toastify';


const CancleBook = ({d,handleremove}) => {

const notify3 = () => toast.info(`appoinment removed for ${d.name}` , {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "dark",
transition: Bounce,
containerId:"3"
});


    return (
        <div className='px-10 py-3 bg-amber-50 mb-5'>
            <h3 className='text-xl font-bold'>{d.name}</h3>
            <div className='flex justify-between'>
                <p>{d.education}</p>
                <p>Appoinment Fee {d.fee} Taka</p>
            </div>
            <button onClick={()=>{handleremove(d.id);
            notify3()

            }} className='btn w-full mt-4 border-red-400'>Cancle Apponinment</button>
       </div>
    );
};

export default CancleBook;
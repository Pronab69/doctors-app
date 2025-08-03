import React from 'react';
import CountUp from 'react-countup';
const Counterup = () => {
    return (
        <div className='text-center mt-14'>
            <h3 className='font-bold text-3xl mb-3'>We Provide  Best Medical Services</h3>
          
          
            <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>



            <div className='flex gap-10 p-8   justify-evenly flex-wrap mt-10'>


<div className='bg-gray-100 p-12 rounded' >

    <img src="success-doctor.png"  className='w-10 h-10' alt="" />
<span className='font-semibold text-2xl'> <CountUp duration={2} end={199} />+</span>
  <p>Total Doctors</p>
</div>
<div className='bg-gray-100 p-12 rounded' >

    <img src="success-review.png"  className='w-10 h-10' alt="" />
<span className='font-semibold text-2xl'> <CountUp duration={2} end={467} />+</span>
  <p>Total Reviews</p>
</div>
<div className='bg-gray-100 p-12 rounded' >

    <img src="success-patients.png"  className='w-10 h-10' alt="" />
<span className='font-semibold text-2xl'> <CountUp duration={2} end={1900} />+</span>
  <p>Total Patients</p>
</div>
<div className='bg-gray-100 p-12 rounded' >

    <img src="success-staffs.png"  className='w-10 h-10' alt="" />
<span className='font-semibold text-2xl'> <CountUp duration={2} end={300} />+</span>
  <p>Total Stuffs</p>
</div>




            </div>
        </div>
    );
};

export default Counterup;
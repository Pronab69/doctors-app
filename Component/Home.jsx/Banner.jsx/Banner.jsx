import React from 'react';

const Banner = ({handlesubmit}) => {
    return (
        <div className='py-16 px-28 text-center'>
            <h1 className='font-bold text-5xl mb-4'>Dependable Care, Backed by Trusted <br /> Professionals.</h1>
            <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, <br /> book appointments in minutes and receive quality care you can trust.</p>

<form onSubmit={handlesubmit} className="join mt-3  ">

  
  <input className=" input  join-item" name='name' type='text' placeholder="Search" />
  <button  type='submit' className="btn btn-primary join-item rounded-r-full">Search</button>

</form>
<div className='flex md:flex-col lg:flex-row justify-center gap-10 mt-10 overflow-hidden'>  <img src="banner-img-1.png" alt="" />
 <img src="banner-img-1.png" alt="" />


</div>
          
        </div>
    );
};

export default Banner;

import React from 'react';
import { Link } from 'react-router';

const ShowDoctors = ({data}) => {
    const {

  name,
  education,

  experience,
  registrationNumber,
  
  availability,
  image
} = data;
    return (
        <div className='flex flex-1 '>
          
<div className="card flex flex-1 bg-base-100  shadow-sm">
  <figure className=' py-10 rounded'>
    <img className='h-72 w-full rounded-md  object-fit'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className='flex gap-3 items-center'> <button className='bg-[#40be6250] px-2 py-1 rounded'>{availability&&"Available"}</button> <button className='bg-[#1769e53d] px-2 py-1 rounded'>{experience} + Exprience</button></div>
   
    <h2 className="card-title">{name}</h2>
    <p>{education}</p>
    <p>{registrationNumber}</p>
  
<Link className='w-full' to={`/book/${registrationNumber}`}><button className="btn w-full border-blue-600 text-blue-600 bg-white">View Details</button></Link>
      
  
  </div>
</div>

        </div>
    );
};

export default ShowDoctors;
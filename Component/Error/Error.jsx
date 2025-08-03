import React from 'react';
import Nav from '../NAv/Nav';
import { useNavigate } from 'react-router';

const Error = () => {
const navigate = useNavigate()

    return (
        <div>
            <Nav></Nav>
            <div className='flex gap-2 flex-col items-center h-screen text-center justify-center'>
                <img src="images.png" alt="" />
                <h3 className='text-red-500 font-bold text-2xl'>404 PAGE NOT FOUND</h3>
                <p>OOPS ! The page you are looking for doesn't exist</p>
                <button className='btn-primary btn' onClick={()=>navigate("/")}>Go Back Home</button>
            </div>
        </div>
    );
};

export default Error;
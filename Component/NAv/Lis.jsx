import React from 'react';
import { NavLink } from 'react-router';

const Lis = () => {
    return (
        <>
           <li><NavLink to={"/"}>Home</NavLink></li>
           <li><NavLink to={"/bookings"}>My-Bookings</NavLink></li>
           <li><NavLink to={"/blogs"}>Blogs</NavLink></li>
           <li><NavLink to={"/contact"}>Contact Us</NavLink></li>
     
        </>
    );
};

export default Lis;
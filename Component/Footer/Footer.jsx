import React from 'react';
import Lis from '../NAv/Lis';
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='text-center'>
            <img src="logo.png" className='mx-auto' alt="" />
          <ul className='menu menu-horizontal px-1'>
            <Lis></Lis>
            
            </ul>
            <br />
            <ul className='menu menu-horizontal px-1' >
                <li><a href="https://www.facebook.com/share/16gGSKCWtL/" target='blank'><FaFacebook /> </a></li>
                <li><a href="" target='blank'><FaXTwitter /> </a></li>
                <li><a href="" target='blank'><FaLinkedin /> </a></li>
                <li><a href="" target='blank'><FaYoutube /> </a></li>
             
                
                </ul>  
        </div>
    );
};

export default Footer;
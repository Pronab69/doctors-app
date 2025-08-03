import React, { useState } from 'react';
import { useEffect } from 'react';
import { IoTimeOutline } from "react-icons/io5";
 
const Blogs = () => {
const [date,setdate]=useState("")
     useEffect(() => {
       
    const time = new Date();
    setdate(time.toLocaleString());
  }, []);
    return (
        < div className='p-20 bg-gray-200'>  <div className='text-center mb-10'>
            <h3 className='font-bold text-2xl'>Blogs</h3>
            <p>Lets explore some basic concept that will make you a good Developer</p>
            
        </div>
        
        
        <div className='bg-white rounded px-10 mb-5 py-10 '>
            <h4 className='font-bold'>What is useState and how does it work in React?</h4>
            <hr />
            <div>
                <span className='text-blue-300'>Answer:</span>
                <p>useState is a React hook that lets you add state to functional components. It returns a state variable and a function to update it, re-rendering the component when the state changes.</p>
            </div>
            <hr />
            <span className='flex mt-5 gap-1 items-center'><IoTimeOutline /><b>Add at</b> <p>{date}</p></span>
            </div>
            
        <div className='bg-white rounded px-10 mb-5 py-10 '>
            <h4 className='font-bold'>What is the purpose of useEffect in React?</h4>
            <hr />
            <div>
                <span className='text-blue-300'>Answer:</span>
                <p>The purpose of useEffect in React is to handle side effects in functional components, such as fetching data, updating the DOM, or setting up timers. It runs code after the component renders and can re-run based on dependency changes.</p>
            </div>
            <hr />
            <span className='flex mt-5 gap-1 items-center'><IoTimeOutline /><b>Add at</b> <p>{date}</p></span>
            </div>
            
        <div className='bg-white rounded px-10 mb-5 py-10 '>
            <h4 className='font-bold'>What is a custom hook in React and when should you use one?</h4>
            <hr />
            <div>
                <span className='text-blue-300'>Answer:</span>
                <p>A custom hook in React is a reusable JavaScript function that uses built-in hooks like useState, useEffect, etc., to encapsulate logic you want to share across components.</p>
            </div>
            <hr />
            <span className='flex mt-5 gap-1 items-center'><IoTimeOutline /><b>Add at</b> <p>{date}</p></span>
            </div>
            
        <div className='bg-white rounded px-10 mb-5 py-10 '>
            <h4 className='font-bold'>Difference between controlled and uncontrolled components? Which one is better?
</h4>
            <hr />
            <div>
                <span className='text-blue-300'>Answer:</span>
                <p>Controlled components are generally better for complex forms because they offer more control, real-time validation, and are in sync with React state.

Use uncontrolled components when the form is simple, doesn't need frequent updates, or performance is critical.</p>
            </div>
            <hr />
            <span className='flex mt-5 gap-1 items-center'><IoTimeOutline /><b>Add at</b> <p>{date}</p></span>
            </div>
            
        <div className='bg-white rounded px-10 mb-5 py-10 '>
            <h4 className='font-bold'>Tell us something about useFormStatus() (explore and explain)</h4>
            <hr />
            <div>
                <span className='text-blue-300'>Answer:</span>
                <p>It provides the status of a form submission inside a React Server Component or client component.

It lets you track the state of a form submission (e.g., whether the form is currently submitting).</p>
            </div>
            <hr />
            <span className='flex mt-5 gap-1 items-center'><IoTimeOutline /><b>Add at</b> <p>{date}</p></span>
            </div>
            
            
            
            
            </div>
      
    );
};

export default Blogs;
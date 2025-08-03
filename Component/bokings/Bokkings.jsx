import React, { useEffect, useState } from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid } from 'recharts';
import { getitems, remvitem } from '../../localstoraage/storage';
import CancleBook from './CancleBook';

import { useNavigate } from 'react-router';
const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];





const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;

  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

export default function Booking() {
const naviagte =useNavigate()
const [datas, setdats] = useState([]);
 
useEffect(() => {
 const data = getitems();
  setdats(data);
}, []); //


const handleremove = (id)=>{

remvitem(id)
setdats(getitems())

}


if(datas.length===0){
    return(

    <div className='text-center flex flex-col items-center'>
        <h4 className='font-bold my-3 text-2xl'> you have not booked any Appoinment yet</h4>
        <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
       <button className='btn bg-primary mt-2 text-white font-bold' onClick={()=>naviagte(-1)}>Book an Appoinment</button>
    </div>
    )
}
else{  return (
    <><BarChart
      width={1000}
      height={300}
      data={datas}
      margin={{
        top: 20,
        right: 30,
        left: 20,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Bar dataKey="fee" fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}>
        {datas.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={colors[index % 20]} />
        ))}
      </Bar>
    </BarChart>
<div>
    <h2 className='text-center font-bold text-3xl'>My Todays Appoinment</h2>
    <p className='text-center'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
    {datas.map((d,index)=><CancleBook key={index} handleremove={handleremove} d={d} />)}</div>
    
</>
    


  );


}


}

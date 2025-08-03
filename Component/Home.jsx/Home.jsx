import React, { useEffect, useState } from 'react';
import Banner from './Banner.jsx/Banner';
import { useLoaderData } from 'react-router';
import ShowDoctors from './ShowDoctors';
import NoOne from '../NoOne';
import Counterup from './Counterup';







const Home = () => {
const alldata = useLoaderData()

const [view,setview]=useState(false)
const [datas,setdatas]=useState(alldata)
 




useEffect(()=>{
if(view){
   setdatas(alldata)
}
else{
    const data = alldata.slice( 0, 6)
    setdatas(data)
window.scrollTo( 0,600)
}

},[alldata,view])

const handlesubmit=(e)=>{
e.preventDefault();
const val=e.target.name.value

const data=alldata.filter(a=>a.name.toLowerCase().includes(val.toLowerCase())

||a.speciality.toLowerCase().includes(val.toLowerCase()))
setdatas(data)

}



    return (
        <div className='mb-20'>
            <Banner handlesubmit={handlesubmit}></Banner>

<div className='text-center'>

    <h2 className='font-semibold text-2xl'>Our Best Doctors</h2>
    <p>Our platform connects you with verified, experienced doctors across various specialties — all at your <br /> convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
</div>
         {datas.length===0?<NoOne></NoOne>:   <div className='grid grid-cols-1 gap-10 md:grid-cols-3'>{
            
            datas.map(data=><ShowDoctors data={data} key={data.id}></ShowDoctors>)}
            </div>}

<div className='text-center'><button className='btn btn-primary mt-5 '  onClick={()=>setview(!view)}> {view?"View Less":"View All Doctors"} </button></div>
<Counterup></Counterup>

        </div>
    );
};

export default Home;
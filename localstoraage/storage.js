import { Link } from "react-router"

const getitems=()=>{


const items = localStorage.getItem("books")
if(items){

    return JSON.parse(items)
}
return []

}




const setitems=(doctor,notify,notify2)=>{
const items=getitems()

const iseexist=items.find(i=>i.id===doctor.id)

if(iseexist)
{  

    notify2()
  return false
}
else{
    notify()
    items.push(doctor)
localStorage.setItem("books",JSON.stringify(items))
return true


}

}
      


const remvitem=(id)=>{

    const items = getitems()
   const remasing= items.filter(i=>i.id!==id)
   
localStorage.setItem("books",JSON.stringify(remasing))



}

export {getitems,setitems,remvitem , }
import { useEffect, useState } from "react"
 
function UseEffectExample2(){
 
    const[count,setCount]=useState(0);
    const[name,setName]=useState("ABC");
    // This show the page keeps getting re-rendering  on the change of count state variable change
    // count state variable change
   
 
    //  console.log("Loading data...,count:"+count);
    //  console.log("Loading data...,name:"+name);
 
     useEffect(()=>{
        console.log("Loading data...,count"+count );
     },[count]);
 
     useEffect(()=>{
        console.log("Loading data...,name"+name );
     },[name]);   //dependency array
    //  if there is no [] available
    // if there is group of properties then what does it mean and last if there is empty[] dependency then what does it mean?
 
    // with empty depency array it works for the first time only
    useEffect(()=>{
        console.log("Empty dependency array - frist load")
    },[]);
   
 
    // with no array dependency array it works for the first time only
    useEffect(()=>{
        console.log("no array dependency -runs on every re render")
    });
 
   
     return(
        <div>
               <h2>State Variable value Change</h2>
               <h3>Count:{count}</h3>
               <button onClick={()=>setCount(count+1)}>
               click here
               </button>
               <h3>Name:{name}</h3>
               <button onClick={()=>setName("XYZ")}>
                Update Name
               </button>
           
        </div>
     )
 
}
export default UseEffectExample2;
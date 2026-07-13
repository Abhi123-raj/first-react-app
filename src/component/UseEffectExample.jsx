import { useEffect, useState } from "react";

function UseEffectExample(){
    const [count,setCount]=useState(0);
    const [name,setName]=useState("ABC");

    // this show the page keeps getting re-rendering on the change of
    // count state variable change

    useEffect(()=> {
        console.log("Loading Data.....,count"+count);
    },[count]);

    useEffect(() => {
        console.log("Loading Data.....,name:"+name);
    },[name]);

    //[]---> dependency array
    // if there is no[] available
    // if there is group of properties then what does it mean
    // and last if there is empty [] depedency array then what does it mean ?

    return(
        <div>
            <h2> State Variable Value Change</h2>
            <h3> Count:{count}</h3>
            <h3> Name:{name}</h3>

            <button onClick={()=>setCount(count+1)}> Update Count</button>
        </div>
    )
                
}
export default UseEffectExample;
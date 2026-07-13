import { useState } from "react";

function NameChange(){
    const [name,setName]=useState("ABC");

    return(
        <>
             <h2> Name:{name}</h2>

             <button onClick={()=>setName("XYZ")}>
                Change Name
             </button>
        </>
    );
}

export default NameChange;
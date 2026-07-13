import { useState } from "react";

function BooleanFlagUpdate(){
    const [isLogin,setIsLogin]=useState(false);
    console.log("Current value is :"+isLogin);

    return(
        <div>
            <h2> User Logged In? {isLogin.toString()}</h2>
            
        </div>
    )
}
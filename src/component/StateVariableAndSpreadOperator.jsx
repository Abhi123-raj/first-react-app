import { useState } from "react";

function StateVariableAndSpreadOperator(){
    const [employee,setEmployee]= useState({
        name:"ABC",
        salary:50000,
        department:"IT",
        city:"Delhi"
    })

function updateName(){
    setEmployee({
        ...employee,name:"PQR"
    });
}    
function updateDepartment(){
    setEmployee({
        ...employee,department:"HR"
    });    
}    
function updateSalary(){
    setEmployee({
        ...employee,salary:345645
    });    
}
// function updateCity(){
//     setEmployee({
//         ...employee,city:"Dehradun"
//     });    
//}  
    return(
        <div>
            <h2>Employee Details :</h2>
            <h3>{employee.name}</h3>
            <h3>{employee.department}</h3>
            <h3>{employee.salary}</h3>
            <h3>{employee.city}</h3>

            <button onClick={updateName}>Update Name</button>
            <button onClick={updateSalary}>Update Salary</button>
            <button onClick={updateDepartment}>Update Department</button>
            <button>Update City</button>
        </div>
    );
}

export default StateVariableAndSpreadOperator;
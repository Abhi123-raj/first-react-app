function Greeting(){

    //functions are used for button click, calculation,
    //validations,filtering data and API handling 
    function greetStudent(name){
        return "Hello" +name;
    }
    const greet6=(name,age,address) =>{
    return`Name is : ${name},
    Age is :${age},
    Address is :${address}`
    }


    return(
        <div>
            <h2>{greetStudent("Rahul")}</h2>
            <h2>{greetStudent("Priya")}</h2>
            <h2> {greet6("Abhishek",23,"Greater Noida")}</h2>
        </div>
    );

    
    
}


export default Greeting;
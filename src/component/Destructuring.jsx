export default function Destructuring(){
    const student={
        name:"ABC",
        marks:87
    };

    const {name:name1,marks:marks1}=student; //Destructuring
    //Destructuring is used mainly in props

    return (
        <div>
            <h2>{name1}</h2>
            <p>Marks:{marks1}</p>
        </div>
    );
}
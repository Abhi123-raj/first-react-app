import { useState } from "react";

function Student() {
  const [student, setStudent] = useState({
    name: "ABC",
    marks: 50
  });

  const handleClick = () => {
    setStudent({
      ...student,//spread operator
      //name: "XYZ",
      marks: 90
    });
  };

  return (
    <>
      <h2>Name: {student.name}</h2>
      <h2>Marks: {student.marks}</h2>

      <p>
        Student {student.name} has scored {student.marks} marks.
      </p>

      <button onClick={handleClick}>
        Change Data
      </button>
    </>
  );
}

export default Student;
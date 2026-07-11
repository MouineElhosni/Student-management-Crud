import { FaUserPlus } from "react-icons/fa";


function AddStudentForm({
    name,
    email,
    setName,
    setEmail,
    addStudent,
    updateStudent,
    editId
}) {


return (

<div className="add-card">


<h2>
    <FaUserPlus/>
    {editId ? " Edit Student" : " Add Student"}
</h2>



<input

type="text"

placeholder="Student Name"

value={name}

onChange={e=>setName(e.target.value)}

/>



<input

type="email"

placeholder="Email Address"

value={email}

onChange={e=>setEmail(e.target.value)}

/>



<button

onClick={editId ? updateStudent : addStudent}

>

{
editId 
? "Update Student"
: "Add Student"
}


</button>



</div>

);


}


export default AddStudentForm;
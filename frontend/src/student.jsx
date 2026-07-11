import axios from "axios";
import { useEffect, useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import "./Student.css";
import AddStudentForm from "./components/AddStudentForm";


function Student() {


    const [students,setStudents] = useState([]);

    const [name,setName] = useState("");

    const [email,setEmail] = useState("");

    const [editId,setEditId] = useState(null);




    const loadStudents = ()=>{


        axios.get("http://localhost:8081/students")

        .then(res=>{

            setStudents(res.data);

        })

        .catch(err=>{

            console.log(err);

        });


    };




    useEffect(()=>{

        loadStudents();

    },[]);







    const addStudent = ()=>{


        if(name === "" || email === ""){

            alert("Please fill all fields");
            return;

        }



        axios.post("http://localhost:8081/students",{

            name,
            email

        })

        .then(()=>{


            setName("");

            setEmail("");

            loadStudents();


        })


        .catch(err=>console.log(err));


    };








    const updateStudent = ()=>{


        axios.put(
            `http://localhost:8081/students/${editId}`,
            {
                name,
                email
            }
        )


        .then(()=>{


            setEditId(null);

            setName("");

            setEmail("");

            loadStudents();


        })


        .catch(err=>console.log(err));


    };








    const deleteStudent=(id)=>{


        axios.delete(`http://localhost:8081/students/${id}`)


        .then(()=>{


            loadStudents();


        })


        .catch(err=>console.log(err));


    };








return (

<div className="student-page">



    {/* HEADER */}

    <div className="student-header">


        <h1>
            🎓 Student Management
        </h1>


        <p>
            Manage your students easily
        </p>


    </div>






    <div className="content-row">





        {/* FORM COMPONENT */}


        <AddStudentForm

            name={name}

            email={email}

            setName={setName}

            setEmail={setEmail}

            addStudent={addStudent}

            updateStudent={updateStudent}

            editId={editId}

        />







        {/* TABLE */}


        <div className="table-card">


            <div className="table-header">

                <h2>
                    Students List
                </h2>

            </div>




            <table>


                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Action</th>


                    </tr>


                </thead>





                <tbody>


                {
                    students.map(student=>(


                    <tr key={student.id}>


                        <td>
                            {student.id}
                        </td>



                        <td className="name">
                            {student.name}
                        </td>



                        <td>
                            {student.email}
                        </td>




                        <td>


                        <button

                        className="btn-edit"

                        onClick={()=>{


                            setEditId(student.id);

                            setName(student.name);

                            setEmail(student.email);


                        }}

                        >

                            <FaEdit/>

                        </button>





                        <button

                        className="delete"

                        onClick={()=>deleteStudent(student.id)}

                        >

                            <FaTrash/>

                        </button>



                        </td>



                    </tr>


                    ))

                }



                </tbody>



            </table>



        </div>





    </div>



</div>

);


}


export default Student;
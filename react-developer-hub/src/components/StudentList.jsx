import StudentCard from "./StudentCard"
import { students } from "../data/students"



export default function StudentList(){
    const listStudents = students.map(person =>{
        <StudentCard 
        name = {person[0].name}
        className={person[0].className}
        age = {person[0].age}
        github={person[0].github}
        skills={person[0].skills}
        image="./public/images/profilepic1.png"
        />
    })
    return(
        <>

            <StudentCard 
        name = {students[0].name}
        className={students[0].className}
        age = {students[0].age}
        github={students[0].github}
        skills={students[0].skills}
        image="./public/images/profilepic1.png"
        />

                <StudentCard 
        name = {students[1].name}
        className={students[1].className}
        age = {students[1].age}
        github={students[1].github}
        skills={students[1].skills}
        image="./public/images/profilepic2.png"
        />

                <StudentCard 
        name = {students[2].name}
        className={students[2].className}
        age = {students[2].age}
        github={students[2].github}
        skills={students[2].skills}
        image="./public/images/profilepic3.png"
        />

        </>
        




    )
}
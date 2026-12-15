import StudentCard from "./StudentCard"
import { students } from "../data/students"


export default function StudentList(){
    return(
        <>
        <StudentCard 
        name = {students[0].name}
        className={students[0].className}
        />
        </>
    )
}
export default function StudentCard({name, className, age, image, github, skills, active}){
    return(
        <>
        <h3>{name.toUpperCase()}</h3>
        <h3>{className}</h3>
        <h3>Kor: {age}</h3>
        <h3>{github}</h3>
        <h3>{skills}</h3>
        </>
    )
}
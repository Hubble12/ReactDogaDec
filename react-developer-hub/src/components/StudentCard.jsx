
export default function StudentCard({name, className, age, image, github, skills, active}){
    return(
        <>
            <img src={image} alt={name} className="kepek"/>
            <h3>{name.toUpperCase()}</h3>
            <h3>{className}</h3>
            <h3>Kor: {age}</h3>
            <a href=""><h3>{github}</h3></a>
            <h3>Ismert technológiák száma: {skills.length}</h3>
            <h3>{skills[0]} {skills[1]} {skills[2]} {skills[3]}</h3>
        </>
       
    )
}
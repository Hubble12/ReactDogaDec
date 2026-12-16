import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import StudentList from './components/StudentList'
import Statistics from './components/Statistics'
import {students} from './data/students'
import {projects} from './data/projects'






function App() {
  const aktivTanulok = students.filter(student => student.active == true)
  const befejezettProjektek = projects.filter(project => project.completed == true)

  return (
    <>
    <Header />
    <StudentList />

    <Statistics 
    osszesTanulo={students.length}
    aktivTanulo={aktivTanulok.length}
    osszesProjekt={projects.length}
    befejezettProjekt={befejezettProjektek.length}/>
    <Footer />
    </>
  )
}

export default App

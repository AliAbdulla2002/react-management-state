import { useState } from "react"
import './App.css'

const App = () => {

  const initialState = ['Ali', 'Zainab', 'Omar', 'Sayed', 'Zaid']

  const [students, setStudents] = useState(initialState)
  const [deletedStudents, setDeletedStudents] = useState([])

  const handleDelete = (clickedStudent) => {
    const remainingStudents = students.filter((student) => {
      return student !== clickedStudent
    })
    setStudents(remainingStudents)
    setDeletedStudents([...deletedStudents, clickedStudent])
  }

  return (
    <div className='dark'>
      <h1>Students</h1>
      {students.map((student) => (
        <div>
          <p>{student}</p>
          <button onClick={() => handleDelete(student)}>Delete {student}</button>
        </div>
      ))}
      <h1>Deleted Students</h1>
      {deletedStudents.map((deletedStudent) => (
        <p>{deletedStudent}</p>
      ))}
    </div>
  )
}

export default App
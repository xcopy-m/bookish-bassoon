import { useState } from 'react'
import StudentList from '../components/student-list'
import Button from '../ui/button'
import Input from '../ui/input'

const StudentManagement = () => {
  const [studentList, setStudentList] = useState(() => {
    const data = localStorage.getItem('StudentList')
    return data ? JSON.parse(data) : []
  })
  const [studentName, setStudentName] = useState('')
  const [studentClass, setStudentClass] = useState('')
  const [studentRollNo, setStudentRollNo] = useState('')

  const onSubmit = () => {
    setStudentList([...studentList, { studentName, studentClass, studentRollNo }])
    clearAll()
    localStorage.setItem(
      'StudentList',
      JSON.stringify([...studentList, { studentName, studentClass, studentRollNo }]),
    )
  }

  const clearAll = () => {
    setStudentName('')
    setStudentClass('')
    setStudentRollNo('')
  }

  return (
    <main className="flex flex-col items-center justify-center gap-5">
      <div className="flex items-center justify-center gap-5">
        <section className="flex items-center justify-center gap-1">
          <Input fieldName="Name" state={studentName} setState={setStudentName} />
          <Input fieldName="Class" state={studentClass} setState={setStudentClass} />
          <Input fieldName="Roll no." state={studentRollNo} setState={setStudentRollNo} />
        </section>
        <Button onSubmit={onSubmit} />
      </div>
      <div>
        <StudentList studentData={studentList} />
      </div>
    </main>
  )
}

export default StudentManagement

import { useState } from 'react'
import StudentList from '../components/student-list'
import Button from '../ui/button'
import Input from '../ui/input'
import type { StudentItemType } from '../types/constant-types'
import { getItem, setItem } from '../utils/app.utils'

const StudentManagement = () => {
  const [studentList, setStudentList] = useState<StudentItemType[]>(() => {
    const data = getItem('StudentList')
    return data ? data : []
  })
  const [studentName, setStudentName] = useState('')
  const [studentClass, setStudentClass] = useState('')
  const [studentRollNo, setStudentRollNo] = useState('')
  const [studentId, setStudentId] = useState('')
  const [editStudent, setEditStudent] = useState(false)

  const onSubmit = () => {
    const newStudent: StudentItemType = {
      id: crypto.randomUUID(),
      studentName,
      studentClass,
      studentRollNo,
    }
    const list = editStudent
      ? studentList.map((student) =>
          student.id === studentId
            ? { ...student, studentName, studentClass, studentRollNo }
            : student,
        )
      : [...studentList, newStudent]

    setStudentList(list)
    clearAll()
    setItem({ key: 'StudentList', item: list })
    setEditStudent((prev) => (prev ? !prev : prev))
  }

  const clearAll = () => {
    setStudentName('')
    setStudentClass('')
    setStudentRollNo('')
  }

  const deleteStudentItem = (id: string) => {
    const student = studentList.filter((item) => id !== item.id)
    setStudentList(student)
    setItem({ key: 'StudentList', item: student })
  }

  const editStudentItem = (id: string) => {
    if (editStudent) {
      clearAll()
      setEditStudent((prev) => !prev)
      return
    }
    setEditStudent((prev) => !prev)
    const student = studentList.find((item) => id === item.id)
    if (!student) {
      alert('student not found')
      return
    }
    setStudentName(student?.studentName)
    setStudentClass(student?.studentClass)
    setStudentRollNo(student?.studentRollNo)
    return
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onHandleItemClick = (e: any) => {
    e.stopPropagation()
    const id = e.target.closest('[data-id]')?.dataset?.id
    if (!id) {
      alert('Id not found!!')
      return
    }
    setStudentId(id)
    const action = e.target.closest('[data-action]')?.dataset.action

    if (action === 'delete') {
      deleteStudentItem(id)
      return
    }
    if (action === 'edit') {
      editStudentItem(id)
      return
    }
  }

  return (
    <main className="flex h-screen flex-col items-center gap-10">
      <div className="flex items-center justify-between gap-5">
        <section className="flex items-center justify-center gap-1">
          <Input fieldName="Name" state={studentName} setState={setStudentName} />
          <Input fieldName="Class" state={studentClass} setState={setStudentClass} />
          <Input fieldName="Roll no." state={studentRollNo} setState={setStudentRollNo} />
        </section>
        <Button onSubmit={onSubmit} editStudent={editStudent} />
      </div>
      <div className="overflow-y-auto">
        <StudentList onHandleItemClick={onHandleItemClick} studentData={studentList} />
      </div>
    </main>
  )
}

export default StudentManagement

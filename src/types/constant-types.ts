import type React from 'react'

interface StudentDataType {
  studentData: Array<StudentItemType>
  onHandleItemClick: (e: React.MouseEvent<HTMLElement>) => void
}

interface StudentItemType {
  id: string
  studentName: string
  studentClass: string
  studentRollNo: string
}

export { type StudentDataType, type StudentItemType }

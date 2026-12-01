import type { StudentDataType } from '../types/constant-types'

const StudentList = ({ studentData }: StudentDataType) => {
  return (
    <section className="flex flex-col gap-5">
      {studentData.map(({ studentName, studentClass, studentRollNo }) => (
        <div className="flex w-3xl rounded-xl border-2 border-gray-500 p-5 shadow shadow-gray-400">
          <div className="flex w-3/4 items-center justify-start gap-5">
            <p>
              <span className="text-gray-600">Name:</span>
              <span className="ml-1 text-xl text-gray-700">{studentName}</span>
            </p>
            <p>
              <span className="text-xs text-gray-600">Class:</span>
              <span className="ml-1 text-sm text-gray-700">{studentClass}</span>
            </p>
            <p>
              <span className="text-xs text-gray-600">Roll No.</span>
              <span className="ml-1 text-sm text-gray-700">{studentRollNo}</span>
            </p>
          </div>
          <div className="flex w-1/4 items-center justify-around">
            <button>delete</button>
            <button>edit</button>
          </div>
        </div>
      ))}
    </section>
  )
}

export default StudentList

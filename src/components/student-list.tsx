import type { StudentDataType } from '../types/constant-types'
import deleteSvg from '../assets/delete.svg'
import editSvg from '../assets/edit.svg'

const StudentList = ({ onHandleItemClick, studentData }: StudentDataType) => {
  return (
    <section onClick={onHandleItemClick} className="flex flex-col gap-2 p-5">
      {studentData.map(({ id, studentName, studentClass, studentRollNo }) => (
        <div
          key={id}
          data-id={id}
          className="flex w-3xl rounded-xl border-2 border-gray-300 p-2 shadow shadow-gray-500"
        >
          <div className="flex w-4/5 items-center justify-start gap-5">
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
          <div className="flex w-1/5 items-center justify-around">
            <img
              className="h-10 w-10 rounded-md p-1.5 hover:bg-gray-200"
              src={deleteSvg}
              data-action="delete"
              alt="delete svg"
            />
            <img
              className="h-10 w-10 rounded-md p-1.5 hover:bg-gray-200"
              src={editSvg}
              data-action="edit"
              alt="edit svg"
            />
          </div>
        </div>
      ))}
    </section>
  )
}

export default StudentList

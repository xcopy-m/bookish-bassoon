import StudentManagement from './pages/student-management'

function App() {
  return (
    <main className="flex h-screen min-h-screen flex-col items-center justify-start overflow-y-clip bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-blue-600">Student Management</h1>
      <section className="my-10">
        <StudentManagement />
      </section>
    </main>
  )
}

export default App

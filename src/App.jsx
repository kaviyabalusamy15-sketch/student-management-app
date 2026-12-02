import { useState } from 'react'
import './App.css'

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({
    name: '',
    rollNo: '',
    email: '',
    department: '',
    year: ''
  })

  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.rollNo.trim() || !form.email.trim() || !form.department || !form.year) {
      alert('Please fill in all fields')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert('Please enter a valid email address')
      return
    }

    if (editingId !== null) {
      setStudents(students.map(student =>
        student.id === editingId ? { ...form, id: editingId } : student
      ))
      setEditingId(null)
    } else {
      setStudents([...students, { ...form, id: Date.now() }])
    }

    setForm({
      name: '',
      rollNo: '',
      email: '',
      department: '',
      year: ''
    })
  }

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      email: student.email,
      department: student.department,
      year: student.year
    })
    setEditingId(student.id)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== id))
      if (editingId === id) {
        setEditingId(null)
        setForm({
          name: '',
          rollNo: '',
          email: '',
          department: '',
          year: ''
        })
      }
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
    student.department.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Register, manage and track student records</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editingId !== null ? 'Edit Student' : 'Student Registration'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter student name"
              />
            </div>

            <div className="form-group">
              <label>Roll Number</label>
              <input
                name="rollNo"
                value={form.rollNo}
                onChange={handleChange}
                placeholder="Enter roll number"
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <select name="department" value={form.department} onChange={handleChange}>
                <option value="">Select Department</option>
                <option value="CSE">Computer Science (CSE)</option>
                <option value="AIML">Artificial Intelligence & ML</option>
                <option value="ECE">Electronics (ECE)</option>
                <option value="EEE">Electrical (EEE)</option>
                <option value="IT">Information Technology (IT)</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </select>
            </div>

            <div className="form-group">
              <label>Year</label>
              <select name="year" value={form.year} onChange={handleChange}>
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">
              {editingId !== null ? 'Update Student' : 'Register Student'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null)
                  setForm({
                    name: '',
                    rollNo: '',
                    email: '',
                    department: '',
                    year: ''
                  })
                }}
              >
                Cancel Edit
              </button>
            )}
          </form>
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2>Student Records</h2>
            <span className="count">{students.length} Students</span>
          </div>

          <input
            className="search-box"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll number or department..."
          />

          {filteredStudents.length === 0 ? (
            <p className="empty-message">
              {students.length === 0
                ? 'No students registered yet. Add your first student!'
                : 'No matching students found.'}
            </p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Roll No.</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map(student => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.rollNo}</td>
                      <td>{student.email}</td>
                      <td>{student.department}</td>
                      <td>{student.year}</td>
                      <td className="actions">
                        <button className="edit-btn" onClick={() => handleEdit(student)}>
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(student.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Student Management System | Built with React</p>
      </footer>
    </div>
  )
}

export default App
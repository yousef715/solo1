import { useParams, Link } from 'react-router-dom'
export default CourseDetails
const courses = [
  { id: 1, title: 'React for Beginners', category: 'Frontend', instructor: 'Ahmed Ali', price: 49, description: 'Learn React from scratch and build modern web apps.' },
  { id: 2, title: 'Node.js Masterclass', category: 'Backend', instructor: 'Sara Mohamed', price: 59, description: 'Master Node.js and build scalable backend applications.' },
  { id: 3, title: 'UI/UX Design', category: 'Design', instructor: 'Omar Hassan', price: 39, description: 'Learn the principles of UI/UX and design beautiful interfaces.' },
  { id: 4, title: 'Python Basics', category: 'Backend', instructor: 'Nour Ahmed', price: 29, description: 'Get started with Python programming language.' },
  { id: 5, title: 'Tailwind CSS', category: 'Frontend', instructor: 'Mona Khaled', price: 19, description: 'Master Tailwind CSS and build stunning UIs fast.' },
  { id: 6, title: 'Figma Advanced', category: 'Design', instructor: 'Karim Samir', price: 44, description: 'Take your Figma skills to the next level.' },
]

function CourseDetails() {
  const { id } = useParams()
  const course = courses.find(c => c.id === parseInt(id))

  if (!course) return <div className="p-10 text-xl">Course not found!</div>

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <Link to="/courses" className="btn btn-ghost btn-sm mb-6">← Back to Courses</Link>
      <span className="badge badge-primary">{course.category}</span>
      <h1 className="text-4xl font-bold mt-2 mb-2">{course.title}</h1>
      <p className="text-base-content/60 mb-4">By {course.instructor}</p>
      <p className="text-base-content mb-8">{course.description}</p>
      <div className="flex items-center gap-4">
        <span className="text-3xl font-bold">${course.price}</span>
        <button className="btn btn-primary">Enroll Now</button>
      </div>
    </div>
  )
}




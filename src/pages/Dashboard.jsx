import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
export default Dashboard
function Dashboard() {
  const { user, logout } = useAuth()

  return (
    <div className="max-w-4xl mx-auto p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.username || user?.email} 👋</h1>
          <p className="text-base-content/60 mt-1">Here's your learning overview</p>
        </div>
        <button onClick={logout} className="btn btn-outline btn-error btn-sm">Logout</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="stat bg-base-200 rounded-2xl">
          <div className="stat-title">Enrolled Courses</div>
          <div className="stat-value text-primary">0</div>
          <div className="stat-desc">No courses yet</div>
        </div>
        <div className="stat bg-base-200 rounded-2xl">
          <div className="stat-title">Completed</div>
          <div className="stat-value text-success">0</div>
          <div className="stat-desc">Keep going!</div>
        </div>
        <div className="stat bg-base-200 rounded-2xl">
          <div className="stat-title">In Progress</div>
          <div className="stat-value text-warning">0</div>
          <div className="stat-desc">Start learning</div>
        </div>
      </div>

      {/* My Courses */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-4">My Courses</h2>
        <div className="bg-base-200 rounded-2xl p-10 text-center">
          <p className="text-base-content/60 mb-4">You haven't enrolled in any courses yet.</p>
          <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
        </div>
      </div>

      {/* Profile */}
      <div>
        <h2 className="text-2xl font-bold mb-4">My Profile</h2>
        <div className="bg-base-200 rounded-2xl p-6 flex flex-col gap-3">
          <div className="flex justify-between">
            <span className="text-base-content/60">Username</span>
            <span className="font-medium">{user?.username || '—'}</span>
          </div>
          <div className="divider my-0"></div>
          <div className="flex justify-between">
            <span className="text-base-content/60">Email</span>
            <span className="font-medium">{user?.email}</span>
          </div>
        </div>
      </div>
    </div>
  )
}


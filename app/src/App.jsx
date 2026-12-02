import { Routes, Route, Navigate } from 'react-router-dom'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

// One page per address:
//   /          the todo list (signed-in people only)
//   /signin    sign in (signed-in people go to the list)
//   /signup    create an account (signed-in people go to the list)
export default function App() {
  const user = useUser()

  // Still checking who is signed in: show an empty page rather than the
  // sign-in page, so it doesn't flash for someone who is already signed in.
  if (user === undefined) {
    return <main className="min-h-screen bg-slate-100" />
  }

  return (
    <Routes>
      <Route path="/" element={user ? <TodosPage /> : <Navigate to="/signin" replace />} />
      <Route path="/signin" element={user ? <Navigate to="/" replace /> : <SignInPage />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUpPage />} />
    </Routes>
  )
}

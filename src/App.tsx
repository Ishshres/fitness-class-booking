import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import ClassDetailPage from './pages/ClassDetailPage'
import ClassListPage from './pages/ClassListPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NewClassPage from './pages/NewClassPage'
import NotFoundPage from './pages/NotFoundPage'
import EditClassPage from './pages/EditClassPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="classes" element={<ClassListPage />} />
        <Route path="classes/:id" element={<ClassDetailPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="classes/new" element={<NewClassPage />} />
          <Route path="classes/:id/edit" element={<EditClassPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
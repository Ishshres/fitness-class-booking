import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ClassDetailPage from './pages/ClassDetailPage'
import ClassListPage from './pages/ClassListPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="classes" element={<ClassListPage />} />
        <Route path="classes/:id" element={<ClassDetailPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
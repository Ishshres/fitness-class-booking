import { useNavigate } from 'react-router-dom'
import ClassForm from '../components/ClassForm'
import { createClass } from '../services/classService'
import type { FitnessClassInput } from '../types/fitnessClass'

export default function NewClassPage() {
  const navigate = useNavigate()

  async function handleCreate(values: FitnessClassInput) {
    await createClass(values)
    navigate('/classes')
  }

  return (
    <>
      <h1>Add a class</h1>
      <ClassForm submitLabel="Create class" onSubmit={handleCreate} />
    </>
  )
}
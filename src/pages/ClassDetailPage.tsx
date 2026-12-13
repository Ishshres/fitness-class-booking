import { useParams } from 'react-router-dom'

export default function ClassDetailPage() {
  const { id } = useParams()
  return <h1>Class number {id}</h1>
}
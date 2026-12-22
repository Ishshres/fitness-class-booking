import { Link, useNavigate, useParams } from 'react-router-dom'
import ClassForm from '../components/ClassForm'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import { useClass } from '../hooks/useClass'
import { updateClass } from '../services/classService'
import type { FitnessClassInput } from '../types/fitnessClass'

export default function EditClassPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { fitnessClass, isLoading, error, reload } = useClass(Number(id))

    if (isLoading) {
        return <LoadingSpinner message="Loading class..." />
    }

    if (error || !fitnessClass) {
        return (
            <>
                <ErrorMessage message={error ?? 'That class could not be found.'} onRetry={reload} />
                <p>
                    <Link to="/classes">Back to all classes</Link>
                </p>
            </>
        )
    }

    // The form only edits the fields, so separate the id from them.
    const { id: classId, ...initialValues } = fitnessClass
    
    async function handleUpdate(values: FitnessClassInput) {
        await updateClass(classId, values)
        navigate(`/classes/${classId}`)
    }

    return (
        <>
            <h1>Edit class</h1>
            <ClassForm
                key={classId}
                initialValues={initialValues}
                submitLabel="Save changes"
                onSubmit={handleUpdate}
            />
        </>
    )
}
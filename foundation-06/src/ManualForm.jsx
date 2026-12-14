import { useState } from 'react'

const ROLES = ['Frontend', 'Backend', 'AI engineer']

function ManualForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    role: 'Frontend',
    experience: '',
    cover: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function set(field) {
    return (event) => {
      setValues({ ...values, [field]: event.target.value })
    }
  }

  function submit(event) {
    event.preventDefault()

    const newErrors = {}

    if (!values.name.trim()) newErrors.name = 'Name is required'
    if (!values.email.trim()) newErrors.email = 'Email is required'
    if (!values.experience) newErrors.experience = 'Experience is required'
    if (!values.cover.trim()) newErrors.cover = 'Cover letter is required'

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  if (submitted) {
    return <h1>Form submitted successfully</h1>
  }

  return (
    <form onSubmit={submit} noValidate>
      <label>
        Full Name
        <input value={values.name} onChange={set('name')} />
        {errors.name && <span>{errors.name}</span>}
      </label>

      <label>
        Email
        <input value={values.email} onChange={set('email')} />
        {errors.email && <span>{errors.email}</span>}
      </label>

      <label>
        Role
        <select value={values.role} onChange={set('role')}>
          {ROLES.map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </label>

      <label>
        Experience
        <input
          type="number"
          value={values.experience}
          onChange={set('experience')}
        />
        {errors.experience && <span>{errors.experience}</span>}
      </label>

      <label>
        Cover Letter
        <textarea value={values.cover} onChange={set('cover')} />
        {errors.cover && <span>{errors.cover}</span>}
      </label>

      <button type="submit">Submit</button>
    </form>
  )
}

export default ManualForm
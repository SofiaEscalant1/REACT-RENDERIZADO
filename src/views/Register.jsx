import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [noError, setNoError] = useState('')
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (noError) setNoError('')
  }

const handleSubmit = (e) => {
  e.preventDefault()

    if (!form.password , !form.email , !form.confirmPassword) {
      setError('Debes completar todos los espacios')
      return
    }
    if (!form.email) {
      setError('Debes ingresar un email')
      return
    }
    if (!form.password) {
      setError('Debes ingresar una contraseña')
      return
    }
    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    setError('')
    console.log('Registro válido:', form)
    alert('Registro exitoso')
    navigate('/')
  }

  return (
    <main className="container py-4">
      <h1 id="register"> 
        Registro</h1>
      <p>Completa el formulario para registrarte.</p>
      <form className="d-flex flex-column gap-3 mt-4" onSubmit={handleSubmit}>
        {error && <p className="error">{error}</p>}
        {noError && <p className="noError">{noError}</p>}

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="usuario@ejemplo.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="confirmPassword">Confirmar contraseña</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="********"
            value={form.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <button 
        id="btnRegister" 
        type="submit">Enviar</button>
      </form>
    </main>
  )
}


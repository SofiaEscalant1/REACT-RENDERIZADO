import { useState } from "react"
import { useNavigate } from 'react-router-dom'

export const FormularioMUI = ({ onLogin }) => {
  const [fullName, setFullName] = useState({
     id: "",
     email: "",
     password: ""
  })

  const [error, setError] = useState('')
  const [noError, setNoError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFullName((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (noError) setNoError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!fullName.email || !fullName.password) {
      setError('Debes completar todos los espacios')
      return
    }
    if (!fullName.email) {
      setError('Ingresa un email')
      return
    }
    if (!fullName.password) {
      setError('Ingresa un password')
      return
    }
    if (fullName.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }

    setError('')
    setNoError('Usuario logueado exitosamente')
    setTimeout(() => {
      onLogin(fullName.email)
    }, 1500)
    setFullName({ id: '', email: '', password: '' })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={fullName.email}
          onChange={handleChange}
          className="border rounded px-3 py-2"
          placeholder="Ingrese su email"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          value={fullName.password}
          onChange={handleChange}
          className="border rounded px-3 py-2"
          placeholder="Ingrese su password"
        />
      </div>

      <button
        id="btnLogin"
        type="submit"
        className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
      >
        Enviar
      </button>

      {error && <p className="error">{error}</p>}
      {noError && <p className="noError">{noError}</p>}
    </form>
  )
}

export function Login() {
  const [loggedUser, setLoggedUser] = useState('')
  const navigate = useNavigate()

  const handleLogin = (email) => {
    setLoggedUser(email)
    navigate('/')
  }

  return (
    <main className="container py-4">
      <h1 id="login">
        Login</h1>
      {loggedUser ? (
        <div className="w-full max-w-md rounded-lg bg-green-100 p-4 text-green-800">
          <p className="font-semibold">Usuario logueado:</p>
          <p>{loggedUser}</p>
        </div>
      ) : (
        <FormularioMUI onLogin={handleLogin} />
      )}
    </main>
  )
}

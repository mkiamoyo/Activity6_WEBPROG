import { useState } from 'react'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import { Link, navigate } from '../components/Router'

function LoginPage() {
  const [form, setForm] = useState({ id: '', password: '' })
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.id.trim()) next.id = 'Enter your email, number or username.'
    if (!form.password) next.password = 'Enter your password.'
    setErrors(next)
    if (Object.keys(next).length === 0) navigate('/home')
  }

  return (
    <AuthLayout image="/img/choice-2.jpg">
      <div className="rounded-[19px] bg-white px-9 py-9 text-center shadow-xl max-[500px]:px-6">
        <p className="font-display text-lg text-cf-olive-dark">Good day!</p>
        <h2 className="mb-6 font-display text-[34px] font-extrabold leading-tight">
          Your food,
          <br />
          your way.
        </h2>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <TextField placeholder="Email/Number/Username" value={form.id} onChange={update('id')} error={errors.id} />
          <TextField type="password" placeholder="Password" value={form.password} onChange={update('password')} error={errors.password} />
          <button type="submit" className="mt-1 cursor-pointer rounded-lg bg-cf-olive py-3 text-sm font-medium text-white transition-colors hover:bg-[#91a753]">
            Log in
          </button>
        </form>
        <Link to="/forgot-password" className="mt-4 block text-xs text-cf-orange hover:underline">
          Forgot Password?
        </Link>
        <p className="mt-3 text-xs text-cf-brown">
          New here?{' '}
          <Link to="/signup" className="font-semibold text-cf-olive-dark hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default LoginPage

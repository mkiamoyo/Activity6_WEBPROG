import { useState } from 'react'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import { Link, navigate } from '../components/Router'

const empty = { first: '', last: '', age: '', contact: '', username: '', password: '', confirm: '', terms: false }

function SignupPage({ onSignup }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const validate = () => {
    const e = {}
    if (!form.first.trim()) e.first = 'Required'
    if (!form.last.trim()) e.last = 'Required'
    if (!form.age || Number(form.age) < 1) e.age = 'Enter a valid age.'
    if (!form.contact.trim()) e.contact = 'Enter an email address or number.'
    if (!form.username.trim()) e.username = 'Choose a username.'
    if (form.password.length < 8) e.password = 'Use at least 8 characters.'
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.'
    if (!form.terms) e.terms = 'Please accept the Terms and Privacy Policy.'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length === 0) {
      onSignup({ name: `${form.first.trim()} ${form.last.trim()}`, username: form.username.trim(), email: form.contact.trim() })
      navigate('/home')
    }
  }

  return (
    <AuthLayout image="/img/choice-2.jpg">
      <div className="relative rounded-[19px] bg-white px-9 py-8 text-center shadow-xl max-[500px]:px-6">
        <Link to="/" aria-label="Close" className="absolute right-4 top-2 text-2xl text-cf-brown hover:text-cf-orange">
          &times;
        </Link>
        <h2 className="mb-5 font-display text-[26px] font-extrabold leading-tight">
          Create Your
          <br />
          CraveFinds Account
        </h2>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <div className="flex gap-3 max-[500px]:flex-col">
            <TextField placeholder="First Name*" value={form.first} onChange={update('first')} error={errors.first} />
            <TextField placeholder="Last Name*" value={form.last} onChange={update('last')} error={errors.last} />
          </div>
          <TextField type="number" min="1" placeholder="Age (Numeric)*" value={form.age} onChange={update('age')} error={errors.age} />
          <TextField placeholder="Email Address / Number*" value={form.contact} onChange={update('contact')} error={errors.contact} />
          <TextField placeholder="Username*" value={form.username} onChange={update('username')} error={errors.username} />
          <TextField type="password" placeholder="Password*" value={form.password} onChange={update('password')} error={errors.password} />
          <TextField type="password" placeholder="Confirm Password*" value={form.confirm} onChange={update('confirm')} error={errors.confirm} />
          <div className="text-left">
            <label className="flex items-center gap-2 text-[11px] text-cf-brown">
              <input type="checkbox" checked={form.terms} onChange={update('terms')} className="accent-[#a6bb67]" />
              <span>
                I agree to the <span className="text-cf-orange">Terms</span> and <span className="text-cf-orange">Privacy Policy</span>*
              </span>
            </label>
            {errors.terms && <p className="mt-1 text-[11px] text-cf-orange-dark">{errors.terms}</p>}
          </div>
          <button type="submit" className="cursor-pointer rounded-lg bg-cf-olive py-3 text-sm font-medium text-white transition-colors hover:bg-[#91a753]">
            Create Account
          </button>
        </form>
        <p className="mt-4 text-xs text-cf-brown">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-cf-olive-dark hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default SignupPage

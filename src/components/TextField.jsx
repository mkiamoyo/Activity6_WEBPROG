// Controlled text input used by the auth, profile and security forms.
function TextField({ error, className = '', ...props }) {
  return (
    <div className="w-full">
      <input
        {...props}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg border bg-cf-cream px-4 py-3 text-[13px] text-cf-brown outline-none placeholder:text-[#999] focus:border-cf-olive ${
          error ? 'border-cf-orange' : 'border-transparent'
        } ${className}`}
      />
      {error && <p className="mt-1 text-left text-[11px] text-cf-orange-dark">{error}</p>}
    </div>
  )
}

export default TextField

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative h-[25px] w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-orange ${
        checked ? 'bg-cf-olive' : 'bg-[#c9c9c9]'
      }`}
    >
      <span
        className={`absolute bottom-[3px] left-[3px] h-[19px] w-[19px] rounded-full bg-white transition-transform duration-300 ${
          checked ? 'translate-x-[23px]' : ''
        }`}
      />
    </button>
  )
}

export default ToggleSwitch

// Logo component matching Lumina Freire brand (larger size)
export function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/logo.png"
        alt="Lumina"
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#29183B] shadow-[2px_2px_0px_#29183B] object-cover"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-black text-xl sm:text-2xl tracking-tight ${
            light ? 'text-white' : 'text-[#29183B]'
          }`}
        >
          Lumina.
        </span>
        <span
          className={`text-xs font-bold tracking-widest uppercase ${
            light ? 'text-[#1EBF9A]' : 'text-[#1EBF9A]'
          }`}
        >
          Freire
        </span>
      </div>
    </div>
  )
}

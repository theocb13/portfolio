// Maquette de l'application CompassSport (le dépôt est privé) : reprend sa palette et ses écrans.
export default function PhoneMock() {
  const clubs = [
    { name: "Padel Club Prado", meta: "4 terrains · 1,2 km", sport: "Padel", open: true },
    { name: "Futsal Saint-Loup", meta: "6 terrains · 3,4 km", sport: "Futsal", open: true },
    { name: "Padel Euromed", meta: "8 terrains · 4,1 km", sport: "Padel", open: false },
  ];
  return (
    <div aria-hidden="true" className="mx-auto w-[260px] rounded-[2.6rem] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(18,20,23,0.6)]">
      <div className="relative overflow-hidden rounded-[2.1rem] bg-[#f7f8fa] text-[#0f172a]">
        <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-ink" />
        <div className="flex flex-col gap-3 px-4 pt-3 pb-16">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold">CompassSport</span>
            <span className="grid size-7 place-items-center rounded-full bg-[#4f46e5] text-[10px] font-bold text-white">T</span>
          </div>
          <div className="rounded-xl bg-white px-3 py-2 text-[11px] text-[#5c606b] ring-1 ring-[#e8e9ee]">Rechercher un club, un quartier…</div>
          <div className="flex gap-1.5 text-[10px] font-semibold">
            <span className="rounded-full bg-[#0f172a] px-2.5 py-1 text-white">Tous</span>
            <span className="rounded-full bg-[#4f46e5] px-2.5 py-1 text-white">Padel</span>
            <span className="rounded-full bg-[#c4f82a] px-2.5 py-1 text-[#0f172a]">Futsal</span>
            <span className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#e8e9ee]">Ouvert</span>
          </div>
          <div className="relative h-24 overflow-hidden rounded-xl bg-[#e6ebf2]">
            <svg viewBox="0 0 220 96" className="h-full w-full">
              <path d="M0 70 C40 60 70 80 110 68 S180 56 220 64 V96 H0Z" fill="#cfdcf0" />
              <path d="M10 20 H210 M60 0 V96 M150 0 V96 M0 45 C80 40 140 50 220 42" stroke="#fff" strokeWidth="5" fill="none" />
              <circle cx="72" cy="34" r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              <circle cx="140" cy="28" r="6" fill="#c4f82a" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="168" cy="52" r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              <circle cx="104" cy="50" r="5" fill="#0f172a" stroke="#fff" strokeWidth="2" />
            </svg>
          </div>
          <ul className="flex flex-col gap-2">
            {clubs.map((c) => (
              <li key={c.name} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 ring-1 ring-[#e8e9ee]">
                <span className={`grid size-8 shrink-0 place-items-center rounded-lg text-[13px] ${c.sport === "Padel" ? "bg-[#4f46e5]" : "bg-[#c4f82a]"}`}>{c.sport === "Padel" ? "🎾" : "⚽"}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold">{c.name}</span>
                  <span className="block text-[10px] text-[#5c606b]">{c.meta}</span>
                </span>
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${c.open ? "bg-[#4f46e5]/10 text-[#4338ca]" : "bg-[#e8e9ee] text-[#5c606b]"}`}>{c.open ? "Ouvert" : "Fermé"}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute inset-x-6 bottom-3 flex justify-around rounded-full bg-[#0f172a] py-2.5 text-[9px] font-semibold text-white/70">
          <span className="text-white">Clubs</span>
          <span>Carte</span>
          <span>Stats</span>
          <span>Profil</span>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const games = [
  { name: 'Mobile Legends', studio: 'Moonton', category: 'Mobile', currency: 'Diamonds', icon: 'sword', price: 19000, packs: [86, 172, 257, 344], label: 'TERLARIS' },
  { name: 'Free Fire', studio: 'Garena', category: 'Mobile', currency: 'Diamonds', icon: 'flame', price: 10000, packs: [70, 140, 355, 720], label: 'POPULER' },
  { name: 'PUBG Mobile', studio: 'Level Infinite', category: 'Mobile', currency: 'UC', icon: 'target', price: 15000, packs: [60, 120, 325, 660] },
  { name: 'Valorant', studio: 'Riot Games', category: 'PC', currency: 'VP', icon: 'valor', price: 50000, packs: [420, 700, 1375, 2400] },
  { name: 'Genshin Impact', studio: 'HoYoverse', category: 'PC', currency: 'Genesis Crystals', icon: 'spark', price: 16000, packs: [60, 330, 1090, 2240] },
  { name: 'Roblox', studio: 'Roblox Corporation', category: 'Voucher', currency: 'Robux', icon: 'cube', price: 65000, packs: [400, 800, 1700, 4500] },
]
type Game = (typeof games)[number]
type Page = 'beranda' | 'katalog' | 'detail' | 'checkout'
const pages: { id: Page; name: string }[] = [
  { id: 'beranda', name: 'Beranda' }, { id: 'katalog', name: 'Katalog' }, { id: 'detail', name: 'Detail Game' }, { id: 'checkout', name: 'Checkout' },
]
const categories = ['Semua Game', 'Mobile', 'PC', 'Voucher']
const rupiah = (value: number) => `Rp${value.toLocaleString('id-ID')}`
const packPrice = (game: Game, index: number) => game.price * [1, 2, 4, 7][index]
const card = 'rounded-2xl border border-line bg-panel'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-[#171426] hover:bg-[#ddd6fe]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent'
const inputStyle = 'min-h-12 w-full rounded-lg border border-line bg-base px-4 text-sm text-ink placeholder:text-muted'

const paths: Record<string, ReactNode> = {
  pad: <><path d="M6.7 6h10.6c2.4 0 3.7 1.6 4.2 3.8l1 4.7c.6 3-2.3 4.8-4.4 2.7l-2.3-2.3H8.2l-2.3 2.3c-2.1 2.1-5 .3-4.4-2.7l1-4.7C3 7.6 4.3 6 6.7 6Z"/><path d="M7 9v5m-2.5-2.5h5m6.5-1h.01m3 2h.01"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  bolt: <path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>,
  shield: <><path d="m12 22 4-3c3-2.2 4-5 4-8V5l-8-3-8 3v6c0 3 1 5.8 4 8l4 3Z"/><path d="m9 12 2 2 4-4"/></>,
  wallet: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  sword: <><path d="m5 19 4-4m-5 1 4 4m-4-8 8 8M8 16 19 5l1-3-4 1L5 14m10 1 4 4m-3 1 4-4M9 9 4 4l-1-2 4 1 5 5"/></>,
  flame: <path d="M12 22c-4.4 0-7-3.2-7-6.9 0-2.8 1.6-5 3.5-6.7-.1 2.1 1.2 3 2 3.2C13.6 8.6 13 5.2 12 2c4.8 3.5 7 8.4 7 13.1 0 3.7-2.6 6.9-7 6.9Zm0 0c-1.8 0-3-1.4-3-3s1.3-3.3 3-4.6c1.7 1.3 3 3 3 4.6s-1.2 3-3 3Z"/>,
  target: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/></>,
  valor: <><path d="m3 5 11 14H8L3 13V5Zm18 0v8l-3 4h-6l9-12Z"/></>,
  spark: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/><path d="M19 2v4m-2-2h4M5 18v4m-2-2h4"/></>,
  cube: <><path d="m5 2 17 5-5 15-15-5L5 2Z"/><path d="m10 8 6 2-2 6-6-2 2-6Z"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  bag: <><path d="M5 7h14l2 14H3L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
}

function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function HeroArt() {
  return <svg viewBox="0 0 560 340" className="h-full w-full" fill="none" aria-hidden="true">
    <defs>
      <pattern id="hero-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0v26" stroke="#343345" strokeWidth="1"/></pattern>
      <radialGradient id="hero-glow"><stop stopColor="#332d4b"/><stop offset="1" stopColor="#15151e" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="290" cy="175" rx="281" ry="174" fill="url(#hero-glow)"/>
    <path d="M45 26h478v289H45z" fill="url(#hero-grid)"/>
    <path d="M45 48V26h22m434 0h22v22M45 293v22h22m434 0h22v-22" stroke="#77728c"/>
    <circle cx="289" cy="172" r="123" stroke="#57516a" strokeDasharray="3 7"/>
    <circle cx="289" cy="172" r="101" stroke="#4c465e"/>
    <ellipse cx="289" cy="172" rx="172" ry="56" transform="rotate(-18 289 172)" stroke="#665b85" strokeDasharray="5 7"/>
    <path d="M289 46v252M113 172h351" stroke="#58516b" strokeDasharray="3 6"/>
    <g transform="rotate(-11 289 172)" strokeLinejoin="round">
      <path d="M218 115h141c26 0 40 19 46 43l10 42c7 29-20 45-41 26l-32-33H236l-33 33c-21 19-48 3-41-26l10-42c6-24 20-43 46-43Z" fill="#1c1a29" stroke="#b1a1e1" strokeWidth="2"/>
      <path d="M222 126h133c23 0 34 15 40 35l10 41c5 19-11 29-25 16l-34-36H232l-35 36c-14 13-30 3-25-16l10-41c6-20 17-35 40-35Z" stroke="#6e618f"/>
      <path d="M216 144h12v15h15v12h-15v15h-12v-15h-15v-12h15Z" stroke="#c8b8f3" fill="#302841"/>
      <path d="M273 152h10m12 0h10m-26 16h20" stroke="#a395c7" strokeWidth="2" strokeLinecap="round"/>
      <g stroke="#c8b8f3" fill="#302841"><circle cx="355" cy="148" r="6"/><circle cx="355" cy="182" r="6"/><circle cx="338" cy="165" r="6"/><circle cx="372" cy="165" r="6"/></g>
    </g>
    <g stroke="#b6a5e2" strokeWidth="1.4"><path d="M120 89v18m-9-9h18m327 137v22m-11-11h22m-17-165v12m-6-6h12"/><path d="m108 239 7 7-7 7-7-7 7-7Zm362-102 5 5-5 5-5-5 5-5Z"/></g>
    <g fill="#9e96b4" fontFamily="monospace" fontSize="10" letterSpacing="2"><text x="55" y="45">FIG. 01</text><text x="386" y="303">GAMEPAD / 01</text></g>
  </svg>
}

function GameTile({ game, onClick }: { game: Game; onClick: () => void }) {
  return <button onClick={onClick} className="group min-w-0 overflow-hidden rounded-xl border border-line bg-panel text-left hover:border-accent">
    <div className="relative grid h-28 place-items-center overflow-hidden border-b border-line bg-art [background-image:linear-gradient(#2d2b3a_1px,transparent_1px),linear-gradient(90deg,#2d2b3a_1px,transparent_1px)] [background-size:18px_18px]">
      <span className="grid size-16 place-items-center rounded-full border border-dashed border-[#6b617f] bg-[#222031] text-accent group-hover:bg-[#302843]"><Icon name={game.icon} size={30}/></span>
      {game.label && <span className="absolute left-2 top-2 rounded border border-[#554968] bg-[#262032] px-1.5 py-0.5 text-xs font-bold text-accent">{game.label}</span>}
    </div>
    <div className="flex items-center justify-between gap-1 px-3.5 py-3">
      <div className="min-w-0"><h3 className="text-sm font-bold text-ink">{game.name}</h3><p className="mt-0.5 text-sm text-muted">{game.studio}</p></div>
      <Icon name="chevron" size={15} className="shrink-0 text-muted"/>
    </div>
  </button>
}

function App() {
  const readPage = (): Page => pages.find(({ id }) => `#${id}` === window.location.hash)?.id ?? 'beranda'
  const [page, setPage] = useState<Page>(readPage)
  const [selected, setSelected] = useState<Game>(games[0])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [player, setPlayer] = useState('')
  const [zone, setZone] = useState('')
  const [pack, setPack] = useState(0)
  const [method, setMethod] = useState('QRIS')
  const [receipt, setReceipt] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const needsFocus = useRef(false)
  const catalog = games.filter(game => (category === categories[0] || category === game.category) && `${game.name} ${game.studio}`.toLowerCase().includes(query.trim().toLowerCase()))
  const price = packPrice(selected, pack)
  const fee = method === 'Transfer Bank' ? 2500 : 1000
  useEffect(() => {
    const listener = () => { needsFocus.current = true; setPage(readPage()) }
    window.addEventListener('hashchange', listener)
    return () => window.removeEventListener('hashchange', listener)
  }, [])
  useEffect(() => {
    if (needsFocus.current) {
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
      needsFocus.current = false
    }
  }, [page])
  function go(next: Page) {
    if (next === page) return
    needsFocus.current = true
    window.history.pushState(null, '', `#${next}`)
    setPage(next)
  }
  function openGame(game: Game) {
    if (game !== selected) { setSelected(game); setPlayer(''); setZone(''); setPack(0) }
    setReceipt('')
    go('detail')
  }
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setCategory(categories[0])
    go('katalog')
  }
  const sectionNumber = String(pages.findIndex(item => item.id === page) + 1).padStart(2, '0')
  const grid = (list: Game[]) => <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{list.map(game => <GameTile key={game.name} game={game} onClick={() => openGame(game)}/>)}</div>
  const subtitle = (text: string) => <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
  const title = (label: string) => <h1 ref={heading} tabIndex={-1} className="font-display text-3xl font-bold tracking-tight outline-none sm:text-4xl">{label}</h1>
  const headingBlock = (num: string, label: string) => <div className="mb-4 flex items-center gap-3"><span className="grid size-8 place-items-center rounded-lg border border-[#584b70] bg-[#262031] font-mono text-sm text-accent">{num}</span><h2 className="font-display text-lg font-bold">{label}</h2></div>
  return <div className="flex min-h-screen flex-col bg-base text-ink">
    <header className="border-b border-line bg-panel">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-8 lg:flex-nowrap">
        <a href="#beranda" onClick={event => { event.preventDefault(); go('beranda') }} className="flex min-h-11 shrink-0 items-center gap-3" aria-label="GameVault, beranda">
          <span className="grid size-10 place-items-center rounded-lg border border-[#625579] bg-[#292237] text-accent"><Icon name="pad" size={23}/></span>
          <span className="font-display text-xl font-bold tracking-tight">Game<span className="text-accent">Vault</span></span>
        </a>
        <nav aria-label="Navigasi halaman" className="order-3 flex w-full flex-wrap gap-x-1 sm:justify-center lg:order-none lg:w-auto">
          {pages.map((item, index) => <a key={item.id} href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined} onClick={event => { event.preventDefault(); go(item.id) }} className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md px-2 text-sm font-semibold sm:px-3 ${page === item.id ? 'bg-[#292237] text-accent' : 'text-muted hover:text-ink'}`}><span className="hidden font-mono text-xs sm:inline">{`0${index + 1}`}</span>{item.name}</a>)}
        </nav>
        <form onSubmit={search} role="search" className="flex items-center gap-1 rounded-lg border border-line bg-base pl-3 max-sm:w-full">
          <input aria-label="Cari game" placeholder="Cari game..." value={query} onChange={event => setQuery(event.target.value)} className="min-h-11 w-full min-w-0 text-sm placeholder:text-muted sm:w-24 lg:w-29"/>
          <button aria-label="Cari di katalog" className="grid size-11 shrink-0 place-items-center rounded-r-lg text-muted hover:text-accent"><Icon name="search" size={18}/></button>
        </form>
      </div>
    </header>
    <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pb-10 pt-6 sm:px-8 sm:pt-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 font-mono text-sm">
        <span className="flex items-center gap-2 text-muted"><span className="size-2 rounded-full bg-accent"/> WIREFRAME <span aria-hidden="true">/</span> <span className="text-ink">{pages.find(item => item.id === page)?.name.toUpperCase()}</span></span>
        <span className="text-muted"><span className="text-accent">{sectionNumber}</span> / 04</span>
      </div>
      {page === 'beranda' && <>
        <section className={`${card} relative isolate grid overflow-hidden lg:min-h-[340px] lg:grid-cols-2`}>
          <div className="z-10 flex flex-col items-start justify-center px-6 py-8 sm:px-10 lg:px-12">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#625579] bg-[#292237] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-accent"><Icon name="bolt" size={14}/> PLATFORM TOP UP GAME</span>
            <h1 ref={heading} tabIndex={-1} className="mt-4 font-display text-[clamp(2.55rem,5.3vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.06em] outline-none">Top Up Game<br/><span className="text-accent">Tanpa Ribet.</span></h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted sm:text-base">Isi diamond, voucher, dan mata uang game favoritmu dalam beberapa langkah.</p>
            <button onClick={() => { setQuery(''); setCategory(categories[0]); go('katalog') }} className={`${primary} mt-5`}>Jelajahi Katalog <Icon name="arrow" size={17}/></button>
          </div>
          <div className="h-[210px] min-w-0 sm:h-[260px] lg:h-auto"><HeroArt/></div>
        </section>
        <section aria-label="Keunggulan layanan" className={`${card} mt-4 grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
          {[
            ['bolt', 'Proses Instan', 'Top up langsung ke akun game'],
            ['shield', 'Transaksi Aman', 'Pembayaran terverifikasi'],
            ['wallet', 'Pembayaran Fleksibel', 'QRIS, e-wallet, dan transfer bank'],
          ].map(([icon, name, desc]) => <div key={name} className="flex items-center gap-3 p-3.5 sm:px-4 lg:px-5"><span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#514465] bg-[#262031] text-accent"><Icon name={icon} size={19}/></span><div><h2 className="text-sm font-bold">{name}</h2><p className="mt-0.5 text-sm text-muted">{desc}</p></div></div>)}
        </section>
        <section className="mt-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div><p className="mb-1 flex items-center gap-2 font-mono text-sm tracking-wide text-accent"><Icon name="flame" size={16}/> PILIHAN PEMAIN</p><h2 className="font-display text-3xl font-bold tracking-tight">Game Populer</h2><p className="mt-1 text-sm text-muted">Pilih game untuk mulai top up.</p></div>
            <button onClick={() => { setQuery(''); setCategory(categories[0]); go('katalog') }} className={secondary}>Lihat Semua <Icon name="arrow" size={16}/></button>
          </div>
          {grid(games)}
        </section>
      </>}
      {page === 'katalog' && <>
        {title('Katalog Game')}{subtitle('Temukan game favoritmu dan pilih nominal top up.')}
        <div className="my-6 flex flex-wrap gap-2" aria-label="Filter kategori">
          {categories.map(item => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? primary : secondary}>{item}</button>)}
        </div>
        <p role="status" className="mb-4 text-sm text-muted">{catalog.length} game{query.trim() && <> untuk “{query.trim()}”</>}</p>
        {catalog.length ? grid(catalog) : <div className={`${card} p-8 text-center`}><p className="mb-4 text-muted">Tidak ada game yang cocok dengan pencarian ini.</p><button className={secondary} onClick={() => { setQuery(''); setCategory(categories[0]) }}>Reset pencarian</button></div>}
      </>}
      {page === 'detail' && <>
        <button className={`${secondary} mb-5`} onClick={() => go('katalog')}><Icon name="back" size={17}/> Kembali ke katalog</button>
        {title(`Top Up ${selected.name}`)}{subtitle(`${selected.studio} · ${selected.currency}`)}
        <form className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_340px]" onSubmit={event => { event.preventDefault(); setReceipt(''); go('checkout') }}>
          <div className="grid gap-4">
            <section className={`${card} p-5`}>{headingBlock('01', 'Masukkan Data Akun')}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">ID Pemain<input className={inputStyle} required pattern={String.raw`.*\S.*`} value={player} placeholder="Contoh: 123456789" onChange={event => setPlayer(event.target.value)}/></label>
                {selected === games[0] && <label className="grid gap-2 text-sm font-semibold">Zone ID<input className={inputStyle} required inputMode="numeric" pattern="[0-9]+" value={zone} placeholder="Contoh: 1234" onChange={event => setZone(event.target.value)}/></label>}
              </div>
              <p className="mt-3 text-sm text-muted">ID pemain bisa ditemukan di profil akun game.</p>
            </section>
            <fieldset className={`${card} p-5`} aria-label="Pilih nominal">{headingBlock('02', 'Pilih Nominal')}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {selected.packs.map((amount, index) => <label key={amount} className={`relative grid min-h-20 cursor-pointer gap-1 rounded-lg border p-3 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent ${pack === index ? 'border-accent bg-[#292237]' : 'border-line bg-base'}`}>
                  <input className="sr-only" type="radio" name="nominal" checked={pack === index} onChange={() => setPack(index)}/><span className="font-bold">{amount} {selected.currency}</span><span className="text-muted">{rupiah(packPrice(selected, index))}</span>
                </label>)}
              </div>
            </fieldset>
          </div>
          <aside className={`${card} p-5`}>
            {headingBlock('03', 'Ringkasan Top Up')}
            <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-lg border border-line text-accent"><Icon name={selected.icon}/></span><div><p className="font-bold">{selected.name}</p><p className="text-sm text-muted">{selected.packs[pack]} {selected.currency}</p></div></div>
            <p className="my-4 flex justify-between gap-2 border-t border-line pt-4 text-sm"><span className="text-muted">Harga paket</span><strong>{rupiah(price)}</strong></p>
            <button className={`${primary} w-full`}>Lanjut ke Checkout <Icon name="arrow" size={17}/></button>
          </aside>
        </form>
      </>}
      {page === 'checkout' && <>
        <button className={`${secondary} mb-5`} onClick={() => go('detail')}><Icon name="back" size={17}/> Kembali ke detail game</button>
        {title('Checkout')}{subtitle('Tinjau pesanan dan pilih metode pembayaran. Ini hanya simulasi.')}
        {receipt ? <section role="status" className={`${card} mt-6 max-w-xl p-6`}>
          <span className="mb-3 grid size-11 place-items-center rounded-lg bg-[#292237] text-accent"><Icon name="check"/></span>
          <h2 className="font-display text-xl font-bold">Simulasi pesanan selesai</h2>
          <p className="mt-2 text-sm text-muted">Kode pesanan: {receipt}. Tidak ada dana yang ditagih atau top up yang dikirim.</p>
          <button className={`${primary} mt-5`} onClick={() => { setReceipt(''); go('katalog') }}>Kembali ke katalog</button>
        </section> : <form className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_340px]" onSubmit={event => { event.preventDefault(); if (player.trim() && (selected !== games[0] || /^[0-9]+$/.test(zone))) setReceipt(`GV-${Date.now().toString(36).toUpperCase()}`) }}>
          <div className="grid gap-4">
            <section className={`${card} p-5`}>{headingBlock('01', 'Detail Pesanan')}
              <p className="font-bold">{selected.name} · {selected.packs[pack]} {selected.currency}</p>
              <p className="mt-2 text-sm text-muted">ID Pemain: {player.trim() || 'Belum diisi'}{selected === games[0] && zone && ` · Zone ${zone}`}</p>
              {(!player.trim() || (selected === games[0] && !/^[0-9]+$/.test(zone))) && <button type="button" className={`${secondary} mt-4`} onClick={() => go('detail')}>Lengkapi data akun <Icon name="arrow" size={17}/></button>}
            </section>
            <fieldset className={`${card} p-5`} aria-label="Metode pembayaran">{headingBlock('02', 'Metode Pembayaran')}
              <div className="grid gap-2">
                {['QRIS', 'E-wallet', 'Transfer Bank'].map(item => <label key={item} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 text-sm font-semibold ${item === method ? 'border-accent bg-[#292237]' : 'border-line bg-base'}`}><input type="radio" name="payment" className="size-4 accent-accent" checked={item === method} onChange={() => setMethod(item)}/><Icon name="wallet" size={18}/>{item}</label>)}
              </div>
            </fieldset>
          </div>
          <aside className={`${card} p-5`}>{headingBlock('03', 'Rincian Pembayaran')}
            <dl className="grid gap-3 text-sm"><div className="flex justify-between"><dt className="text-muted">Harga paket</dt><dd>{rupiah(price)}</dd></div><div className="flex justify-between"><dt className="text-muted">Biaya layanan</dt><dd>{rupiah(fee)}</dd></div><div className="flex justify-between border-t border-line pt-3 font-bold"><dt>Total</dt><dd className="text-accent">{rupiah(price + fee)}</dd></div></dl>
            <button disabled={!player.trim() || (selected === games[0] && !/^[0-9]+$/.test(zone))} className={`${primary} mt-5 w-full disabled:cursor-not-allowed disabled:bg-[#30293c] disabled:text-muted`}><Icon name="bag" size={17}/> Buat Pesanan Simulasi</button>
          </aside>
        </form>}
      </>}
    </main>
    <footer className="border-t border-line"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-sm text-muted sm:px-8"><span className="flex items-center gap-2"><Icon name="pad" size={17}/> GameVault</span><span>Prototipe toko game · Tidak menerima pembayaran</span></div></footer>
  </div>
}

export default App

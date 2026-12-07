import { useState, useEffect } from "react";
import { ShoppingBag, User, Menu, X, ArrowLeft, Target, History } from "lucide-react";
import { CHAPTERS } from "../data/chapters";
import Footer from "./Footer";
import { AccountModal, VisitUsModal, ToastNotification } from "./SiteModals";

export default function JournalApp() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccountModal, setActiveAccountModal] = useState(false);
  const [visitUsOpen, setVisitUsOpen] = useState(false);

  // Interactive Story Carousel
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const activeChapter = CHAPTERS[activeChapterIndex];

  // Custom Toast State
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#060606] text-gray-200 font-sans selection:bg-[#cc0000] selection:text-white relative overflow-hidden">
      {/* Editorial aesthetic scanlines & subtle light glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.2)_50%)] bg-[size:100%_6px] pointer-events-none z-40 opacity-5" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#cc0000]/2 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#cc0000]/1 rounded-full blur-[160px] pointer-events-none" />

      {/* HEADER / NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 md:px-12 flex justify-between items-center ${
          scrolled
            ? "bg-black/90 backdrop-blur-md border-b border-gray-950 py-4 shadow-xl"
            : "bg-transparent"
        }`}
      >
        <div className="hidden md:flex items-center gap-8 font-sans text-xs tracking-widest uppercase">
          <a
            href="/#catalog"
            className="text-gray-300 hover:text-[#cc0000] cursor-pointer relative group transition-colors duration-300 py-1"
          >
            The Rules
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#cc0000] group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="/#catalog"
            className="text-gray-300 hover:text-[#cc0000] transition-colors duration-300 py-1 relative group"
          >
            Shop
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#cc0000] group-hover:w-full transition-all duration-300" />
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Toggle mobile menu"
          className="md:hidden text-gray-200 hover:text-[#cc0000] transition-colors duration-300 cursor-pointer p-1"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center">
          <a
            href="/"
            className="font-bebas text-3xl md:text-4xl tracking-wider text-white hover:text-gray-200 transition-colors"
          >
            TYLER DURDEN
          </a>
        </div>

        <div className="flex items-center gap-4 md:gap-6 font-sans text-xs tracking-widest uppercase">
          <a
            href="/journal"
            className="hidden md:inline text-[#cc0000] font-bold cursor-pointer transition-colors duration-300 relative py-1"
          >
            Journal
            <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#cc0000]" />
          </a>

          <button
            onClick={() => setVisitUsOpen(true)}
            className="hidden md:inline text-gray-300 hover:text-[#cc0000] cursor-pointer transition-colors duration-300 relative group py-1"
          >
            Visit Us
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#cc0000] group-hover:w-full transition-all duration-300" />
          </button>

          <button
            aria-label="User account"
            onClick={() => setActiveAccountModal(true)}
            className="text-gray-300 hover:text-[#cc0000] transition-colors duration-300 cursor-pointer p-1"
          >
            <User className="w-5 h-5" />
          </button>

          <a
            href="/#catalog"
            aria-label="Shopping cart"
            className="text-gray-300 hover:text-[#cc0000] transition-colors duration-300 cursor-pointer relative p-1"
          >
            <ShoppingBag className="w-5 h-5" />
          </a>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 bg-black/85 backdrop-blur-md z-50 transition-opacity duration-300 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`absolute top-0 left-0 w-[80%] max-w-xs h-full bg-[#0d0d0d] p-8 border-r border-gray-800 transition-transform duration-300 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-12">
            <span className="font-bebas text-2xl tracking-wider text-white">MENU</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-400 hover:text-white cursor-pointer"
              aria-label="Close mobile menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6 font-bebas text-3xl tracking-widest text-gray-300">
            <a
              href="/#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#cc0000] transition-colors duration-300"
            >
              THE RULES
            </a>
            <a
              href="/#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#cc0000] transition-colors duration-300"
            >
              SHOP
            </a>
            <a
              href="/journal"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#cc0000] transition-colors duration-300 text-[#cc0000]"
            >
              JOURNAL
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setVisitUsOpen(true);
              }}
              className="text-left hover:text-[#cc0000] transition-colors duration-300 cursor-pointer"
            >
              VISIT US
            </button>
          </div>

          <div className="absolute bottom-12 left-8 right-8 border-t border-gray-800 pt-6">
            <p className="font-serif text-sm italic text-gray-500">
              "We are defined by our actions, not our possessions."
            </p>
          </div>
        </div>
      </div>

      {/* JOURNAL HERO HEADER */}
      <header className="relative pt-44 pb-20 px-6 md:px-12 bg-gradient-to-b from-[#0a0a0a] to-[#060606] border-b border-gray-950 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.001)_1px,transparent_1px)] bg-[size:100%_40px] pointer-events-none opacity-30" />

        <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-[10px] tracking-widest uppercase text-gray-500 hover:text-[#cc0000] mb-8 group transition-colors duration-300 font-bold border border-gray-950 bg-black/40 px-4 py-2 rounded-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            KEMBALI KE KATALOG
          </a>

          <span className="font-sans text-[10px] tracking-[0.4em] text-[#cc0000] uppercase font-bold bg-[#cc0000]/5 border border-[#cc0000]/10 px-4 py-1.5 rounded-sm mb-6">
            THE CHRONICLES / CATATAN HISTORIS
          </span>

          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl text-white tracking-[0.05em] uppercase leading-none drop-shadow-2xl">
            FILOSOFI & ASAL MULA
          </h1>

          <p className="font-serif text-sm sm:text-base md:text-lg italic text-gray-400 max-w-2xl mt-6 leading-relaxed">
            "Kami tidak sekadar membuat pakaian. Kami menceritakan kisah pembongkaran
            kemapanan palsu, pemurnian karakter melalui Paper Street Soap Company, dan
            penciptaan seragam bagi jiwa-jiwa pemberontak."
          </p>

          <div className="w-16 h-[1.5px] bg-[#cc0000] mt-8 shadow-[0_0_8px_#cc0000]" />
        </div>
      </header>

      {/* MAIN CINEMATIC WORKPLACE */}
      <main className="max-w-7xl mx-auto py-20 px-6 md:px-12 space-y-28 relative z-10">
        {/* 1. INTERACTIVE STORY LOOKBOOK TIMELINE */}
        <section className="space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold block">
              INTERACTIVE STORYBOARD
            </span>
            <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-widest uppercase">
              JELAJAHI SEJARAH REVOLUSI KAMI
            </h2>
            <p className="font-serif text-xs text-gray-500 italic leading-relaxed">
              Klik setiap bab di bawah untuk membaca narasi lengkap tentang asal-mula,
              filosofi sabun, dan tujuan utama brand kami.
            </p>
          </div>

          {/* Chapters Horizontal Tab Navigation */}
          <div className="border-b border-gray-950 pb-2 flex overflow-x-auto gap-4 md:gap-6 justify-start md:justify-center scrollbar-none snap-x">
            {CHAPTERS.map((chap, idx) => {
              const isActive = activeChapterIndex === idx;
              return (
                <button
                  key={chap.num}
                  onClick={() => {
                    setActiveChapterIndex(idx);
                    showToast(`Membuka Bab: ${chap.title}`);
                  }}
                  className={`py-3 px-5 border-b-2 text-left cursor-pointer flex-shrink-0 snap-start transition-all duration-300 ${
                    isActive
                      ? "border-[#cc0000] text-white bg-red-950/5"
                      : "border-transparent text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <span
                    className={`font-mono text-[9px] font-bold block ${
                      isActive ? "text-[#cc0000]" : "text-gray-600"
                    }`}
                  >
                    BAB {chap.num}
                  </span>
                  <span className="font-bebas text-base sm:text-lg tracking-wider uppercase block mt-1">
                    {chap.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Chapter Detail Box */}
          <div className="bg-[#090909] border border-gray-950 rounded-lg p-6 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-500 min-h-[480px] flex flex-col justify-between group">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(204,0,0,0.02),transparent)] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#cc0000] uppercase font-bold block">
                  {activeChapter.tagline} // {activeChapter.date}
                </span>

                <h3 className="font-bebas text-4xl sm:text-5xl text-white tracking-widest uppercase leading-tight">
                  {activeChapter.title}
                </h3>

                <p className="font-serif text-sm sm:text-base italic text-gray-300 pl-4 border-l-2 border-[#cc0000] py-1 bg-red-950/5 leading-relaxed">
                  {activeChapter.quote}
                </p>

                <div className="font-serif text-sm sm:text-base leading-relaxed text-gray-400 space-y-4 pt-2">
                  <p className="font-bold text-gray-300">{activeChapter.intro}</p>
                  <p className="whitespace-pre-line text-gray-400">
                    {activeChapter.content}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] bg-zinc-950 border border-gray-900 p-2 overflow-hidden rounded shadow-xl">
                <div className="relative w-full h-full overflow-hidden rounded-sm">
                  <img
                    src={activeChapter.image}
                    alt={activeChapter.title}
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-4 left-4 font-mono text-[9px] text-white tracking-widest uppercase bg-black/60 border border-gray-800 px-3 py-1">
                    HISTORIS BAB {activeChapter.num}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-950 pt-5 mt-8 flex justify-between items-center font-mono text-[9px] text-gray-600">
              <span>PROJECT MAYHEM NARRATIVE ARCHIVES</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#cc0000] animate-pulse" />
                DOKUMEN AKTIF
              </span>
            </div>
          </div>
        </section>

        {/* 2. CORE NARRATIVE COLUMNS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6 bg-gradient-to-b from-[#090909] to-transparent p-6 sm:p-10 border border-gray-950 rounded-sm">
            <div className="flex items-center gap-3">
              <History className="w-6 h-6 text-[#cc0000]" />
              <span className="font-mono text-xs tracking-widest text-[#cc0000] uppercase font-bold">
                SEJARAH KAMI
              </span>
            </div>

            <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-widest uppercase border-b border-gray-950 pb-3">
              ASAL MULA BRAND & SEJARAH
            </h3>

            <div className="font-serif text-sm sm:text-base leading-relaxed text-gray-400 space-y-5">
              <p>
                Sebelum menjadi simbol perlawanan global, brand{" "}
                <strong className="text-gray-200">Tyler Durden</strong> dimulai di tempat
                paling tersembunyi—sebuah basement gelap berlantai semen dingin di
                Wilmington, Delaware. Didirikan oleh dua individu yang muak dengan
                standarisasi sosial, gerakan ini dimulai dari Paper Street Soap Company.
              </p>
              <p>
                Kisah kami tidak diawali di studio desain kelas atas Paris atau Milan.
                Sejarah kami ditulis dengan keringat, api rebusan lemak sabun, kepulan uap
                kimia, dan tekad bulat untuk merubuhkan keseragaman. Menghasilkan sabun
                batangan pink berkualitas tinggi dari sisa kemewahan para elite adalah
                bentuk ironi puitis yang mendefinisikan jati diri kami.
              </p>
              <p>
                Ketika sabun-sabun kami mulai diminati di department store mewah, kami
                menyadari bahwa orang-orang tidak sekadar membeli sabun murni pembersih
                kotoran. Mereka membeli{" "}
                <strong className="text-gray-200">simbol pembersihan diri</strong> dari
                kekosongan jiwa konsumeris. Kami berevolusi dari manufaktur sabun bawah
                tanah menjadi penyedia pakaian taktis untuk melengkapi pemberontakan fisik
                sehari-hari.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 bg-gradient-to-b from-[#090909] to-transparent p-6 sm:p-10 border border-gray-950 rounded-sm">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-[#cc0000]" />
              <span className="font-mono text-xs tracking-widest text-[#cc0000] uppercase font-bold">
                TUJUAN UTAMA
              </span>
            </div>

            <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-widest uppercase border-b border-gray-950 pb-3">
              MISI & FILOSOFI REVOLUSIONER
            </h3>

            <div className="font-serif text-sm sm:text-base leading-relaxed text-gray-400 space-y-5">
              <p>
                Tujuan utama Tyler Durden sangat sederhana namun absolut:{" "}
                <strong className="text-gray-200">
                  mengembalikan kedaulatan manusia atas kebebasannya sendiri
                </strong>
                . Kami ingin memecahkan kaca tebal kenyamanan artifisial yang membius
                potensi sejati Anda.
              </p>
              <p>
                Dalam dunia di mana orang-orang didefinisikan oleh merek mobil yang mereka
                kendarai, besarnya saldo bank, atau furnitur katalog mewah di apartemen
                mereka, kami hadir untuk membakar semua batasan palsu tersebut. Garment
                kami dirancang bukan untuk kepatuhan, melainkan untuk pemberontakan visual.
              </p>
              <p>
                Setiap potongan kain dari koleksi kami dirancang untuk tahan lama, tangguh
                menembus gesekan beton, dan fungsional. Kami ingin pakaian Anda bertindak
                sebagai <strong className="text-gray-200">armor pelindung jiwa</strong>
                —mengingatkan Anda setiap hari bahwa Anda bukanlah isi dompet Anda, Anda
                bukan pekerjaan kantor Anda, Anda adalah manusia merdeka yang berkuasa atas
                takdir Anda sendiri.
              </p>
            </div>
          </div>
        </section>

        {/* 3. EDITORIAL HIGHLIGHT PANEL */}
        <section className="bg-[#090909] border border-gray-950 rounded-lg p-8 md:p-16 relative overflow-hidden text-center shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-[1.5px] bg-[#cc0000] shadow-[0_0_8px_#cc0000]" />

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <span className="font-mono text-xs text-[#cc0000] tracking-widest uppercase font-bold block animate-pulse">
              ★ MANIFESTO PRIBADI TYLER ★
            </span>

            <h3 className="font-bebas text-4xl sm:text-5xl text-white tracking-widest uppercase">
              "Pemberontakan Adalah Satu-Satunya Jalan Menuju Kebebasan Sejati."
            </h3>

            <p className="font-serif text-sm sm:text-base leading-relaxed text-gray-400 italic">
              "Pekerjaan yang kita benci untuk membeli barang-barang yang tidak kita
              butuhkan hanya untuk membuat orang lain terkesan. Hancurkan siklusnya.
              Lepaskan khakis Anda. Gunakan seragam Paper Street dan mulailah hidup dengan
              intensitas penuh."
            </p>

            <div className="pt-6">
              <a
                href="/#catalog"
                className="inline-block px-10 py-4 bg-[#cc0000] hover:bg-red-700 text-white font-sans text-xs tracking-widest uppercase font-bold transition-all duration-300 shadow-lg hover:shadow-[#cc0000]/10 border border-red-900 rounded-sm"
              >
                AMBIL SERAGAM ANDA
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer onShowToast={showToast} />
      <AccountModal
        open={activeAccountModal}
        onClose={() => setActiveAccountModal(false)}
      />
      <VisitUsModal open={visitUsOpen} onClose={() => setVisitUsOpen(false)} />
      <ToastNotification show={toast.show} message={toast.message} />
    </div>
  );
}

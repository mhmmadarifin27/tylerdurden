"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  ArrowLeft, 
  BookOpen, 
  Sparkles, 
  Target, 
  History, 
  Compass,
  MapPin,
  Clock,
  Phone
} from "lucide-react";

interface Chapter {
  num: string;
  tagline: string;
  title: string;
  date: string;
  image: string;
  quote: string;
  intro: string;
  content: string;
}

const CHAPTERS: Chapter[] = [
  {
    num: "01",
    tagline: "SEJARAH / THE GENESIS",
    title: "Pertemuan di Pesawat & Insomnia",
    date: "Summer 1999",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800",
    quote: `"Ketika Anda mengidap insomnia, tidak ada hal yang benar-benar nyata. Segalanya hanyalah salinan dari salinan dari salinan."`,
    intro: "Semua ini berawal dari rasa jenuh yang mendalam terhadap ilusi kenyamanan dunia modern. Sebuah sangkar emas bernama konsumerisme.",
    content: "Brand Tyler Durden lahir dari sebuah aksi pemberontakan radikal terhadap mati rasanya kehidupan modern. Narator kami, seorang pekerja kantoran yang terjebak dalam siklus rutinitas tanpa akhir dan terobsesi dengan katalog furnitur mewah, bertemu dengan seorang penjual sabun eksentrik bernama Tyler Durden di sebuah penerbangan malam. Tyler adalah antitesis dari semua penjara materialistik tersebut: ia bebas, berani, dan hidup tanpa kepalsuan. Pertemuan singkat itu memicu keruntuhan total dari kehidupan lama yang artifisial, melahirkan sebuah filosofi baru tentang arti kebebasan sejati."
  },
  {
    num: "02",
    tagline: "ASAL MULA / THE CRUCIBLE",
    title: "512 Paper Street Soap Company",
    date: "Autumn 1999",
    image: "https://images.unsplash.com/photo-1510563800743-aed2364902cb?q=80&w=800",
    quote: `"Hanya setelah kita kehilangan segalanya, kita bebas melakukan apa saja."`,
    intro: "Sebuah rumah tua berlantai tiga yang lapuk di kawasan industri Delaware. Tempat di mana revolusi disintesis.",
    content: "Kami memulai perjalanan ini dari sebuah rumah terpencil di 512 Paper Street. Di sana, di tengah tumpukan tong berkarat dan tanaman liar, Paper Street Soap Company didirikan. Di sinilah kami merebus lemak premium dan mencampurnya dengan natrium hidroksida (alkali) untuk memproduksi sabun batangan pink berkualitas tinggi. Kami mengambil limbah dari kehidupan mewah kelas atas dan mengubahnya menjadi simbol pembersihan diri yang murni. Alamat ini bukan sekadar pabrik sabun; ini adalah episentrum lahirnya komunitas yang menolak kenyamanan palsu demi meraih kebebasan absolut."
  },
  {
    num: "03",
    tagline: "FILOSOFI / THE FORMULA",
    title: "Saponifikasi Jiwa & Karakter",
    date: "Winter 1999",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800",
    quote: `"Sabun para pahlawan. Sabun revolusi. Keberanian, kemurnian, dan aksi nyata."`,
    intro: "Saponifikasi adalah proses kimia yang memurnikan lemak kasar menjadi sabun pembersih berkualitas.",
    content: "Bagi kami, saponifikasi bukan sekadar reaksi kimia antara lemak dan lye. Saponification adalah representasi dari pembersihan spiritual masyarakat modern. Ini adalah proses pengikisan lapisan-lapisan kepalsuan—iklan televisi yang membodohi, cicilan kartu kredit yang memperbudak, dan seragam kantor yang membelenggu. Melalui sabun murni kami, kami mengembalikan manusia pada esensi aslinya: bertahan hidup dengan kekuatan fisik, keberanian, dan kejujuran tanpa kompromi."
  },
  {
    num: "04",
    tagline: "TUJUAN / THE UNIFORM",
    title: "Fashion sebagai Armor Pemberontakan",
    date: "Present Day",
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800",
    quote: `"Anda bukan pekerjaan Anda. Anda bukan pakaian mewah Anda. Anda adalah diri Anda sendiri."`,
    intro: "Koleksi pakaian kami adalah perpanjangan fisik dari filosofi Paper Street. Seragam bagi mereka yang terbangun.",
    content: "Kami tidak merancang pakaian agar Anda terlihat serasi di ruang rapat korporat. Setiap jaket kulit vintage yang tertekan, kaos berstruktur kasar, jersey taktis, dan celana kargo dalam koleksi Tyler Durden dirancang untuk aksi nyata, ketahanan di bawah hujan beton, dan pergerakan bebas. Pakaian kami melewati proses distressed manual dengan tangan untuk memberikan sejarah gesekan yang nyata. Ini bukan sekadar fashion; ini adalah seragam perlawanan bagi jiwa-jiwa merdeka yang menolak untuk dibeli, dijual, atau dikatalogkan."
  }
];

export default function Journal() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [activeAccountModal, setActiveAccountModal] = useState(false);
  const [visitUsOpen, setVisitUsOpen] = useState(false);
  
  // Interactive Story Carousel
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const activeChapter = CHAPTERS[activeChapterIndex];

  // Custom Toast State
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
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

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 6000);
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
          scrolled ? "bg-black/90 backdrop-blur-md border-b border-gray-950 py-4 shadow-xl" : "bg-transparent"
        }`}
      >
        {/* Left Side Links */}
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

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Toggle mobile menu"
          className="md:hidden text-gray-200 hover:text-[#cc0000] transition-colors duration-300 cursor-pointer p-1"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center">
          <a href="/" className="font-bebas text-3xl md:text-4xl tracking-wider text-white hover:text-gray-200 transition-colors">
            TYLER DURDEN
          </a>
        </div>

        {/* Right Side Icons / Links */}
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
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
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
              className="text-left hover:text-[#cc0000] transition-colors duration-300"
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
        {/* Distress grid lines */}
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
            "Kami tidak sekadar membuat pakaian. Kami menceritakan kisah pembongkaran kemapanan palsu, pemurnian karakter melalui Paper Street Soap Company, dan penciptaan seragam bagi jiwa-jiwa pemberontak."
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
              Klik setiap bab di bawah untuk membaca narasi lengkap tentang asal-mula, filosofi sabun, dan tujuan utama brand kami.
            </p>
          </div>

          {/* Chapters Horizontal Tab Navigation (Scrollable on mobile) */}
          <div className="border-b border-gray-950 pb-2 flex overflow-x-auto gap-4 md:gap-6 justify-start md:justify-center scrollbar-none snap-x">
            {CHAPTERS.map((chap, idx) => {
              const isActive = activeChapterIndex === idx;
              return (
                <button
                  key={idx}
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
                  <span className={`font-mono text-[9px] font-bold block ${isActive ? "text-[#cc0000]" : "text-gray-600"}`}>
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
              
              {/* Left Column: Narrative Details */}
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
                  <p className="font-bold text-gray-300">
                    {activeChapter.intro}
                  </p>
                  <p className="whitespace-pre-line text-gray-400">
                    {activeChapter.content}
                  </p>
                </div>
              </div>

              {/* Right Column: Visual Image frame */}
              <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] bg-zinc-950 border border-gray-900 p-2 overflow-hidden rounded shadow-xl">
                <div className="relative w-full h-full overflow-hidden rounded-sm">
                  <Image
                    src={activeChapter.image}
                    alt={activeChapter.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-80 group-hover:opacity-100"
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

        {/* 2. CORE NARRATIVE COLUMNS: ASAL MULA & SEJARAH (COMPLEX COPYWRITING) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Asal Mula (History) */}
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
                Sebelum menjadi simbol perlawanan global, brand **Tyler Durden** dimulai di tempat paling tersembunyi—sebuah basement gelap berlantai semen dingin di Wilmington, Delaware. Didirikan oleh dua individu yang muak dengan standarisasi sosial, gerakan ini dimulai dari Paper Street Soap Company.
              </p>
              <p>
                Kisah kami tidak diawali di studio desain kelas atas Paris atau Milan. Sejarah kami ditulis dengan keringat, api rebusan lemak sabun, kepulan uap kimia, dan tekad bulat untuk merubuhkan keseragaman. Menghasilkan sabun batangan pink berkualitas tinggi dari sisa kemewahan para elite adalah bentuk ironi puitis yang mendefinisikan jati diri kami.
              </p>
              <p>
                Ketika sabun-sabun kami mulai diminati di department store mewah, kami menyadari bahwa orang-orang tidak sekadar membeli sabun murni pembersih kotoran. Mereka membeli **simbol pembersihan diri** dari kekosongan jiwa konsumeris. Kami berevolusi dari manufaktur sabun bawah tanah menjadi penyedia pakaian taktis untuk melengkapi pemberontakan fisik sehari-hari.
              </p>
            </div>
          </div>

          {/* Right Column: Tujuan Utama (Goals & Vision) */}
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
                Tujuan utama Tyler Durden sangat sederhana namun absolut: **mengembalikan kedaulatan manusia atas kebebasannya sendiri**. Kami ingin memecahkan kaca tebal kenyamanan artifisial yang membius potensi sejati Anda.
              </p>
              <p>
                Dalam dunia di mana orang-orang didefinisikan oleh merek mobil yang mereka kendarai, besarnya saldo bank, atau furnitur katalog mewah di apartemen mereka, kami hadir untuk membakar semua batasan palsu tersebut. Garment kami dirancang bukan untuk kepatuhan, melainkan untuk pemberontakan visual.
              </p>
              <p>
                Setiap potongan kain dari koleksi kami dirancang untuk tahan lama, tangguh menembus gesekan beton, dan fungsional. Kami ingin pakaian Anda bertindak sebagai **armor pelindung jiwa**—mengingatkan Anda setiap hari bahwa Anda bukanlah isi dompet Anda, Anda bukan pekerjaan kantor Anda, Anda adalah manusia merdeka yang berkuasa atas takdir Anda sendiri.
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
              "Pekerjaan yang kita benci untuk membeli barang-barang yang tidak kita butuhkan hanya untuk membuat orang lain terkesan. Hancurkan siklusnya. Lepaskan khakis Anda. Gunakan seragam Paper Street dan mulailah hidup dengan intensitas penuh."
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

      {/* FOOTER */}
      <footer className="bg-[#050505] border-t border-red-950/40 py-24 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle grid pattern overlay for industrial look */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-[#cc0000]/2 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12">

            {/* Column 1: Massive raw branding */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <a href="#" className="font-bebas text-5xl tracking-widest text-[#cc0000] hover:text-white transition-colors duration-500 block relative group w-fit">
                  TYLER DURDEN
                  <span className="absolute -bottom-1 left-0 w-12 h-[2px] bg-[#cc0000] group-hover:w-full transition-all duration-500" />
                </a>
                <p className="font-serif text-sm italic text-gray-500 leading-relaxed max-w-sm mt-6">
                  "You're not your job. You're not how much money you have in the bank. You're not the car you drive. You're not the contents of your wallet."
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <div className="px-3 py-1 border border-gray-900 text-gray-600 font-mono text-[9px] uppercase tracking-widest rounded-sm bg-[#080808]">
                    Compound: Wilmington, DE
                  </div>
                  <div className="px-3 py-1 border border-gray-900 text-gray-600 font-mono text-[9px] uppercase tracking-widest rounded-sm bg-[#080808]">
                    Establishment: 1999
                  </div>
                </div>
              </div>
              <p className="font-sans text-[8px] tracking-[0.3em] text-gray-700 uppercase pt-8">
                © PROJECT MAYHEM. CLEANSE THE ARCHITECTURE.
              </p>
            </div>

            {/* Column 2: Navigation Links with sleek transitions */}
            <div className="lg:col-span-2 space-y-6">
              <h4 className="font-bebas text-xl text-white tracking-widest relative pb-2 border-b border-gray-900">
                SUPPORT DIRECTIVE
              </h4>
              <ul className="space-y-3.5 font-sans text-[10px] uppercase tracking-widest">
                <li>
                  <button
                    onClick={() => showToast("Care instructions: Wash cold, hang dry, embrace wear.")}
                    className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                    Customer Care
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => showToast("Standard dispatch within 48 hours via unmarked containers.")}
                    className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                    Shipping Ops
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => showToast("Returns processed without questions inside 30 days.")}
                    className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                    Reclamation
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal Warnings */}
            <div className="lg:col-span-2 space-y-6">
              <h4 className="font-bebas text-xl text-white tracking-widest relative pb-2 border-b border-gray-900">
                DISCLAIMER
              </h4>
              <ul className="space-y-3.5 font-sans text-[10px] uppercase tracking-widest">
                <li>
                  <a href="/journal" className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group block">
                    <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                    The Archives
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => showToast("By accessing, you agree you are not a corporate executive.")}
                    className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                    Mayhem Terms
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => showToast("No tracking cookies. We don't care who you are.")}
                    className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                    Zero Footprint
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter in terminal format */}
            <div className="lg:col-span-3 space-y-6">
              <h4 className="font-bebas text-xl text-white tracking-widest relative pb-2 border-b border-gray-900">
                SUBSCRIBE TO ALERTS
              </h4>
              <p className="font-serif text-xs text-gray-500 leading-relaxed italic">
                Get stenciled alerts on soap boiling batches and night operations directly.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col gap-2">
                <div className="relative border border-gray-900 focus-within:border-[#cc0000]/60 transition-all duration-500 rounded bg-[#090909] px-3.5 py-1 flex items-center shadow-inner group">
                  <span className="font-mono text-xs text-[#cc0000]/60 mr-2 select-none font-bold group-focus-within:text-[#cc0000]">$</span>
                  <input
                    type="email"
                    required
                    placeholder="ENTER_EMAIL..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-transparent border-none text-white focus:outline-none placeholder-gray-700 font-mono text-xs py-2 uppercase tracking-widest"
                  />
                  <button
                    type="submit"
                    className="text-xs uppercase tracking-widest text-[#cc0000] hover:text-white font-bebas transition-colors duration-300 cursor-pointer font-semibold ml-2"
                  >
                    DISPATCH
                  </button>
                </div>
              </form>

              {newsletterSubscribed && (
                <div className="p-4 bg-red-950/20 border border-red-900/40 rounded text-gray-300 text-xs mt-3 animate-pulse">
                  <p className="font-mono text-[#cc0000] font-bold block mb-1">WARNING: REGISTRATION ACTIVE</p>
                  <p className="font-serif text-[11px] text-gray-400 leading-relaxed italic">
                    First rule of membership: You do not talk about Project Mayhem. Stand by for nocturnal directives.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </footer>

      {/* EASTER EGG: ACCOUNT MODAL */}
      {activeAccountModal && (
        <div
          onClick={() => setActiveAccountModal(false)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-[#0c0c0c] border border-gray-800 p-8 relative rounded shadow-2xl flex flex-col items-center text-center"
          >
            <button
              onClick={() => setActiveAccountModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Red star emblem */}
            <div className="w-16 h-16 rounded-full bg-red-950/40 border border-[#cc0000] flex items-center justify-center text-[#cc0000] mb-6 font-bebas text-3xl font-bold animate-pulse">
              ★
            </div>

            <span className="font-sans text-[9px] tracking-widest text-red-500 uppercase font-bold">
              PROJECT MAYHEM INDUCTION
            </span>
            <h3 className="font-bebas text-3xl text-white mt-1">SPACE MONKEY ID</h3>
            
            <div className="w-full bg-[#080808] border border-gray-900 rounded p-4 my-6 space-y-2 text-left font-serif text-xs text-gray-400">
              <div className="flex justify-between">
                <span>MEMBER STATUS:</span>
                <span className="text-green-500 font-semibold uppercase">ACTIVE</span>
              </div>
              <div className="flex justify-between">
                <span>DESIGNATION:</span>
                <span className="text-white font-semibold uppercase">SPACE MONKEY</span>
              </div>
              <div className="flex justify-between">
                <span>SERIAL CODE:</span>
                <span className="text-white font-mono font-semibold">PM-990-1999</span>
              </div>
              <div className="flex justify-between">
                <span>IDENTITY STATEMENT:</span>
                <span className="text-white font-semibold uppercase">"IN DEATH, WE HAVE A NAME."</span>
              </div>
            </div>

            <p className="font-serif italic text-xs text-gray-500 leading-relaxed max-w-[280px]">
              "First rule of membership: You do not ask questions. Second rule: You do not question Tyler."
            </p>
          </div>
        </div>
      )}

      {/* EASTER EGG: VISIT US MODAL */}
      {visitUsOpen && (
        <div
          onClick={() => setVisitUsOpen(false)}
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0c0c0c] border border-gray-900 p-8 md:p-10 relative rounded shadow-2xl space-y-6"
          >
            <button
              onClick={() => setVisitUsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pb-4 border-b border-gray-900">
              <h3 className="font-bebas text-4xl text-white tracking-widest">VISIT THE COMPOUND</h3>
              <p className="font-serif text-xs italic text-[#cc0000] uppercase mt-2">Paper Street Soap headquarters</p>
            </div>

            <div className="space-y-4 font-serif text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <span className="text-[#cc0000] font-bold mt-1">📍</span>
                <div>
                  <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Address</span>
                  <p className="text-white text-base mt-1">512 Paper Street, Wilmington, Delaware</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <span className="text-[#cc0000] font-bold mt-1">🕒</span>
                  <div>
                    <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Opening Hours</span>
                    <p className="text-white mt-1">10:00 PM – 4:00 AM</p>
                    <p className="text-xs text-gray-500 uppercase mt-0.5">Strictly Nocturnal Operation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#cc0000] font-bold mt-1">📞</span>
                  <div>
                    <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Inquiries</span>
                    <p className="text-white mt-1">0858-1039-0120</p>
                    <p className="text-xs text-[#cc0000] uppercase mt-0.5">WhatsApp Only</p>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-red-950/30 border border-red-900/40 text-xs text-red-500 italic mt-2">
                Notice: Trespassers will be admitted, given a shovel, and told to dig. No sales solicitations accepted.
              </div>
            </div>

            <div className="text-center pt-4">
              <button
                onClick={() => setVisitUsOpen(false)}
                className="px-6 py-2.5 bg-white text-black font-sans text-xs tracking-wider uppercase font-semibold hover:bg-[#cc0000] hover:text-white transition-colors duration-300"
              >
                CLOSE DISPATCH
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST SYSTEM */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0c0c0c] border border-gray-800 text-white py-3.5 px-5 shadow-2xl flex items-center gap-3 animate-slideIn">
          <div className="w-1.5 h-6 bg-[#cc0000]" />
          <p className="font-sans text-xs tracking-widest uppercase font-medium">{toast.message}</p>
        </div>
      )}

    </div>
  );
}

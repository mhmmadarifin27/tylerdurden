"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  ArrowLeft,
  Mail,
  ChevronDown
} from "lucide-react";

export default function Journal() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [activeAccountModal, setActiveAccountModal] = useState(false);
  const [visitUsOpen, setVisitUsOpen] = useState(false);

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
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 font-sans selection:bg-[#cc0000] selection:text-white">
      
      {/* HEADER / NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 md:px-12 flex justify-between items-center ${
          scrolled ? "nav-scroll shadow-lg py-4" : "bg-transparent"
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
            className="hidden md:inline text-[#cc0000] font-semibold cursor-pointer transition-colors duration-300 relative py-1"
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

      {/* JOURNAL HEADER */}
      <header className="relative pt-44 pb-20 px-6 md:px-12 bg-gradient-to-b from-[#0e0e0e] to-[#0a0a0a] border-b border-gray-900 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-gray-500 hover:text-white mb-6 group transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Return to Mayhem
          </a>
          <h1 className="font-bebas text-5xl sm:text-7xl text-white tracking-widest uppercase mb-4">
            THE CHRONICLES
          </h1>
          <p className="font-serif text-lg italic text-[#cc0000] uppercase tracking-wider">
            First Rule: You do not talk about the project.
          </p>
          <div className="w-16 h-[2px] bg-[#cc0000] mt-6" />
        </div>
      </header>

      {/* JOURNAL CONTENT */}
      <main className="max-w-4xl mx-auto py-20 px-6 md:px-12 space-y-16">
        
        {/* Section 1: The Soap Salesman */}
        <section className="space-y-6">
          <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold">
            Chapter I / The Soap Salesman
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white pb-2 border-b border-gray-900">
            Soap, Lye, and Pure Rebellion
          </h2>
          <div className="font-serif text-base leading-relaxed text-gray-400 space-y-4">
            <p>
              It started on a flight. A chance meeting between a sleep-deprived corporate drone suffering from terminal insomnia and a soap salesman with an absolute, infectious contempt for the materialist cage of modern life.
            </p>
            <p>
              Tyler Durden didn’t sell comfort; he sold chemical purity. He took the fat of land-owning, rich executives, boiled it down with sodium hydroxide, and shaped it into premium pink bars of soap. He sold their own waste back to them at department stores for twenty dollars a bar. It was the perfect feedback loop of capitalist absurdity.
            </p>
            <p className="italic text-gray-300 pl-4 border-l-2 border-[#cc0000]">
              "The soap of heroes. The soap of revolutions. It is lye, fat, and clean intent."
            </p>
          </div>
        </section>

        {/* Section 2: The Paper Street House */}
        <section className="space-y-6">
          <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold">
            Chapter II / Paper Street
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white pb-2 border-b border-gray-900">
            512 Paper Street
          </h2>
          <div className="font-serif text-base leading-relaxed text-gray-400 space-y-4">
            <p>
              An old, rotting three-story house in the industrial wasteland of Delaware, surrounded by rusted oil drums and overgrown weeds. No phone, no television, rain dripping through the ceilings, and a basement filled with the sound of boiling cauldrons and raw physical friction.
            </p>
            <p>
              This is where Paper Street Soap Company was born, and where Project Mayhem took root. Men came from all over the country. They stood on the porch in the rain for three days without food or sleep, proving their absolute determination. Once inside, they ceased to have names. They wore black, slept in triple-tiered bunks, and worked tirelessly.
            </p>
          </div>
        </section>

        {/* Section 3: The Manifesto */}
        <section className="space-y-6">
          <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold">
            Chapter III / The Uniform
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white pb-2 border-b border-gray-900">
            Fashioning the Mayhem
          </h2>
          <div className="font-serif text-base leading-relaxed text-gray-400 space-y-4">
            <p>
              Our garments are not meant to make you look rich. They are a rejection of your khakis, your designer suits, your Swedish catalog furniture. They are built for movement, built with vintage textures, distressed by hand, and meant to endure the wet concrete of basements and the night raids of cities.
            </p>
            <p>
              Every jacket, boot, and tee has a history of friction. Wear it like a uniform. Wear it like a statement of absolute freedom.
            </p>
          </div>
        </section>

        {/* Call to action */}
        <section className="text-center pt-10 border-t border-gray-900">
          <h3 className="font-bebas text-3xl text-white mb-4">YOU ARE READY</h3>
          <a
            href="/#catalog"
            className="inline-block px-8 py-3.5 bg-[#cc0000] hover:bg-red-700 text-white font-sans text-xs tracking-widest uppercase font-semibold transition-colors duration-300"
          >
            ORDER YOUR UNIFORM
          </a>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#070707] border-t border-gray-900 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            
            {/* Column 1: Logo & Copy */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <a href="#" className="font-bebas text-4xl text-[#cc0000] tracking-wider uppercase hover:text-red-500 transition-colors">
                  TYLER DURDEN
                </a>
                <p className="font-sans text-[10px] tracking-widest text-gray-600 uppercase mt-4">
                  First Rule: You do not talk about it.
                </p>
              </div>
              <p className="font-sans text-[9px] tracking-widest text-gray-600 uppercase mt-12 md:mt-8">
                © PROJECT MAYHEM. ALL RIGHTS RESERVED.
              </p>
            </div>

            {/* Column 2: Support */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-serif text-lg text-white">SUPPORT</h4>
              <ul className="space-y-2 font-sans text-xs uppercase tracking-widest text-gray-500">
                <li>
                  <a href="/" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left">
                    Customer Care
                  </a>
                </li>
                <li>
                  <a href="/" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left">
                    Shipping
                  </a>
                </li>
                <li>
                  <a href="/" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left">
                    Returns
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-serif text-lg text-white">LEGAL</h4>
              <ul className="space-y-2 font-sans text-xs uppercase tracking-widest text-gray-500">
                <li>
                  <a href="/journal" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="/" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Join Us */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="font-serif text-lg text-white">JOIN US</h4>
              <p className="font-sans text-[11px] leading-relaxed text-gray-500 uppercase tracking-wider">
                Receive dispatches and alerts on upcoming issues.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col gap-2">
                <div className="relative border-b border-gray-700 focus-within:border-[#cc0000] transition-colors duration-300 py-1">
                  <input
                    type="email"
                    required
                    placeholder="EMAIL ADDRESS"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-transparent border-none text-white focus:outline-none placeholder-gray-600 font-sans text-xs uppercase tracking-widest py-1.5"
                  />
                  <button
                    type="submit"
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-xs uppercase tracking-widest text-[#cc0000] hover:text-white font-sans transition-colors duration-300 cursor-pointer font-semibold"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>

              {newsletterSubscribed && (
                <div className="p-3 bg-red-950/40 border border-red-900/60 rounded text-gray-300 text-xs mt-2">
                  <p className="font-serif italic text-red-500 font-medium">Dispatch confirmed.</p>
                  <p className="font-sans text-[10px] tracking-wider mt-1 uppercase">
                    First rule of membership: You do not talk about it. Welcome to Project Mayhem.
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
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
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
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pb-4 border-b border-gray-900">
              <h3 className="font-bebas text-4xl text-white tracking-widest">VISIT THE MAYHEM</h3>
              <p className="font-serif text-xs italic text-[#cc0000] uppercase mt-2">Our headquarters & compound</p>
            </div>

            <div className="space-y-4 font-serif text-sm text-gray-300">
              <div>
                <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Address</span>
                <p className="text-white text-base mt-1">512 Paper Street, Wilmington, Delaware</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Opening Hours</span>
                  <p className="text-white mt-1">10:00 PM – 4:00 AM</p>
                  <p className="text-xs text-gray-500 uppercase mt-0.5">Strictly nocturnal</p>
                </div>
                <div>
                  <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Inquiries</span>
                  <p className="text-white mt-1">PM-085810390120</p>
                  <p className="text-xs text-[#cc0000] uppercase mt-0.5">WhatsApp Only</p>
                </div>
              </div>

              <div className="p-3 bg-red-950/30 border border-red-900/40 text-xs text-red-500 italic">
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

    </div>
  );
}

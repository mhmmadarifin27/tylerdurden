import { useState, type FormEvent } from "react";

interface FooterProps {
  onShowToast: (message: string) => void;
}

export default function Footer({ onShowToast }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 6000);
  };

  return (
    <footer className="bg-[#050505] border-t border-red-950/40 py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Subtle grid pattern overlay for industrial look */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.003)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.003)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-[#cc0000]/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12">
          {/* Column 1: Massive raw branding */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <a
                href="#"
                className="font-bebas text-5xl tracking-widest text-[#cc0000] hover:text-white transition-colors duration-500 block relative group w-fit"
              >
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

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-bebas text-xl text-white tracking-widest relative pb-2 border-b border-gray-900">
              SUPPORT DIRECTIVE
            </h4>
            <ul className="space-y-3.5 font-sans text-[10px] uppercase tracking-widest">
              <li>
                <button
                  onClick={() =>
                    onShowToast("Care instructions: Wash cold, hang dry, embrace wear.")
                  }
                  className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                >
                  <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                  Customer Care
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onShowToast(
                      "Standard dispatch within 48 hours via unmarked containers."
                    )
                  }
                  className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                >
                  <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                  Shipping Ops
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onShowToast("Returns processed without questions inside 30 days.")
                  }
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
                <a
                  href="/journal"
                  className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                >
                  <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                  The Archives
                </a>
              </li>
              <li>
                <button
                  onClick={() =>
                    onShowToast(
                      "By accessing, you agree you are not a corporate executive."
                    )
                  }
                  className="text-gray-500 hover:text-white transition-all duration-300 text-left cursor-pointer flex items-center gap-2 group"
                >
                  <span className="w-0 h-[1.5px] bg-[#cc0000] group-hover:w-3 transition-all duration-300" />
                  Mayhem Terms
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onShowToast("No tracking cookies. We don't care who you are.")
                  }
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
                <span className="font-mono text-xs text-[#cc0000]/60 mr-2 select-none font-bold group-focus-within:text-[#cc0000]">
                  $
                </span>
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
                <p className="font-mono text-[#cc0000] font-bold block mb-1">
                  WARNING: REGISTRATION ACTIVE
                </p>
                <p className="font-serif text-[11px] text-gray-400 leading-relaxed italic">
                  First rule of membership: You do not talk about Project Mayhem. Stand by
                  for nocturnal directives.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

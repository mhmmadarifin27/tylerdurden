import { X } from "lucide-react";

interface ManifestoModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ManifestoModal({ open, onClose }: ManifestoModalProps) {
  return (
    <div
      className={`fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-6 transition-opacity duration-500 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="w-full max-w-3xl max-h-[85vh] bg-[#0c0c0c] border border-gray-900 p-8 md:p-12 overflow-y-auto relative shadow-2xl rounded">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors cursor-pointer p-1"
          aria-label="Close manifesto"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-8 border-b border-gray-900 pb-6">
          <h3 className="font-bebas text-5xl text-white tracking-widest">THE MANIFESTO</h3>
          <p className="font-serif text-xs italic text-[#cc0000] uppercase mt-2">
            The Rules of Project Mayhem
          </p>
        </div>

        <div className="space-y-6 font-serif text-base leading-relaxed text-gray-300">
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              1
            </span>
            <p>You do not talk about Fight Club.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              2
            </span>
            <p>
              You do <strong className="text-white">NOT</strong> talk about Fight Club.
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              3
            </span>
            <p>If someone says "stop" or goes limp, taps out, the fight is over.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              4
            </span>
            <p>Only two guys to a fight.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              5
            </span>
            <p>One fight at a time.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              6
            </span>
            <p>No shirts, no shoes.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              7
            </span>
            <p>Fights will go on as long as they have to.</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">
              8
            </span>
            <p>
              If this is your first night at Fight Club,{" "}
              <strong className="text-white">you have to fight</strong>.
            </p>
          </div>
        </div>

        <div className="text-center mt-10 pt-6 border-t border-gray-900">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-black font-sans text-xs tracking-wider uppercase font-semibold hover:bg-[#cc0000] hover:text-white transition-colors duration-300 cursor-pointer"
          >
            I ACCEPT THE TERMS
          </button>
        </div>
      </div>
    </div>
  );
}

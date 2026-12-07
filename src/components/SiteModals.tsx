import { X, MapPin, Clock, Phone } from "lucide-react";

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-[#0c0c0c] border border-gray-800 p-8 relative rounded shadow-2xl flex flex-col items-center text-center"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer"
          aria-label="Close membership modal"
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
            <span className="text-white font-semibold uppercase">
              "IN DEATH, WE HAVE A NAME."
            </span>
          </div>
        </div>

        <p className="font-serif italic text-xs text-gray-500 leading-relaxed max-w-[280px]">
          "First rule of membership: You do not ask questions. Second rule: You do not
          question Tyler."
        </p>
      </div>
    </div>
  );
}

interface VisitUsModalProps {
  open: boolean;
  onClose: () => void;
}

export function VisitUsModal({ open, onClose }: VisitUsModalProps) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#0c0c0c] border border-gray-900 p-8 md:p-10 relative rounded shadow-2xl space-y-6"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer p-1"
          aria-label="Close visit us modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center pb-4 border-b border-gray-900">
          <h3 className="font-bebas text-4xl text-white tracking-widest">
            VISIT THE COMPOUND
          </h3>
          <p className="font-serif text-xs italic text-[#cc0000] uppercase mt-2">
            Paper Street Soap headquarters
          </p>
        </div>

        <div className="space-y-4 font-serif text-sm text-gray-300">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#cc0000] mt-1 flex-shrink-0" />
            <div>
              <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">
                Address
              </span>
              <p className="text-white text-base mt-1">
                512 Paper Street, Wilmington, Delaware
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#cc0000] mt-1 flex-shrink-0" />
              <div>
                <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">
                  Opening Hours
                </span>
                <p className="text-white mt-1">10:00 PM – 4:00 AM</p>
                <p className="text-xs text-gray-500 uppercase mt-0.5">
                  Strictly Nocturnal Operation
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#cc0000] mt-1 flex-shrink-0" />
              <div>
                <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">
                  Compound Hotlines
                </span>
                <p className="text-white mt-1">0858-1039-0120</p>
                <p className="text-xs text-[#cc0000] uppercase mt-0.5">
                  WhatsApp Only Dispatch
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-red-950/30 border border-red-900/40 text-xs text-red-500 italic mt-2">
            Notice: Trespassers will be admitted, given a shovel, and told to dig. No sales
            solicitations accepted.
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-black font-sans text-xs tracking-wider uppercase font-semibold hover:bg-[#cc0000] hover:text-white transition-colors duration-300 cursor-pointer"
          >
            CLOSE DISPATCH
          </button>
        </div>
      </div>
    </div>
  );
}

interface ToastNotificationProps {
  show: boolean;
  message: string;
}

export function ToastNotification({ show, message }: ToastNotificationProps) {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#0c0c0c] border border-gray-800 text-white py-3.5 px-5 shadow-2xl flex items-center gap-3 animate-slideIn">
      <div className="w-1.5 h-6 bg-[#cc0000]" />
      <p className="font-sans text-xs tracking-widest uppercase font-medium">{message}</p>
    </div>
  );
}

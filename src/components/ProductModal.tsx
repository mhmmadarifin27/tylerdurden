import { useState, useEffect } from "react";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import type { Product } from "../data/products";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, quantity: number) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [activeTab, setActiveTab] = useState<"story" | "specs" | "warnings">("story");
  const [selectedSize, setSelectedSize] = useState("L");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setActiveTab("story");
      setSelectedSize("L");
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 animate-fadeIn">
      <div className="w-full max-w-4xl bg-[#0a0a0a] border border-gray-900 flex flex-col md:grid md:grid-cols-12 relative shadow-2xl rounded-lg overflow-hidden max-h-[92vh] md:max-h-[85vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 text-gray-400 hover:text-white transition-colors cursor-pointer bg-black/70 p-2 rounded-full border border-gray-900"
          aria-label="Close product modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Col: Portrait/Responsive Image */}
        <div className="relative w-full h-44 sm:h-56 md:h-full md:col-span-5 bg-zinc-950 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-900">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover opacity-90 grayscale-[15%] hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
          <div className="absolute bottom-4 left-4 right-4 md:hidden">
            <span className="font-sans text-[8px] tracking-widest text-[#cc0000] uppercase font-bold bg-[#cc0000]/10 px-2 py-0.5 border border-[#cc0000]/20 rounded-sm">
              Project Uniform / Issue
            </span>
            <h3 className="font-serif text-xl text-white mt-1 drop-shadow-md">
              {product.name}
            </h3>
          </div>
        </div>

        {/* Right Col: Details Container */}
        <div className="flex flex-col flex-1 p-5 md:p-8 md:col-span-7 overflow-y-auto max-h-[60vh] md:max-h-[85vh] justify-between">
          <div>
            <div className="hidden md:block border-b border-gray-900 pb-4">
              <span className="font-sans text-[9px] tracking-widest text-[#cc0000] uppercase font-bold bg-[#cc0000]/10 px-2 py-0.5 border border-[#cc0000]/20 rounded-sm">
                Project Uniform / Issue
              </span>
              <h3 className="font-serif text-3xl text-white mt-2">{product.name}</h3>
              <p className="font-serif text-sm italic text-gray-400 mt-2">
                "{product.tagline}"
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-gray-900 mt-3 md:mt-5">
              {(["story", "specs", "warnings"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 text-[10px] font-sans uppercase tracking-widest font-bold border-b-2 transition-all duration-300 cursor-pointer ${
                    activeTab === tab
                      ? "border-[#cc0000] text-white bg-red-950/10"
                      : "border-transparent text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {tab === "story" ? "Concept" : tab === "specs" ? "Specs" : "Directive"}
                </button>
              ))}
            </div>

            {/* Tab Body Contents */}
            <div className="min-h-[140px]">
              {activeTab === "story" && (
                <div className="py-4 space-y-3 animate-fadeIn">
                  <p className="font-serif text-xs md:text-sm leading-relaxed text-gray-300 italic block md:hidden">
                    "{product.tagline}"
                  </p>
                  <p className="font-serif text-xs leading-relaxed text-gray-400">
                    {product.description}
                  </p>
                  <div className="border-l border-[#cc0000] pl-3 py-1.5 bg-red-950/5 text-[10px] font-serif text-gray-500 mt-4 rounded-r leading-relaxed">
                    <span className="text-[#cc0000] font-bold block mb-0.5 text-[8px] uppercase tracking-widest">
                      Philosophy Statement:
                    </span>
                    "The things you own end up owning you. In this uniform, you are free to
                    rebel against artificial office refinement."
                  </div>
                </div>
              )}

              {activeTab === "specs" && (
                <div className="py-4 space-y-3 animate-fadeIn">
                  <span className="font-sans text-[9px] tracking-wider text-gray-500 uppercase font-bold block">
                    Tactical Specifications:
                  </span>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {product.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="font-serif text-xs text-gray-300 flex items-start gap-2 bg-[#0c0c0c] p-2 border border-gray-900 rounded-sm"
                      >
                        <span className="text-[#cc0000] font-bold">★</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "warnings" && (
                <div className="py-4 space-y-3 animate-fadeIn">
                  <span className="font-sans text-[9px] tracking-wider text-[#cc0000] uppercase font-bold block">
                    Soap Company Guidelines & Warnings:
                  </span>
                  <ul className="space-y-2">
                    <li className="font-serif text-xs text-gray-400 flex items-start gap-2 bg-[#cc0000]/5 p-2.5 border border-red-950/40 rounded-sm">
                      <span className="text-red-500 font-bold flex-shrink-0 text-[10px]">
                        ⚠️ WARNING:
                      </span>
                      <span>
                        Do not wash with khakis. Bleach is acceptable if you intend to
                        accelerate structural destruction.
                      </span>
                    </li>
                    <li className="font-serif text-xs text-gray-400 flex items-start gap-2 bg-[#cc0000]/5 p-2.5 border border-red-950/40 rounded-sm">
                      <span className="text-red-500 font-bold flex-shrink-0 text-[10px]">
                        ⚠️ CONDUIT:
                      </span>
                      <span>
                        Do not wear to a corporate board meeting, unless your goal is
                        immediate dismissal. Avoid dry cleaners.
                      </span>
                    </li>
                    <li className="font-serif text-xs text-gray-400 flex items-start gap-2 bg-[#cc0000]/5 p-2.5 border border-red-950/40 rounded-sm">
                      <span className="text-red-500 font-bold flex-shrink-0 text-[10px]">
                        ⚠️ IDENTITY:
                      </span>
                      <span>
                        In death, a member of Project Mayhem has a name. In laundry, this
                        garment has no labels. Wash cold, dry flat.
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Active Selectors */}
            <div className="grid grid-cols-2 gap-4 border-t border-gray-900 pt-4 mt-2">
              <div>
                <span className="font-sans text-[8px] tracking-wider text-gray-500 uppercase block mb-1.5 font-bold">
                  Select Size
                </span>
                <div className="flex gap-1">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-8 h-8 text-[10px] font-sans font-bold flex items-center justify-center border transition-all duration-300 cursor-pointer rounded-sm ${
                        selectedSize === sz
                          ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                          : "border-gray-900 text-gray-500 hover:text-white hover:border-gray-700"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-sans text-[8px] tracking-wider text-gray-500 uppercase block mb-1.5 font-bold">
                  Quantity
                </span>
                <div className="flex items-center border border-gray-900 w-fit rounded-sm overflow-hidden bg-zinc-950 h-8">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2.5 py-1 text-gray-500 hover:text-white transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <span className="px-3 font-sans text-xs text-white font-bold select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2.5 py-1 text-gray-500 hover:text-white transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action / Price Footer */}
          <div className="border-t border-gray-900 pt-5 flex justify-between items-center mt-5">
            <div>
              <span className="font-sans text-[8px] text-gray-500 uppercase block">
                Subtotal
              </span>
              <span className="font-sans text-xl md:text-2xl font-bold text-white">
                ${product.price * quantity}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  onAddToCart(product, selectedSize, quantity);
                  onClose();
                }}
                className="px-4 py-2.5 bg-[#cc0000] text-white font-sans text-[10px] tracking-wider uppercase font-bold hover:bg-red-700 transition-colors duration-300 cursor-pointer shadow-lg hover:shadow-[#cc0000]/10 flex items-center gap-1.5 rounded-sm"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> Dispatch Item
              </button>
              <button
                onClick={onClose}
                className="px-3 py-2.5 border border-gray-800 text-gray-500 font-sans text-[10px] tracking-wider uppercase hover:bg-gray-900 hover:text-white transition-colors duration-300 cursor-pointer rounded-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

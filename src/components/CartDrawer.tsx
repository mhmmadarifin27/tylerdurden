import { useState, type FormEvent } from "react";
import { ShoppingBag, X, Plus, Minus, Trash2, MessageSquare } from "lucide-react";
import type { CartItem } from "../data/products";

interface CartDrawerProps {
  open: boolean;
  cart: CartItem[];
  onClose: () => void;
  onRemoveItem: (productId: string, size: string) => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onClearCart: () => void;
  onShowToast: (message: string) => void;
}

export default function CartDrawer({
  open,
  cart,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
  onShowToast,
}: CartDrawerProps) {
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalUSD = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const cartTotalIDR = cartTotalUSD * 15000;
  const formattedTotalIDR = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(cartTotalIDR);

  const handleWhatsAppCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutPhone || !checkoutAddress) {
      onShowToast("Please fill in your shipping information.");
      return;
    }

    const productsListText = cart
      .map(
        (item) =>
          `• ${item.product.name} (Size: ${item.size}) x ${item.quantity} ($${
            item.product.price * item.quantity
          })`
      )
      .join("\n");

    const message = `Halo Tyler Durden, saya ingin memesan:

- Produk:
${productsListText}

- Total: ${formattedTotalIDR} (Approx. $${cartTotalUSD})

Data Pengiriman:
- Nama: ${checkoutName}
- Alamat: ${checkoutAddress}
- No HP: ${checkoutPhone}

Segera proses pesanan saya. Terima kasih.`;

    const waUrl = `https://wa.me/6285810390120?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    onShowToast("Redirecting to WhatsApp for final dispatch confirmation...");

    onClearCart();
    setCheckoutName("");
    setCheckoutAddress("");
    setCheckoutPhone("");
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 transition-opacity duration-500 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`absolute top-0 right-0 w-full max-w-md h-full bg-[#0a0a0a] border-l border-gray-900 p-8 flex flex-col justify-between transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-900 pb-5">
          <div className="flex items-baseline gap-2">
            <span className="font-bebas text-3xl tracking-widest text-white">YOUR ORDER</span>
            <span className="font-sans text-xs text-gray-500">({cartItemCount} items)</span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white cursor-pointer p-1"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Contents / Items */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col justify-center items-center text-center space-y-4 px-6">
              <div className="w-12 h-12 rounded-full border border-dashed border-gray-800 flex items-center justify-center text-gray-600">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg text-gray-400">Your order is empty</h4>
              <p className="font-sans text-[11px] leading-relaxed text-gray-600 uppercase tracking-widest max-w-[200px]">
                "You are not your wallet." <br />
                Go find some clothes.
              </p>
              <button
                onClick={() => {
                  onClose();
                  const catalogSec = document.getElementById("catalog");
                  if (catalogSec) catalogSec.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-2.5 border border-white text-white font-sans text-xs tracking-wider uppercase hover:bg-white hover:text-black transition-colors duration-300 mt-2 cursor-pointer"
              >
                SHOP CATALOG
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* List items */}
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 bg-[#0d0d0d] p-4 border border-gray-900 rounded"
                  >
                    <div className="relative w-16 aspect-[3/4] bg-zinc-950 flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-serif text-white text-sm">
                            {item.product.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-sans text-[9px] text-[#cc0000] uppercase font-bold">
                              ${item.product.price}
                            </span>
                            <span className="text-[9px] text-gray-500 font-sans tracking-widest uppercase font-semibold">
                              Size: {item.size}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          className="text-gray-600 hover:text-[#cc0000] cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-800">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                            className="px-2 py-0.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 font-sans text-xs text-white font-semibold select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                            className="px-2 py-0.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-sans text-xs text-white">
                          Subtotal: ${item.product.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pre-Checkout Form */}
              <form
                onSubmit={handleWhatsAppCheckout}
                className="border-t border-gray-900 pt-6 space-y-4"
              >
                <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold block mb-1">
                  SHIPPING DIRECTIVE
                </span>

                <div className="space-y-3 font-sans">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="NAMA LENGKAP"
                      value={checkoutName}
                      onChange={(e) => setCheckoutName(e.target.value)}
                      className="w-full bg-[#0d0d0d] border border-gray-900 px-4 py-2.5 text-white focus:outline-none focus:border-[#cc0000] placeholder-gray-600 text-xs uppercase tracking-widest rounded"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="NOMOR WHATSAPP (CONTOH: 0858...)"
                      value={checkoutPhone}
                      onChange={(e) => setCheckoutPhone(e.target.value)}
                      className="w-full bg-[#0d0d0d] border border-gray-900 px-4 py-2.5 text-white focus:outline-none focus:border-[#cc0000] placeholder-gray-600 text-xs uppercase tracking-widest rounded"
                    />
                  </div>
                  <div>
                    <textarea
                      required
                      rows={3}
                      placeholder="ALAMAT PENGIRIMAN LENGKAP"
                      value={checkoutAddress}
                      onChange={(e) => setCheckoutAddress(e.target.value)}
                      className="w-full bg-[#0d0d0d] border border-gray-900 px-4 py-2.5 text-white focus:outline-none focus:border-[#cc0000] placeholder-gray-600 text-xs uppercase tracking-widest rounded resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-900 flex justify-between items-baseline">
                  <span className="font-serif text-sm text-gray-400">Rupiah Equivalent:</span>
                  <span className="font-sans text-xl font-bold text-white">
                    {formattedTotalIDR}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#cc0000] text-white font-sans text-xs tracking-widest uppercase font-bold hover:bg-red-700 transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-[#cc0000]/10 mt-4"
                >
                  <MessageSquare className="w-4 h-4" /> DISPATCH VIA WHATSAPP
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

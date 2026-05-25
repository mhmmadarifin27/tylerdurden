"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ShoppingBag,
  User,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  Eye,
  Mail,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Phone,
  MessageSquare
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "jackets" | "tees" | "boots" | "jerseys" | "accessories" | "pants";
  tag: "new" | "essential" | "limited";
  tagline: string;
  description: string;
  details: string[];
}

interface CartItem {
  product: Product;
  quantity: number;
}

const PRODUCTS: Product[] = [
  {
    id: "jacket",
    name: "Paper Street Jacket",
    price: 450,
    image: "/images/paper_street_jacket.png",
    category: "jackets",
    tag: "new",
    tagline: "A direct rebellion against office khaki culture.",
    description: "Crafted from premium distressed sheepskin leather. A recreation of the iconic red jacket, sporting contrast white leather racing stripes, multiple functional zipper accents, and an attitude of pure non-conformity. Built to wear in, not out.",
    details: [
      "100% Premium Distressed Sheepskin Leather",
      "Signature deep crimson colorway",
      "Contrast white leather racing stripes on sleeves",
      "Heavy-duty industrial gunmetal YKK zippers",
      "Satin inner lining with secret internal pocket"
    ]
  },
  {
    id: "boots",
    name: "Project Boots",
    price: 275,
    image: "/images/project_boots.png",
    category: "boots",
    tag: "essential",
    tagline: "Designed for surviving the inevitable collapse.",
    description: "Heavy duty industrial military combat boots. Built from full-grain oil-slick leather, featuring a steel toe, direct-attach welt construction, and deep tread slip-resistant lug soles. Your uniform for Project Mayhem.",
    details: [
      "Full-grain oil-tanned water-resistant leather",
      "Reinforced steel toe cap",
      "Heavy-duty triple-stitched nylon threads",
      "Vibram high-traction rubber outsole",
      "Removable cushioned anti-fatigue insole"
    ]
  },
  {
    id: "tee",
    name: "Standard Issue Tee",
    price: 45,
    image: "/images/standard_tee.png",
    category: "tees",
    tag: "essential",
    tagline: "You are not your job. You are not your khakis.",
    description: "A high-grade, 280GSM heavy-weight cotton tee in minimalist washed white. Pre-shrunk and custom-dyed for a vintage drape that sits perfectly. The absolute baseline requirement.",
    details: [
      "100% Organic Ring-Spun Cotton",
      "Heavyweight 280GSM structure",
      "Vintage pre-shrunk wash treatment",
      "Double-stitched ribbed neckband",
      "Relaxed dropped-shoulder boxy fit"
    ]
  },
  {
    id: "jersey",
    name: "Soap Company Jersey",
    price: 65,
    image: "/images/mayhem_jersey.png",
    category: "jerseys",
    tag: "new",
    tagline: "The athletic uniform of undercroft fight clubs.",
    description: "Vintage mesh athletic fit jersey in deep matte black. Features the iconic crimson contrast lettering and heavy heavy double-knit fabric constructed to handle brutal physical drag and friction. Made for space monkeys.",
    details: [
      "High density nylon athletic mesh fabric",
      "Heat-pressed deep crimson printing",
      "Side slit vents for fluid mobility",
      "Reenforced hem stitching",
      "Breathable, heavy weight material"
    ]
  },
  {
    id: "soap",
    name: "Pink Soap Bar",
    price: 15,
    image: "/images/pink_soap.png",
    category: "accessories",
    tag: "essential",
    tagline: "Chemical purity shaped from modern wastage.",
    description: "Pure handcrafted soap engraved with the iconic emblem. Rendered from organic lye and oils. It represents the raw chemical essence of Tyler Durden's Paper Street Soap Company. It cleans everything, leaving no trace.",
    details: [
      "Hand-poured organic coconut & tallow lye base",
      "Classic Fight Club pink dye finish",
      "Custom hand engraved face design",
      "Naturally unscented and abrasive",
      "Comes packaged in raw kraft paper wraps"
    ]
  },
  {
    id: "aviators",
    name: "Tyler's Aviators",
    price: 120,
    image: "/images/red_aviators.png",
    category: "accessories",
    tag: "new",
    tagline: "See the world through blood-red lenses.",
    description: "Red-tinted retro industrial aviator sunglasses with high-grade metal alloy frames. Tyler's signature optical accessory, reflecting the chaotic crimson worldview. Block the artificial light of office cubicles.",
    details: [
      "Premium stainless alloy structural frames",
      "Impact-resistant blood red polycarbonate lenses",
      "UV400 protection coating",
      "Engraved temples with rubber tips",
      "Includes structured dark leather carry case"
    ]
  },
  {
    id: "denim",
    name: "Paper Street Denim",
    price: 110,
    image: "/images/distressed_jeans.png",
    category: "pants",
    tag: "essential",
    tagline: "Distressed by hand, designed for wreckage.",
    description: "Super heavyweight, raw denim jeans, hand-abraded with concrete, steel wool, and sandpaper at the Delaware warehouse. Relaxed, structured legs that sit low and drape rawly over heavy boots.",
    details: [
      "14oz Heavyweight Selvedge Denim",
      "Abrasive custom hand distress details",
      "Five pocket traditional work layout",
      "Heavy silver rivet reinforcements",
      "Classic straight leg slouch drape"
    ]
  },
  {
    id: "coat",
    name: "Delaware Fur Coat",
    price: 650,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "limited",
    tagline: "A massive, chaotic thrift-store masterpiece.",
    description: "Super-plush shaggy faux fur in vintage leopard/snow cheetah print, with deep inner pockets to stash chemical formulae. Exudes absolute chaotic energy and pure thrift-shop royalty.",
    details: [
      "Premium shaggy high-density faux fur",
      "Vintage snow-cheetah leopard patterning",
      "Ultra-soft satin inner lining",
      "Dual oversized secret internal chest pockets",
      "Heavy button front closure"
    ]
  },
  {
    id: "marla_shades",
    name: "Marla's Shades",
    price: 85,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "limited",
    tagline: "For filtering out the artificial glare of group therapy.",
    description: "Slightly oversized round dark lenses with thin black wire frames, as worn by Marla Singer. Perfect for drifting through hotel lobbies and smoking in non-smoking sections.",
    details: [
      "Impact-resistant pitch-black acrylic lenses",
      "Ultra-thin surgical stainless steel frames",
      "Flexible spring hinges for custom contouring",
      "UV400 ambient radiation blocking",
      "Includes soft velvet storage sleeve"
    ]
  },
  {
    id: "mayhem_hoodie",
    name: "Space Monkey Hoodie",
    price: 130,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "essential",
    tagline: "The official uniform of night operations.",
    description: "Ultra-heavyweight 450GSM black brushed cotton hoodie. Features double-reinforced cuffs, a deep structured hood for low profile ops, and a tonally embroidered star emblem.",
    details: [
      "Heavyweight 450GSM loopback organic cotton",
      "Deep structured double-layer hood",
      "Kangaroo front pocket with zip compartments",
      "Tonally embroidered fight-star emblem on chest",
      "Extended ribbed cuffs with thumbholes"
    ]
  },
  {
    id: "cargo_pants",
    name: "Delaware Cargo Pants",
    price: 140,
    image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "essential",
    tagline: "Pockets designed for tactical sabotage.",
    description: "Heavyweight double-knee cotton canvas utility cargos in deep faded charcoal grey. Six pocket layout with heavy-duty snap fasteners and ankle drawcords for adjusting boot drape.",
    details: [
      "12oz Double-knee cotton canvas construct",
      "Faded charcoal volcanic pigment wash",
      "Six tactical pocket multi-utility layout",
      "Reinforced seat and crotch gusset",
      "Heavy-duty brass snap fasteners"
    ]
  },
  {
    id: "soap_crate",
    name: "Paper Street Soap Crate",
    price: 180,
    image: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "essential",
    tagline: "Bulk distribution for the clean-up crew.",
    description: "A custom handcrafted distressed wooden crate containing 12 bars of Tyler's signature pink soap. Stamped with the Paper Street Soap Co. logo and secured with wire straps.",
    details: [
      "Hand-built reclaimed pine shipping crate",
      "Includes 12 signature pink lye soap bars",
      "Stenciled Paper Street Soap logo branding",
      "Cushioned with raw wood-wool shavings",
      "Steel wire strap security closures"
    ]
  },
  {
    id: "bath_robe",
    name: "Paper Street Bathrobe",
    price: 195,
    image: "https://images.unsplash.com/photo-1616159670051-2cc02f694602?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "limited",
    tagline: "Rest between bouts of active vandalism.",
    description: "Ultra-plush retro-patterned chenille bathrobe with custom contrast satin lapels. Replicated exactly from Tyler's backyard lounging apparel. Extremely comfortable, unapologetically loud.",
    details: [
      "Ultra-plush heavy-weight chenille fabric",
      "Retro geometric golden-brown pattern",
      "Contrast crimson satin shawl collar",
      "Dual deep front patch pockets",
      "Matching wrap tie waist belt"
    ]
  },
  {
    id: "gas_mask",
    name: "Surplus Gas Mask",
    price: 95,
    image: "https://images.unsplash.com/photo-1579224424584-68abf4adba9b?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "limited",
    tagline: "Breathe easy during architectural restructuring.",
    description: "Authentic retro military surplus gas mask in matte charcoal grey, featuring dual acrylic vision ports and a custom-fitted inert filter canister. For aesthetic display or ventilation security.",
    details: [
      "Military-grade vulcanized rubber body",
      "Dual high-visibility acrylic vision ports",
      "Includes inert replica filter canister",
      "Adjustable 5-point elastic head harness",
      "Comes in canvas military shoulder pouch"
    ]
  }
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<"story" | "specs" | "warnings">("story");
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [modalQuantity, setModalQuantity] = useState<number>(1);

  const openQuickView = (product: Product) => {
    setActiveProductModal(product);
    setActiveTab("story");
    setSelectedSize("M");
    setModalQuantity(1);
  };

  // Custom Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);

  // WhatsApp Checkout Form state
  const [checkoutName, setCheckoutName] = useState("");
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [checkoutPhone, setCheckoutPhone] = useState("");

  // General alerts & overlays
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [activeAccountModal, setActiveAccountModal] = useState(false);
  const [visitUsOpen, setVisitUsOpen] = useState(false);

  // Initialize and persist state from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("tyler_durden_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error loading cart from localStorage", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tyler_durden_cart", JSON.stringify(cart));
  }, [cart]);

  // Monitor scroll for navbar styles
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

  // Slider custom states & refs
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderHovered, setSliderHovered] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Auto scroll horizontal slider
  useEffect(() => {
    if (sliderHovered) return;
    const interval = setInterval(() => {
      if (sliderRef.current) {
        const container = sliderRef.current;
        const cardWidth = container.firstElementChild
          ? (container.firstElementChild as HTMLElement).offsetWidth + 24
          : 340;
        const maxScroll = container.scrollWidth - container.clientWidth;

        if (maxScroll <= 0) return;

        if (container.scrollLeft >= maxScroll - 15) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: cardWidth, behavior: "smooth" });
        }
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [sliderHovered]);

  const handleSliderScroll = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll > 0) {
        const progress = (container.scrollLeft / maxScroll) * 100;
        setScrollProgress(progress);
      }
    }
  };

  const slideLeft = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const cardWidth = container.firstElementChild
        ? (container.firstElementChild as HTMLElement).offsetWidth + 24
        : 340;
      container.scrollBy({ left: -cardWidth, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const cardWidth = container.firstElementChild
        ? (container.firstElementChild as HTMLElement).offsetWidth + 24
        : 340;
      container.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  // Trigger Toast Notification
  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  // Add to cart
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to order.`);
  };

  // Remove from cart
  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Update quantity
  const updateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  // Cart calculations
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const cartSubtotalIDR = cartSubtotal * 15000;

  // Format total as Indonesian Rupiah
  const formattedTotalIDR = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(cartSubtotalIDR);

  // WhatsApp checkout trigger
  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutAddress || !checkoutPhone) {
      showToast("Please fill in your shipping information.");
      return;
    }

    // Format products text list
    const productsListText = cart.map(
      (item) => `• ${item.product.name} x ${item.quantity} ($${item.product.price * item.quantity})`
    ).join("\n");

    const messageTemplate = `Halo Tyler Durden, saya ingin memesan:

- Produk:
${productsListText}

- Total: ${formattedTotalIDR} (Approx. $${cartSubtotal})

Data Pengiriman:
- Nama: ${checkoutName}
- Alamat: ${checkoutAddress}
- No HP: ${checkoutPhone}

Segera proses pesanan saya. Terima kasih.`;

    const encodedMessage = encodeURIComponent(messageTemplate);
    const whatsappUrl = `https://wa.me/6285810390120?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
    showToast("Redirecting to WhatsApp for final dispatch confirmation...");

    // Clear cart upon successful order redirect
    setCart([]);
    setCheckoutName("");
    setCheckoutAddress("");
    setCheckoutPhone("");
    setCartOpen(false);
  };

  // Newsletter submit
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 6000);
  };

  // Filter logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const tagMatch = selectedTag === "all" || product.tag === selectedTag;
    return categoryMatch && tagMatch;
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 font-sans selection:bg-[#cc0000] selection:text-white">

      {/* SECTION 1: HEADER / NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-6 md:px-12 flex justify-between items-center ${scrolled ? "nav-scroll shadow-lg py-4" : "bg-transparent"
          }`}
      >
        {/* Left Side Links (Desktop with dropdowns) */}
        <div className="hidden md:flex items-center gap-8 font-sans text-xs tracking-widest uppercase">

          {/* New Dropdown Link */}
          <div className="relative group/nav-item py-2">
            <button className="text-gray-300 hover:text-[#cc0000] cursor-pointer flex items-center gap-1 transition-colors duration-300">
              New <ChevronDown className="w-3 h-3 group-hover/nav-item:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-full left-0 mt-1 bg-[#0c0c0c] border border-gray-900 shadow-2xl py-4 px-5 min-w-[200px] flex flex-col gap-3 opacity-0 translate-y-2 pointer-events-none group-hover/nav-item:opacity-100 group-hover/nav-item:translate-y-0 group-hover/nav-item:pointer-events-auto transition-all duration-300 z-50 rounded">
              <button
                onClick={() => {
                  setSelectedTag("new");
                  setSelectedCategory("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                ★ New Arrivals
              </button>
              <button
                onClick={() => {
                  setSelectedTag("limited");
                  setSelectedCategory("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                ★ Limited Issue
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                ★ All Dispatches
              </button>
            </div>
          </div>

          {/* Shop Dropdown Link */}
          <div className="relative group/nav-item py-2">
            <button className="text-gray-300 hover:text-[#cc0000] cursor-pointer flex items-center gap-1 transition-colors duration-300">
              Shop <ChevronDown className="w-3 h-3 group-hover/nav-item:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-full left-0 mt-1 bg-[#0c0c0c] border border-gray-900 shadow-2xl py-5 px-6 min-w-[250px] grid grid-cols-2 gap-x-6 gap-y-3.5 opacity-0 translate-y-2 pointer-events-none group-hover/nav-item:opacity-100 group-hover/nav-item:translate-y-0 group-hover/nav-item:pointer-events-auto transition-all duration-300 z-50 rounded">
              <button
                onClick={() => {
                  setSelectedCategory("jackets");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                • Jackets
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("tees");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                • Tees
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("boots");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                • Boots
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("jerseys");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                • Jerseys
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("pants");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                • Pants
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("accessories");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                • Accessories
              </button>
            </div>
          </div>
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
          <a href="#" className="font-bebas text-3xl md:text-4xl tracking-wider text-white hover:text-gray-200 transition-colors">
            TYLER DURDEN
          </a>
        </div>

        {/* Right Side Icons / Links */}
        <div className="flex items-center gap-4 md:gap-6 font-sans text-xs tracking-widest uppercase">
          <a
            href="/journal"
            className="hidden md:inline text-gray-300 hover:text-[#cc0000] cursor-pointer transition-colors duration-300 relative group py-1"
          >
            Journal
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#cc0000] group-hover:w-full transition-all duration-300" />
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

          <button
            onClick={() => setCartOpen(true)}
            aria-label="Shopping cart"
            className="text-gray-300 hover:text-[#cc0000] transition-colors duration-300 cursor-pointer relative p-1"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#cc0000] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU DRAWER */}
      <div
        className={`fixed inset-0 bg-black/85 backdrop-blur-md z-50 transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        <div
          className={`absolute top-0 left-0 w-[80%] max-w-xs h-full bg-[#0d0d0d] p-8 border-r border-gray-800 transition-transform duration-300 ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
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
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSelectedTag("new");
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left hover:text-[#cc0000] transition-colors"
            >
              NEW ARRIVALS
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setSelectedCategory("all");
                setSelectedTag("all");
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-left hover:text-[#cc0000] transition-colors"
            >
              SHOP ALL
            </button>
            <a
              href="/journal"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#cc0000] transition-colors duration-300"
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

      {/* SECTION 2: HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Background Image with dark overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/fight club 1999.jpg"
            alt="Tyler Durden Hero Image"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-75 grayscale contrast-125 animate-fadeIn"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/60 to-black/30 z-10" />
        </div>

        {/* Centered Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl flex flex-col items-center">
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-wider leading-none select-none uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] mb-8">
            YOU ARE NOT <br className="hidden sm:inline" />YOUR KHAKIS
          </h1>

          <a
            href="#catalog"
            className="group px-8 py-3.5 border border-white/60 hover:border-white text-white font-sans text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:bg-white hover:text-black cursor-pointer shadow-lg hover:shadow-white/10"
          >
            EXPLORE THE MAYHEM
          </a>
        </div>

        {/* Bouncing Scroll Down Arrow */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-gray-500 hover:text-white transition-colors duration-300">
          <span className="font-sans text-[9px] tracking-widest uppercase">Scroll Down</span>
          <div className="w-1.5 h-10 border border-gray-600 rounded-full flex items-start justify-center p-0.5">
            <div className="w-1 h-2 bg-[#cc0000] rounded-full animate-bounce mt-1" />
          </div>
        </div>
      </section>

      {/* NEW SECTION: THE NARRATOR SECTION (EDWARD NORTON) */}
      <section className="relative min-h-screen bg-black flex flex-col justify-center py-24 px-6 md:px-12 overflow-hidden border-t border-gray-950">
        <div className="absolute inset-0 z-0">
          <Image
            src="/Fight Club1.jpg"
            alt="Narrator Portrait background"
            fill
            sizes="100vw"
            className="object-cover opacity-35 grayscale contrast-150 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/15 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
        </div>

        <div className="relative z-20 max-w-4xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold">
              The Insomniac Drone
            </span>

            <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wide uppercase leading-tight">
              WORKING JOBS WE HATE TO BUY STUFF WE DON'T NEED
            </h2>

            <div className="font-serif text-lg leading-relaxed text-gray-400 space-y-4">
              <p>
                Insomnia distance you from everything. Everything is a copy, of a copy, of a copy. You wake up at SeaTac. You wake up at O'Hare.
              </p>
              <p>
                Then you meet him. A soap salesman with a worldview of creative vandalism. He shows you that your IKEA furniture, your luxury condo, your perfect khakis, are just a fancy prison cell.
              </p>
            </div>

            <p className="font-serif italic text-base text-[#cc0000] uppercase tracking-wider pt-2">
              "It's only after we've lost everything that we're free to do anything."
            </p>
          </div>

          <div className="hidden lg:col-span-4 lg:flex flex-col items-center">
            {/* Gritty design circle element */}
            <div className="w-48 h-48 rounded-full border border-dashed border-gray-800 flex flex-col justify-center items-center p-6 text-center text-gray-600 relative group hover:border-[#cc0000] hover:text-[#cc0000] transition-colors duration-500 select-none">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#cc0000] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-full blur" />
              <span className="font-bebas text-3xl tracking-widest text-gray-400 group-hover:text-white transition-colors">PROJECT</span>
              <span className="font-bebas text-5xl tracking-widest text-white mt-1">MAYHEM</span>
              <span className="font-sans text-[8px] tracking-widest uppercase mt-4 text-gray-600">No Names Allowed</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE RULES SECTION (ENHANCED) */}
      <section className="relative py-28 px-6 md:px-12 bg-gradient-to-b from-black via-[#0a0a0a] to-[#0d0d0d] border-t border-gray-900 overflow-hidden">
        {/* Subtle glowing elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#cc0000]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

            {/* Left Column: Title */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold block mb-2">
                The Undercroft Code
              </span>
              <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-widest uppercase inline-block pb-3 relative">
                THE RULES
                <span className="absolute bottom-0 left-0 w-24 h-1 bg-[#cc0000]" />
              </h2>
              <p className="font-serif text-sm italic text-gray-500 mt-4 leading-relaxed max-w-[280px]">
                "The first rule of Fight Club is: you do not talk about Fight Club. The second rule of Fight Club is: you do do NOT talk about Fight Club."
              </p>
            </div>

            {/* Middle & Right Columns: Philosophy & Bullet rules */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">

              <div className="font-serif text-base leading-relaxed text-gray-400 space-y-6">
                <p>
                  The things you own end up <strong className="text-white font-medium">owning you</strong>. It's only after you lose everything that you're free to do anything. This is the <strong className="text-white font-medium">philosophy</strong> embedded in every stitch, every cut, every raw edge of our collection.
                </p>
                <p>
                  We don't design for comfort. We design for utility, for survival, for the inevitable collapse.
                </p>
              </div>

              <div className="space-y-6">
                <p className="font-serif text-base leading-relaxed text-gray-400">
                  Reject the basic <strong className="text-white font-medium">assumptions</strong> of civilization, especially the <strong className="text-white font-medium">importance</strong> of material possessions. Our garments are a uniform for the disillusioned.
                </p>

                <div className="pt-4">
                  <button
                    onClick={() => setManifestoOpen(true)}
                    className="font-sans text-xs tracking-widest uppercase text-white hover:text-[#cc0000] cursor-pointer inline-flex items-center gap-2 group transition-colors duration-300"
                  >
                    <span className="border-b border-[#cc0000] pb-1">READ THE MANIFESTO</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: ESSENTIAL ISSUE (PRODUCT GRID) */}
      <section id="catalog" className="relative py-24 px-6 md:px-12 bg-[#0c0c0c] border-t border-gray-950">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:justify-between items-center mb-12 border-b border-gray-900 pb-6">
            <div className="text-center md:text-left">
              <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-widest uppercase">
                ESSENTIAL ISSUE
              </h2>
              <p className="font-sans text-[10px] tracking-widest text-[#cc0000] uppercase font-bold mt-2">
                Project Uniform / Dispatches
              </p>
            </div>

            {/* Slider Navigation Buttons */}
            {filteredProducts.length > 0 && (
              <div className="flex items-center gap-3 mt-6 md:mt-0">
                <button
                  onClick={slideLeft}
                  className="w-10 h-10 rounded-full border border-gray-900 hover:border-[#cc0000] text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:bg-[#cc0000]/5 cursor-pointer"
                  aria-label="Previous Products"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={slideRight}
                  className="w-10 h-10 rounded-full border border-gray-900 hover:border-[#cc0000] text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:bg-[#cc0000]/5 cursor-pointer"
                  aria-label="Next Products"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Interactive Filtering Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-3xl mx-auto">
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "all" && selectedTag === "all"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              All Items
            </button>
            <button
              onClick={() => {
                setSelectedCategory("jackets");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "jackets"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              Jackets
            </button>
            <button
              onClick={() => {
                setSelectedCategory("tees");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "tees"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              Tees
            </button>
            <button
              onClick={() => {
                setSelectedCategory("boots");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "boots"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              Boots
            </button>
            <button
              onClick={() => {
                setSelectedCategory("jerseys");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "jerseys"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              Jerseys
            </button>
            <button
              onClick={() => {
                setSelectedCategory("pants");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "pants"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              Pants
            </button>
            <button
              onClick={() => {
                setSelectedCategory("accessories");
                setSelectedTag("all");
              }}
              className={`px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-semibold transition-all duration-300 border ${selectedCategory === "accessories"
                ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                : "border-gray-900 text-gray-400 hover:text-white hover:border-gray-700"
                }`}
            >
              Accessories
            </button>
          </div>

          {/* Product Slider Wrapper */}
          <div className="relative">
            <div
              ref={sliderRef}
              onScroll={handleSliderScroll}
              onMouseEnter={() => setSliderHovered(true)}
              onMouseLeave={() => setSliderHovered(false)}
              className="flex overflow-x-auto scroll-smooth scrollbar-none gap-6 pb-6 px-1 md:px-0 snap-x snap-mandatory"
            >
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col bg-[#0f0f0f] border border-gray-900 hover:border-gray-800 transition-all duration-500 overflow-hidden w-[80vw] sm:w-[290px] md:w-[340px] flex-shrink-0 snap-start rounded-sm"
                >
                  {/* Image Container with portrait aspect ratio */}
                  <div className="relative aspect-[3/4] bg-gray-950 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 80vw, 340px"
                      className="object-cover group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100 grayscale-[25%] group-hover:grayscale-0"
                    />
                    {/* Subtle vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />

                    {/* Actions Overlay */}
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-center items-center gap-4 px-6">
                      <button
                        onClick={() => openQuickView(product)}
                        className="w-full max-w-[200px] py-3 bg-white text-black font-sans text-xs tracking-wider uppercase font-semibold hover:bg-black hover:text-white hover:border hover:border-white transition-all duration-300 cursor-pointer flex justify-center items-center gap-2"
                      >
                        <Eye className="w-4 h-4" /> Quick View
                      </button>
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full max-w-[200px] py-3 bg-[#cc0000] text-white font-sans text-xs tracking-wider uppercase font-semibold hover:bg-red-700 transition-all duration-300 cursor-pointer"
                      >
                        Add To Order
                      </button>
                    </div>

                    {/* Product Tag Badge */}
                    {product.tag !== "essential" && (
                      <span className="absolute top-4 left-4 bg-[#cc0000] text-white text-[9px] font-sans font-bold uppercase tracking-widest py-1 px-2.5 rounded-sm shadow-md z-10">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Info Area */}
                  <div className="p-5 flex justify-between items-baseline border-t border-gray-900 bg-[#0c0c0c] flex-1">
                    <div>
                      <h3 className="font-serif text-lg text-white group-hover:text-[#cc0000] transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="font-sans text-[10px] tracking-wider text-gray-500 uppercase mt-1">
                        {product.category} / {product.tag}
                      </p>
                    </div>
                    <span className="font-sans font-bold text-xs tracking-wider text-[#cc0000]">
                      ${product.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll Progress Bar */}
            {filteredProducts.length > 0 && (
              <div className="w-full h-[2px] bg-gray-950/80 mt-6 relative rounded-full overflow-hidden">
                <div
                  style={{ width: `${scrollProgress}%` }}
                  className="bg-[#cc0000] h-full absolute top-0 left-0 transition-all duration-300 shadow-[0_0_8px_#cc0000]"
                />
              </div>
            )}
          </div>

          {/* Fallback for empty filter results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 border border-dashed border-gray-900 rounded bg-[#0d0d0d]/30 max-w-xl mx-auto space-y-4">
              <span className="font-bebas text-3xl text-gray-600 tracking-wider">No Dispatches Found</span>
              <p className="font-serif text-xs text-gray-500 leading-relaxed uppercase tracking-widest max-w-[300px] mx-auto">
                "Nothing is static, everything is a copy." Select another category to explore.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedTag("all");
                }}
                className="px-6 py-2 border border-gray-800 hover:border-white text-xs font-sans tracking-widest text-gray-400 hover:text-white uppercase transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* CTA View Catalog */}
          <div className="text-center mt-16">
            <button
              onClick={() => showToast("Catalog fully loaded. Under construction for additional issues.")}
              className="px-8 py-3.5 border border-white/60 hover:border-white text-white font-sans text-xs tracking-[0.25em] uppercase transition-all duration-300 hover:bg-white hover:text-black cursor-pointer"
            >
              VIEW FULL CATALOG
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 5: FOOTER */}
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
                  <button
                    onClick={() => showToast("Care instructions: Wash cold, hang dry, embrace wear.")}
                    className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left cursor-pointer"
                  >
                    Customer Care
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => showToast("Standard dispatch within 48 hours via unmarked containers.")}
                    className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left cursor-pointer"
                  >
                    Shipping
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => showToast("Returns processed without questions inside 30 days.")}
                    className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left cursor-pointer"
                  >
                    Returns
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-serif text-lg text-white">LEGAL</h4>
              <ul className="space-y-2 font-sans text-xs uppercase tracking-widest text-gray-500">
                <li>
                  <a href="/journal" className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left cursor-pointer block">
                    About Us
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => showToast("By accessing, you agree you are not a corporate executive.")}
                    className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => showToast("No tracking cookies. We don't care who you are.")}
                    className="hover:text-white underline decoration-transparent hover:decoration-[#cc0000] underline-offset-4 transition-all duration-300 text-left cursor-pointer"
                  >
                    Privacy
                  </button>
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

      {/* INTERACTIVE COMPONENT: TOAST NOTIFICATIONS */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0c0c0c] border border-gray-800 text-white py-3.5 px-5 shadow-2xl flex items-center gap-3 animate-slideIn">
          <div className="w-1.5 h-6 bg-[#cc0000]" />
          <p className="font-sans text-xs tracking-widest uppercase font-medium">{toast.message}</p>
        </div>
      )}

      {/* INTERACTIVE COMPONENT: SHOPPING CART DRAWER (WITH PRE-CHECKOUT FORM) */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-50 transition-opacity duration-500 ${cartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        <div
          className={`absolute top-0 right-0 w-full max-w-md h-full bg-[#0a0a0a] border-l border-gray-900 p-8 flex flex-col justify-between transition-transform duration-500 ${cartOpen ? "translate-x-0" : "translate-x-full"
            }`}
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-gray-900 pb-5">
            <div className="flex items-baseline gap-2">
              <span className="font-bebas text-3xl tracking-widest text-white">YOUR ORDER</span>
              <span className="font-sans text-xs text-gray-500">({cartItemCount} items)</span>
            </div>
            <button
              onClick={() => setCartOpen(false)}
              className="text-gray-400 hover:text-white cursor-pointer p-1"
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
                  "You are not your wallet." <br />Go find some clothes.
                </p>
                <button
                  onClick={() => {
                    setCartOpen(false);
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
                      key={item.product.id}
                      className="flex gap-4 bg-[#0d0d0d] p-4 border border-gray-900 rounded"
                    >
                      {/* Portrait Product image */}
                      <div className="relative w-16 aspect-[3/4] bg-zinc-950 flex-shrink-0">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover opacity-80"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between py-0.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-serif text-white text-sm">{item.product.name}</h4>
                            <p className="font-sans text-[9px] text-[#cc0000] uppercase font-bold mt-0.5">${item.product.price}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-600 hover:text-[#cc0000] cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Quantity Selector */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-gray-800">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="px-2 py-0.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 font-sans text-xs text-white font-semibold select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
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
                <form onSubmit={handleWhatsAppCheckout} className="border-t border-gray-900 pt-6 space-y-4">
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

                  {/* Subtotal summary in rupiah */}
                  <div className="pt-2 border-t border-gray-900 flex justify-between items-baseline">
                    <span className="font-serif text-sm text-gray-400">Rupiah Equivalent:</span>
                    <span className="font-sans text-xl font-bold text-white">{formattedTotalIDR}</span>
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

      {/* INTERACTIVE COMPONENT: CINEMATIC MANIFESTO MODAL */}
      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-lg z-50 flex items-center justify-center p-6 transition-opacity duration-500 ${manifestoOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="w-full max-w-3xl max-h-[85vh] bg-[#0c0c0c] border border-gray-900 p-8 md:p-12 overflow-y-auto relative shadow-2xl rounded">

          {/* Close button */}
          <button
            onClick={() => setManifestoOpen(false)}
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors cursor-pointer p-1"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Heading */}
          <div className="text-center mb-8 border-b border-gray-900 pb-6">
            <h3 className="font-bebas text-5xl text-white tracking-widest">THE MANIFESTO</h3>
            <p className="font-serif text-xs italic text-[#cc0000] uppercase mt-2">The Rules of Project Mayhem</p>
          </div>

          {/* Rules List */}
          <div className="space-y-6 font-serif text-base leading-relaxed text-gray-300">
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">1</span>
              <p>You do not talk about Fight Club.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">2</span>
              <p>You do <strong className="text-white">NOT</strong> talk about Fight Club.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">3</span>
              <p>If someone says "stop" or goes limp, taps out, the fight is over.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">4</span>
              <p>Only two guys to a fight.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">5</span>
              <p>One fight at a time.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">6</span>
              <p>No shirts, no shoes.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">7</span>
              <p>Fights will go on as long as they have to.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans font-bold text-xs text-[#cc0000] bg-red-950/40 border border-red-900 px-2 py-0.5 rounded">8</span>
              <p>If this is your first night at Fight Club, <strong className="text-white">you have to fight</strong>.</p>
            </div>
          </div>

          {/* Footer inside Modal */}
          <div className="text-center mt-10 pt-6 border-t border-gray-900">
            <button
              onClick={() => setManifestoOpen(false)}
              className="px-6 py-2.5 bg-white text-black font-sans text-xs tracking-wider uppercase font-semibold hover:bg-[#cc0000] hover:text-white transition-colors duration-300 cursor-pointer"
            >
              I ACCEPT THE TERMS
            </button>
          </div>

        </div>
      </div>

      {/* INTERACTIVE COMPONENT: PRODUCT DETAIL QUICK VIEW MODAL */}
      {activeProductModal && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 animate-fadeIn"
        >
          <div className="w-full max-w-4xl bg-[#0a0a0a] border border-gray-900 flex flex-col md:grid md:grid-cols-12 relative shadow-2xl rounded-lg overflow-hidden max-h-[92vh] md:max-h-[85vh]">

            {/* Close button */}
            <button
              onClick={() => setActiveProductModal(null)}
              className="absolute top-4 right-4 z-20 text-gray-400 hover:text-white transition-colors cursor-pointer bg-black/70 p-2 rounded-full border border-gray-900"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Col: Portrait/Responsive Image */}
            <div className="relative w-full h-44 sm:h-56 md:h-full md:col-span-5 bg-zinc-950 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-900">
              <Image
                src={activeProductModal.image}
                alt={activeProductModal.name}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover opacity-90 grayscale-[15%] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:hidden" />
              {/* Floating Name Overlay on Mobile */}
              <div className="absolute bottom-4 left-4 right-4 md:hidden">
                <span className="font-sans text-[8px] tracking-widest text-[#cc0000] uppercase font-bold bg-[#cc0000]/10 px-2 py-0.5 border border-[#cc0000]/20 rounded-sm">
                  Project Uniform / Issue
                </span>
                <h3 className="font-serif text-xl text-white mt-1 drop-shadow-md">{activeProductModal.name}</h3>
              </div>
            </div>

            {/* Right Col: Details Container */}
            <div className="flex flex-col flex-1 p-5 md:p-8 md:col-span-7 overflow-y-auto max-h-[60vh] md:max-h-[85vh] justify-between">
              <div>
                {/* Header (Desktop Only) */}
                <div className="hidden md:block border-b border-gray-900 pb-4">
                  <span className="font-sans text-[9px] tracking-widest text-[#cc0000] uppercase font-bold bg-[#cc0000]/10 px-2 py-0.5 border border-[#cc0000]/20 rounded-sm">
                    Project Uniform / Issue
                  </span>
                  <h3 className="font-serif text-3xl text-white mt-2">{activeProductModal.name}</h3>
                  <p className="font-serif text-sm italic text-gray-400 mt-2">"{activeProductModal.tagline}"</p>
                </div>

                {/* Tab Navigation */}
                <div className="flex border-b border-gray-900 mt-3 md:mt-5">
                  {(["story", "specs", "warnings"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 text-[10px] font-sans uppercase tracking-widest font-bold border-b-2 transition-all duration-300 ${activeTab === tab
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
                        "{activeProductModal.tagline}"
                      </p>
                      <p className="font-serif text-xs leading-relaxed text-gray-400">
                        {activeProductModal.description}
                      </p>
                      <div className="border-l border-[#cc0000] pl-3 py-1.5 bg-red-950/5 text-[10px] font-serif text-gray-500 mt-4 rounded-r leading-relaxed">
                        <span className="text-[#cc0000] font-bold block mb-0.5 text-[8px] uppercase tracking-widest">Philosophy Statement:</span>
                        "The things you own end up owning you. In this uniform, you are free to rebel against artificial office refinement."
                      </div>
                    </div>
                  )}

                  {activeTab === "specs" && (
                    <div className="py-4 space-y-3 animate-fadeIn">
                      <span className="font-sans text-[9px] tracking-wider text-gray-500 uppercase font-bold block">
                        Tactical Specifications:
                      </span>
                      <ul className="grid grid-cols-1 gap-1.5">
                        {activeProductModal.details.map((detail, idx) => (
                          <li key={idx} className="font-serif text-xs text-gray-300 flex items-start gap-2 bg-[#0c0c0c] p-2 border border-gray-900 rounded-sm">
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
                          <span className="text-red-500 font-bold flex-shrink-0 text-[10px]">⚠️ WARNING:</span>
                          <span>Do not wash with khakis. Bleach is acceptable if you intend to accelerate structural destruction.</span>
                        </li>
                        <li className="font-serif text-xs text-gray-400 flex items-start gap-2 bg-[#cc0000]/5 p-2.5 border border-red-950/40 rounded-sm">
                          <span className="text-red-500 font-bold flex-shrink-0 text-[10px]">⚠️ CONDUIT:</span>
                          <span>Do not wear to a corporate board meeting, unless your goal is immediate dismissal. Avoid dry cleaners.</span>
                        </li>
                        <li className="font-serif text-xs text-gray-400 flex items-start gap-2 bg-[#cc0000]/5 p-2.5 border border-red-950/40 rounded-sm">
                          <span className="text-red-500 font-bold flex-shrink-0 text-[10px]">⚠️ IDENTITY:</span>
                          <span>In death, a member of Project Mayhem has a name. In laundry, this garment has no labels. Wash cold, dry flat.</span>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>

                {/* Active Selectors */}
                <div className="grid grid-cols-2 gap-4 border-t border-gray-900 pt-4 mt-2">
                  {/* Size Selector */}
                  <div>
                    <span className="font-sans text-[8px] tracking-wider text-gray-500 uppercase block mb-1.5 font-bold">Select Size</span>
                    <div className="flex gap-1">
                      {["S", "M", "L", "XL"].map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSize(sz)}
                          className={`w-8 h-8 text-[10px] font-sans font-bold flex items-center justify-center border transition-all duration-300 cursor-pointer rounded-sm ${selectedSize === sz
                            ? "border-[#cc0000] text-[#cc0000] bg-[#cc0000]/5"
                            : "border-gray-900 text-gray-500 hover:text-white hover:border-gray-700"
                            }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div>
                    <span className="font-sans text-[8px] tracking-wider text-gray-500 uppercase block mb-1.5 font-bold">Quantity</span>
                    <div className="flex items-center border border-gray-900 w-fit rounded-sm overflow-hidden bg-zinc-950 h-8">
                      <button
                        onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))}
                        className="px-2.5 py-1 text-gray-500 hover:text-white transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-2.5 h-2.5" />
                      </button>
                      <span className="px-3 font-sans text-xs text-white font-bold select-none">
                        {modalQuantity}
                      </span>
                      <button
                        onClick={() => setModalQuantity(modalQuantity + 1)}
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
                  <span className="font-sans text-[8px] text-gray-500 uppercase block">Subtotal</span>
                  <span className="font-sans text-xl md:text-2xl font-bold text-white">${activeProductModal.price * modalQuantity}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      for (let i = 0; i < modalQuantity; i++) {
                        addToCart(activeProductModal);
                      }
                      setActiveProductModal(null);
                    }}
                    className="px-4 py-2.5 bg-[#cc0000] text-white font-sans text-[10px] tracking-wider uppercase font-bold hover:bg-red-700 transition-colors duration-300 cursor-pointer shadow-lg hover:shadow-[#cc0000]/10 flex items-center gap-1.5 rounded-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Dispatch Item
                  </button>
                  <button
                    onClick={() => setActiveProductModal(null)}
                    className="px-3 py-2.5 border border-gray-800 text-gray-500 font-sans text-[10px] tracking-wider uppercase hover:bg-gray-900 hover:text-white transition-colors duration-300 cursor-pointer rounded-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* EASTER EGG: MEMBERSHIP ID CARD MODAL */}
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
                <MapPin className="w-5 h-5 text-[#cc0000] mt-1 flex-shrink-0" />
                <div>
                  <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Address</span>
                  <p className="text-white text-base mt-1">512 Paper Street, Wilmington, Delaware</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#cc0000] mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Opening Hours</span>
                    <p className="text-white mt-1">10:00 PM – 4:00 AM</p>
                    <p className="text-xs text-gray-500 uppercase mt-0.5">Strictly Nocturnal Operation</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#cc0000] mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase font-semibold block">Compound Hotlines</span>
                    <p className="text-white mt-1">0858-1039-0120</p>
                    <p className="text-xs text-[#cc0000] uppercase mt-0.5">WhatsApp Only Dispatch</p>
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

    </div>
  );
}

import { useState, useEffect, useRef } from "react";
import {
  ShoppingBag,
  User,
  Menu,
  X,
  ArrowRight,
  Eye,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PRODUCTS, type Product, type CartItem } from "../data/products";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import ManifestoModal from "./ManifestoModal";
import ProductModal from "./ProductModal";
import { AccountModal, VisitUsModal, ToastNotification } from "./SiteModals";

export default function HomeApp() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);

  const openQuickView = (product: Product) => {
    setActiveProductModal(product);
  };

  // Custom Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);

  // General alerts & overlays
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: "",
  });
  const [activeAccountModal, setActiveAccountModal] = useState(false);
  const [visitUsOpen, setVisitUsOpen] = useState(false);

  // Initialize and persist cart state from localStorage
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
      setScrolled(window.scrollY > 50);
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
        setScrollProgress((container.scrollLeft / maxScroll) * 100);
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

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  const addToCart = (product: Product, size: string = "M", quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity, size }];
    });
    showToast(`Added ${product.name} (${size}) to order.`);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const updateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const filteredProducts = PRODUCTS.filter((product) => {
    const categoryMatch =
      selectedCategory === "all" || product.category === selectedCategory;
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
                â˜… New Arrivals
              </button>
              <button
                onClick={() => {
                  setSelectedTag("limited");
                  setSelectedCategory("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â˜… Limited Issue
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â˜… All Dispatches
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
                â€¢ Jackets
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("tees");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â€¢ Tees
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("boots");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â€¢ Boots
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("jerseys");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â€¢ Jerseys
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("pants");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â€¢ Pants
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("accessories");
                  setSelectedTag("all");
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-sans text-[10px] tracking-wider text-gray-400 hover:text-white transition-colors uppercase font-medium"
              >
                â€¢ Accessories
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
          <img
            src="/fight club 1999.jpg"
            alt="Tyler Durden Hero Image"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover opacity-75 grayscale contrast-125 animate-fadeIn"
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
          <img
            src="/Fight Club1.jpg"
            alt="Narrator Portrait background"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-35 grayscale contrast-150 transition-all duration-700"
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
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100 grayscale-[25%] group-hover:grayscale-0"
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



        </div>
      </section>
      <Footer onShowToast={showToast} />
      <ToastNotification show={toast.show} message={toast.message} />
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onClearCart={() => setCart([])}
        onShowToast={showToast}
      />
      <ManifestoModal open={manifestoOpen} onClose={() => setManifestoOpen(false)} />
      <ProductModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
        onAddToCart={addToCart}
      />
      <AccountModal
        open={activeAccountModal}
        onClose={() => setActiveAccountModal(false)}
      />
      <VisitUsModal open={visitUsOpen} onClose={() => setVisitUsOpen(false)} />
    </div>
  );
}

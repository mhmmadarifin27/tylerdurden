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
  size: string;
}

const PRODUCTS: Product[] = [
  // 1. JACKETS (10 products)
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
    id: "moto_bomber",
    name: "Delaware Moto Bomber",
    price: 380,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "new",
    tagline: "Heavy oil-slick cowhide designed for tarmac and fist fights.",
    description: "Built for speed, friction, and cold Delaware nights. Cut from full-grain heavy cowhide leather that has been treated to a custom distress finish. Features asymmetrical front zippers and thick shoulder padding.",
    details: [
      "100% full-grain oil-slick cowhide leather",
      "Asymmetrical heavy brass YKK front zippers",
      "Double reinforced padded shoulder and elbow zones",
      "Polyester quilted insulated inner lining",
      "Adjustable zippered cuffs with wind gussets"
    ]
  },
  {
    id: "field_jacket",
    name: "Sabotage Field Jacket",
    price: 210,
    image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "essential",
    tagline: "Vintage M-65 military silhouette with hidden pockets.",
    description: "The ultimate tactical workhorse. Crafted from tightly woven windproof cotton sateen in a faded olive drab. Packed with custom internal storage pockets and a packable protective hood.",
    details: [
      "Heavyweight military-grade cotton sateen",
      "Packable protective hood inside stand collar",
      "Six multi-utility outer and inner stash pockets",
      "Adjustable waist and hem drawstring cinch systems",
      "Heavy-duty brass zipper closure with storm flap"
    ]
  },
  {
    id: "shearling_coat",
    name: "Mayhem Shearling Coat",
    price: 480,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "limited",
    tagline: "Heavy-duty cold weather armor with a cracked leather shell.",
    description: "Defy the cold and look unapologetically commanding. Features a thick, plush inner shearling fleece bonded with a distressed, custom-cracked leather outer face. Double breasted with heavy toggle loops.",
    details: [
      "Ultra-thick premium natural sheepskin shearling",
      "Distressed cracked-leather outer finish",
      "Double-breasted front with industrial toggle loops",
      "Dual deep handwarmer side slant pockets",
      "Oversized protective fold-down shearling collar"
    ]
  },
  {
    id: "work_vest",
    name: "Paper Street Work Vest",
    price: 125,
    image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "essential",
    tagline: "Reinforced duck canvas for soap boiling and warehouse construction.",
    description: "A rugged layer built to withstand heavy industrial wear. Constructed from triple-stitched 12oz cotton duck canvas, treated with water and chemical stain-repellent finish. Features a thick rib-knit collar.",
    details: [
      "12oz ultra-durable ring-spun cotton duck canvas",
      "Thick rib-knit collar for draft protection",
      "Soft flannel-lined interior structure",
      "Triple-stitched main seams for burst protection",
      "Oversized raw brass front zipper utility closure"
    ]
  },
  {
    id: "corduroy_blouson",
    name: "Rebel Corduroy Blouson",
    price: 165,
    image: "https://images.unsplash.com/photo-1618898909019-010e4e234c55?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "new",
    tagline: "A vintage collared jacket in deep crimson corduroy.",
    description: "A rich, textured rebellion. Cut from a beautiful 8-wale cotton corduroy in our signature deep crimson. Styled with retro chest buttoned flap pockets, adjustable waist tabs, and a raw brass button front closure.",
    details: [
      "100% heavy cotton 8-wale textured corduroy",
      "Signature deep crimson pigment dye",
      "Dual chest flap pockets with shank button closures",
      "Adjustable buttoned tabs at the side waist",
      "Classic relaxed boxy retro blouson silhouette"
    ]
  },
  {
    id: "windbreaker",
    name: "Insomniac Windbreaker",
    price: 115,
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "essential",
    tagline: "Lightweight, rainproof, matte black shell for midnight operations.",
    description: "Perfect for nocturnal wanderings or warehouse operations. Made from high-density ripstop nylon with a water-resistant coating. Features reflective details and packable design for emergency deployment.",
    details: [
      "High-density ultra-light ripstop nylon shell",
      "Water-repellent PU exterior coating",
      "Drawcord adjustable hood and hem systems",
      "Packable into its own internal chest pocket",
      "Reflective seam details for visibility in low light"
    ]
  },
  {
    id: "denim_jacket",
    name: "Undercroft Denim Jacket",
    price: 175,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600&auto=format&fit=crop",
    category: "jackets",
    tag: "new",
    tagline: "Washed and distressed raw selvedge denim for direct action.",
    description: "Every jacket is completely unique. Hand-abraded and stone-washed to replicate years of active mechanical work. Constructed from a stiff 14.5oz Japanese selvedge denim.",
    details: [
      "14.5oz heavy Japanese selvedge raw indigo denim",
      "Custom hand-abraded distress detailing",
      "Signature red line selvedge detail on inner placket",
      "Dual side welt pockets and chest button pockets",
      "Solid copper branded shank button front closure"
    ]
  },

  // 2. TEES (10 products)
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
    id: "sabotage_tee",
    name: "Creative Sabotage Tee",
    price: 50,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "new",
    tagline: "Pre-distressed charcoal tee with hand-stenciled typography.",
    description: "A wearable manifesto. Hand-bleached and pigment dyed to a vintage charcoal black, featuring a custom hand-stenciled 'Creative Sabotage' print. Raw edge hem for an active, worn aesthetic.",
    details: [
      "100% heavyweight comb cotton construct",
      "Custom pigment-dyed vintage charcoal colorway",
      "Hand-bleached detailing (patterns may vary slightly)",
      "Screen printed hand-stencil text design",
      "Deconstructed raw roll edge bottom hem"
    ]
  },
  {
    id: "blueprint_tee",
    name: "Soap Blueprint Tee",
    price: 48,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "essential",
    tagline: "Technical illustration of lye-and-tallow molecular structure.",
    description: "The science behind chemical cleansing and structural rebuilding. Features a vintage blueprint print depicting the molecular chemical reaction required to create high-purity soap.",
    details: [
      "100% organic cotton medium-weight construction",
      "Distressed front graphic print detailing",
      "Comfortable regular fit layout",
      "Washed down blueprint indigo dye finish",
      "Reinforced twin-needle stitching on seams"
    ]
  },
  {
    id: "boxing_tank",
    name: "Wilmington Boxing Tank",
    price: 35,
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "essential",
    tagline: "Pure cotton athletic ribbed tank. Worn in the basement.",
    description: "Engineered for active physical combat. Features an ultra-elastic 2x2 ribbed construct that fits tight to the chest. Finished with heavy neck binding to resist stretching and tearing.",
    details: [
      "100% long-staple ring-spun cotton",
      "Highly elastic 2x2 traditional ribbed texture",
      "Deep scooped neck and wide armholes for mobility",
      "Heavy-duty binding on collar and armholes",
      "Faded athletic heather grey finish"
    ]
  },
  {
    id: "no_names_tee",
    name: "No Names Allowed Tee",
    price: 55,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "limited",
    tagline: "Washed out black with chemical scorch marks.",
    description: "In laundry, this garment has no label. In Project Mayhem, a member has no name. Made from high-durability combed jersey, treated with individual acid washes and realistic chemical scorches.",
    details: [
      "100% high-durability combed cotton jersey",
      "Acid-washed for unique vintage faded black tone",
      "Hand-finished scorch and distress details",
      "Completely blank exterior, no tags or labels",
      "Heavy rib mock-neck collar structure"
    ]
  },
  {
    id: "insomnia_tee",
    name: "Narrator Insomnia Tee",
    price: 45,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "essential",
    tagline: "Pale grey ring-spun cotton. Smells like cheap airline coffee.",
    description: "Wake up at SeaTac. Wake up at O'Hare. A lightweight, ultra-soft tee engineered for long, restless nights. Made from micro-brushed ring-spun cotton in insomniac pale grey.",
    details: [
      "100% micro-brushed soft ring-spun cotton",
      "Ultra-lightweight 150GSM summer knit construction",
      "Drapes softly and naturally around the torso",
      "Faded pale insomniac grey wash",
      "Comfortable itch-free printed neck label"
    ]
  },
  {
    id: "burn_henley",
    name: "Chemical Burn Henley",
    price: 65,
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "new",
    tagline: "Crimson waffle knit henley with rugged raw edges.",
    description: "This is a chemical burn. It hurts more than you can imagine. A heavily textured waffle knit henley with deep crimson pigment dye. Finished with raw edge detailing on placket and cuffs.",
    details: [
      "100% heavy textured waffle-knit cotton fabric",
      "Raw edge detailing on sleeves, neck, and hems",
      "Three-button neck placket with custom horn buttons",
      "Deep crimson industrial wash finish",
      "Fitted sleeves with extended rib cuffs"
    ]
  },
  {
    id: "combat_jersey_tee",
    name: "Mayhem Combat Jersey Tee",
    price: 58,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "essential",
    tagline: "Double-knit heavy cotton panel tee in athletic grey.",
    description: "Constructed like vintage sports practice gear. Features reinforced double-layer shoulders, flatlock main seams to avoid chafing, and side panel construction for ultimate torsional flexibility.",
    details: [
      "Heavyweight 320GSM double-knit cotton structure",
      "Reinforced double-layer shoulder panels",
      "Flatlock anti-chafing active seams",
      "Side knit panels for maximum flexibility",
      "Vintage athletic grey pigment wash"
    ]
  },
  {
    id: "soap_co_tee",
    name: "Paper Street Soap Co. Tee",
    price: 42,
    image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "new",
    tagline: "The original corporate disguise for Tyler's soap venture.",
    description: "Look like an honest businessman. Classic corporate merchandise tee in clean sand white, sporting a vintage screenprint of the Paper Street Soap Co. logo. High durability for daily operations.",
    details: [
      "100% ring-spun organic cotton jersey",
      "Vintage stenciled Soap Company logo print",
      "Faded sand white organic dye colorway",
      "Double-needle sleeve and bottom hems",
      "Pre-shrunk to retain shape wash after wash"
    ]
  },
  {
    id: "mock_longsleeve",
    name: "Undercroft Longsleeve",
    price: 60,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop",
    category: "tees",
    tag: "essential",
    tagline: "Distressed mock neck longsleeve in pitch black heavy jersey.",
    description: "Perfect for nocturnal assignments. A thick, structure-knit longsleeve with a comfortable mock neck collar. Features distressed, raw roll edges at cuffs and hem.",
    details: [
      "350GSM heavy cotton structure-knit jersey",
      "Comfortable mock neck collar design",
      "Raw roll-edge deconstructed cuff detailing",
      "Vat-dyed deep matte pitch black finish",
      "Reinforced shoulder and neck taping"
    ]
  },

  // 3. BOOTS (10 products)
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
    id: "sabotage_boots",
    name: "Sabotage Combat Boots",
    price: 290,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "new",
    tagline: "Matte black military spec leather with speed-lacing eyelets.",
    description: "Lace up and deploy. Built to strict military specifications. Features a water-resistant matte black leather body, hard composite toe inserts, and an industrial speed-lacing eyelet system.",
    details: [
      "Military-grade matte black cowhide leather",
      "Water-resistant sealed tongue and seams",
      "Composite hard toe protective insert",
      "Speed-lacing quick pull eyelet design",
      "Acid and oil resistant heavy lug sole"
    ]
  },
  {
    id: "moto_boots",
    name: "Paper Street Moto Boots",
    price: 310,
    image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "essential",
    tagline: "Heavy harness boots made from oil-soaked steerhide.",
    description: "Rugged elegance with maximum attitude. Crafted from massive, stiff oil-tanned steerhide leather, detailed with heavy steel ankle rings, adjustable instep straps, and a solid Cuban block heel.",
    details: [
      "Ultra-thick oil-soaked steerhide leather construct",
      "Classic harness layout with heavy steel rings",
      "Adjustable instep and shaft leather straps",
      "Durable Goodyear welt stitch construction",
      "Solid stacked leather Cuban heel block"
    ]
  },
  {
    id: "undercroft_boots",
    name: "Undercroft Work Boots",
    price: 260,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "new",
    tagline: "Classic steel-toe moc toe boots built for heavy labor.",
    description: "The baseline work boot for space monkeys. Hand-built from a sturdy oiled amber leather with a contrast white wedge traction sole. Steel toe insert protects your feet from falling heavy chemical drums.",
    details: [
      "Oiled premium amber leather exterior",
      "Reinforced internal steel toe cap protection",
      "Classic hand-stitched moc toe design details",
      "High-traction white rubber wedge outsole",
      "Rust-proof brass heavy speed hook hardware"
    ]
  },
  {
    id: "trench_boots",
    name: "Delaware Trench Boots",
    price: 320,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "essential",
    tagline: "Roughout leather trench boots that thrive on mud and concrete.",
    description: "Replicating WWII US Army service boots. Made from a rugged, scuff-resistant roughout leather in organic sand brown, built using Goodyear welt process and fitted with high-durability studded rubber soles.",
    details: [
      "Premium water-resistant roughout suede leather",
      "Goodyear welted fully recraftable construction",
      "Studded high-durability carbon rubber outsole",
      "Full leather lining inside for premium wear-in",
      "Includes flat waxed industrial cotton laces"
    ]
  },
  {
    id: "assault_boots",
    name: "Mayhem Assault Boots",
    price: 280,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "limited",
    tagline: "Tactical nylon-leather hybrid boots designed for stealth.",
    description: "Designed for immediate agility. The body combines a highly flexible ballistic nylon grid with reinforced leather panels. Built with lightweight athletic outsoles for sprint agility and zero noise footprints.",
    details: [
      "Ultra-tough 1200D ballistic nylon weave panels",
      "Full-grain leather high-wear protective zones",
      "Ultra-lightweight athletic EVA midsole system",
      "Non-slip silence-tread tactical rubber outsole",
      "Ergonomic padded collar and gusseted tongue"
    ]
  },
  {
    id: "chelsea_boots",
    name: "Insomniac Chelsea Boots",
    price: 245,
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "essential",
    tagline: "Distressed suede chelsea boots in deep slate grey.",
    description: "Slip on and drift through the night. Premium chelsea boots constructed from distressed, oil-stained slate grey calfskin suede. Heavy double elastic gore allows for fast, easy slip-on convenience.",
    details: [
      "Oil-stained distressed calfskin suede leather",
      "Double elastic gore pull-on side panels",
      "High durability leather pull tabs on shaft",
      "Flexible crepe rubber cushioning outsole",
      "Leather-lined cushioned footbed structure"
    ]
  },
  {
    id: "engineer_boots",
    name: "Warehouse Engineer Boots",
    price: 350,
    image: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "new",
    tagline: "Tall pull-on oil tanned leather engineer boots with brass buckles.",
    description: "The absolute peak of raw aesthetic authority. These tall pull-on engineer boots feature a heavy oil-tanned steerhide construct, double brass adjustment buckles, and reinforced instep guards.",
    details: [
      "Premium heavy-gauge oil tanned steerhide",
      "Tall 11-inch pull-on engineer boot silhouette",
      "Solid raw brass adjusting buckles and straps",
      "Heavy-duty double-stitched Goodyear welt",
      "Oil-resistant Vibram heavy duty outsole"
    ]
  },
  {
    id: "logger_boots",
    name: "Direct Action Logger Boots",
    price: 295,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "essential",
    tagline: "Heavy lug sole logger boots built to demolish corporate buildings.",
    description: "Stand your ground. Thick, oil-slick black leather logger boots built with an aggressive, deep-tread lug sole. Designed for climbing and working in chaotic industrial environments.",
    details: [
      "Premium oil-slicked heavy cowhide leather",
      "Aggressive deep-tread rubber lug sole system",
      "Reinforced steel shank inside mid-sole",
      "High-support 9-inch lace-up shaft construct",
      "Triple stitched load points for reinforcement"
    ]
  },
  {
    id: "derby_shoes",
    name: "Paper Street Derbys",
    price: 195,
    image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?q=80&w=600&auto=format&fit=crop",
    category: "boots",
    tag: "essential",
    tagline: "Scuffed up semi-formal derby shoes for looking presentable in group therapy.",
    description: "Look like you belong to civilized society. Classic formal derby shoes that have been hand-scuffed and oil-distressed. Ideal for hotel lobby navigation and attending multiple support groups.",
    details: [
      "Hand-distressed premium calfskin leather body",
      "Semi-formal three-eyelet open lace layout",
      "Hand-abraded scuffing for vintage character",
      "Durable leather outsole with rubber heel tab",
      "Breathable full leather interior lining"
    ]
  },

  // 4. JERSEYS (10 products)
  {
    id: "jersey",
    name: "Soap Company Jersey",
    price: 65,
    image: "/images/mayhem_jersey.png",
    category: "jerseys",
    tag: "new",
    tagline: "The athletic uniform of undercroft fight clubs.",
    description: "Vintage mesh athletic fit jersey in deep matte black. Features the iconic crimson contrast lettering and heavy double-knit fabric constructed to handle brutal physical drag and friction. Made for space monkeys.",
    details: [
      "High density nylon athletic mesh fabric",
      "Heat-pressed deep crimson printing",
      "Side slit vents for fluid mobility",
      "Reenforced hem stitching",
      "Breathable, heavy weight material"
    ]
  },
  {
    id: "boxing_jersey",
    name: "Wilmington Ring Jersey",
    price: 75,
    image: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "new",
    tagline: "Athletic number 9 jersey worn in underground championship bouts.",
    description: "A replica of the jersey worn by undercroft champions. Heavy double-knit athletic poly with a contrast collar. Features the stenciled '9' champion number print on the front and back.",
    details: [
      "Heavy double-knit athletic polyester weave",
      "Contrast crimson ribbed collar and cuff detailing",
      "Stenciled champion '9' front & back graphic print",
      "Classic relaxed boxy sports jersey fit drape",
      "Moisture-wicking active yarn technology"
    ]
  },
  {
    id: "mesh_jersey",
    name: "Paper Street Mesh Jersey",
    price: 70,
    image: "https://images.unsplash.com/photo-1519766304817-4f37bda74a27?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "essential",
    tagline: "Breathable crimson nylon mesh with gothic lettering.",
    description: "Unapologetically loud. Deep crimson nylon mesh jersey, heavily breathable and lightweight. Printed with custom gothic lettering reading 'Paper Street' across the chest.",
    details: [
      "Ultra-breathable premium nylon mesh weave",
      "Crimson pigment dye with heavy black screenprint",
      "Gothic 'Paper Street' chest text lettering design",
      "Ribbed crewneck collar with elastic recovery",
      "Split drop tail bottom hem for mobility"
    ]
  },
  {
    id: "hockey_jersey",
    name: "Mayhem Hockey Jersey",
    price: 110,
    image: "https://images.unsplash.com/photo-1579952367246-27a175363b60?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "limited",
    tagline: "Heavyweight double-knit hockey jersey with custom star patches.",
    description: "A heavy-duty shield against friction. Thick, double-knit polyester hockey jersey layout. Detailed with oversized contrast panels and custom hand-stitched star patches on both shoulders.",
    details: [
      "Super-heavyweight double-knit hockey mesh",
      "Hand-stitched custom star patches on shoulders",
      "V-neck ribbed sports collar construction",
      "Reinforced double elbow panels for protection",
      "Chaotic oversized fit designed for layering"
    ]
  },
  {
    id: "baseball_jersey",
    name: "Space Monkey Baseball Jersey",
    price: 85,
    image: "https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "essential",
    tagline: "Pinstripe black-on-black baseball button-up jersey.",
    description: "Stealth athletic style. Features a classic button-up baseball front closure, rendered in a subtle black-on-black vertical pinstripe cotton blend. Stenciled 'Project Mayhem' logo on the chest.",
    details: [
      "Medium weight cotton-poly pinstripe blend",
      "Black-on-black vertical sports pinstripe pattern",
      "Full button-up front placket closure design",
      "Curved drop baseball hem for casual drape",
      "Screenprinted stenciled chest branding detail"
    ]
  },
  {
    id: "varsity_jersey",
    name: "Undercroft Varsity Jersey",
    price: 95,
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "new",
    tagline: "Retro knit jersey with a wool felt '99' emblem.",
    description: "Commemorate the year of structural awakening. Classic retro-styled sports jersey constructed from flat-knit heavyweight cotton. Features a custom hand-applied wool felt '99' emblem on the chest.",
    details: [
      "Heavyweight flat-knit cotton sports jersey",
      "Hand-applied wool felt '99' chest emblem detail",
      "Contrast stripes knitted on the sleeves",
      "Ribbed crewneck collar and sleeve cuffs",
      "Pre-shrunk vintage wash treatment"
    ]
  },
  {
    id: "reaction_jersey",
    name: "Chemical Reaction Jersey",
    price: 80,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "essential",
    tagline: "Tie-dyed bleach splash jersey in lightweight high-wick fabric.",
    description: "Every jersey is an individual work of chaotic art. Made from high-wicking synthetic sports fabric, treated with hand-splashed bleach dye patterns. Features reflective stenciled logos.",
    details: [
      "High-wicking active lightweight synthetic fabric",
      "Individual bleach splash tie-dye treatment",
      "Reflective stenciled brand logo details",
      "Flatlock side seams for comfortable active wear",
      "Vented side hem ports for ventilation"
    ]
  },
  {
    id: "night_run_jersey",
    name: "Insomniac Night Run Jersey",
    price: 78,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "essential",
    tagline: "Reflective dark grey jersey designed for urban night ops.",
    description: "Stealth visibility. Deep slate grey athletic knit jersey featuring a fully reflective stenciled pattern across the chest and shoulders, charging in ambient light to glow in dark spaces.",
    details: [
      "Advanced photoluminescent reflective stencils",
      "Slate grey moisture-wicking active knit jersey",
      "Ergonomic raglan sleeve layout for mobility",
      "Drop-tail split hem for athletic protection",
      "Super breathable mesh panels under arms"
    ]
  },
  {
    id: "raglan_jersey",
    name: "Delaware Raglan Jersey",
    price: 68,
    image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "essential",
    tagline: "Vintage 3/4 sleeve raglan jersey in cream and navy blue.",
    description: "Classic American athletic silhouette. Made from a comfortable slub cotton jersey in a retro cream and washed navy color block. Distressed collar edge adds immediate vintage character.",
    details: [
      "100% slub cotton lightweight textured knit",
      "Retro cream body and washed navy sleeve blocks",
      "3/4 length raglan active shoulder sleeves",
      "Distressed collar edge and sleeve hem details",
      "Vintage soft-feel front chest printing"
    ]
  },
  {
    id: "longline_jersey",
    name: "Soap Maker Long Jersey",
    price: 90,
    image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?q=80&w=600&auto=format&fit=crop",
    category: "jerseys",
    tag: "new",
    tagline: "Oversized longline jersey built for dynamic movements.",
    description: "Drape yourself in comfort. This oversized longline jersey is built from ultra-heavy loopback sports cotton, featuring deep side slits and a long protective fit. Ideal for active physical labor.",
    details: [
      "400GSM loopback ultra-heavy knit sports cotton",
      "Longline elongated silhouette construction",
      "Deep side vents with reinforced herringbone tabs",
      "Ribbed sleeve cuffs and raw hem details",
      "Faded pigment washed black color finish"
    ]
  },

  // 5. ACCESSORIES (10 products)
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
    image: "/images/hero_bg.png",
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
  },
  {
    id: "tactical_gloves",
    name: "Mayhem Combat Gloves",
    price: 65,
    image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f7?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "essential",
    tagline: "Fingerless high-grade leather tactical gloves.",
    description: "Get a grip on raw physical labor. These high-grade distressed leather combat gloves feature a fingerless layout for manual soap pouring dexterity, padded knuckle inserts, and a secure double Velcro wrist wrap.",
    details: [
      "100% thick grain distressed cowhide leather",
      "Fingerless tactical cut for sensory dexterity",
      "Padded carbon-fiber style knuckle shock guards",
      "Double-wrap secure Velcro wrist strap support",
      "Soft moisture-wicking synthetic inner lining"
    ]
  },
  {
    id: "canvas_backpack",
    name: "Sabotage Canvas Pack",
    price: 145,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "essential",
    tagline: "Heavy waxed canvas pack with pockets for chemical supplies.",
    description: "Carry the tools of creative demolition. Massive, heavy waxed cotton canvas backpack, detailed with industrial brass buckles, heavy leather straps, and specialized side pockets designed to carry chemical supplies safely.",
    details: [
      "18oz heavy-duty waxed cotton canvas construct",
      "100% genuine bridle leather reinforcing straps",
      "Custom metal brass hardware and buckle closures",
      "Water-resistant inner lining with laptop sleeve",
      "Oversized multi-utility exterior pocket layout"
    ]
  },
  {
    id: "star_ring",
    name: "Project Star Ring",
    price: 85,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "new",
    tagline: "Heavy raw sterling silver signet ring with the Mayhem star emblem.",
    description: "A permanent insignia of raw commitment. Heavyweight raw sterling silver signet ring, featuring a hand-engraved Project Mayhem star emblem on a textured rectangular face. Built to ding and scratch over time.",
    details: [
      "Solid 925 raw sterling silver structural build",
      "Hand-engraved stenciled star insignia emblem",
      "Textured vintage oxidized shadow detailing",
      "Square flat signet face design structure",
      "Comes in custom raw metal carry case box"
    ]
  },
  {
    id: "leather_apron",
    name: "Lye-Resistant Apron",
    price: 160,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=600&auto=format&fit=crop",
    category: "accessories",
    tag: "essential",
    tagline: "Thick oil-tanned steerhide apron for workshop operations.",
    description: "Protect your uniform during chemical extraction. Constructed from thick, oil-tanned water and lye-resistant cowhide leather. Fitted with an adjustable heavy webbing cross-back harness to distribute load weight.",
    details: [
      "Heavy oil-tanned split-leg cowhide leather",
      "Adjustable canvas webbing cross-back harness",
      "Solid brass grommets and rivet reinforcements",
      "Dual chest pencil pockets and large utility pouch",
      "Fully water, grease, and lye-resistant finish"
    ]
  },

  // 6. PANTS (10 products)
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
    id: "work_pants",
    name: "Mayhem Work Pants",
    price: 135,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "new",
    tagline: "Double-knees reinforced utility work pants in sand duck canvas.",
    description: "Built for heavy industrial operations. Crafted from a stiff, heavy-duty 12oz cotton duck canvas, reinforced with double-layer knees, utility tool pockets, and a classic hammer loop side strap.",
    details: [
      "12oz ultra-stiff ring-spun cotton duck canvas",
      "Double-layer fabric knees with dirt cleanout ports",
      "Left-leg hammer loop strap and side utility pocket",
      "Heavy-duty triple-stitched main structural seams",
      "Relaxed fit through thigh with straight bootcut leg"
    ]
  },
  {
    id: "sweatpants",
    name: "Undercroft Sweatpants",
    price: 95,
    image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "essential",
    tagline: "450GSM loopback cotton joggers designed for warmups and street ops.",
    description: "Ultimate warmth and durability. Constructed from an insanely heavy 450GSM loopback organic cotton. Features deep zippered hand pockets to stash operational equipment safely.",
    details: [
      "Ultra-heavyweight 450GSM organic loopback cotton",
      "Heavy rib knit waistband and ankle cuff blocks",
      "Dual deep side pocket entries with hidden zippers",
      "Tonal star logo embroidery on left thigh pocket",
      "Thick braided drawcord adjusting waist system"
    ]
  },
  {
    id: "combat_trousers",
    name: "Project Combat Pants",
    price: 150,
    image: "https://images.unsplash.com/photo-1517462964-21fdcec3f25b?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "essential",
    tagline: "Tactical ripstop combat pants with ankle drawstrings.",
    description: "Stealth utility. High durability combat trousers constructed from a cross-weave cotton ripstop grid, detailed with custom reinforced seat and knee panels, multi-utility cargo pockets, and ankle cinch cords.",
    details: [
      "Tough high-density cotton ripstop grid weave",
      "Reinforced seat panel and articulated knee joints",
      "Drawstring cinch cords inside bottom ankle cuffs",
      "Adjustable buttoned waist tab cinch systems",
      "Faded military black pigment washed finish"
    ]
  },
  {
    id: "night_chinos",
    name: "Insomniac Night Chinos",
    price: 110,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "essential",
    tagline: "Tough cotton twill chinos in deep olive. Built to outlive standard office wear.",
    description: "Destroy corporate dress codes. Sturdy, heavy cotton twill chinos dyed in a deep, dark olive green. Cut in a modern straight relaxed layout that bridges office presentability and street ops utility.",
    details: [
      "Premium heavy combed cotton twill construct",
      "Straight leg relaxed contemporary drape silhouette",
      "Dual rear welted pockets with button closures",
      "Deep olive green volcanic mineral wash finish",
      "Heavy-duty brass zipper fly and button waist"
    ]
  },
  {
    id: "denim_shorts",
    name: "Sabotage Denim Shorts",
    price: 85,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "new",
    tagline: "Cutoff vintage denim shorts with heavily frayed hems.",
    description: "Summer deconstruction. Heavy raw blue denim shorts that have been hand-cut and heavily abraded along the bottom cuffs to produce a vintage, frayed aesthetic character.",
    details: [
      "13.5oz washed blue cotton selvedge denim",
      "Deconstructed hand-frayed raw bottom hem details",
      "Button fly closure with solid copper hardware",
      "Classic five pocket vintage work layout design",
      "Pre-shrunk and stone-washed for soft wear-in"
    ]
  },
  {
    id: "leather_pants",
    name: "Warehouse Leather Pants",
    price: 260,
    image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "limited",
    tagline: "Heavy black leather pants built for maximum visual and physical impact.",
    description: "Make an absolute statement. Made from premium, thick black cowhide leather that has been treated for a custom matte, raw finish. Articulated knee joints and full polyester interior lining.",
    details: [
      "100% thick cowhide leather with matte black dye",
      "Smooth polyester lining throughout for comfort",
      "Articulated joint panels at the knees for flexibility",
      "Classic five pocket denim layout structural design",
      "Goodyear welt stitched belt loop reinforcements"
    ]
  },
  {
    id: "selvedge_denim",
    name: "Delaware Selvedge Denim",
    price: 165,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "essential",
    tagline: "Ultra-heavy 16oz raw indigo selvedge denim. Stiff enough to stand on its own.",
    description: "The ultimate raw experience. Stiff, unwashed 16oz ultra-heavy Japanese selvedge denim. Built for heavy structural break-ins. This denim develops completely custom crease patterns based on your movements.",
    details: [
      "16oz ultra-heavy unwashed raw Japanese denim",
      "Stiff raw structure designed for deep custom wear-ins",
      "Red-line selvedge detail visible on outer cuff rolls",
      "Solid steel branded button fly placket closures",
      "Hidden copper rivets reinforcing the back pockets"
    ]
  },
  {
    id: "cargo_shorts",
    name: "Project Cargo Shorts",
    price: 90,
    image: "https://images.unsplash.com/photo-1565084888279-aca607ecad0c?q=80&w=600&auto=format&fit=crop",
    category: "pants",
    tag: "essential",
    tagline: "Heavy-duty multi-pocket canvas shorts in faded military black.",
    description: "Comfort and massive utility in warm weather operations. Sturdy double-knee canvas cargo shorts, finished in an acid-washed faded military black. Features oversized snap cargo side pockets.",
    details: [
      "10oz heavy cotton canvas structure weave",
      "Oversized multi-pocket cargo utility layout system",
      "Faded military black acid washed dye finish",
      "Double reinforced seat panel for protection",
      "Rust-proof zinc snap closures on pocket flaps"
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

  // Remove from cart
  const removeFromCart = (productId: string, size: string) => {
    setCart((prevCart) => prevCart.filter((item) => !(item.product.id === productId && item.size === size)));
  };

  // Update quantity
  const updateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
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
      (item) => `• ${item.product.name} (Size: ${item.size}) x ${item.quantity} ($${item.product.price * item.quantity})`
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



        </div>
      </section>

      {/* SECTION 5: FOOTER */}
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
                      key={`${item.product.id}-${item.size}`}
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
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="font-sans text-[9px] text-[#cc0000] uppercase font-bold">${item.product.price}</span>
                              <span className="text-[9px] text-gray-500 font-sans tracking-widest uppercase font-semibold">Size: {item.size}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.size)}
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
                              onClick={() => updateQuantity(item.product.id, item.size, -1)}
                              className="px-2 py-0.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 font-sans text-xs text-white font-semibold select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, 1)}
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
                      addToCart(activeProductModal, selectedSize, modalQuantity);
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

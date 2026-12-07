export interface Product {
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

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}

export const PRODUCTS: Product[] = [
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

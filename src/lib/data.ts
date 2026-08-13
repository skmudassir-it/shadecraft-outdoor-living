import {
  Umbrella,
  Sun,
  TreePine,
  Home,
  Zap,
  Layers,
  RefreshCw,
  Compass,
  ShieldCheck,
  Hammer,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "ShadeCraft Outdoor Living",
  url: "https://shadecraft-outdoor-living.amsitservices.com",
  phone: "(973) 555-0147",
  phoneHref: "tel:+19735550147",
  email: "hello@shadecraftoutdoorliving.com",
  address: "214 Garden Lane, Montclair, NJ 07042",
  hours: "Mon–Sat, 8am–6pm",
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  hero: string;
  image: string;
  icon: LucideIcon;
  description: string[];
  features: string[];
  idealFor: string;
};

export const services: Service[] = [
  {
    slug: "custom-awnings",
    title: "Custom Awnings",
    tagline: "Bespoke fabric awnings tailored to your home's architecture",
    hero: "Bespoke fabric awnings designed around your home's architecture — cut, stitched and fitted to the inch.",
    image: "service-custom-awning.jpg",
    icon: Umbrella,
    description: [
      "A great awning does more than block the sun — it frames your home, extends your living space and adds instant curb appeal. Every ShadeCraft awning starts with an on-site design survey, where we measure your elevations, study the light and talk through how you actually use your outdoor space.",
      "From there our designers spec the perfect combination of profile, projection and fabric. We work with solution-dyed, marine-grade textiles in hundreds of colors and stripe patterns, matched to your trim and landscaping — then our own fabrication shop builds it and our installers fit it to the millimeter.",
    ],
    features: [
      "Custom pattern and color matching to your home",
      "Marine-grade, solution-dyed fade-resistant fabrics",
      "Heavy-duty powder-coated aluminum frames",
      "Seamless installation by our in-house crew",
    ],
    idealFor:
      "Homes with large windows, south-facing facades and dining terraces that need stylish, durable sun control.",
  },
  {
    slug: "retractable-awnings",
    title: "Retractable Awnings",
    tagline: "Shade on demand, from a crank or your phone",
    hero: "Shade on demand — extend a cool canopy over your deck or retract it for full sun with a crank or a tap on your phone.",
    image: "service-retractable-awnings.jpg",
    icon: Sun,
    description: [
      "Retractable awnings give you the best of both worlds: a cool, shaded room outdoors when you want it, and an open, sun-soaked deck the moment you don't. Our cassette-housed systems glide out silently on heavy-duty arms and fold away completely when not in use.",
      "Choose a classic manual crank for simplicity, or upgrade to full motorization with wind and sun sensors that extend and retract your awning automatically — protecting the fabric while you're away and welcoming you home to perfect shade.",
    ],
    features: [
      "Manual crank or full motorization options",
      "Wind, sun and rain sensor automation",
      "Compact cassette housings that hide the fabric",
      "Heat-rejecting, water-repellent fabrics",
    ],
    idealFor:
      "Decks, balconies and cafe-style windows where you want flexible shade that disappears when you don't need it.",
  },
  {
    slug: "pergola-design-build",
    title: "Pergola Design & Build",
    tagline: "Timber and aluminum pergolas, designed and built in-house",
    hero: "Timber and aluminum pergolas designed, engineered and built by our in-house team — from intimate garden nooks to full entertaining pavilions.",
    image: "service-pergola-design-build.jpg",
    icon: TreePine,
    description: [
      "A pergola is the heart of a great outdoor room. Our design-build team handles everything: structural engineering, material selection, footings, drainage and finish. We build in clear cedar, ipe and sustainably sourced hardwoods, as well as low-maintenance powder-coated aluminum.",
      "Every pergola is engineered to its site — snow loads, wind exposure and roof pitch all factored in — then built by the same craftspeople who designed it. Add integrated lighting, ceiling fans, motorized louvers or climbing-plant trellises to make it truly yours.",
    ],
    features: [
      "In-house structural engineering and permitting",
      "Cedar, ipe or powder-coated aluminum construction",
      "Integrated lighting, fans and motorized louvers",
      "Built-in drainage and concealed gutter systems",
    ],
    idealFor:
      "Homeowners who want a permanent, architectural outdoor room — from cozy garden nooks to full entertaining pavilions.",
  },
  {
    slug: "patio-covers",
    title: "Patio Covers",
    tagline: "Solid, all-weather covers for year-round living",
    hero: "Solid, low-maintenance patio covers that turn sun-baked concrete into all-weather living space.",
    image: "service-patio-covers.jpg",
    icon: Home,
    description: [
      "If you want year-round protection — rain, hail or blazing sun — a solid patio cover is the answer. Our insulated roof panels keep the space dramatically cooler in summer, shed water cleanly through integrated gutters, and tie seamlessly into your home's roofline.",
      "We design covers for attached patios, walkways and side yards, with recessed lighting, ceiling fans, speakers and heaters built right into the structure. The result is a dry, comfortable room outdoors that you'll use in every season.",
    ],
    features: [
      "Insulated solid roof panels for heat and rain protection",
      "Seamless integration with your home's roofline",
      "Recessed lighting, fans and heater provisions",
      "Rain-ready integrated guttering and downspouts",
    ],
    idealFor:
      "Patios and walkways that sit unused because of sun, rain or heat — spaces that deserve to be four-season living areas.",
  },
  {
    slug: "motorized-shade-systems",
    title: "Motorized Shade Systems",
    tagline: "Whole-yard shade control from one remote",
    hero: "Whole-yard shade control from one remote — retractable awnings, screens and louvers that respond to sun, wind and schedule.",
    image: "service-motorized-shade.jpg",
    icon: Zap,
    description: [
      "Modern shade is a system, not a single product. We integrate retractable awnings, drop screens, pergola louvers and curtains into one coordinated, motorized network you can control from a wall keypad, a remote or your phone — anywhere in the world.",
      "Sensors do the thinking: sun sensors retract fabric to protect it during storms, wind sensors auto-tuck awnings in high gusts, and timers set the perfect scene for every evening. We work with all major smart-home platforms, including Control4, Savant, Lutron and HomeKit.",
    ],
    features: [
      "Wall, remote, app and voice control options",
      "Sun, wind and rain sensors that protect your fabric",
      "Quiet, whisper-grade tubular motors",
      "Smart home integration (Control4, Lutron, HomeKit)",
    ],
    idealFor:
      "Homes with multiple shade zones that want effortless, automated control — and protection for expensive fabric.",
  },
  {
    slug: "outdoor-curtains-screens",
    title: "Outdoor Curtains & Screens",
    tagline: "Soft fabrics and privacy screens for elegance and comfort",
    hero: "Soft outdoor curtains and privacy screens that add elegance, block evening glare and keep bugs at bay.",
    image: "service-outdoor-curtains-screens.jpg",
    icon: Layers,
    description: [
      "Outdoor curtains soften a space like nothing else. Draped along a pergola or veranda, they filter the low evening sun, create privacy from neighbors and add a layer of warmth and elegance to outdoor dining.",
      "We supply fade-resistant indoor-outdoor fabrics on stainless tracks and hardware, plus retractable bug screens that keep patios comfortable on summer evenings. Choose sheer weaves for light filtering, blackout weaves for media rooms, or mesh screens for insect protection.",
    ],
    features: [
      "Fade-resistant, mildew-resistant outdoor fabrics",
      "Privacy, bug-screen and blackout options",
      "Stainless steel tracks, cables and hardware",
      "Seasonal install and storage service available",
    ],
    idealFor:
      "Verandas, pergolas and screened-in areas that need softness, privacy and relief from evening glare and insects.",
  },
  {
    slug: "shade-fabric-replacement",
    title: "Shade Fabric Replacement",
    tagline: "Revitalize tired awnings and canopies in a single day",
    hero: "Revitalize tired awnings and pergola canopies with fresh, modern fabric — often in a single day.",
    image: "service-shade-fabric-replacement.jpg",
    icon: RefreshCw,
    description: [
      "Sun-faded, torn or dated awning fabric doesn't mean a new frame. We re-cover existing awnings and pergola canopies with modern, solution-dyed fabric — often for a fraction of the cost of a full replacement, and usually in a single day.",
      "Our technicians measure on site, help you choose from hundreds of fabrics and stripes, then re-cover, re-stitch and re-tension your existing frame. We also inspect arms, springs and hardware, replacing worn parts so your refreshed awning lasts another decade.",
    ],
    features: [
      "On-site measurement and color consultation",
      "Hundreds of fabric and stripe options in stock",
      "Frame, arm and hardware inspection and repair",
      "Same-week scheduling, most jobs done in one day",
    ],
    idealFor:
      "Owners of quality awnings with faded or damaged fabric who want the look of new for a fraction of the price.",
  },
];

export const features = [
  {
    icon: Compass,
    title: "Bespoke Design",
    text: "Every home is different. We design shade systems around your architecture, views and lifestyle — never off a catalogue.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Materials",
    text: "Marine-grade fabrics, powder-coated aluminum and kiln-dried timber, all built to shrug off sun, wind and rain.",
  },
  {
    icon: Hammer,
    title: "Expert Craftsmanship",
    text: "In-house design-build teams with 18+ years of installation experience on every single project.",
  },
  {
    icon: Zap,
    title: "Smart Control",
    text: "Integrate your shades with smart home systems, sensors and remote control for effortless, automated comfort.",
  },
  {
    icon: BadgeCheck,
    title: "12-Year Warranty",
    text: "Industry-leading workmanship warranty backed by our own service crew — we stand behind every build.",
  },
  {
    icon: Layers,
    title: "One Team, End to End",
    text: "From first sketch to final install: one quote, one team, no subcontractor surprises, no finger-pointing.",
  },
];

export const stats = [
  { value: "18+", label: "Years in business" },
  { value: "850+", label: "Projects completed" },
  { value: "4.9/5", label: "Average client rating" },
  { value: "12-yr", label: "Workmanship warranty" },
];

export const testimonials = [
  {
    name: "Margaret H.",
    location: "Montclair, NJ",
    service: "Custom Awnings",
    quote:
      "ShadeCraft designed awnings that look like they grew out of our 1920s porch. The team was meticulous — measured twice, installed once, and the fabric quality is stunning.",
  },
  {
    name: "David & Priya R.",
    location: "Maplewood, NJ",
    service: "Pergola Design & Build",
    quote:
      "Our pergola is the most-used room in the house. The engineers nailed the drainage, the lights are magical at dusk, and it was done exactly on the promised date.",
  },
  {
    name: "Karen T.",
    location: "Summit, NJ",
    service: "Motorized Shade Systems",
    quote:
      "We control awnings, screens and curtains from one app. The sensors are genius — our fabric has never once been caught out in wind or rain.",
  },
  {
    name: "James O.",
    location: "West Orange, NJ",
    service: "Patio Covers",
    quote:
      "The patio cover transformed a scorching concrete slab into a shaded dining room we use every single evening. Recessed lighting was the perfect touch.",
  },
  {
    name: "Elena & Marco S.",
    location: "Bloomfield, NJ",
    service: "Shade Fabric Replacement",
    quote:
      "They re-covered our old awning in one morning. It looks brand new and cost a third of replacement. Polite, tidy, and fast.",
  },
];

export const faqs = [
  {
    q: "How much does a custom awning or pergola cost?",
    a: "Most custom awnings land between $3,500 and $9,000 installed, while timber pergolas typically range from $12,000 to $35,000 depending on size, material and features. Every project is quoted individually after a free on-site survey — and the consultation fee is credited toward your build.",
  },
  {
    q: "How long does a typical project take?",
    a: "Awnings are usually installed within 2–3 weeks of design sign-off, with most installs completed in a single day. Pergolas and patio covers take 4–8 weeks from survey to completion, including engineering, permitting and fabrication. We agree a firm schedule up front and hit it.",
  },
  {
    q: "Which materials do you recommend?",
    a: "For fabric we use solution-dyed, marine-grade acrylics that carry 10-year color warranties. For structure, we build in clear cedar, ipe and powder-coated aluminum. We'll walk you through samples and recommend the right combination for your exposure, climate and budget.",
  },
  {
    q: "Can my shades be motorized or linked to my smart home?",
    a: "Absolutely. Most of our systems can be motorized, and we integrate with Control4, Savant, Lutron, HomeKit and Alexa. Sun and wind sensors can extend and retract everything automatically so your fabric is always protected.",
  },
  {
    q: "What does your warranty cover?",
    a: "Our 12-year workmanship warranty covers all installation and fabrication defects. Fabric carries the manufacturer's 10-year color and 5-year structural warranty, and motors are covered for 5 years. We service what we build — that's the point of an in-house team.",
  },
  {
    q: "Do you handle permits and HOA approvals?",
    a: "Yes. Our design-build team prepares engineering drawings, submits permit applications and works directly with HOA architectural committees on your behalf — so you don't have to chase paperwork.",
  },
];

export type Project = {
  title: string;
  location: string;
  tags: string[];
  image: string;
  description: string;
  results: string[];
};

export const projects: Project[] = [
  {
    title: "The Maplewood Retreat",
    location: "Maplewood, NJ",
    tags: ["Motorized Pergola", "Outdoor Lighting"],
    image: "project-1.jpg",
    description:
      "A full backyard transformation centered on a 20x14 motorized louvered pergola with integrated LED lighting, a built-in fire pit and sensor-driven shade panels.",
    results: ["Louvered roof with 0–90° light control", "App-controlled shade scenes", "Completed in 6 weeks"],
  },
  {
    title: "Harbor Lane Veranda",
    location: "Bay Head, NJ",
    tags: ["Retractable Awnings", "Outdoor Curtains"],
    image: "project-2.jpg",
    description:
      "Coastal weather is brutal on shade fabric. We specified a full cassette retractable awning system plus weather-resistant curtains that withstand salt air and sea breeze.",
    results: ["Marine-grade coastal fabric package", "Wind-sensor auto-retract", "Veranda usable year-round"],
  },
  {
    title: "The Garden Courtyard",
    location: "Princeton, NJ",
    tags: ["Timber Pergola", "Climbing Plants"],
    image: "project-3.jpg",
    description:
      "A freestanding clear-cedar pergola with an integrated trellis system for climbing jasmine, designed to shade a sun-drenched courtyard daybed and lounge.",
    results: ["Cedar pergola with integrated trellis", "Sun-dappled seating all afternoon", "Built with zero damage to existing plantings"],
  },
  {
    title: "Poolside Pavilion",
    location: "Short Hills, NJ",
    tags: ["Patio Cover", "Shade System"],
    image: "project-4.jpg",
    description:
      "A 24x16 insulated patio cover over the poolside lounge, with recessed lighting, ceiling fans and motorized drop screens for afternoon glare control.",
    results: ["Insulated roof — 15°F cooler in summer", "Motorized drop screens", "Integrated audio and lighting"],
  },
];

export const tiers = [
  {
    name: "Design Consultation",
    price: "$350",
    priceNote: "credited toward your build",
    popular: false,
    features: [
      "On-site measurement and sun survey",
      "3D design concept and render",
      "Fabric and material samples",
      "Detailed itemized quote",
    ],
  },
  {
    name: "Signature Build",
    price: "from $12,900",
    priceNote: "typical awning or pergola project",
    popular: true,
    features: [
      "Everything in Design Consultation",
      "Custom fabrication in our shop",
      "Professional installation by our crew",
      "12-year workmanship warranty",
      "Post-install service check",
    ],
  },
  {
    name: "Full Shade System",
    price: "from $24,500",
    priceNote: "multi-zone motorized systems",
    popular: false,
    features: [
      "Everything in Signature Build",
      "Multi-zone motorized shade control",
      "Smart home and sensor integration",
      "Integrated lighting, fans and heating",
      "Priority service membership",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

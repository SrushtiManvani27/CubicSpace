/**
 * CUBIC SPACE — ARCHITECTURAL & INTERIOR GLASS SERVICES
 * 11 Core Glass & Profile Partition Services
 */

const CubicData = {
  // Glass library: three categories, each with its own inner page (#glass-<id>)
  glass: [
    {
      id: "transparent",
      title: "Transparent",
      tagline: "Clear and tinted glass that keeps rooms open and full of light.",
      cover: "assets/images/products/office-partitions.jpg",
      finishes: [
        { id: "clear-float", name: "Classic Clear", group: "Clear", desc: "Everyday clear glass with a faint green edge. A simple, dependable choice for partitions and doors.", uses: ["Office partitions", "Sliding doors", "Railings"] },
        { id: "low-iron-crystal", name: "Low-Iron Crystal", group: "Clear", desc: "Extra-clear glass without the usual green tint, so colours behind it stay true.", uses: ["Shower enclosures", "Display wardrobes", "Railings"] },
        { id: "euro-grey", name: "Euro Grey", group: "Tinted", desc: "A cool, neutral grey that softens glare and suits modern offices and studios.", uses: ["Office partitions", "Wardrobes", "Folding doors"] },
        { id: "deep-grey", name: "Deep Grey", group: "Tinted", desc: "A darker grey tint for stronger glare control and a bold, modern look.", uses: ["Office partitions", "Wardrobes"] },
        { id: "smoked-bronze", name: "Smoked Bronze", group: "Tinted", desc: "A warm bronze tint that pairs well with wood, brass, and evening lighting.", uses: ["Wardrobes", "Living room dividers", "Profile shutters"] },
        { id: "dark-bronze", name: "Dark Bronze", group: "Tinted", desc: "A deep, rich bronze that adds warmth and a sense of privacy.", uses: ["Wardrobes", "Profile shutters"] },
        { id: "amber-gold", name: "Amber Gold", group: "Tinted", desc: "A sunny golden tint that gives any light a warm glow.", uses: ["Feature partitions", "Bars and dining areas"] },
        { id: "rose-blush", name: "Rose Blush", group: "Tinted", desc: "A gentle pink tint for soft, elegant interiors.", uses: ["Dressing rooms", "Boutique interiors"] },
        { id: "ocean-blue", name: "Ocean Blue", group: "Tinted", desc: "A fresh blue tint for spaces that need a calm splash of colour.", uses: ["Feature partitions", "Commercial interiors"] },
        { id: "sea-green", name: "Sea Green", group: "Tinted", desc: "A soft green tint that sits naturally beside plants, stone, and daylight.", uses: ["Balcony doors", "Shower enclosures"] }
      ]
    },
    {
      id: "translucent",
      title: "Translucent",
      tagline: "Textured, fabric, and mesh glass that lets light in and keeps privacy.",
      cover: "assets/images/products/synchronize-sliding-fabric.jpg",
      finishes: [
        { id: "fabric-linen", name: "Fabric Linen", group: "Fabric", desc: "Natural linen-look weave sealed between two sheets of glass. Our premium pick for soft, warm privacy.", uses: ["Synchronize sliding", "Bedroom dividers", "Wardrobes"] },
        { id: "fabric-charcoal", name: "Fabric Charcoal", group: "Fabric", desc: "A dark woven interlayer that gives glass the depth of fine cloth.", uses: ["Office cabins", "Wardrobes", "Feature doors"] },
        { id: "fine-reeded", name: "Fine Reeded", group: "Fluted", desc: "Slim vertical ribs that blur the view into elegant lines while light passes through.", uses: ["Telescopic sliding", "Kitchen dividers", "Shutters"] },
        { id: "square-fluted", name: "Square Fluted", group: "Fluted", desc: "Crisp, straight-edged channels in a cool blue tone that slice the view into neat strips.", uses: ["Office partitions", "Sliding doors"] },
        { id: "square-fluted-soft", name: "Square Fluted Soft", group: "Fluted", desc: "The same straight channels with a frosted back for a calmer, more private look.", uses: ["Bedroom dividers", "Washroom doors"] },
        { id: "wide-reeded", name: "Wide Reeded", group: "Fluted", desc: "Broad, bold ribs with a stronger rhythm for larger panels.", uses: ["Room dividers", "Reception areas"] },
        { id: "wide-reeded-soft", name: "Wide Reeded Soft", group: "Fluted", desc: "Broad ribs with a frosted back, giving a gentle glow and extra privacy.", uses: ["Shower enclosures", "Room dividers"] },
        { id: "bronze-reeded", name: "Bronze Reeded", group: "Fluted", desc: "Vertical ribs in a warm bronze tone, for texture and colour together.", uses: ["Wardrobes", "Living room dividers"] },
        { id: "cross-reeded", name: "Cross Reeded", group: "Fluted", desc: "Ribs in both directions form a fine grid that hides detail and sparkles in light.", uses: ["Washroom doors", "Cabinet shutters"] },
        { id: "pinstripe", name: "Pinstripe", group: "Fluted", desc: "Slim, evenly spaced lines in a warm bronze tone. Tailored and understated.", uses: ["Office cabins", "Wardrobes"] },
        { id: "pinstripe-soft", name: "Pinstripe Soft", group: "Fluted", desc: "Fine bronze pinstripes softened by a frosted back.", uses: ["Meeting rooms", "Wardrobe shutters"] },
        { id: "linear-stripe", name: "Linear Stripe", group: "Fluted", desc: "Ribs of mixed widths in a light blue tint, for a freer, less formal rhythm.", uses: ["Feature partitions", "Entrance doors"] },
        { id: "linear-stripe-soft", name: "Linear Stripe Soft", group: "Fluted", desc: "Mixed-width ribs with a frosted back that hides detail and keeps the light.", uses: ["Bathroom doors", "Room dividers"] },
        { id: "ripple", name: "Ripple", group: "Textured", desc: "Flowing horizontal waves, like light moving across water.", uses: ["Shower enclosures", "Feature panels"] },
        { id: "flowing-lines", name: "Flowing Lines", group: "Textured", desc: "Long, wandering vertical curves in blue, like water running down a window.", uses: ["Feature panels", "Shower enclosures"] },
        { id: "flowing-lines-soft", name: "Flowing Lines Soft", group: "Textured", desc: "Gentle vertical curves in bronze with a frosted back.", uses: ["Bedroom dividers", "Wardrobes"] },
        { id: "cloud", name: "Cloud", group: "Textured", desc: "A gently dimpled surface that breaks up shapes without darkening the room.", uses: ["Bathroom windows", "Entrance doors"] },
        { id: "basket-weave", name: "Basket Weave", group: "Textured", desc: "A woven pattern of raised squares in golden amber that catches the light.", uses: ["Cabinet shutters", "Feature doors"] },
        { id: "basket-weave-soft", name: "Basket Weave Soft", group: "Textured", desc: "The woven pattern in soft bronze with a frosted back.", uses: ["Wardrobes", "Room dividers"] },
        { id: "diamond", name: "Diamond", group: "Textured", desc: "Small faceted diamonds that turn everything behind them into a jewel-like pattern.", uses: ["Reception areas", "Cabinet shutters"] },
        { id: "diamond-soft", name: "Diamond Soft", group: "Textured", desc: "Faceted diamonds with a frosted back for quiet sparkle and more privacy.", uses: ["Washroom doors", "Shutters"] },
        { id: "swirl", name: "Swirl", group: "Textured", desc: "Fine, looping contours in blue with a hand-drawn feel.", uses: ["Feature panels", "Living room dividers"] },
        { id: "swirl-soft", name: "Swirl Soft", group: "Textured", desc: "Delicate looping contours over a pale frosted back.", uses: ["Bathroom doors", "Room dividers"] },
        { id: "brick-line", name: "Brick Line", group: "Textured", desc: "Short horizontal bars set in a staggered brick pattern.", uses: ["Lounge dividers", "Entrance doors"] },
        { id: "fine-grain", name: "Fine Grain", group: "Textured", desc: "A tightly pebbled surface in blue that blurs outlines while staying bright.", uses: ["Bathroom windows", "Partitions"] },
        { id: "fine-grain-soft", name: "Fine Grain Soft", group: "Textured", desc: "A powdery bronze finish with a high level of privacy.", uses: ["Washrooms", "Wardrobe shutters"] },
        { id: "rain", name: "Rain", group: "Textured", desc: "Fine vertical streaks in blue, like steady rain on a window.", uses: ["Shower enclosures", "Balcony doors"] },
        { id: "rain-soft", name: "Rain Soft", group: "Textured", desc: "Rain-like streaks in warm bronze with a frosted back.", uses: ["Bedroom dividers", "Shower enclosures"] },
        { id: "satin-etched", name: "Satin Etched", group: "Frosted", desc: "A smooth matte frost with an even glow and a high level of privacy.", uses: ["Washrooms", "Meeting rooms", "Shower enclosures"] },
        { id: "wiremesh-bronze", name: "Bronze Wiremesh", group: "Wiremesh", desc: "Fine bronze-toned metal mesh sealed inside clear glass.", uses: ["Wardrobes", "Hotel interiors"] },
        { id: "wiremesh-black", name: "Black Wiremesh", group: "Wiremesh", desc: "A crisp black grid with an industrial edge, sealed inside clear glass.", uses: ["Office partitions", "Loft interiors"] },
        { id: "metal-weave-silver", name: "Silver Metal Weave", group: "Wiremesh", desc: "A dense silver metal weave sealed inside clear glass, with a soft metallic sheen.", uses: ["Hotel interiors", "Feature doors"] }
      ]
    },
    {
      id: "opaque",
      title: "Opaque",
      tagline: "Lacquered, stone-look, metallic, and mirror surfaces for walls and wardrobes.",
      cover: "assets/images/glass/cover-opaque.jpg",
      finishes: [
        { id: "lacquered-alabaster", name: "Lacquered Alabaster", group: "Lacquered", desc: "Glossy back-painted glass in a soft warm white. Bright, seamless, and easy to wipe clean.", uses: ["Kitchen walls", "Wardrobe shutters"] },
        { id: "lacquered-taupe", name: "Lacquered Taupe", group: "Lacquered", desc: "A rich earthy tone with a deep, even gloss.", uses: ["Wardrobe shutters", "Wall panels"] },
        { id: "lacquered-black", name: "Lacquered Black", group: "Lacquered", desc: "Piano-black gloss for a sharp, dramatic finish.", uses: ["TV walls", "Wardrobe shutters"] },
        { id: "lacquered-sage", name: "Lacquered Sage", group: "Lacquered", desc: "A calm grey-green gloss that feels fresh and light.", uses: ["Kitchen walls", "Wardrobe shutters"] },
        { id: "lacquered-navy", name: "Lacquered Navy", group: "Lacquered", desc: "Deep blue gloss with a confident, classic feel.", uses: ["TV walls", "Wardrobe shutters"] },
        { id: "lacquered-terracotta", name: "Lacquered Terracotta", group: "Lacquered", desc: "An earthy clay-orange gloss that warms up plain rooms.", uses: ["Kitchen walls", "Feature walls"] },
        { id: "marble-ivory", name: "Marble Ivory", group: "Marble", desc: "The look of pale veined marble on a light, easy-care glass panel.", uses: ["Feature walls", "Washroom walls"] },
        { id: "marble-noir", name: "Marble Noir", group: "Marble", desc: "Deep black marble look with fine golden veins.", uses: ["Wardrobe shutters", "Reception walls"] },
        { id: "marble-grey", name: "Marble Grey", group: "Marble", desc: "Soft grey marble look with pale, wandering veins.", uses: ["Washroom walls", "Wall panels"] },
        { id: "agate-grey", name: "Agate Grey", group: "Marble", desc: "Layered grey and white bands inspired by sliced agate stone.", uses: ["Feature walls", "Reception walls"] },
        { id: "agate-blue", name: "Agate Blue", group: "Marble", desc: "Dramatic blue, white, and gold bands inspired by sliced agate stone.", uses: ["Feature walls", "Hotel interiors"] },
        { id: "stone-beige", name: "Stone Beige", group: "Stone", desc: "A quiet stone look in warm beige with faint veining.", uses: ["Wall panels", "Wardrobe shutters"] },
        { id: "fine-stone-sand", name: "Fine Stone Sand", group: "Stone", desc: "A finely speckled sand tone with a natural stone character.", uses: ["Wall panels", "Wardrobe shutters"] },
        { id: "fine-stone-charcoal", name: "Fine Stone Charcoal", group: "Stone", desc: "Dark, finely speckled stone look for grounded, modern spaces.", uses: ["Wall panels", "Reception walls"] },
        { id: "antique-mirror", name: "Antique Mirror", group: "Mirror", desc: "Aged mirror with smoky clouding that adds depth and old-world character.", uses: ["Bars and dining areas", "Feature walls"] },
        { id: "mirror-rose-antique", name: "Rose Antique Mirror", group: "Mirror", desc: "Rose-toned mirror with a fine aged pattern across the surface.", uses: ["Feature walls", "Boutique interiors"] },
        { id: "mirror-classic", name: "Classic Mirror", group: "Mirror", desc: "A clean, bright mirror that makes rooms feel larger.", uses: ["Wardrobes", "Washrooms"] },
        { id: "mirror-bronze", name: "Bronze Mirror", group: "Mirror", desc: "A warm bronze reflection that flatters evening light.", uses: ["Wardrobes", "Living room walls"] },
        { id: "metallic-gold", name: "Brushed Gold", group: "Metallic", desc: "Fine brushed texture in rich gold behind smooth glass.", uses: ["Feature walls", "Wardrobe shutters"] },
        { id: "metallic-champagne", name: "Brushed Champagne", group: "Metallic", desc: "A subtle brushed texture in pale champagne.", uses: ["Wardrobe shutters", "Wall panels"] },
        { id: "metallic-copper", name: "Brushed Copper", group: "Metallic", desc: "Glowing copper tones with a fine brushed texture.", uses: ["Bars and dining areas", "Feature walls"] },
        { id: "sparkle-silver", name: "Sparkle Silver", group: "Sparkle", desc: "Bright silver flecks that glitter as you move past.", uses: ["Feature walls", "Boutique interiors"] },
        { id: "sparkle-gold", name: "Sparkle Gold", group: "Sparkle", desc: "Golden flecks with a festive, eye-catching shimmer.", uses: ["Feature walls", "Hotel interiors"] }
      ]
    }
  ],

  partitions: [
    {
      id: "premium-shower-enclosures",
      category: "washroom",
      categoryLabel: "Shower Enclosures",
      title: "Premium Shower Enclosures",
      subtitle: "Frameless Clear Glass Corner Enclosure",
      description: "Frameless clear glass shower enclosure designed for modern stone and marble bathrooms with clean hinged doors and water-tight sealing.",
      image: "assets/images/home/shower-enclosure-v2.jpg",
      features: [
        "Corner and straight walk-in frameless glass layouts",
        "Minimalist hinges and handle in matching metallic finishes",
        "Clear toughened glass that keeps the bathroom bright",
        "Neat water-tight sealing for dry vanity zones"
      ]
    },
    {
      id: "office-partitions",
      category: "office",
      categoryLabel: "Office Partitions",
      title: "Office Partitions",
      subtitle: "Floor-to-Ceiling Slim Matte-Black Glass Cabins",
      description: "Modern floor-to-ceiling glass cabins with slim matte-black frames—maximizing natural daylight while creating quiet executive workspaces.",
      image: "assets/images/home/office-partitions-hd.jpg",
      features: [
        "Floor-to-ceiling clear glass cabins and meeting rooms",
        "Slim matte-black aluminum profiles with clean sightlines",
        "Maintains open visual flow with calm acoustic privacy",
        "Tailored for modern corporate offices and lounges"
      ]
    },
    {
      id: "synchronize-sliding",
      category: "sliding",
      categoryLabel: "Sliding Systems",
      title: "Synchronize Sliding",
      subtitle: "Premium Fabric Glass Coupled Sliding Doors",
      description: "Effortless synchronized fabric glass doors in slim champagne-bronze frames where moving one panel slides both center doors open together.",
      image: "assets/images/products/synchronize-sliding-fabric.jpg",
      features: [
        "One gentle push opens both center glass panels in tandem",
        "Slim champagne-bronze profiles with soft-close motion",
        "Premium fabric glass softens the view while keeping rooms bright",
        "Smooth overhead track with an unobstructed floor"
      ]
    },
    {
      id: "telescopic-sliding",
      category: "sliding",
      categoryLabel: "Sliding Systems",
      title: "Telescopic Sliding",
      subtitle: "Multi-Panel Fluted Glass Kitchen Divider",
      description: "Vertical fluted reeded glass panels in slim dark frames that glide and stack neatly to one side, separating open kitchens from dining rooms.",
      image: "assets/images/home/telescopic-sliding-hd.jpg",
      features: [
        "Vertical fluted glass panels diffusing light with privacy",
        "Multi-panel telescopic glide stacking to one side",
        "Zero bottom floor track across wood or stone flooring",
        "Separates kitchen aromas while keeping interiors bright"
      ]
    },
    {
      id: "sliding-folding-system",
      category: "sliding",
      categoryLabel: "Folding Systems",
      title: "Sliding Folding System",
      subtitle: "Slim Black Accordion Folding Glass Doors",
      description: "Tall slimline folding glass doors that concertina cleanly to both sides, transforming lounges and study rooms into one open sunlit space.",
      image: "assets/images/home/series-folding-hd.jpg",
      features: [
        "Accordion glass leaves fold compactly to the sides",
        "Creates a wide, unobstructed opening between rooms",
        "Slim dark architectural frames with clear full-height glass",
        "Ideal for living lounges, home offices, and patios"
      ]
    },
    {
      id: "invisible-sliding",
      category: "sliding",
      categoryLabel: "Sliding Systems",
      title: "Invisible Sliding",
      subtitle: "Hidden-Track Smoked Frosted Sliding Doors",
      description: "Minimalist smoked-frosted sliding glass doors with completely concealed tracks—creating a clean transition between bedrooms and walk-in closets.",
      image: "assets/images/home/invisible-sliding-hd.jpg",
      features: [
        "Concealed overhead track with zero visible pelmet",
        "Smoked-frosted glass finish for soft visual privacy",
        "Smooth, quiet soft-close sliding action",
        "Clean minimalist framing for bedrooms and dressing rooms"
      ]
    },
    {
      id: "wardrobe-profile-shutters",
      category: "wardrobe",
      categoryLabel: "Wardrobe Systems",
      title: "Wardrobe Profile Shutters",
      subtitle: "Slim Bronze-Framed Illuminated Shutters",
      description: "Precision-crafted slim bronze aluminum profile shutters with clear glass panels—showcasing illuminated shelves, cabinetry, and wardrobe bays.",
      image: "assets/images/home/profile-shutters-hd.jpg",
      features: [
        "Slim aluminum frames in Bronze, Black, Champagne & Grey",
        "Pairs cleanly with warm interior cabinet LED lighting",
        "Integrated sleek handles with soft-close hinges",
        "Custom full-wall cabinet and wardrobe shutter sizing"
      ]
    },
    {
      id: "premium-glass-wardrobe",
      category: "wardrobe",
      categoryLabel: "Wardrobe Systems",
      title: "Premium Glass Wardrobe",
      subtitle: "Full-Height Smoked Glass Bedroom Wardrobe",
      description: "Floor-to-ceiling luxury glass wardrobe in matte-black aluminum profiles with smoked glass doors and warm interior LED illumination.",
      image: "assets/images/home/series-wardrobe-hd.jpg",
      features: [
        "Full-height smoked glass doors with slim black framing",
        "Warm interior lighting highlights organized shelving",
        "Soft-close hinged and sliding door options",
        "Tailored for modern master bedrooms and walk-in closets"
      ]
    },
    {
      id: "glass-railing",
      category: "railing",
      categoryLabel: "Glass Railing",
      title: "Glass Railing",
      subtitle: "Frameless Staircase Glass & Slim Handrail",
      description: "Crystal-clear frameless glass staircase railing topped with a slim dark handrail—bringing open daylight and safety to floating wood stairs.",
      image: "assets/images/home/glass-railing-v2.jpg",
      imagePos: "center 38%",
      features: [
        "Clear toughened laminated glass panels with clean edges",
        "Slim matte-dark top handrail along stair flights",
        "Seamless side and base mounting on wood or stone steps",
        "Preserves airy, unobstructed foyer and staircase views"
      ]
    },
    {
      id: "premium-mirror-work",
      category: "mirror",
      categoryLabel: "Mirror Work",
      title: "Premium Mirror Work",
      subtitle: "Organic Sculpted & Brushed-Gold Wall Mirrors",
      description: "Designer organic-shaped and custom architectural wall mirrors in slim brushed-gold frames that reflect natural light across living rooms and foyers.",
      image: "assets/images/home/mirror-work-hd.jpg",
      imagePos: "center 32%",
      features: [
        "Distortion-free high-clarity architectural mirror glass",
        "Custom organic, round, arched, and geometric shapes",
        "Slim brushed-gold, bronze, or black metal perimeter frames",
        "Ideal for living room feature walls, foyers, and vanities"
      ]
    },
    {
      id: "public-washroom-fix-partitions",
      category: "washroom",
      categoryLabel: "Public Washroom",
      title: "Public Washroom Fix Partitions",
      subtitle: "Women's & Men's Restroom Cubicles",
      description: "Full-height privacy cubicles in slim black profiles—built for women's and men's restrooms in malls, hotels, and commercial buildings.",
      image: "assets/images/products/public-washroom-luxury.jpg",
      features: [
        "Solid privacy panels in slim black profiles",
        "Raised on adjustable feet for easy floor cleaning",
        "Moisture-proof, hygienic, and easy to clean daily",
        "Ideal for women's and men's restrooms in malls, hotels, and offices"
      ]
    }
  ],

  testimonials: [
    {
      quote: "Cubic Space delivered our office partitions and sliding glass installations with 100% accuracy. Clean site execution, refined finishing, and punctual handover across every floor.",
      author: "BA Prerna Group",
      role: "Corporate & Commercial Spaces",
      company: "Office Partitions & Sliding Systems",
      rating: 5
    },
    {
      quote: "From modern office glass cabins to custom washroom partitions, the Cubic Space team maintained complete professionalism, exact site alignment, and spotless workmanship.",
      author: "Trident Lifeline Limited",
      role: "Corporate Headquarters",
      company: "Acoustic Office",
      rating: 5
    },
    {
      quote: "Choosing Cubic Space brought clean transparency and calm acoustics to our workspace. Their disciplined planning, clear communication, and on-time completion stood out.",
      author: "Prime Bank",
      role: "Commercial Banking Interiors",
      company: "Frameless & Slimline Glass Partitions",
      rating: 5
    }
  ],

  faqs: [
    {
      q: "What is the difference between Synchronize, Telescopic, and Invisible Sliding?",
      a: "Synchronize Sliding couples two doors so pushing one opens both together. Telescopic Sliding stacks 2 to 4 panels neatly behind one fixed panel for wide openings. Invisible Sliding hides the entire track and rollers behind the door panel for a clean floating look."
    },
    {
      q: "Do your shower enclosures prevent water leakage?",
      a: "Yes. Our Premium Shower Enclosures are custom-measured to your bathroom floor and fitted with water-tight magnetic seals and clean silicone finishing to keep your dry area completely dry."
    },
    {
      q: "Can I customize glass finishes for wardrobe profile shutters?",
      a: "Yes! Our Wardrobe Profile Shutters and Premium Glass Wardrobes are available in clear, fluted, smoked bronze, Euro grey, wiremesh, and lacquered glass finishes with Bronze, Black, Champagne, or Grey aluminum frames."
    },
    {
      q: "Do you handle commercial and public washroom fix partitions?",
      a: "Yes. We supply and install heavy-duty frosted and opaque toughened glass cubicles and fixed washroom dividers for offices, hotels, malls, and commercial buildings."
    },
    {
      q: "Do you provide site measurement and complete installation?",
      a: "Yes, we handle everything end-to-end—from accurate on-site measurement and glass fabrication to clean, timely installation by our experienced team."
    }
  ]
};

// ▲▲▲ AWEL L'FILE ▲▲▲
import { prisma } from '../src/lib/prisma'  // ← Use shared instance
import { UserRole, DiscountType } from '@prisma/client'
import { hash } from 'bcrypt'

async function main() {
  console.log("🌱 Seeding Ghalia database...")

  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.processStep.deleteMany();
  await prisma.socialLink.deleteMany();
  await prisma.artisan.deleteMany();
  await prisma.customOrder.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();
  await prisma.instagramPost.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.user.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verificationToken.deleteMany();

  // Create Admin User
  const adminPassword = await hash("admin123", 12);
  const admin = await prisma.user.create({
    data: {
      name: "Ghalia Admin",
      email: "admin@ghalia.com",
      passwordHash: adminPassword,
      role: UserRole.ADMIN,
    },
  });
  console.log("✅ Admin user created");

  // Create Artisans
  const yasmin = await prisma.artisan.create({
    data: {
      name: "Yasmin Al-Rashid",
      slug: "yasmin-al-rashid",
      title: "Master Jewelry Artisan",
      bio: "With over 15 years of experience in traditional gold and silver smithing, Yasmin brings contemporary elegance to ancient techniques.",
      story: `Growing up in the ancient souks of Tunis, Yasmin learned the art of metalworking from her grandmother, who was one of the few women jewelers in the region. Each piece she creates tells a story of heritage, patience, and meticulous craftsmanship.\n\nAfter studying fine arts at the University of Tunis, Yasmin spent five years traveling across North Africa, learning traditional techniques from master artisans in Morocco, Algeria, and Egypt. She returned to her hometown with a vision: to blend traditional North African jewelry-making with modern minimalist design.\n\nToday, Yasmin's workshop is a sanctuary of creativity, where the gentle tap of her hammer against precious metals creates a rhythm that has been echoing through generations.`,
      quote: "Every piece of jewelry carries the energy of the hands that shaped it.",
      location: "Tunis, Tunisia",
      yearsExp: 15,
      craftTags: ["gold-smithing", "silver-work", "gem-setting", "filigree"],
      featured: true,
    },
  });

  const karim = await prisma.artisan.create({
    data: {
      name: "Karim Ben Ali",
      slug: "karim-ben-ali",
      title: "Leather Craftsman & Designer",
      bio: "Karim transforms premium leather into timeless accessories using traditional Moroccan leatherworking techniques passed down through four generations.",
      story: `Born in the leather district of Fez, Karim's journey with leather began at age seven, when he would visit his father's workshop after school. The smell of tanned leather and the sight of skilled hands crafting intricate patterns became his earliest memories.\n\nAfter earning his degree in industrial design from Université Hassan II, Karim made a conscious decision to return to his roots. He spent three years mastering traditional Moroccan leather techniques, including the famous Fezian embroidery and geometric tooling patterns.\n\nKarim's workshop operates on a simple philosophy: slow fashion that honors both the material and the maker. Each bag, wallet, and belt is crafted from start to finish by a single artisan, ensuring quality and personal pride in every piece.`,
      quote: "Good leather ages like fine wine - it tells the story of its journey.",
      location: "Fez, Morocco",
      yearsExp: 12,
      craftTags: ["leather-working", "embroidery", "tooling", "bag-making"],
      featured: true,
    },
  });

  const layla = await prisma.artisan.create({
    data: {
      name: "Layla Hassani",
      slug: "layla-hassani",
      title: "Textile Artist & Weaver",
      bio: "Layla preserves ancient weaving traditions while infusing contemporary designs into every scarf and textile she creates.",
      story: `Layla's love affair with textiles began in her mother's weaving cooperative in the Atlas Mountains. She learned to distinguish natural dyes by smell and touch - madder root for deep reds, indigo for blues, saffron for golden yellows.\n\nAfter studying textile engineering in Casablanca, Layla founded her own workshop with a mission: to preserve Morocco's rich weaving heritage while making it relevant for modern fashion. She works exclusively with natural fibers - Egyptian cotton, merino wool, and silk sourced from local cooperatives.\n\nEach scarf that leaves Layla's workshop carries a QR code that tells the story of the women who wove it, creating a direct connection between maker and wearer.`,
      quote: "A woven scarf is a poem written in thread and color.",
      location: "Marrakech, Morocco",
      yearsExp: 10,
      craftTags: ["weaving", "natural-dyes", "textile-design", "embroidery"],
      featured: true,
    },
  });

  console.log("✅ Artisans created");

  // Create Process Steps for Yasmin
  await prisma.processStep.createMany({
    data: [
      {
        artisanId: yasmin.id,
        stepOrder: 1,
        title: "Design & Sketching",
        description: "Every piece begins as a hand-drawn sketch. Yasmin spends days refining each design, considering proportions, wearability, and how light will dance across the finished piece.",
      },
      {
        artisanId: yasmin.id,
        stepOrder: 2,
        title: "Material Selection",
        description: "Only the finest materials make the cut. Yasmin personally selects each gemstone and sources precious metals from ethical suppliers who share her commitment to responsible mining.",
      },
      {
        artisanId: yasmin.id,
        stepOrder: 3,
        title: "Hand Fabrication",
        description: "Using techniques passed down through generations, Yasmin hand-cuts, solders, and shapes each piece. No two pieces are ever exactly alike - each carries the unique imprint of the artisan's hand.",
      },
      {
        artisanId: yasmin.id,
        stepOrder: 4,
        title: "Stone Setting & Finishing",
        description: "Yasmin meticulously sets each stone by hand, then polishes the piece to a brilliant finish. The final quality check ensures every clasp is secure and every surface is flawless.",
      },
    ],
  });

  // Create Process Steps for Karim
  await prisma.processStep.createMany({
    data: [
      {
        artisanId: karim.id,
        stepOrder: 1,
        title: "Leather Selection",
        description: "Karim hand-selects full-grain vegetable-tanned leather from the historic tanneries of Fez, inspecting each hide for the perfect balance of strength and suppleness.",
      },
      {
        artisanId: karim.id,
        stepOrder: 2,
        title: "Pattern Making & Cutting",
        description: "Each pattern is carefully laid out to minimize waste and ensure the grain flows consistently. Karim cuts every piece by hand using traditional crescent knives.",
      },
      {
        artisanId: karim.id,
        stepOrder: 3,
        title: "Hand Stitching",
        description: "Using the saddle stitch technique - two needles, one thread - Karim hand-stitches each seam. This technique creates a bond that will outlast the leather itself.",
      },
      {
        artisanId: karim.id,
        stepOrder: 4,
        title: "Finishing & Edge Burnishing",
        description: "Edges are sanded, burnished with gum tragacanth, and waxed to a smooth finish. Karim applies a final coat of natural beeswax to protect and condition the leather.",
      },
    ],
  });

  // Create Process Steps for Layla
  await prisma.processStep.createMany({
    data: [
      {
        artisanId: layla.id,
        stepOrder: 1,
        title: "Natural Dye Preparation",
        description: "Layla prepares natural dyes from plants, roots, and minerals. Each batch of dye requires precise timing and temperature to achieve the perfect shade.",
      },
      {
        artisanId: layla.id,
        stepOrder: 2,
        title: "Yarn Dyeing",
        description: "Skeins of premium cotton and wool are hand-dyed in small batches, ensuring rich, uniform color. The natural dyeing process can take up to three days per batch.",
      },
      {
        artisanId: layla.id,
        stepOrder: 3,
        title: "Loom Setup & Weaving",
        description: "Each pattern is carefully planned and set up on traditional wooden looms. Layla combines centuries-old techniques with contemporary design patterns.",
      },
      {
        artisanId: layla.id,
        stepOrder: 4,
        title: "Finishing & Quality Control",
        description: "Each piece is washed in cold water to set the dyes, then hand-pressed. Every fringe is straightened, and every edge is inspected before the piece is deemed complete.",
      },
    ],
  });

  console.log("✅ Process steps created");

  // Create Categories
  const jewelry = await prisma.category.create({
    data: {
      name: "Jewelry",
      slug: "jewelry",
      description: "Handcrafted necklaces, earrings, bracelets, and rings crafted with precious metals and gemstones.",
      sortOrder: 1,
    },
  });

  const bags = await prisma.category.create({
    data: {
      name: "Bags",
      slug: "bags",
      description: "Artisan-crafted handbags, totes, clutches, and backpacks in premium leather and textiles.",
      sortOrder: 2,
    },
  });

  const scarves = await prisma.category.create({
    data: {
      name: "Scarves",
      slug: "scarves",
      description: "Handwoven scarves, wraps, and shawls made with natural fibers and traditional techniques.",
      sortOrder: 3,
    },
  });

  const leatherGoods = await prisma.category.create({
    data: {
      name: "Leather Goods",
      slug: "leather-goods",
      description: "Premium leather wallets, belts, card holders, and accessories crafted by master leatherworkers.",
      sortOrder: 4,
    },
  });

  // Subcategories
  const necklaces = await prisma.category.create({
    data: {
      name: "Necklaces",
      slug: "necklaces",
      parentId: jewelry.id,
      sortOrder: 1,
    },
  });

  const earrings = await prisma.category.create({
    data: {
      name: "Earrings",
      slug: "earrings",
      parentId: jewelry.id,
      sortOrder: 2,
    },
  });

  const bracelets = await prisma.category.create({
    data: {
      name: "Bracelets",
      slug: "bracelets",
      parentId: jewelry.id,
      sortOrder: 3,
    },
  });

  const totes = await prisma.category.create({
    data: {
      name: "Tote Bags",
      slug: "tote-bags",
      parentId: bags.id,
      sortOrder: 1,
    },
  });

  const clutches = await prisma.category.create({
    data: {
      name: "Clutches",
      slug: "clutches",
      parentId: bags.id,
      sortOrder: 2,
    },
  });

  const crossbody = await prisma.category.create({
    data: {
      name: "Crossbody Bags",
      slug: "crossbody-bags",
      parentId: bags.id,
      sortOrder: 3,
    },
  });

  console.log("✅ Categories created");

  // Create Products
  const product1 = await prisma.product.create({
    data: {
      name: "Golden Crescent Moon Necklace",
      slug: "golden-crescent-moon-necklace",
      description: `Inspired by the graceful crescent moon that illuminates the North African sky, this handcrafted necklace captures celestial beauty in 18k gold. Each piece is meticulously hand-fabricated by Yasmin using traditional filigree techniques passed down through generations.\n\nThe delicate chain features a hand-carved crescent moon pendant, accented with a single ethically-sourced diamond that catches the light like a morning star. The adjustable chain allows for versatile styling - wear it as a choker or let it hang gracefully at the collarbone.\n\nPresented in a handcrafted leather pouch made by Karim's workshop, making this piece a true collaboration of Ghalia artisans.`,
      shortDescription: "18k gold crescent moon pendant with ethically-sourced diamond accent, handcrafted using traditional filigree techniques.",
      price: 890.00,
      comparePrice: 990.00,
      sku: "GHL-JWL-001",
      stock: 5,
      isFeatured: true,
      categoryId: necklaces.id,
      artisanId: yasmin.id,
      material: "18k Gold, Diamond",
      dimensions: "18-20 inch adjustable chain, 15mm pendant",
      weight: 4.5,
      colorOptions: ["Gold", "Rose Gold"],
      tags: ["gold", "necklace", "moon", "diamond", "filigree", "crescent"],
      seoTitle: "Handcrafted Gold Crescent Moon Necklace | Ghalia",
      seoDescription: "Discover our handcrafted 18k gold crescent moon necklace with ethically-sourced diamond. Made by master artisan Yasmin Al-Rashid in Tunis.",
    },
  });

  const product2 = await prisma.product.create({
    data: {
      name: "Amethyst Drop Earrings",
      slug: "amethyst-drop-earrings",
      description: "These stunning drop earrings feature deep purple amethysts sourced from ethical mines in Zambia, set in handcrafted sterling silver settings. The faceted gems catch and refract light, creating a mesmerizing play of color with every movement.\n\nEach earring is hand-assembled by Yasmin, who carefully selects stones for color consistency and clarity. The sterling silver components are oxidized to create depth, then polished to a high shine on the highlights.\n\nPerfect for both everyday elegance and special occasions, these earrings make a thoughtful gift or a treat for yourself.",
      shortDescription: "Hand-set amethysts in oxidized sterling silver, artisan-crafted drop earrings.",
      price: 340.00,
      sku: "GHL-JWL-002",
      stock: 8,
      isFeatured: true,
      categoryId: earrings.id,
      artisanId: yasmin.id,
      material: "Sterling Silver, Amethyst",
      dimensions: "2.5 inch drop length",
      weight: 3.2,
      colorOptions: ["Silver", "Gold Plate"],
      tags: ["earrings", "amethyst", "silver", "gemstone", "drop"],
      seoTitle: "Handcrafted Amethyst Drop Earrings | Ghalia",
    },
  });

  const product3 = await prisma.product.create({
    data: {
      name: "Artisan Leather Tote",
      slug: "artisan-leather-tote",
      description: "This spacious tote is handcrafted from full-grain vegetable-tanned leather in Karim's Fez workshop. The leather develops a rich patina over time, making your bag uniquely yours.\n\nFeaturing a hand-stitched saddle stitch construction, brass hardware, and a removable interior pouch, this tote is designed for everyday luxury. The wide, comfortable straps make it perfect for carrying from morning meetings to evening dinners.\n\nEach tote takes Karim and his team over 40 hours to complete, from cutting to final waxing. The interior features a hand-stamped Ghalia mark and the artisan's signature.",
      shortDescription: "Full-grain vegetable-tanned leather tote, hand-stitched with saddle stitch technique. Made in Fez.",
      price: 1280.00,
      sku: "GHL-BAG-001",
      stock: 3,
      isFeatured: true,
      categoryId: totes.id,
      artisanId: karim.id,
      material: "Full-Grain Calf Leather",
      dimensions: "16\"W x 12\"H x 6\"D",
      weight: 42.0,
      colorOptions: ["Brown", "Black", "Tan"],
      tags: ["leather", "tote", "handbag", "brown", "artisan"],
      seoTitle: "Handcrafted Artisan Leather Tote | Ghalia",
      seoDescription: "Full-grain vegetable-tanned leather tote, handcrafted by artisan Karim Ben Ali in Fez, Morocco. 40+ hours of craftsmanship.",
    },
  });

  const product4 = await prisma.product.create({
    data: {
      name: "Camel Leather Crossbody Bag",
      slug: "camel-leather-crossbody-bag",
      description: "A compact crossbody bag that combines style with practicality. Made from soft, full-grain camel-colored leather that's treated with natural oils for a subtle sheen.\n\nThe bag features a secure magnetic closure, interior zip pocket, and an adjustable strap that can be worn crossbody or shortened for shoulder carry. The hand-burnished edges and brass hardware showcase Karim's attention to detail.\n\nPerfect for carrying your essentials while exploring the city or enjoying a night out.",
      shortDescription: "Compact crossbody bag in soft camel leather with adjustable strap and brass hardware.",
      price: 680.00,
      comparePrice: 780.00,
      sku: "GHL-BAG-003",
      stock: 6,
      isFeatured: true,
      categoryId: crossbody.id,
      artisanId: karim.id,
      material: "Full-Grain Calf Leather",
      dimensions: "9\"W x 6\"H x 3\"D",
      weight: 28.0,
      colorOptions: ["Camel", "Black", "Olive"],
      tags: ["leather", "crossbody", "camel", "bag", "brass"],
      seoTitle: "Camel Leather Crossbody Bag | Ghalia",
    },
  });

  const product5 = await prisma.product.create({
    data: {
      name: "Silk & Cashmere Woven Scarf",
      slug: "silk-cashmere-woven-scarf",
      description: "Layla's masterpiece - a luxurious scarf woven from a blend of the finest silk and cashmere. The natural dyes create subtle, organic variations in color that give each scarf unique depth and character.\n\nThe scarf features Layla's signature geometric pattern inspired by traditional Moroccan tilework, reimagined in a contemporary palette. The fabric is double-sided, offering two distinct colorways in a single piece.\n\nEach scarf takes three days to weave on a traditional loom, followed by a day of finishing work. The result is a piece that drapes beautifully and provides warmth without bulk.",
      shortDescription: "Handwoven silk and cashmere scarf with natural dyes and geometric Moroccan-inspired patterns.",
      price: 520.00,
      sku: "GHL-SCA-001",
      stock: 10,
      isFeatured: true,
      categoryId: scarves.id,
      artisanId: layla.id,
      material: "50% Silk, 50% Cashmere",
      dimensions: "70\" x 28\"",
      weight: 15.0,
      colorOptions: ["Indigo", "Saffron", "Rose", "Sage"],
      tags: ["scarf", "silk", "cashmere", "woven", "natural-dye"],
      seoTitle: "Handwoven Silk and Cashmere Scarf | Ghalia",
    },
  });

  const product6 = await prisma.product.create({
    data: {
      name: "Indigo Cotton Wrap",
      slug: "indigo-cotton-wrap",
      description: "A breathable cotton wrap dyed with natural indigo, this piece is perfect for cooler evenings or as a stylish layer. The hand-knotted fringe adds a touch of bohemian elegance.\n\nLayla prepares her indigo vats using traditional fermentation methods, creating rich, deep blues that develop beautiful character over time. The cotton is sourced from a women's cooperative in Egypt that practices organic farming.\n\nEach wrap is hand-woven on a traditional loom, making every piece subtly unique in its pattern and dye absorption.",
      shortDescription: "Handwoven organic cotton wrap with natural indigo dye and hand-knotted fringe.",
      price: 280.00,
      sku: "GHL-SCA-002",
      stock: 15,
      categoryId: scarves.id,
      artisanId: layla.id,
      material: "100% Organic Cotton",
      dimensions: "80\" x 36\"",
      weight: 20.0,
      colorOptions: ["Indigo Blue", "Earth Brown", "Olive Green"],
      tags: ["wrap", "cotton", "indigo", "natural-dye", "bohemian"],
      seoTitle: "Natural Indigo Cotton Wrap | Ghalia",
    },
  });

  const product7 = await prisma.product.create({
    data: {
      name: "Hand-Stitched Leather Belt",
      slug: "hand-stitched-leather-belt",
      description: "A minimalist leather belt that will last a lifetime. Hand-cut from a single piece of full-grain leather and hand-stitched with waxed linen thread.\n\nThe belt features a solid brass buckle that develops a natural patina over time. The edges are hand-burnished to a smooth, glass-like finish - a hallmark of quality leatherwork.\n\nAvailable in three widths to suit different styles and uses. Each belt is made to order, with Karim selecting the perfect leather based on your measurements.",
      shortDescription: "Full-grain leather belt with brass buckle, hand-stitched and edge-burnished.",
      price: 240.00,
      sku: "GHL-LTH-001",
      stock: 20,
      categoryId: leatherGoods.id,
      artisanId: karim.id,
      material: "Full-Grain Calf Leather, Brass",
      dimensions: "1.25\" or 1.5\" width options",
      weight: 8.0,
      colorOptions: ["Brown", "Black", "Oxblood", "Tan", "Navy"],
      tags: ["belt", "leather", "brass", "minimalist", "accessories"],
      seoTitle: "Hand-Stitched Full-Grain Leather Belt | Ghalia",
    },
  });

  const product8 = await prisma.product.create({
    data: {
      name: "Filigree Silver Cuff Bracelet",
      slug: "filigree-silver-cuff-bracelet",
      description: "An open cuff bracelet handcrafted from sterling silver using traditional filigree techniques. The intricate pattern is inspired by the geometric motifs found in traditional Tunisian architecture.\n\nEach bracelet is hand-sawn, filed, and soldered by Yasmin - a process that takes over 20 hours of meticulous work. The open design fits most wrist sizes and the silver is lightly oxidized to highlight the detailed pattern.\n\nThis piece is part of Yasmin's Heritage Collection, inspired by the architectural treasures of North Africa.",
      shortDescription: "Open cuff bracelet in sterling silver with hand-cut filigree pattern inspired by Tunisian architecture.",
      price: 460.00,
      sku: "GHL-JWL-003",
      stock: 4,
      isFeatured: true,
      categoryId: bracelets.id,
      artisanId: yasmin.id,
      material: "Sterling Silver",
      dimensions: "6\" circumference, 1.5\" gap",
      weight: 12.0,
      colorOptions: ["Silver", "Gold Plate"],
      tags: ["bracelet", "silver", "filigree", "cuff", "geometric"],
      seoTitle: "Handcrafted Filigree Silver Cuff Bracelet | Ghalia",
    },
  });

  const product9 = await prisma.product.create({
    data: {
      name: "Leather & Canvas Weekender Bag",
      slug: "leather-canvas-weekender-bag",
      description: "The ultimate travel companion - a spacious duffel that combines rugged waxed canvas with premium leather trim. Perfect for weekend getaways or as a stylish carry-on.\n\nFeatures include a large main compartment, interior zip pocket, two side pockets, and a detachable shoulder strap. The leather handles are hand-stitched for durability. The waxed canvas develops a beautiful patina over time, documenting your travels.\n\nEach bag is made to order by Karim's workshop, allowing for customization of leather color and hardware finish.",
      shortDescription: "Waxed canvas duffel with premium leather trim, hand-stitched handles, and brass hardware.",
      price: 960.00,
      sku: "GHL-BAG-002",
      stock: 4,
      categoryId: bags.id,
      artisanId: karim.id,
      material: "Waxed Canvas, Full-Grain Leather",
      dimensions: "22\"W x 11\"H x 11\"D",
      weight: 55.0,
      colorOptions: ["Olive/Brown", "Navy/Black", "Khaki/Tan"],
      tags: ["bag", "leather", "canvas", "weekender", "travel", "duffel"],
      seoTitle: "Handcrafted Leather and Canvas Weekender Bag | Ghalia",
    },
  });

  const product10 = await prisma.product.create({
    data: {
      name: "Geometric Pattern Silk Scarf",
      slug: "geometric-pattern-silk-scarf",
      description: "A luxurious silk scarf featuring Layla's interpretation of traditional Moroccan geometric patterns. The design is inspired by the intricate zellige tilework found in ancient palaces and mosques.\n\nThe scarf is hand-dyed using natural pigments, then hand-painted with Layla's signature patterns. Each scarf takes a full week to complete due to the multiple dyeing and painting stages.\n\nThe 100% mulberry silk base provides a luminous sheen that makes the colors appear to glow. Edge-rolled hems demonstrate the quality of the craftsmanship.",
      shortDescription: "Hand-painted mulberry silk scarf with geometric Moroccan-inspired patterns, natural dyes.",
      price: 420.00,
      sku: "GHL-SCA-003",
      stock: 7,
      categoryId: scarves.id,
      artisanId: layla.id,
      material: "100% Mulberry Silk",
      dimensions: "36\" x 36\"",
      weight: 8.0,
      colorOptions: ["Crimson/Gold", "Sapphire/Silver", "Emerald/Bronze"],
      tags: ["scarf", "silk", "geometric", "moroccan", "hand-painted", "silk-scarf"],
      seoTitle: "Hand-Painted Geometric Silk Scarf | Ghalia",
    },
  });

  console.log("✅ Products created");

  // Create Product Images (using placeholder Cloudinary IDs)
  const productImages = [
    { productId: product1.id, cloudinaryPublicId: "ghalia/products/golden-crescent-moon-1", alt: "Golden Crescent Moon Necklace front view", isPrimary: true, sortOrder: 0 },
    { productId: product1.id, cloudinaryPublicId: "ghalia/products/golden-crescent-moon-2", alt: "Golden Crescent Moon Necklace detail", isPrimary: false, sortOrder: 1 },
    { productId: product1.id, cloudinaryPublicId: "ghalia/products/golden-crescent-moon-3", alt: "Golden Crescent Moon Necklace worn", isPrimary: false, sortOrder: 2 },
    { productId: product2.id, cloudinaryPublicId: "ghalia/products/amethyst-drop-earrings-1", alt: "Amethyst Drop Earrings front view", isPrimary: true, sortOrder: 0 },
    { productId: product2.id, cloudinaryPublicId: "ghalia/products/amethyst-drop-earrings-2", alt: "Amethyst Drop Earrings detail", isPrimary: false, sortOrder: 1 },
    { productId: product3.id, cloudinaryPublicId: "ghalia/products/artisan-leather-tote-1", alt: "Artisan Leather Tote front view", isPrimary: true, sortOrder: 0 },
    { productId: product3.id, cloudinaryPublicId: "ghalia/products/artisan-leather-tote-2", alt: "Artisan Leather Tote side view", isPrimary: false, sortOrder: 1 },
    { productId: product3.id, cloudinaryPublicId: "ghalia/products/artisan-leather-tote-3", alt: "Artisan Leather Tote interior", isPrimary: false, sortOrder: 2 },
    { productId: product4.id, cloudinaryPublicId: "ghalia/products/camel-crossbody-1", alt: "Camel Crossbody Bag front view", isPrimary: true, sortOrder: 0 },
    { productId: product4.id, cloudinaryPublicId: "ghalia/products/camel-crossbody-2", alt: "Camel Crossbody Bag worn", isPrimary: false, sortOrder: 1 },
    { productId: product5.id, cloudinaryPublicId: "ghalia/products/silk-cashmere-scarf-1", alt: "Silk Cashmere Scarf flat view", isPrimary: true, sortOrder: 0 },
    { productId: product5.id, cloudinaryPublicId: "ghalia/products/silk-cashmere-scarf-2", alt: "Silk Cashmere Scarf draped", isPrimary: false, sortOrder: 1 },
    { productId: product6.id, cloudinaryPublicId: "ghalia/products/indigo-cotton-wrap-1", alt: "Indigo Cotton Wrap flat view", isPrimary: true, sortOrder: 0 },
    { productId: product6.id, cloudinaryPublicId: "ghalia/products/indigo-cotton-wrap-2", alt: "Indigo Cotton Wrap detail", isPrimary: false, sortOrder: 1 },
    { productId: product7.id, cloudinaryPublicId: "ghalia/products/leather-belt-1", alt: "Leather Belt front view", isPrimary: true, sortOrder: 0 },
    { productId: product7.id, cloudinaryPublicId: "ghalia/products/leather-belt-2", alt: "Leather Belt buckle detail", isPrimary: false, sortOrder: 1 },
    { productId: product8.id, cloudinaryPublicId: "ghalia/products/filigree-cuff-1", alt: "Filigree Cuff Bracelet front view", isPrimary: true, sortOrder: 0 },
    { productId: product8.id, cloudinaryPublicId: "ghalia/products/filigree-cuff-2", alt: "Filigree Cuff Bracelet detail", isPrimary: false, sortOrder: 1 },
    { productId: product9.id, cloudinaryPublicId: "ghalia/products/weekender-bag-1", alt: "Weekender Bag front view", isPrimary: true, sortOrder: 0 },
    { productId: product9.id, cloudinaryPublicId: "ghalia/products/weekender-bag-2", alt: "Weekender Bag side view", isPrimary: false, sortOrder: 1 },
    { productId: product10.id, cloudinaryPublicId: "ghalia/products/geometric-silk-scarf-1", alt: "Geometric Silk Scarf flat view", isPrimary: true, sortOrder: 0 },
    { productId: product10.id, cloudinaryPublicId: "ghalia/products/geometric-silk-scarf-2", alt: "Geometric Silk Scarf detail", isPrimary: false, sortOrder: 1 },
  ];

  await prisma.productImage.createMany({ data: productImages });
  console.log("✅ Product images created");

  // Create Sample Reviews
  await prisma.review.createMany({
    data: [
      {
        productId: product1.id,
        authorName: "Sarah M.",
        rating: 5,
        title: "Absolutely Stunning",
        content: "This necklace is even more beautiful in person. The craftsmanship is incredible and the gold has a warmth that photos just can't capture. I've received so many compliments!",
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        productId: product1.id,
        authorName: "Emily R.",
        rating: 5,
        title: "Perfect Gift",
        content: "Bought this for my mother's birthday and she was speechless. The packaging was beautiful and the leather pouch it comes in is an added bonus.",
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        productId: product3.id,
        authorName: "Jessica L.",
        rating: 5,
        title: "The Perfect Everyday Bag",
        content: "I've been using this tote daily for three months and it only gets better. The leather has developed a beautiful patina. Worth every penny.",
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        productId: product5.id,
        authorName: "Amanda K.",
        rating: 4,
        title: "Beautiful Colors",
        content: "The natural dye colors are gorgeous and the fabric is incredibly soft. I wish I'd sized up for a more generous drape, but the quality is outstanding.",
        isVerifiedPurchase: true,
        isApproved: true,
      },
      {
        productId: product8.id,
        authorName: "Nadia H.",
        rating: 5,
        title: "Work of Art",
        content: "The filigree work is absolutely exquisite. You can see the hours of craftsmanship in every detail. It's become my most treasured piece of jewelry.",
        isVerifiedPurchase: true,
        isApproved: true,
      },
    ],
  });

  console.log("✅ Reviews created");

  // Create Newsletter Subscribers
  await prisma.newsletterSubscriber.createMany({
    data: [
      { email: "maria@example.com", name: "Maria" },
      { email: "james@example.com", name: "James" },
      { email: "fatima@example.com", name: "Fatima" },
    ],
  });

  console.log("✅ Newsletter subscribers created");

  // Create Coupons
  await prisma.coupon.createMany({
    data: [
      {
        code: "WELCOME10",
        description: "10% off your first order",
        discountType: DiscountType.PERCENTAGE,
        discountValue: 10,
        minPurchase: 100,
        isActive: true,
      },
      {
        code: "FREESHIP",
        description: "Free shipping on orders over $200",
        discountType: DiscountType.FIXED_AMOUNT,
        discountValue: 25,
        minPurchase: 200,
        isActive: true,
      },
    ],
  });

  console.log("✅ Coupons created");

  console.log("\n🎉 Ghalia database seeded successfully!");
  console.log("   Admin login: admin@ghalia.com / admin123");
  console.log(`   Products: ${await prisma.product.count()}`);
  console.log(`   Artisans: ${await prisma.artisan.count()}`);
  console.log(`   Reviews: ${await prisma.review.count()}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

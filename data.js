/* ============================================================
   HELEN MAKES THINGS — everything you edit lives in this file.
   Change text here, save, refresh the page.
   ============================================================ */

const SITE = {
  name: "Helen Makes Things",
  tagline: "Collage, paint, clay, thread & one-offs.\nMade by hand, broadcast from the studio.",
  email: "hello@helenmakesthings.com", // <- your contact email (used by Inquire + Commissions)
  instagram: "https://www.instagram.com/helenmakesthings/", // <- full link, e.g. "https://instagram.com/yourname" (blank hides it)
  // Email signup box above the footer on every page. Blank action = no box.
  // Paste the form address from your mailing-list service, and the name it uses for the email field.
  signup: {
    action: "",
    field: "email",
    title: "Stay tuned",
    text: "New pieces, workshops and the next hobby, by email. Unsubscribe anytime.",
  },
  showWorkshops: true,                  // <- false hides Workshops from the menu
  commissionsOpen: true,
  ticker: [
    "Now showing", "Originals", "Commissions open",
    "One of one", "Made by hand"
  ],
};

/* ------------------------------------------------------------
   ARTWORK  (listed in the order they appear on the site)
   medium:  "collage" | "painting" | "illustration" | "textile" | "ceramics" | "photo"
   status:  "original"  one-of-a-kind, for sale
            "print"     reproduction, for sale (can have size options)
            "sold"      shown in the portfolio with a SOLD tag
            "archive"   portfolio only, not for sale
   images:  photos in the images folder. The first one is the cover.
            A cover ending in -cut.webp is a cut-out (no background) and gets a clean backdrop on the site.
            For the neatest cards, crop the cover to 4:5 (e.g. 1000 x 1250)
            with the piece centered and an even border around it.
   details: medium and materials, e.g. "Paper collage on wood block"
   size:    dimensions, e.g. "4 × 4 × 1 in" (width × height × depth). Blank hides it.
   year:    leave "" to hide it
   buy:     price: a number like 120, or null to show "Ask about this piece"
            link:  paste a Stripe Payment Link. Blank = email inquiry.
   ------------------------------------------------------------ */
const WORKS = [
  {
    id: "manatee", title: "Manatee & Calf", medium: "collage", year: "",
    details: "Paper collage on wood block · stands or hangs", status: "original",
    size: "4 × 4 × ⅜ in",
    images: ["images/manatee-cut.webp", "images/manatee-2-p.jpg"],
    blurb: "A manatee and her calf drift through a torn-paper sea, with seagrass growing up from the edges. Mounted on a small wooden block that can stand on a shelf or hang on the wall.",
    buy: [{ label: "Buy original", price: 35, link: "https://buy.stripe.com/aFa4grfIMcyD4QG5Ef3sI00" }],
  },
  {
    id: "garden-in-bloom", title: "Garden in Bloom", medium: "collage", year: "",
    details: "Paper collage on wood block · stands or hangs", status: "original",
    size: "4 × 4 × ⅜ in",
    images: ["images/garden-in-bloom-cut.webp", "images/garden-in-bloom-2-p.jpg"],
    blurb: "A dense little garden of cut-paper flowers in pink, red, blue and white, layered over mossy greens. Mounted on a wooden block that can stand on a shelf or hang on the wall.",
    buy: [{ label: "Buy original", price: 35, link: "https://buy.stripe.com/5kQ4greEI2Y3dnc9Uv3sI01" }],
  },
  {
    id: "tide-pool", title: "Tide Pool", medium: "collage", year: "",
    details: "Paper collage on wood block · stands or hangs", status: "original",
    size: "4 × 4 × ⅜ in",
    images: ["images/tide-pool-cut.webp", "images/tide-pool-2-p.jpg"],
    blurb: "Turquoise creatures, like something under a microscope, scattered across a rocky shoreline of silver and blue paper. Mounted on a wooden block that can stand on a shelf or hang on the wall.",
    buy: [{ label: "Buy original", price: 35, link: "https://buy.stripe.com/14AeV5548eGLergeaL3sI02" }],
  },
  {
    id: "pink-things", title: "Pink Things", medium: "collage", year: "",
    details: "Paper collage on wood block · stands or hangs", status: "original",
    size: "4 × 4 × ⅜ in",
    images: ["images/pink-things-1-cut.webp", "images/pink-things-2-p.jpg"],
    blurb: "Every shade of pink at once: candy, lips, flowers and ribbon, layered around the words \"too much of a good thing is wonderful.\" Mounted on a wooden block that can stand on a shelf or hang on the wall.",
    buy: [{ label: "Buy original", price: 35, link: "https://buy.stripe.com/eVq6oz7cg8inbf46Ij3sI0n" }],
  },
  {
    id: "lantern-bearer", title: "The Lantern Bearer", medium: "painting", year: "",
    details: "Acrylic on canvas panel", status: "original",
    size: "7 × 5 in",
    images: ["images/lantern-bearer-cut.webp", "images/lantern-bearer-2-p.jpg"],
    blurb: "A hooded figure carries a lantern through deep blue night, its glow spilling yellow and pink across the ground.",
    buy: [{ label: "Buy original", price: 45, link: "https://buy.stripe.com/6oUfZ9fIM7ej5UKeaL3sI03" }],
  },
  {
    id: "meadow", title: "Meadow Under Cumulus", medium: "painting", year: "",
    details: "Acrylic on canvas panel", status: "original",
    size: "7 × 5 in",
    images: ["images/meadow-cut.webp", "images/meadow-2-p.jpg"],
    blurb: "Green hills under a big lilac cloud, with a field of pink and blue wildflowers in the foreground.",
    buy: [{ label: "Buy original", price: 45, link: "https://buy.stripe.com/9B6bITeEI8in5UK5Ef3sI04" }],
  },
  {
    id: "blue-pups", title: "Awoooo: Blue Pup Studies", medium: "illustration", year: "",
    details: "Ink and watercolor on paper", status: "original",
    size: "7 × 5 in",
    images: ["images/blue-pups-cut.webp", "images/blue-pups-2-p.jpg"],
    blurb: "A page of fluffy blue pups sleeping, trotting, sniffing and howling. One sketchbook-style original.",
    buy: [{ label: "Buy original", price: 45, link: "https://buy.stripe.com/28E6oz68cgOTergd6H3sI05" }],
  },
  {
    id: "wildflower-crescent", title: "Wildflower Crescent", medium: "textile", year: "",
    details: "Hand embroidery in wooden hoop", status: "original",
    size: "6 in hoop",
    images: ["images/wildflower-crescent-cut.webp", "images/wildflower-crescent-2-p.jpg"],
    blurb: "A crescent of hand-stitched flowers, wheat and leaves in coral, blush, sage and moss, worked in long-and-short stitch. Comes ready to hang in its hoop.",
    buy: [{ label: "Buy original", price: 65, link: "https://buy.stripe.com/14A6ozcwA0PV5UKd6H3sI06" }],
  },
  {
    id: "rainbow-hanging", title: "Soft Rainbow Wall Hanging", medium: "textile", year: "",
    details: "Yarn-wrapped cord with cotton fringe", status: "original",
    size: "12.5 × 17.5 × 1 in",
    images: ["images/rainbow-hanging-cut.webp", "images/rainbow-hanging-2-p.jpg", "images/rainbow-hanging-3-p.jpg"],
    blurb: "Six bands of blush, ochre, cream and gray, wrapped by hand and finished with fluffy cotton fringe. Perfect for a nursery.",
    buy: [{ label: "Buy original", price: 115, link: "https://buy.stripe.com/4gMaEP404cyD3MC6Ij3sI07" }],
  },
  {
    id: "bunny-cross-stitch", title: "Bunny Cross-Stitch", medium: "textile", year: "",
    details: "Cross-stitch in wooden hoop", status: "archive",
    size: "6 in hoop",
    // Portfolio only: this is a well-known trademarked character, so it isn't safe to sell.
    images: ["images/bunny-cross-stitch-cut.webp", "images/bunny-cross-stitch-2-p.jpg"],
    blurb: "A favorite bunny in a blue dress, stitched for fun. Not for sale, but I take commissions for original cross-stitch designs.",
    buy: [],
  },
  {
    id: "palette-and-cup", title: "Painter's Palette & Brush Cup", medium: "ceramics", year: "",
    details: "Handbuilt stoneware · palette with matching water cup", status: "original",
    size: "7 × 5 × 2.5 in",
    images: ["images/palette-and-cup-1-cut.webp", "images/palette-and-cup-2-cut.webp", "images/palette-and-cup-3-cut.webp"],
    blurb: "A wobbly-edged mixing palette with nine wells and a cup that sits in its own nook, glazed in creamy white with a drippy brown-speckled cup. Made for watercolor.",
    buy: [{ label: "Buy the set", price: 85, link: "https://buy.stripe.com/6oU28j404gOTdnc3w73sI08" }],
  },
  {
    id: "diamond-dishes", title: "Diamond Trinket Dishes (pair)", medium: "ceramics", year: "",
    details: "Handbuilt ceramic · set of two", status: "original",
    size: "4 × 2 × ½ in (each)",
    images: ["images/diamond-dishes-cut.webp", "images/diamond-dishes-2-cut.webp", "images/diamond-dishes-3-cut.webp"],
    blurb: "Two little diamond dishes, half white and half shimmering gold-ochre. Just right for rings and earrings.",
    buy: [{ label: "Buy the pair", price: 35, link: "https://buy.stripe.com/3cI5kvfIMgOTergeaL3sI09" }],
  },
  {
    id: "bud-vase", title: "Sea Glass Bud Vase", medium: "ceramics", year: "",
    details: "Wheel-thrown stoneware", status: "original",
    size: "2¼ × 2¼ × 3 in · about 1 in opening",
    images: ["images/bud-vase-1-cut.webp"],
    blurb: "A small bud vase in soft sea-green and lilac glaze. Big enough for a single stem.",
    buy: [{ label: "Buy original", price: 50, link: "https://buy.stripe.com/aFa3cn1RWaqv5UK6Ij3sI0a" }],
  },
  {
    id: "storm-mug", title: "Storm Mug", medium: "ceramics", year: "",
    details: "Wheel-thrown stoneware", status: "original",
    size: "3½ in tall · holds 8 oz",
    images: ["images/storm-mug-1-cut.webp"],
    blurb: "A round-bellied mug dipped in pale gray over matte black, with a diagonal line where the glazes meet.",
    buy: [{ label: "Buy original", price: 55, link: "https://buy.stripe.com/3cI8wHcwA7ejdnc1nZ3sI0b" }],
  },
  {
    id: "celadon-mug", title: "Crackle Celadon Mug", medium: "ceramics", year: "",
    details: "Wheel-thrown stoneware", status: "original",
    size: "3½ in tall · holds 10 oz",
    images: ["images/celadon-mug-1-cut.webp"],
    blurb: "A warm olive-celadon mug with a fine crackle glaze that catches the light.",
    buy: [{ label: "Buy original", price: 55, link: "https://buy.stripe.com/00w3cneEIeGLgzo6Ij3sI0c" }],
  },
  {
    id: "lace-dish", title: "Lace Trinket Dish", medium: "ceramics", year: "",
    details: "Handmade ceramic", status: "original",
    size: "3½ × 3½ in",
    images: ["images/lace-dish-1-cut.webp", "images/lace-dish-2-p.jpg"],
    blurb: "A small square dish pressed with a lace pattern and finished in black and white, with soft wavy edges. Just right for rings, earrings or a few paper clips.",
    buy: [{ label: "Buy original", price: 25, link: "https://buy.stripe.com/9B614f68cbuz96WgiT3sI0d" }],
  },
  {
    id: "phone-garage", title: "Phone Garage", medium: "ceramics", year: "",
    details: "Handmade ceramic", status: "original",
    size: "6½ × 4 × 3 in",
    images: ["images/phone-garage-1-cut.webp", "images/phone-garage-2-cut.webp", "images/phone-garage-3-p.jpg"],
    blurb: "A little arched garage for your phone. Park it here, walk away, and actually finish your dinner. Carved swirls on the outside and warm terracotta inside.",
    buy: [{ label: "Buy original", price: 55, link: "https://buy.stripe.com/dRmfZ9404aqv2Iy1nZ3sI0e" }],
  },
  {
    id: "midnight-cup", title: "Carved Midnight Cup", medium: "ceramics", year: "",
    details: "Handmade ceramic", status: "original",
    size: "about 3 in tall",
    images: ["images/midnight-cup-1-cut.webp", "images/midnight-cup-2-cut.webp", "images/midnight-cup-3-p.jpg"],
    blurb: "A small cup with carved vertical ridges under a dark glaze, opening up to a deep blue-brown inside.",
    buy: [{ label: "Buy original", price: 35, link: "https://buy.stripe.com/fZu14f0NSgOTab0aYz3sI0f" }],
  },
  {
    id: "checkerboard-cup", title: "Checkerboard Cup", medium: "ceramics", year: "",
    details: "Handmade ceramic", status: "original",
    size: "3½ in tall",
    images: ["images/checkerboard-cup-1-cut.webp", "images/checkerboard-cup-2-cut.webp", "images/checkerboard-cup-3-p.jpg"],
    blurb: "Hand-painted black-and-white checks, a little wobbly in the best way, wrapped all the way around a small cup.",
    buy: [{ label: "Buy original", price: 35, link: "https://buy.stripe.com/8x26oz9koaqvdnc4Ab3sI0g" }],
  },
  {
    id: "pink-spiral-bowl", title: "Pink Spiral Bowl", medium: "ceramics", year: "",
    details: "Handmade ceramic", status: "original",
    size: "about 5 in wide",
    images: ["images/pink-spiral-bowl-1-cut.webp", "images/pink-spiral-bowl-2-p.jpg", "images/pink-spiral-bowl-3-p.jpg"],
    blurb: "A creamy white bowl with pink spirals on the outside and one more waiting at the bottom.",
    buy: [{ label: "Buy original", price: 30, link: "https://buy.stripe.com/9B66oz0NSbuz3MC3w73sI0h" }],
  },
  {
    id: "carved-texture-cup", title: "Carved Texture Cup", medium: "ceramics", year: "",
    details: "Handmade ceramic", status: "original",
    size: "2½ in tall",
    images: ["images/carved-texture-cup-1-cut.webp", "images/carved-texture-cup-2-p.jpg"],
    blurb: "A small soft-gray cup with a band of carved texture around the base. Good for an espresso, a sip of tea or a handful of pens.",
    buy: [{ label: "Buy original", price: 30, link: "https://buy.stripe.com/3cI14fdAE4274QGfeP3sI0i" }],
  },
  {
    id: "cactus-planter", title: "Cactus Planter", medium: "ceramics", year: "",
    details: "Handmade ceramic · no drainage hole", status: "original",
    size: "4 in tall · 2½ in across",
    images: ["images/cactus-planter-1-p.jpg", "images/cactus-planter-2-p.jpg", "images/cactus-planter-3-p.jpg"],
    blurb: "A mint pot with a quilted texture and a little green cactus hugging the side. It has no drainage hole, so it's best for a faux plant, pens or brushes.",
    buy: [{ label: "Buy original", price: 30, link: "https://buy.stripe.com/cNi8wH8gkfKPab08Qr3sI0j" }],
  },
  {
    id: "tree-bell", title: "Little Tree Bell", medium: "ceramics", year: "",
    details: "Handmade ceramic bell with a wooden clapper", status: "archive",
    size: "about 4 in tall, plus the hanging loop",
    images: ["images/tree-bell-1-cut.webp", "images/tree-bell-2-cut.webp", "images/tree-bell-3-cut.webp"],
    blurb: "A tiny evergreen that really rings. Hang it on a tree, a doorknob or a window for a soft little chime.",
    buy: [],   // given away Dec 2026
  },
  {
    id: "blue-dino", title: "Little Blue Dino", medium: "oneoff", year: "",
    details: "Polymer clay", status: "original",
    size: "4½ in long · 2 in tall",
    images: ["images/blue-dino-1-cut.webp", "images/blue-dino-2-p.jpg", "images/blue-dino-3-p.jpg"],
    blurb: "A long-necked blue dinosaur with pale spots and bubblegum-pink spikes down its back. A tiny desk buddy.",
    buy: [{ label: "Buy original", price: 15, link: "https://buy.stripe.com/eVq9AL7cggOTgzo0jV3sI0l" }],
  },
  {
    id: "banana-duck", title: "Banana Duck", medium: "oneoff", year: "",
    details: "Polymer clay", status: "original",
    size: "3 in long · 2½ in tall",
    images: ["images/banana-duck-1-cut.webp", "images/banana-duck-2-p.jpg", "images/banana-duck-3-cut.webp"],
    blurb: "A small yellow duck tucked inside a peeled banana. No reason. Just joy.",
    buy: [{ label: "Buy original", price: 15, link: "https://buy.stripe.com/8x214fgMQfKPdncgiT3sI0m" }],
  },
];

/* ------------------------------------------------------------
   SHIPPING  (keep these in step with your Stripe Payment Links)
   price:        US shipping cost in dollars, by medium. "default" covers
                 every medium not listed.
   handlingDays: [min, max] days before a piece goes out.
   transitDays:  [min, max] days in the mail (USPS Ground Advantage).
   Used for the shipping line under each Buy button and for Google.
   ------------------------------------------------------------ */
const SHIPPING = {
  price: { default: 10, ceramics: 15 },
  handlingDays: [0, 5],
  transitDays: [2, 5],
};

/* ------------------------------------------------------------
   ABOUT PAGE
   Anything in [square brackets] is a spot for you to fill in.
   Type \n inside the quotes to start a new line.
   Delete a paragraph or FAQ entry to remove it from the page.
   ------------------------------------------------------------ */
const ABOUT = {
  photo: "images/helen-about.jpg",          // <- e.g. "images/me-cut.webp" (a portrait or studio shot). Blank shows a "no signal" screen.
  photoCaption: "Live from the studio",
  bio: [
    "Hi, I'm Helen.\nAll things made by me, a ho of all hobbies.",
    "I'm attempting to craft my way through all the hobbies. It usually starts with \"how hard can it be?\" and ends with a table covered in paper scraps, clay dust and tangled thread. Every new craft means new mistakes, new tricks and something weird and wonderful at the end.",
    "What you see here is the stuff that turned out well: torn-paper collages, little acrylic paintings, embroidery, wall hangings and a growing shelf of mugs and dishes. I love bright color, small scale, and the slightly wobbly charm of things made by hand. Nearly everything here is one of one. Once it's gone, it's gone.",
    "Currently based in Austin, TX; I have had a penchant for crafting and meddling since childhood. Follow along on Instagram to see what I'm trying next.",
  ],
  // Hobbies tried so far. Shown as a scoreboard on the About page; add each new one here.
  hobbies: ["Paper collage", "Painting & Watercolor", "Ink drawing", "Embroidery", "Cross-stitch", "Macramé",
            "Pottery & Sculpture", "Mosaics", "Candle making", "Water marbling", "Rug tufting", "Cyanotype", "Sketches", "Photography", "Cooking", "Metal Embossing", "Jewelry-making", "Polymer Clay", "Ikebana & Flower Arranging", "Wood Carving & Woodworking", "Glassblowing", "Stained Glass", "Cake Decorating", "Kintsugi", "Felting", "Arduino", "Wreath Making", "Knitting & Crocheting", "Sewing & Costume Fabrication", "Linocut"],
  pickupArea: "",     // <- e.g. "Portland, OR". Blank just says "local pickup".
  shipping: "I ship within the US: $10 for art, $15 for ceramics. Every piece is wrapped by hand and usually goes out within 5 business days.",
  pickup: "Local? Choose pickup and we'll arrange a time by email. No shipping cost.",
  returns: "Because every piece is one of a kind, all sales are final.",
  damage: "If something arrives damaged, email me photos within 7 days and I'll make it right with a repair, replacement or refund.",
  faq: [
    ["Is everything really one of a kind?", "Yes. Unless it's marked as a print, there's only one. Pairs and sets are sold together."],
    ["How do I care for the ceramics?", "Hand-washing is kindest to handmade pottery. If you want to know whether a particular piece is microwave or dishwasher safe, just ask."],
    ["How do I care for the collages and embroidery?", "Keep them out of direct sunlight and away from damp, and dust gently with a soft dry brush."],
    ["Can the block collages hang on a wall?", "Yes. They can stand on a shelf or hang on the wall."],
    ["Can you make something custom?", "Yes. Head to the Commissions page and tell me your idea."],
    ["Do you teach workshops?", "Not yet, but they're on the way! Follow me on Instagram to hear first when they open."],
    ["Do you ship outside the US?", "Not right now, sorry! US shipping and local pickup only."],
  ],
};

/* ------------------------------------------------------------
   HOW-TO TAPES — the video shelf on the Workshops & How-Tos page.
   Each tape sits on the shelf named in "shelf" (shelves appear in the order first used).
   title:  the name on the tape
   craft:  short line under the title
   length: running time, e.g. "0:58" (blank hides it)
   video:  the clip in the videos folder, e.g. "videos/collage.mp4".
           Blank = the tape plays a "coming soon" screen.
   cover:  picture on the tape box (any image from the images folder)
   color:  "yellow" | "pink" | "teal" | "orange" | "purple" | "blue"
   look:   box design (optional): "rainbow" | "spectrum" | "gold" | "chrome" | "neon" |
           "prism" | "navy" | "sphere" | "pixel" | "band"
           Leave it out and each tape gets the next design in turn.
   sticker: optional round sticker on the box, e.g. "Staff Pick" or "New!"
   ------------------------------------------------------------ */
const TAPES = [
  { shelf: "Paper & Paint", title: "Cyanotype Sun Prints", craft: "Plants, sunlight & water", length: "0:53", video: "videos/cyanotype.mp4", cover: "images/cyanotype-p.jpg", color: "blue", sticker: "New!" },
  { shelf: "Paper & Paint", title: "Torn-Paper Collage", craft: "Collage on wood blocks", length: "", video: "", cover: "images/manatee-cut.webp", color: "teal" },
  { shelf: "Paper & Paint", title: "Little Acrylics", craft: "Painting on canvas panels", length: "", video: "", cover: "images/meadow-cut.webp", color: "purple" },
  { shelf: "Paper & Paint", title: "Ink & Watercolor Pups", craft: "Sketchbook illustration", length: "", video: "", cover: "images/blue-pups-cut.webp", color: "blue" },
  { shelf: "Fiber & Thread", title: "Long-and-Short Stitch", craft: "Hand embroidery", length: "", video: "", cover: "images/wildflower-crescent-cut.webp", color: "pink" },
  { shelf: "Fiber & Thread", title: "Rainbow Wall Hanging", craft: "Yarn wrapping & fringe", length: "", video: "", cover: "images/rainbow-hanging-cut.webp", color: "orange" },
  { shelf: "Clay", title: "Clay Coral Reef", craft: "Handbuilt sculpture", length: "1:24", video: "videos/coral-reef.mp4", cover: "images/coral-reef-cut.webp", color: "purple", sticker: "New!" },
  { shelf: "Clay", title: "On the Wheel", craft: "Throwing a mug", length: "", video: "", cover: "images/storm-mug-1-cut.webp", color: "yellow" },
  { shelf: "Clay", title: "Handbuilt Dishes", craft: "Slab-built trinket dishes", length: "", video: "", cover: "images/diamond-dishes-cut.webp", color: "teal" },
  { shelf: "Metal", title: "Metal Star Ornaments", craft: "Embossed foil", length: "1:20", video: "videos/metal-stars.mp4", cover: "images/metal-star-p.jpg", color: "yellow", sticker: "New!" },
];

/* ------------------------------------------------------------
   WORKSHOPS — while this list is empty, the page says "Coming Soon".
   To list a workshop, add one between the [ ] like this example:
   {
     title: "Intro to Linocut", date: "Sat, Jan 17, 2027",
     place: "Austin, TX", length: "3 hours", price: 65, spots: "8 spots",
     link: "",   // <- paste a Stripe Payment Link to take bookings
     blurb: "What people will make and what's included.",
   },
   ------------------------------------------------------------ */
const WORKSHOPS = [
];

const CURRENCY = "$";

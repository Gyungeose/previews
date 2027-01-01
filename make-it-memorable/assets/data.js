/* Make It Memorable: all the site's content lives in this one file.
   Photos: put the file in /photos and add  img: "photos/name.jpg"  to the item.
   Anything without a photo shows the drawn florals instead, so nothing breaks while photos come in.
   Services:  { t, tag, d, inc: [...], pal: [colours], img }
   Rentals:   [title, category, description, [finish colours], quantity, "photos/x.jpg"]
   Events:    { t, type, note, pal: [colours], h: 1 (normal) or 2 (tall), img } */
window.MIM_DATA = {
  contact: { phone: "(473) 420-7357", tel: "+14734207357", wa: "https://wa.me/14734207357", email: "makeitmemorable2020@gmail.com", place: "Hope, St. Andrew's, Grenada", fb: "https://www.facebook.com/MakeItMemorable20/" },
  services: [
    { t: "Weddings", tag: "From the aisle to the last dance.", d: "Ceremony and reception styling: arches and backdrops, aisle décor, the head table, centerpieces, draping and lighting, set up before you arrive and cleared after you leave.", inc: ["Design consultation and mood board", "Ceremony arch and aisle", "Head table and guest tables", "Draping and lighting", "Setup and breakdown"], pal: ["#f2a7b5", "#e6cb8f", "#fcf2f4"], img: "photos/royal-blue-beach-wedding.jpg" },
    { t: "Bridal & Baby Showers", tag: "Soft, sweet and picture-perfect.", d: "Themed backdrops, balloon garlands, dessert tables and a seat fit for the guest of honour.", inc: ["Theme and colour plan", "Backdrop and balloon styling", "Dessert table styling", "Honoree seating"], pal: ["#9fb0d8", "#f4eef2", "#a98bc9"] },
    { t: "Birthdays & Milestones", tag: "Every age deserves a moment.", d: "First birthdays to fiftieths, styled around the person being celebrated, with a backdrop made for photos.", inc: ["Custom backdrop", "Cake and dessert table", "Table settings", "Signage and marquee letters"], pal: ["#a98bc9", "#e6cb8f", "#f6e1e5"], img: "photos/throne-balloon-birthday.jpg" },
    { t: "Corporate & Galas", tag: "Polished, on-brand, effortless.", d: "Award nights, launches and dinners dressed in your brand colours, from the stage to the last table.", inc: ["Stage and podium décor", "Brand-colour linens", "Centerpieces", "Lighting"], pal: ["#e6cb8f", "#2a2226", "#f4eef2"], img: "photos/red-white-blue-podium.jpg" },
    { t: "Anniversaries & Vow Renewals", tag: "Celebrate the years together.", d: "Intimate dinners or grand parties with timeless styling and plenty of candlelight.", inc: ["Table styling", "Floral accents", "Photo backdrop"], pal: ["#f2a7b5", "#a98bc9", "#fcf2f4"] },
    { t: "Picnics & Intimate Setups", tag: "Small gatherings, big feeling.", d: "Beach and garden picnics, proposals and private dinners, styled down to the cushions.", inc: ["Low tables and cushions", "Florals and candles", "Tableware"], pal: ["#9fb0d8", "#f2a7b5", "#fcf2f4"] }
  ],
  rentals: [
    ["Gold Hexagon Arch", "Backdrops & Arches", "Sculptural gold frame, dressed with florals or draping.", ["#c9a45c"], 2],
    ["Round Moongate Backdrop", "Backdrops & Arches", "Circular backdrop for ceremonies, showers and photo walls.", ["#ffffff", "#c9a45c"], 2],
    ["Pampas & Rose Flower Wall", "Backdrops & Arches", "Lush faux floral wall with pampas accents.", ["#f2a7b5", "#f6efe6"], 1],
    ["Gold Rim Charger Plates", "Tableware & Chargers", "Glass chargers with a fine gold beaded rim.", ["#c9a45c", "#c7c9cc"], 120],
    ["Crystal Goblets", "Tableware & Chargers", "Cut-crystal goblets that catch candlelight.", ["#eef3f5", "#f6e1e5"], 120],
    ["Gold Flatware Set", "Tableware & Chargers", "Brushed gold four-piece place setting.", ["#c9a45c"], 100],
    ["Tall Gold Floral Stand", "Centerpieces & Florals", "Statement stand for elevated arrangements.", ["#c9a45c"], 12],
    ["Mirror Base & Candle Cluster", "Centerpieces & Florals", "Round mirror base with pillar candles.", ["#c7c9cc", "#c9a45c"], 20],
    ["Satin Table Runners", "Linens & Draping", "Soft satin runners for long and round tables.", ["#f2a7b5", "#a98bc9", "#9fb0d8", "#1f1a1c"], 40],
    ["Chiffon Ceiling Draping", "Linens & Draping", "Flowing swags to soften a tent or hall ceiling.", ["#ffffff", "#f6efe6"], 1],
    ["Chiavari Chairs", "Furniture & Seating", "Elegant chiavari chairs with cushion.", ["#c9a45c", "#eef3f5"], 100, "photos/white-chairs-sashes.jpg"],
    ["Bride & Groom Throne Set", "Furniture & Seating", "Plush high-back pair for the head table.", ["#ffffff"], 1],
    ["Fairy Light Curtain", "Lighting & Candles", "Warm-white light curtain for backdrops.", ["#ffe9b0"], 6],
    ["Glass Hurricane Lanterns", "Lighting & Candles", "Tall hurricanes for aisles and entrances.", ["#eef3f5"], 24],
    ["Welcome Sign Easel", "Signage & Props", "Gold easel with a personalised acrylic sign.", ["#c9a45c", "#eef3f5"], 3],
    ["Marquee Letters", "Signage & Props", "Light-up letters: LOVE, initials or numbers.", ["#ffffff"], 1, "photos/marquee-letters.jpg"]
  ].map((r, i) => ({ id: "r" + i, title: r[0], cat: r[1], desc: r[2], colors: r[3], qty: r[4], img: r[5] || "" })),
  events: [
    { t: "Royal Blue Beach Wedding", type: "Weddings", note: "Beachside ceremony, white chairs and a shell-lined aisle", pal: ["#1f3f8f", "#ffffff", "#e9dcc3", "#7fb7c9"], h: 2, img: "photos/royal-blue-beach-wedding.jpg" },
    { t: "Purple & White Garden Wedding", type: "Weddings", note: "Gazebo ceremony draped in purple, by the sea", pal: ["#5b2a86", "#ffffff", "#c9a8e0", "#7f9088"], h: 1, img: "photos/purple-garden-wedding.jpg" },
    { t: "Royal Blue & Silver Reception", type: "Weddings", note: "Sequin head table, candles and blue and white florals", pal: ["#1f3f8f", "#c7c9cc", "#ffffff", "#e6cb8f"], h: 2, img: "photos/royal-blue-silver-reception.jpg" },
    { t: "Peach & Gold Head Table", type: "Weddings", note: "Sequin backdrop, Mr & Mrs letters and peach florals", pal: ["#f3b49a", "#d4a24c", "#ffffff", "#f6e1d6"], h: 1, img: "photos/peach-gold-head-table.jpg" },
    { t: "Blush Garden Ceremony", type: "Weddings", note: "White chairs with blush chiffon sashes on the lawn", pal: ["#f2b3b5", "#ffffff", "#7f9088", "#e6cb8f"], h: 2, img: "photos/blush-garden-ceremony.jpg" },
    { t: "Emerald & Gold Head Table", type: "Weddings", note: "Gold sequin swags over emerald linen, white florals above", pal: ["#0f4d3a", "#d4a24c", "#ffffff", "#e9dcc3"], h: 2, img: "photos/emerald-gold-head-table.jpg" },
    { t: "Emerald Reception Chairs", type: "Weddings", note: "White chair covers tied with emerald satin sashes", pal: ["#0f4d3a", "#ffffff", "#d4a24c", "#c7c9cc"], h: 1, img: "photos/emerald-chair-sashes.jpg" },
    { t: "Long Table with Gold Runner", type: "Weddings", note: "A long reception table, candles and a gold sequin runner", pal: ["#ffffff", "#d4a24c", "#0f4d3a", "#b3122e"], h: 2, img: "photos/emerald-gold-long-table.jpg" },
    { t: "Candlelit Centrepiece", type: "Weddings", note: "Floating candles, white roses and greenery on gold", pal: ["#f4e6c4", "#d4a24c", "#4f6b4a", "#ffffff"], h: 1, img: "photos/candle-centrepiece.jpg" },
    { t: "Red & Pink Sequin Backdrop", type: "Parties", note: "Layered drapes with a balloon and orchid column", pal: ["#b3122e", "#f2a7c0", "#ffffff", "#d4a24c"], h: 2, img: "photos/red-pink-sequin-backdrop.jpg" },
    { t: "Tropical Floral Arches", type: "Parties", note: "Bright floral arches and a rainbow balloon garland", pal: ["#e5397a", "#f4b400", "#2bb3a3", "#7a4fd1"], h: 1, img: "photos/tropical-floral-arch.jpg" },
    { t: "Champagne & Chocolate", type: "Parties", note: "Neon sign, draped backdrop and a cream and brown balloon column", pal: ["#5a3a2a", "#f3e3c8", "#ffffff", "#d4a24c"], h: 2, img: "photos/champagne-chocolate-backdrop.jpg" },
    { t: "Royal Blue & Gold Drapes", type: "Parties", note: "Blue and gold sequin drapes framed by balloon columns", pal: ["#2c3fb8", "#d4a24c", "#6a3fc1", "#ffffff"], h: 1, img: "photos/royal-blue-gold-drapes.jpg" },
    { t: "Pink Ribbon Balloon Arch", type: "Parties", note: "A pink balloon arch and drapes for an awareness event", pal: ["#e5397a", "#f7b6c8", "#ffffff", "#c2185b"], h: 2, img: "photos/pink-awareness-arch.jpg" },
    { t: "Class of 2026 Backdrop", type: "Parties", note: "Graduation backdrop with gold drapes, outdoors", pal: ["#ffffff", "#d4a24c", "#7f9088", "#1d1519"], h: 1, img: "photos/class-of-2026-backdrop.jpg" },
    { t: "Sunset Drape Wall", type: "Parties", note: "Red, gold, pink and yellow drapes with a red carpet", pal: ["#d7263d", "#f4b400", "#f2a7c0", "#d4a24c"], h: 2, img: "photos/sunset-drape-backdrop.jpg" },
    { t: "Pastel Palace Balloons", type: "Parties", note: "A painted palace backdrop with pastel balloon towers", pal: ["#f6c1d1", "#f7e27a", "#c9b3e6", "#e89f6b"], h: 2, img: "photos/palace-pastel-balloons.jpg" },
    { t: "BLISS Brunch Stage", type: "Stages & Galas", note: "Stage dressing with light-up marquee letters", pal: ["#ffffff", "#f4c430", "#1f3f8f", "#e5397a"], h: 2, img: "photos/bliss-brunch-stage.jpg" },
    { t: "Christmas Dinner Table", type: "Stages & Galas", note: "Red and gold place settings, crystal candle holders, poinsettias", pal: ["#b3122e", "#d4a24c", "#1f5a3d", "#ffffff"], h: 2, img: "photos/christmas-dinner-table.jpg" },
    { t: "Red, White & Blue Podium", type: "Stages & Galas", note: "Stage and podium draping with a balloon accent", pal: ["#c8102e", "#ffffff", "#1f3f8f", "#d4a24c"], h: 1, img: "photos/red-white-blue-podium.jpg" },
    { t: "Red & Gold Banquet", type: "Stages & Galas", note: "Red chair covers with gold sashes and a draped stage", pal: ["#b3122e", "#d4a24c", "#1f3f8f", "#ffffff"], h: 2, img: "photos/red-gold-banquet.jpg" },
    { t: "Teal & Pink Celebration", type: "Parties", note: "Head table with a floral garland and teal place settings", pal: ["#0f6e6e", "#e5397a", "#f2a7b5", "#d4a24c"], h: 1, img: "photos/teal-pink-celebration.jpg" },
    { t: "National Colours", type: "Stages & Galas", note: "Red, gold and green balloon garland and draping", pal: ["#c8102e", "#f4c430", "#007a3d", "#ffffff"], h: 1, img: "photos/national-colours.jpg" },
    { t: "Blush Balloon Lounge", type: "Parties", note: "Arched panels, organic balloon garlands and gift boxes", pal: ["#e08a93", "#f1e3d3", "#b08a6e", "#ffffff"], h: 2, img: "photos/blush-balloon-lounge.jpg" },
    { t: "Candy Land Party", type: "Parties", note: "Candy balloons over arched panels and a greenery wall", pal: ["#ff5fa2", "#ffd400", "#25c2c2", "#3fae49"], h: 1, img: "photos/candy-land-party.jpg" },
    { t: "Throne & Balloons", type: "Parties", note: "A seat for the guest of honour under a balloon arch", pal: ["#2b3fb3", "#e5397a", "#d4a24c", "#8b4a3c"], h: 2, img: "photos/throne-balloon-birthday.jpg" },
    { t: "Gold & White Glam", type: "Parties", note: "Gold and white balloons, sequins and warm uplighting", pal: ["#d4a24c", "#ffffff", "#1f1a1c", "#f6e1d6"], h: 1, img: "photos/gold-white-glam.jpg" }
  ]
};

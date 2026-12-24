/* Make It Memorable: all the site's content lives in this one file.
   Photos: put the file in /photos and add  img: "photos/name.jpg"  to the item.
   Anything without a photo shows the drawn florals instead, so nothing breaks while photos come in.
   Services:  { t, tag, d, inc: [...], pal: [colours], img }
   Rentals:   [title, category, description, [finish colours], quantity, "photos/x.jpg"]
   Events:    { t, type, when, where, pal: [colours], h: 1 (normal) or 2 (tall), img } */
window.MIM_DATA = {
  contact: { phone: "(473) 420-7357", tel: "+14734207357", wa: "https://wa.me/14734207357", email: "makeitmemorable2020@gmail.com", place: "Hope, St. Andrew's, Grenada", fb: "https://www.facebook.com/MakeItMemorable20/" },
  services: [
    { t: "Weddings", tag: "From the aisle to the last dance.", d: "Ceremony and reception styling: arches and backdrops, aisle décor, the head table, centerpieces, draping and lighting, set up before you arrive and cleared after you leave.", inc: ["Design consultation and mood board", "Ceremony arch and aisle", "Head table and guest tables", "Draping and lighting", "Setup and breakdown"], pal: ["#f2a7b5", "#e6cb8f", "#fcf2f4"] },
    { t: "Bridal & Baby Showers", tag: "Soft, sweet and picture-perfect.", d: "Themed backdrops, balloon garlands, dessert tables and a seat fit for the guest of honour.", inc: ["Theme and colour plan", "Backdrop and balloon styling", "Dessert table styling", "Honoree seating"], pal: ["#9fb0d8", "#f4eef2", "#a98bc9"] },
    { t: "Birthdays & Milestones", tag: "Every age deserves a moment.", d: "First birthdays to fiftieths, styled around the person being celebrated, with a backdrop made for photos.", inc: ["Custom backdrop", "Cake and dessert table", "Table settings", "Signage and marquee letters"], pal: ["#a98bc9", "#e6cb8f", "#f6e1e5"] },
    { t: "Corporate & Galas", tag: "Polished, on-brand, effortless.", d: "Award nights, launches and dinners dressed in your brand colours, from the stage to the last table.", inc: ["Stage and podium décor", "Brand-colour linens", "Centerpieces", "Lighting"], pal: ["#e6cb8f", "#2a2226", "#f4eef2"] },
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
    ["Chiavari Chairs", "Furniture & Seating", "Elegant chiavari chairs with cushion.", ["#c9a45c", "#eef3f5"], 100],
    ["Bride & Groom Throne Set", "Furniture & Seating", "Plush high-back pair for the head table.", ["#ffffff"], 1],
    ["Fairy Light Curtain", "Lighting & Candles", "Warm-white light curtain for backdrops.", ["#ffe9b0"], 6],
    ["Glass Hurricane Lanterns", "Lighting & Candles", "Tall hurricanes for aisles and entrances.", ["#eef3f5"], 24],
    ["Welcome Sign Easel", "Signage & Props", "Gold easel with a personalised acrylic sign.", ["#c9a45c", "#eef3f5"], 3],
    ["Marquee Letters", "Signage & Props", "Light-up letters: LOVE, initials or numbers.", ["#ffffff"], 1]
  ].map((r, i) => ({ id: "r" + i, title: r[0], cat: r[1], desc: r[2], colors: r[3], qty: r[4], img: r[5] || "" })),
  events: [
    { t: "Blush & Gold Garden Wedding", type: "Weddings", when: "Apr 2026", where: "St. George's", pal: ["#f2a7b5", "#e6cb8f", "#fcf2f4", "#7f9088"], h: 2 },
    { t: "Dusty Blue Baby Shower", type: "Showers", when: "Jun 2026", where: "Grand Anse", pal: ["#9fb0d8", "#f4eef2", "#e6cb8f", "#ffffff"], h: 1 },
    { t: "Lavender 50th Birthday", type: "Birthdays", when: "Aug 2026", where: "Morne Rouge", pal: ["#a98bc9", "#e6cb8f", "#f6e1e5", "#2a2226"], h: 1 },
    { t: "Black & Gold Corporate Gala", type: "Corporate", when: "Oct 2026", where: "St. George's", pal: ["#2a2226", "#e6cb8f", "#f4eef2", "#b48a45"], h: 2 },
    { t: "Sunset Beach Proposal", type: "Picnics", when: "Nov 2026", where: "Morne Rouge Bay", pal: ["#f2a7b5", "#9fb0d8", "#fcf2f4", "#e6cb8f"], h: 1 },
    { t: "Pink Hibiscus Bridal Shower", type: "Showers", when: "Mar 2026", where: "Grenville", pal: ["#f2a7b5", "#fcf2f4", "#7f9088", "#e6cb8f"], h: 1 },
    { t: "Silver Anniversary Dinner", type: "Weddings", when: "Feb 2026", where: "Hope, St. Andrew's", pal: ["#c7c9cc", "#9fb0d8", "#f4eef2", "#a98bc9"], h: 2 },
    { t: "Sweet Sixteen Garden Party", type: "Birthdays", when: "Jul 2026", where: "Grenville", pal: ["#f2a7b5", "#a98bc9", "#fcf2f4", "#e6cb8f"], h: 1 }
  ]
};

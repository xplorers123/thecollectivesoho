export type LineItem = {
  label: string;
  amountCents: number;
  deduction?: boolean;
};

export type Invoice = {
  id: string;
  email: string;
  name: string;
  description: string;
  lineItems?: LineItem[];
  amountCents: number; // net total to charge
  dueDate?: string;
  agreementUrl?: string; // if set, vendor must check agreement box before paying
  noCardSurcharge?: boolean; // if true, card charges the invoice amount exactly (no 3% added)
};

export const invoices: Record<string, Invoice> = {
  "theleathercompany-dec2026": {
    id: "theleathercompany-dec2026",
    email: "Theleathercompany2024@gmail.com",
    name: "The Leather Company",
    description: "Window Retail Space — December 1–31, 2026",
    amountCents: 100000,
    dueDate: "November 26, 2026",
    agreementUrl: "/terms/window-consignment-dec2026",
  },

  "initiatrix-dec2026": {
    id: "initiatrix-dec2026",
    email: "Sarah@initiatrixcollective.com",
    name: "Initiatrix Collective",
    description: "Window Retail Space — December 1–31, 2026",
    amountCents: 100000,
    dueDate: "November 26, 2026",
    agreementUrl: "/terms/window-consignment-dec2026",
  },

  "robinruth-dec2026": {
    id: "robinruth-dec2026",
    email: "galshabi457@gmail.com",
    name: "Robin Ruth",
    description: "Middle Retail Space (9×4 ft) — December 1–31, 2026",
    amountCents: 320000,
    dueDate: "November 26, 2026",
  },

  "robinruth-nov30dec29-2026": {
    id: "robinruth-nov30dec29-2026",
    email: "galshabi457@gmail.com",
    name: "Robin Ruth",
    description: "Front Retail Space — November 30 – December 29, 2026",
    amountCents: 350000,
    dueDate: "November 24, 2026",
    agreementUrl: "/terms/window-consignment-dec2026",
  },

  "aanche-dec1820-2026": {
    id: "aanche-dec1820-2026",
    email: "hello@theaanche.com",
    name: "AANCHÉ",
    description: "Weekend Booth Fee — December 18–20, 2026",
    amountCents: 65000,
    dueDate: "November 23, 2026",
  },

  "mousieco-nov2122-2026": {
    id: "mousieco-nov2122-2026",
    email: "mousieco@outlook.com",
    name: "Mousie Co",
    description: "Weekend Booth Fee — November 21–22, 2026",
    amountCents: 60000,
    dueDate: "November 20, 2026",
  },

  "mousieco-nov2329-2026": {
    id: "mousieco-nov2329-2026",
    email: "mousieco@outlook.com",
    name: "Mousie Co",
    description: "Booth Fee — November 23–29, 2026",
    amountCents: 50000,
    dueDate: "November 24, 2026",
  },

  "mousieco-nov30dec6-2026": {
    id: "mousieco-nov30dec6-2026",
    email: "mousieco@outlook.com",
    name: "Mousie Co",
    description: "Weekly Booth Fee — November 30 – December 6, 2026",
    amountCents: 85000,
    dueDate: "November 29, 2026",
  },

  "mousieco-dec713-2026": {
    id: "mousieco-dec713-2026",
    email: "mousieco@outlook.com",
    name: "Mousie Co",
    description: "Weekly Booth Fee — December 7–13, 2026",
    amountCents: 85000,
    dueDate: "December 8, 2026",
  },

  "mousieco-dec1420-2026": {
    id: "mousieco-dec1420-2026",
    email: "mousieco@outlook.com",
    name: "Mousie Co",
    description: "Weekly Booth Fee — December 14–20, 2026",
    amountCents: 85000,
    dueDate: "December 14, 2026",
  },
  "mousieco-dec2131-2026": {
    id: "mousieco-dec2131-2026",
    email: "mousieco@outlook.com",
    name: "Mousie Co",
    description: "Booth Fee — December 21–31, 2026",
    amountCents: 85000,
    dueDate: "December 20, 2026",
  },

  "sippyscloset-nov30dec6-2026": {
    id: "sippyscloset-nov30dec6-2026",
    email: "styledby@sippyscloset.com",
    name: "Sippy's Closet",
    description: "Weekly Booth Fee — November 30 – December 6, 2026",
    amountCents: 25000,
    dueDate: "November 29, 2026",
    lineItems: [
      { label: "Weekly Booth Fee — Nov 30–Dec 6, 2026", amountCents: 50000 },
      { label: "Remaining balance (due December 4)", amountCents: 25000, deduction: true },
    ],
  },

  "yuehu-june-2026": {
    id: "yuehu-june-2026",
    email: "yuehu@ydimension.co",
    name: "Yuehu",
    description: "Share Staff Model — Base Rent, June 1–30, 2026",
    amountCents: 100000,
    dueDate: "May 31, 2026",
  },

  "aromademerrie-june-2026": {
    id: "aromademerrie-june-2026",
    email: "info@aromademerrie.com",
    name: "Aroma de Merrie",
    description: "Booth Fee — June 5 – July 4, 2026",
    amountCents: 300000,
    dueDate: "June 4, 2026",
  },

  "frgmnt-june-2026": {
    id: "frgmnt-june-2026",
    email: "ed@frgmntfoto.com",
    name: "Ed",
    description: "Booth Fee — June 1–30, 2026",
    amountCents: 140000,
    dueDate: "June 1, 2026",
  },

  "awomaninthearts-jul-2026": {
    id: "awomaninthearts-jul-2026",
    email: "email@awomaninthearts.com",
    name: "A Woman in the Arts",
    description: "Prorated Booth Fee — July 19–31, 2026",
    lineItems: [
      { label: "Monthly rate (July 2026)",            amountCents: 330000 },
      { label: "Proration adjustment (18/31 days free)", amountCents: 191613, deduction: true },
      { label: "Referral credit",                     amountCents: 10000,  deduction: true },
    ],
    amountCents: 128387,
    dueDate: "June 25, 2026",
  },

  "jenairel-jul4-2026": {
    id: "jenairel-jul4-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Weekly Booth Fee — July 4–10, 2026",
    amountCents: 85000,
    dueDate: "June 27, 2026",
  },

  "danablair-jul11-2026": {
    id: "danablair-jul11-2026",
    email: "danablairdesigns@yahoo.com",
    name: "Dana Blair",
    description: "Weekly Booth Fee — July 11–17, 2026 · Jewelry",
    amountCents: 85000,
    dueDate: "July 1, 2026",
  },

  "danablair-jul6-2026": {
    id: "danablair-jul6-2026",
    email: "danablairdesigns@yahoo.com",
    name: "Dana Blair",
    description: "Weekly Booth Fee — July 6–12, 2026 · Jewelry",
    amountCents: 85000,
    dueDate: "June 25, 2026",
  },

  "esveiled-jun27-2026": {
    id: "esveiled-jun27-2026",
    email: "esveilednyc@gmail.com",
    name: "Esveiled Fine Jewelry",
    description: "Weekly Booth Fee — June 27 – July 3, 2026",
    amountCents: 85000,
    dueDate: "June 25, 2026",
  },

  "alejita-jul-2026": {
    id: "alejita-jul-2026",
    email: "alejitalala@gmail.com",
    name: "Hunch Studio",
    description: "Prorated Booth Fee — July 18–31, 2026",
    lineItems: [
      { label: "Monthly rate (July 2026)",       amountCents: 365000 },
      { label: "Proration adjustment (17/30 days free)", amountCents: 206833, deduction: true },
    ],
    amountCents: 158167,
    dueDate: "June 25, 2026",
  },

  "deewangstudio-jul-2026": {
    id: "deewangstudio-jul-2026",
    email: "deewangllc@gmail.com",
    name: "Dee Wang Studio",
    description: "Space L2 — Monthly Vendor Booth, July 1–31, 2026",
    amountCents: 400000,
    dueDate: "June 25, 2026",
  },

  "frgmnt-jul-2026": {
    id: "frgmnt-jul-2026",
    email: "ed@frgmntfoto.com",
    name: "Ed",
    description: "Booth Fee — July 1–31, 2026",
    amountCents: 150000,
    dueDate: "June 30, 2026",
  },

  "aromademerrie-jul-2026": {
    id: "aromademerrie-jul-2026",
    email: "info@aromademerrie.com",
    name: "Aroma de Merrie",
    description: "Prorated Booth Fee — July 5–31, 2026",
    lineItems: [
      { label: "Monthly rate (July 2026)",                  amountCents: 330000 },
      { label: "Proration adjustment (July 1–4 complimentary)", amountCents: 42581, deduction: true },
    ],
    amountCents: 287419,
    dueDate: "June 30, 2026",
  },

  "oilogy-jul-2026": {
    id: "oilogy-jul-2026",
    email: "oilogy.us@gmail.com",
    name: "Oilogy",
    description: "Monthly Booth Fee — July 1–31, 2026",
    amountCents: 340000,
    dueDate: "June 30, 2026",
  },

  "savageanchor-jul-2026": {
    id: "savageanchor-jul-2026",
    email: "info@savageanchor.com",
    name: "Savage Anchor",
    description: "Monthly Booth Fee — July 1–31, 2026",
    amountCents: 340000,
    dueDate: "June 30, 2026",
  },

  "bangbang-jul-2026": {
    id: "bangbang-jul-2026",
    email: "erenarina@gmail.com",
    name: "BangBang Co",
    description: "Monthly Booth Fee — July 1–31, 2026",
    amountCents: 200000,
    dueDate: "June 30, 2026",
  },

  "selfloom-jul-2026": {
    id: "selfloom-jul-2026",
    email: "helloselfloom@gmail.com",
    name: "Selfloom",
    description: "Monthly Booth Fee — July 1–31, 2026",
    amountCents: 340000,
    dueDate: "June 30, 2026",
  },

  "maisonthird-jul-2026": {
    id: "maisonthird-jul-2026",
    email: "maisonthird03@gmail.com",
    name: "Maison Third",
    description: "Monthly Booth Fee — July 1–31, 2026",
    amountCents: 325000,
    dueDate: "June 30, 2026",
  },

  "natalia-jul-2026": {
    id: "natalia-jul-2026",
    email: "nataliajingjing55@yahoo.com",
    name: "Natalia",
    description: "Prorated Booth Fee — July 4–31, 2026",
    lineItems: [
      { label: "Monthly rate (July 2026)",                  amountCents: 320000 },
      { label: "Proration adjustment (July 1–3 complimentary)", amountCents: 30968, deduction: true },
    ],
    amountCents: 289032,
    dueDate: "June 30, 2026",
  },

  "marina-jul-2026": {
    id: "marina-jul-2026",
    email: "marinamatia@hotmail.com",
    name: "Marina",
    description: "Prorated Booth Fee — July 4–31, 2026",
    lineItems: [
      { label: "Monthly rate (July 2026)",                   amountCents: 300000 },
      { label: "Proration adjustment (July 1–3 complimentary)", amountCents: 29032, deduction: true },
    ],
    amountCents: 270968,
    dueDate: "June 30, 2026",
  },

  "adastra-jul-2026": {
    id: "adastra-jul-2026",
    email: "adastradumbo@gmail.com",
    name: "Ad Astra Studio",
    description: "Booth Fee — July 18–31, 2026",
    amountCents: 135484,
    dueDate: "July 1, 2026",
  },

  "bryancordova-jul-2026": {
    id: "bryancordova-jul-2026",
    email: "bcdesigndrawing@gmail.com",
    name: "Bryan Cordova",
    description: "Booth Fee — July 16–31, 2026",
    amountCents: 103226,
    dueDate: "July 14, 2026",
  },

  "jenairel-jul18-2026": {
    id: "jenairel-jul18-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Weekly Booth Fee — July 18–24, 2026",
    amountCents: 80000,
    dueDate: "July 14, 2026",
  },

  "luiandlui-jul-aug-2026": {
    id: "luiandlui-jul-aug-2026",
    email: "luiandluiofficial@gmail.com",
    name: "Lui & Lui",
    description: "Booth Fee — July 8 – August 7, 2026",
    amountCents: 300000,
    dueDate: "July 7, 2026",
  },

  "lovetara-jul-2026": {
    id: "lovetara-jul-2026",
    email: "lovetaranyc@gmail.com",
    name: "Love Tara NYC",
    description: "Share Consignment — July 15–31, 2026",
    amountCents: 100000,
    dueDate: "July 14, 2026",
    agreementUrl: "/agreements/love-tara-consignment-agreement.docx",
  },

  "deewang-sep-2026": {
    id: "deewang-sep-2026",
    email: "deewangllc@gmail.com",
    name: "Deewang",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 120000,
    dueDate: "August 25, 2026",
  },

  "hunchstudio-sep-2026": {
    id: "hunchstudio-sep-2026",
    email: "alejitalala@gmail.com",
    name: "Hunch Studio",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 365000,
    dueDate: "August 25, 2026",
  },
  "selfloom-sep-2026": {
    id: "selfloom-sep-2026",
    email: "helloselfloom@gmail.com",
    name: "Selfloom",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 350000,
    dueDate: "August 25, 2026",
  },
  "beautelier-sep-2026": {
    id: "beautelier-sep-2026",
    email: "info@beautelierus.com",
    name: "Beautelier",
    description: "Booth Fee — September 6–30, 2026",
    amountCents: 291667,
    dueDate: "September 4, 2026",
  },
  "savageanchor-sep-2026": {
    id: "savageanchor-sep-2026",
    email: "info@savageanchor.com",
    name: "Savage Anchor",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 340000,
    dueDate: "August 25, 2026",
  },
  "aromademerrie-sep-2026": {
    id: "aromademerrie-sep-2026",
    email: "info@aromademerrie.com",
    name: "Aroma de Merrie",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 330000,
    dueDate: "August 25, 2026",
  },
  "natalia-sep-2026": {
    id: "natalia-sep-2026",
    email: "nataliajingjing55@yahoo.com",
    name: "Natalia",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 320000,
    dueDate: "August 25, 2026",
  },
  "ageofstones-sep-2026": {
    id: "ageofstones-sep-2026",
    email: "lautaro@theageofstones.com",
    name: "The Age of Stones",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 320000,
    dueDate: "August 25, 2026",
  },
  "maisonthird-sep-2026": {
    id: "maisonthird-sep-2026",
    email: "maisonthird03@gmail.com",
    name: "Maison Third",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 325000,
    dueDate: "August 25, 2026",
  },
  "marina-sep-2026": {
    id: "marina-sep-2026",
    email: "marinamatia@hotmail.com",
    name: "Marina",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 300000,
    dueDate: "August 25, 2026",
  },
  "bangbang-sep-2026": {
    id: "bangbang-sep-2026",
    email: "erenarina@gmail.com",
    name: "BangBang Co",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 200000,
    dueDate: "August 25, 2026",
  },
  "bryancordova-sep-2026": {
    id: "bryancordova-sep-2026",
    email: "bcdesigndrawing@gmail.com",
    name: "Bryan Cordova",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 200000,
    dueDate: "August 25, 2026",
  },
  "lovetara-sep-2026": {
    id: "lovetara-sep-2026",
    email: "lovetaranyc@gmail.com",
    name: "Love Tara NYC",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 200000,
    dueDate: "August 25, 2026",
  },
  "frgmnt-sep-2026": {
    id: "frgmnt-sep-2026",
    email: "ed@frgmntfoto.com",
    name: "Ed (FRGMNT)",
    description: "Booth Fee — September 1–30, 2026",
    amountCents: 150000,
    dueDate: "August 25, 2026",
  },

  "awomaninthearts-sep-2026": {
    id: "awomaninthearts-sep-2026",
    email: "email@awomaninthearts.com",
    name: "A Woman in the Arts",
    description: "Monthly Booth Fee — September 1–30, 2026",
    amountCents: 330000,
    dueDate: "August 25, 2026",
  },

  "jenairel-aug10-2026": {
    id: "jenairel-aug10-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Weekly Booth Fee — August 10–16, 2026",
    amountCents: 75000,
    dueDate: "August 10, 2026",
  },

  "teenagegrandma-aug22-2026": {
    id: "teenagegrandma-aug22-2026",
    email: "teeenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Window Spot (Prorated) — August 22–31, 2026",
    amountCents: 129032,
    dueDate: "August 22, 2026",
  },

  "teenagegrandma-aug13-2026": {
    id: "teenagegrandma-aug13-2026",
    email: "teeenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Wall Space (12×5 ft) — August 13–21, 2026",
    amountCents: 110323,
    dueDate: "August 13, 2026",
  },

  "jenairel-aug3-2026": {
    id: "jenairel-aug3-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Weekly Booth Fee — August 3–9, 2026",
    amountCents: 75000,
    dueDate: "August 3, 2026",
  },

  "jiggystardust-aug21-2026": {
    id: "jiggystardust-aug21-2026",
    email: "soundplusvision15@yahoo.com",
    name: "Jiggy Stardust",
    description: "Weekend Booth Fee — August 21–22, 2026",
    amountCents: 60000,
    dueDate: "August 20, 2026",
  },

  "teenagegrandma-aug3-2026": {
    id: "teenagegrandma-aug3-2026",
    email: "teeenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Window Spot — August 3–6, 2026",
    amountCents: 40000,
    dueDate: "August 3, 2026",
  },

  "mxtur-aug7-2026": {
    id: "mxtur-aug7-2026",
    email: "mxtur@mxturhandmade.com",
    name: "Mxtur",
    description: "Window Spot — August 7–13, 2026",
    amountCents: 90000,
    dueDate: "August 6, 2026",
  },

  "beautelierus-aug-2026": {
    id: "beautelierus-aug-2026",
    email: "info@beautelierus.com",
    name: "Beautelier",
    description: "Booth Fee — August 6 – September 5, 2026",
    amountCents: 350000,
    dueDate: "July 31, 2026",
    agreementUrl: "/agreements/beautelie-vendor-agreement-aug2026.pdf",
  },

  "marina-aug-2026": {
    id: "marina-aug-2026",
    email: "marinamatia@hotmail.com",
    name: "Marina",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 300000,
    dueDate: "July 30, 2026",
  },

  "lovetara-aug-2026": {
    id: "lovetara-aug-2026",
    email: "lovetaranyc@gmail.com",
    name: "Love Tara NYC",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 200000,
    dueDate: "July 30, 2026",
  },

  "bryancordova-aug-2026": {
    id: "bryancordova-aug-2026",
    email: "bcdesigndrawing@gmail.com",
    name: "Bryan Cordova",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 200000,
    dueDate: "July 30, 2026",
  },

  "natalia-aug-2026": {
    id: "natalia-aug-2026",
    email: "nataliajingjing55@yahoo.com",
    name: "Natalia",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 320000,
    dueDate: "July 30, 2026",
  },

  "aromademerrie-aug-2026": {
    id: "aromademerrie-aug-2026",
    email: "info@aromademerrie.com",
    name: "Aroma de Merrie",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 330000,
    dueDate: "July 30, 2026",
  },

  "oilogy-aug-2026": {
    id: "oilogy-aug-2026",
    email: "oilogy.us@gmail.com",
    name: "Oilogy",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 350000,
    dueDate: "July 30, 2026",
  },

  "selfloom-aug-2026": {
    id: "selfloom-aug-2026",
    email: "helloselfloom@gmail.com",
    name: "Selfloom",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 350000,
    dueDate: "July 30, 2026",
  },

  "frgmnt-aug-2026": {
    id: "frgmnt-aug-2026",
    email: "ed@frgmntfoto.com",
    name: "Ed",
    description: "Booth Fee — August 1–31, 2026",
    amountCents: 150000,
    dueDate: "July 30, 2026",
  },

  "savageanchor-aug-2026": {
    id: "savageanchor-aug-2026",
    email: "info@savageanchor.com",
    name: "Savage Anchor",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 340000,
    dueDate: "July 30, 2026",
  },

  "bangbang-aug-2026": {
    id: "bangbang-aug-2026",
    email: "erenarina@gmail.com",
    name: "BangBang Co",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 200000,
    dueDate: "July 30, 2026",
  },

  "maisonthird-aug-2026": {
    id: "maisonthird-aug-2026",
    email: "maisonthird03@gmail.com",
    name: "Maison Third",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 325000,
    dueDate: "July 30, 2026",
  },

  "ageofstones-aug-2026": {
    id: "ageofstones-aug-2026",
    email: "lautaro@theageofstones.com",
    name: "The Age of Stones",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 320000,
    dueDate: "July 30, 2026",
  },

  "jenairel-jul27-2026": {
    id: "jenairel-jul27-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Weekly Booth Fee — July 27 – August 2, 2026",
    amountCents: 75000,
    dueDate: "July 30, 2026",
  },

  "dropvault-jul23-2026": {
    id: "dropvault-jul23-2026",
    email: "katiehilton@thedropvault.com",
    name: "The Drop Vault",
    description: "Remaining Balance — July 23–30, 2026",
    amountCents: 16000,
    dueDate: "July 30, 2026",
  },

  "doyoumissme-aug15-2026": {
    id: "doyoumissme-aug15-2026",
    email: "doyoumissmeofficial@gmail.com",
    name: "doyoumissme",
    description: "Window Spot — August 15–21, 2026 (7×12 ft)",
    amountCents: 100000,
    dueDate: "August 10, 2026",
  },

  "awomaninthearts-aug-2026": {
    id: "awomaninthearts-aug-2026",
    email: "email@awomaninthearts.com",
    name: "A Woman in the Arts",
    description: "Monthly Booth Fee — August 1–31, 2026",
    amountCents: 330000,
    dueDate: "July 25, 2026",
  },

  "teenagegrandma-jul27-2026": {
    id: "teenagegrandma-jul27-2026",
    email: "teenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Weekly Booth Fee — July 27 – August 2, 2026 · Vintage",
    amountCents: 80000,
    dueDate: "July 22, 2026",
  },

  "cafetruman-june-aug-2026": {
    id: "cafetruman-june-aug-2026",
    email: "cafetruman@gmail.com",
    name: "Cafe Truman",
    description: "Booth Rent — June 8, 2026 – August 7, 2026",
    lineItems: [
      { label: "June 8 – July 7, 2026",  amountCents: 250000 },
      { label: "July 8 – Aug 7, 2026",   amountCents: 250000 },
      { label: "Deposit paid",            amountCents: 50000, deduction: true },
    ],
    amountCents: 450000, // $4,500 net
    dueDate: "June 7, 2026",
  },
  "mianewyork-sep7-2026": {
    id: "mianewyork-sep7-2026",
    email: "mianewyork2023@gmail.com",
    name: "Mia New York",
    description: "Weekly Booth Fee — September 7–13, 2026 · Clothing & Accessories",
    amountCents: 85000,
    dueDate: "September 1, 2026",
  },
  "teenagegrandma-sep1-2026": {
    id: "teenagegrandma-sep1-2026",
    email: "teeenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Booth Fee — September 1–15, 2026",
    amountCents: 200000,
    dueDate: "September 1, 2026",
  },
  "jenairel-aug10-31-2026": {
    id: "jenairel-aug10-31-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Booth Fee — August 10–31, 2026 (prorated 22 days @ $750/wk)",
    amountCents: 235714,
    dueDate: "September 1, 2026",
  },
  "teenagegrandma-sep16-2026": {
    id: "teenagegrandma-sep16-2026",
    email: "teeenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Booth Fee — September 16–30, 2026",
    amountCents: 200000,
    dueDate: "September 16, 2026",
  },
  "teenagegrandma-oct1-2026": {
    id: "teenagegrandma-oct1-2026",
    email: "teeenagegrandma@gmail.com",
    name: "Teenage Grandma's Closet",
    description: "Booth Fee — October 1–15, 2026",
    amountCents: 200000,
    dueDate: "October 1, 2026",
  },
  "jenairel-sep15-2026": {
    id: "jenairel-sep15-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Booth Fee — September 15–30, 2026",
    amountCents: 150000,
    dueDate: "September 15, 2026",
  },
  "jenairel-oct15-2026": {
    id: "jenairel-oct15-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Booth Fee — October 16–31, 2026",
    amountCents: 150000,
    dueDate: "October 16, 2026",
  },
  "jenairel-oct1-2026": {
    id: "jenairel-oct1-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Booth Fee — October 1–15, 2026",
    amountCents: 150000,
    dueDate: "October 1, 2026",
  },
  "jenairel-sep1-2026": {
    id: "jenairel-sep1-2026",
    email: "jenairelco@gmail.com",
    name: "Jenairel",
    description: "Booth Fee — September 1–15, 2026",
    amountCents: 150000,
    dueDate: "September 15, 2026",
  },
  "hunchstudio-oct-2026": { id: "hunchstudio-oct-2026", email: "alejitalala@gmail.com", name: "Hunch Studio", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 365000, dueDate: "September 30, 2026" },
  "selfloom-oct-2026": { id: "selfloom-oct-2026", email: "helloselfloom@gmail.com", name: "Selfloom", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 350000, dueDate: "September 30, 2026" },
  "beautelier-oct-2026": { id: "beautelier-oct-2026", email: "info@beautelierus.com", name: "Beautelier", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 350000, dueDate: "September 30, 2026" },
  "savageanchor-oct-2026": { id: "savageanchor-oct-2026", email: "info@savageanchor.com", name: "Savage Anchor", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 340000, dueDate: "September 30, 2026" },
  "aromademerrie-oct-2026": { id: "aromademerrie-oct-2026", email: "info@aromademerrie.com", name: "Aroma de Merrie", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 330000, dueDate: "September 30, 2026" },
  "awomaninthearts-oct-2026": { id: "awomaninthearts-oct-2026", email: "email@awomaninthearts.com", name: "A Woman in the Arts", description: "Booth Fee — October 1–15, 2026", amountCents: 165000, dueDate: "September 30, 2026" },
  "natalia-oct-2026": { id: "natalia-oct-2026", email: "nataliajingjing55@yahoo.com", name: "Natalia", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 320000, dueDate: "September 30, 2026" },
  "ageofstones-oct-2026": { id: "ageofstones-oct-2026", email: "lautaro@theageofstones.com", name: "The Age of Stones", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 320000, dueDate: "September 30, 2026" },
  "maisonthird-oct-2026": { id: "maisonthird-oct-2026", email: "maisonthird03@gmail.com", name: "Maison Third", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 325000, dueDate: "September 30, 2026" },
  "marina-oct-2026": { id: "marina-oct-2026", email: "marinamatia@hotmail.com", name: "Marina", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 300000, dueDate: "September 30, 2026" },
  "bangbang-oct-2026": { id: "bangbang-oct-2026", email: "erenarina@gmail.com", name: "BangBang Co", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 200000, dueDate: "September 30, 2026" },
  "bryancordova-oct-2026": { id: "bryancordova-oct-2026", email: "bcdesigndrawing@gmail.com", name: "Bryan Cordova", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 200000, dueDate: "September 30, 2026" },
  "frgmnt-oct-2026": { id: "frgmnt-oct-2026", email: "ed@frgmntfoto.com", name: "Ed (FRGMNT)", description: "Monthly Booth Fee — October 1–31, 2026", amountCents: 150000, dueDate: "September 30, 2026" },
  "gkbeauty-oct17-2026": { id: "gkbeauty-oct17-2026", email: "info@gkbeautycorner.com", name: "GK Beauty Corner", description: "Booth Fee — October 17 – November 16, 2026", amountCents: 300000, dueDate: "October 17, 2026" },
  "astercollection-nov2-2026": { id: "astercollection-nov2-2026", email: "astercollectionnyc@gmail.com", name: "Aster Collection", description: "Booth Fee — November 2–8, 2026", amountCents: 85000, dueDate: "November 2, 2026" },
  "teenagegrandma-oct16-2026": { id: "teenagegrandma-oct16-2026", email: "teeenagegrandma@gmail.com", name: "Teenage Grandma's Closet", description: "Booth Fee — October 16–30, 2026", amountCents: 200000, dueDate: "October 16, 2026" },
  "teenagegrandma-nov1-2026": { id: "teenagegrandma-nov1-2026", email: "teeenagegrandma@gmail.com", name: "Teenage Grandma's Closet", description: "Booth Fee — November 1–15, 2026", amountCents: 210000, dueDate: "November 1, 2026" },
  "ssea-dec14-2026": { id: "ssea-dec14-2026", email: "hello@ssea.live", name: "Sierra", description: "Weekly Booth Fee — December 14–20, 2026", amountCents: 85000, dueDate: "November 3, 2026" },
  "symtarae-nov14-2026": { id: "symtarae-nov14-2026", email: "Hanna@symtarae.com", name: "Hanna", description: "One-Day Pop-Up Booth Fee — Saturday, November 14, 2026", amountCents: 30000, dueDate: "November 6, 2026" },
  // Mark moved from Dec 7–11 weekday to Dec 14–20 weekly ($950): $100 deposit + $850 balance
  "casualemuivi-dec14-deposit-2026": { id: "casualemuivi-dec14-deposit-2026", email: "markslevy91@gmail.com", name: "Mark", description: "Weekly Booth Fee — December 14–20, 2026 · Deposit ($100 of $950)", amountCents: 10000, dueDate: "November 6, 2026" },
  "casualemuivi-dec14-balance-2026": { id: "casualemuivi-dec14-balance-2026", email: "markslevy91@gmail.com", name: "Mark", description: "Weekly Booth Fee — December 14–20, 2026 · Remaining Balance ($850 of $950)", amountCents: 85000, dueDate: "November 20, 2026" },
  // Mark paid $350 of $950 so far; $600 still owed (replaces the $850 balance link)
  "casualemuivi-dec14-remaining-2026": { id: "casualemuivi-dec14-remaining-2026", email: "markslevy91@gmail.com", name: "Mark", description: "Weekly Booth Fee — December 14–20, 2026 · Remaining Balance ($600 of $950)", amountCents: 60000, dueDate: "November 20, 2026" },
  // November 2026 — holiday rates (+10%; consignment BangBang/Bryan at $2,500)
  "hunchstudio-nov-2026": { id: "hunchstudio-nov-2026", email: "alejitalala@gmail.com", name: "Hunch Studio", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 401500, dueDate: "November 1, 2026" },
  "selfloom-nov-2026": { id: "selfloom-nov-2026", email: "helloselfloom@gmail.com", name: "Selfloom", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 385000, dueDate: "November 1, 2026" },
  "beautelier-nov-2026": { id: "beautelier-nov-2026", email: "info@beautelierus.com", name: "Beautelier", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 385000, dueDate: "November 1, 2026" },
  "savageanchor-nov-2026": { id: "savageanchor-nov-2026", email: "info@savageanchor.com", name: "Savage Anchor", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 374000, dueDate: "November 1, 2026" },
  // Aroma de Merrie November ($3,630) split into 3 payments at their request
  "aromademerrie-nov-p1-2026": { id: "aromademerrie-nov-p1-2026", email: "info@aromademerrie.com", name: "Aroma de Merrie", description: "Monthly Booth Fee — November 2026 · Payment 1 of 3 (week 1)", amountCents: 90750, dueDate: "November 1, 2026" },
  "aromademerrie-nov-p2-2026": { id: "aromademerrie-nov-p2-2026", email: "info@aromademerrie.com", name: "Aroma de Merrie", description: "Monthly Booth Fee — November 2026 · Payment 2 of 3", amountCents: 90750, dueDate: "November 15, 2026" },
  "aromademerrie-nov-p3-2026": { id: "aromademerrie-nov-p3-2026", email: "info@aromademerrie.com", name: "Aroma de Merrie", description: "Monthly Booth Fee — November 2026 · Payment 3 of 3 (weeks 3–4)", amountCents: 181500, dueDate: "November 15, 2026" },
  "aromademerrie-nov-remainder-2026": { id: "aromademerrie-nov-remainder-2026", email: "info@aromademerrie.com", name: "Aroma de Merrie", description: "Monthly Booth Fee — November 2026 · Remainder", amountCents: 148500, dueDate: "November 25, 2026" },
  "admirablejewelry-nov-2026": { id: "admirablejewelry-nov-2026", email: "admirablejewels@gmail.com", name: "Admirable Jewelry", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 363000, dueDate: "November 1, 2026" },
  "maisonthird-nov-2026": { id: "maisonthird-nov-2026", email: "maisonthird03@gmail.com", name: "Maison Third", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 357500, dueDate: "November 1, 2026" },
  "natalia-nov-2026": { id: "natalia-nov-2026", email: "nataliajingjing55@yahoo.com", name: "Natalia", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 352000, dueDate: "November 1, 2026" },
  "marina-nov-2026": { id: "marina-nov-2026", email: "marinamatia@hotmail.com", name: "Marina", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 330000, dueDate: "November 1, 2026" },
  "bangbang-nov-2026": { id: "bangbang-nov-2026", email: "erenarina@gmail.com", name: "BangBang Co", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 250000, dueDate: "November 1, 2026" },
  "bryancordova-nov-2026": { id: "bryancordova-nov-2026", email: "bcdesigndrawing@gmail.com", name: "Bryan Cordova", description: "Monthly Booth Fee — November 1–30, 2026", amountCents: 250000, dueDate: "November 1, 2026" },
  "purna-deposit-nov-2026": { id: "purna-deposit-nov-2026", email: "purnaideals@gmail.com", name: "Purna Lama", description: "Security Deposit — Refundable, The Collective SoHo", amountCents: 50000, dueDate: "November 11, 2026" },
  "purna-nov27-dec31-2026": {
    id: "purna-nov27-dec31-2026",
    email: "purnaideals@gmail.com",
    name: "Purna Lama",
    description: "Booth Fee — November 27 – December 31, 2026",
    amountCents: 395000,
    dueDate: "November 11, 2026",
  },
  "teenagegrandma-nov16-2026": { id: "teenagegrandma-nov16-2026", email: "teenagegrandma@gmail.com", name: "Teenage Grandma", description: "Booth Fee — November 16–30, 2026", amountCents: 100000, dueDate: "November 16, 2026" },

  "elegantarts-nov21-2026": { id: "elegantarts-nov21-2026", email: "Elegantartsandcrafts@yahoo.com", name: "Elegant Arts and Crafts", description: "Weekend Booth Fee — November 21–22, 2026", amountCents: 60000, dueDate: "November 16, 2026" },

  "meowcleeva-nov20-2026": { id: "meowcleeva-nov20-2026", email: "art@meowcleeva.com", name: "Meow Cleeva", description: "Booth Fee — November 20–22, 2026", amountCents: 65000, dueDate: "November 16, 2026" },

  "kymaa-dec05-2026": { id: "kymaa-dec05-2026", email: "sharan@kymaadvisory.com", name: "FIBRE", description: "Weekend Booth Fee — December 5–6, 2026", amountCents: 65000, dueDate: "November 16, 2026" },

  "marianascho-dec05-2026": { id: "marianascho-dec05-2026", email: "marianaschocolate@gmail.com", name: "Mariana's Chocolate", description: "Weekend Booth Fee — December 5–6, 2026", amountCents: 65000, dueDate: "November 14, 2026" },

  "sippyscloset-nov27-2026": { id: "sippyscloset-nov27-2026", email: "styledby@sippyscloset.com", name: "Sippy's Closet", description: "Booth Fee — November 27–29, 2026", amountCents: 55000, dueDate: "November 13, 2026" },

  "label258-dec14-2026": {
    id: "label258-dec14-2026",
    email: "hello@label258.com",
    name: "LABEL 258",
    description: "Weekly Booth Fee — December 14–20, 2026",
    lineItems: [
      { label: "Weekly rate (holiday)",   amountCents: 95000 },
      { label: "Special rate discount",   amountCents: 10000, deduction: true },
    ],
    amountCents: 85000,
    dueDate: "November 8, 2026",
  },
  "dominika-dec12-2026": { id: "dominika-dec12-2026", email: "dominika.studio.nyc@gmail.com", name: "Dominika", description: "Weekend Booth Fee — December 12–13, 2026 · Clothing & Accessories", amountCents: 65000, dueDate: "November 11, 2026" },
  // Delia Valdez — Nov 12–15, 2026 split into 4 payments (different cards, no fee)
  "delia-nov12-p1-2026": { id: "delia-nov12-p1-2026", email: "deliavaldez819@yahoo.com", name: "Delia Valdez", description: "Booth Fee — November 12–15, 2026 · Payment 1 of 4", amountCents: 14000, dueDate: "November 10, 2026", noCardSurcharge: true },
  "delia-nov12-p2-2026": { id: "delia-nov12-p2-2026", email: "deliavaldez819@yahoo.com", name: "Delia Valdez", description: "Booth Fee — November 12–15, 2026 · Payment 2 of 4", amountCents: 15000, dueDate: "November 10, 2026", noCardSurcharge: true },
  "delia-nov12-p3-2026": { id: "delia-nov12-p3-2026", email: "deliavaldez819@yahoo.com", name: "Delia Valdez", description: "Booth Fee — November 12–15, 2026 · Payment 3 of 4", amountCents: 19500, dueDate: "November 10, 2026", noCardSurcharge: true },
  "delia-nov12-p4-2026": { id: "delia-nov12-p4-2026", email: "deliavaldez819@yahoo.com", name: "Delia Valdez", description: "Booth Fee — November 12–15, 2026 · Payment 4 of 4 (incl. 3% card surcharge)", amountCents: 13300, dueDate: "November 10, 2026", noCardSurcharge: true },
  "ocealine-nov16-2026": {
    id: "ocealine-nov16-2026",
    email: "ocealine.jewelry@gmail.com",
    name: "Ocealine Jewelry",
    description: "Booth Fee — November 16–30, 2026 · 14 operating days (closed Thanksgiving Nov 27) @ $3,200/mo",
    amountCents: 149333,
    dueDate: "November 12, 2026",
  },
  // December 2026 — rates set per vendor by Lou; Admirable Jewelry paid in full ($3,630)
  "hunchstudio-dec-2026": { id: "hunchstudio-dec-2026", email: "alejitalala@gmail.com", name: "Hunch Studio", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 365000, dueDate: "December 1, 2026" },
  "beautelier-dec-2026": { id: "beautelier-dec-2026", email: "info@beautelierus.com", name: "Beautelier", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 385000, dueDate: "December 1, 2026" },
  "savageanchor-dec-2026": { id: "savageanchor-dec-2026", email: "info@savageanchor.com", name: "Savage Anchor", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 374000, dueDate: "December 1, 2026" },
  "aromademerrie-dec-2026": { id: "aromademerrie-dec-2026", email: "info@aromademerrie.com", name: "Aroma de Merrie", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 330000, dueDate: "December 1, 2026" },
  "admirablejewelry-dec-2026": { id: "admirablejewelry-dec-2026", email: "admirablejewels@gmail.com", name: "Admirable Jewelry", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 363000, dueDate: "December 1, 2026" },
  "natalia-dec-2026": { id: "natalia-dec-2026", email: "nataliajingjing55@yahoo.com", name: "Natalia", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 320000, dueDate: "December 1, 2026" },
  "marina-dec-2026": { id: "marina-dec-2026", email: "marinamatia@hotmail.com", name: "Marina", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 330000, dueDate: "December 1, 2026" },
  "bangbang-dec-2026": { id: "bangbang-dec-2026", email: "erenarina@gmail.com", name: "BangBang Co", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 200000, dueDate: "December 1, 2026" },
  "bryancordova-dec-2026": { id: "bryancordova-dec-2026", email: "bcdesigndrawing@gmail.com", name: "Bryan Cordova", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 250000, dueDate: "December 1, 2026" },
  "frgmnt-dec-2026": { id: "frgmnt-dec-2026", email: "ed@frgmntfoto.com", name: "Ed (FRGMNT)", description: "Monthly Booth Fee — December 1–31, 2026", amountCents: 170000, dueDate: "December 1, 2026" },
  "teenagegrandma-dec-p1-2026": { id: "teenagegrandma-dec-p1-2026", email: "teeenagegrandma@gmail.com", name: "Teenage Grandma's Closet", description: "Monthly Booth Fee — December 1–31, 2026 · Installment 1 of 2 ($1,750 of $3,500)", amountCents: 175000, dueDate: "December 1, 2026" },
  "teenagegrandma-dec-p2-2026": { id: "teenagegrandma-dec-p2-2026", email: "teeenagegrandma@gmail.com", name: "Teenage Grandma's Closet", description: "Monthly Booth Fee — December 1–31, 2026 · Installment 2 of 2 ($1,750, less $500 deposit applied)", amountCents: 125000, dueDate: "December 15, 2026" },
  "valleyviewfarm-dec12-2026": { id: "valleyviewfarm-dec12-2026", email: "rmoravus@yahoo.com", name: "Rob", description: "Weekend Booth Fee — December 12–13, 2026 · Valley View Farm", amountCents: 60000, dueDate: "December 3, 2026" },
  "mxtur-dec21-2026": { id: "mxtur-dec21-2026", email: "mxtur@mxturhandmade.com", name: "Mxtur", description: "Booth Fee — December 21–31, 2026", amountCents: 85000, dueDate: "December 4, 2026" },
  "linkedbylolly-dec14-2026": { id: "linkedbylolly-dec14-2026", email: "linkedbylolly@gmail.com", name: "Linked by Lolly", description: "Weekday Booth Fee — December 14–18, 2026", amountCents: 50000, dueDate: "December 5, 2026" },
  "sippyscloset-nov30dec6-balance-2026": { id: "sippyscloset-nov30dec6-balance-2026", email: "styledby@sippyscloset.com", name: "Sophia", description: "Weekly Booth Fee — November 30 – December 6, 2026 · Remaining Balance ($250 of $500)", amountCents: 25000, dueDate: "December 4, 2026" },
  "sippyscloset-dec12-2026": { id: "sippyscloset-dec12-2026", email: "styledby@sippyscloset.com", name: "Sophia", description: "Booth Fee — Saturday, December 12, 2026", amountCents: 20000, dueDate: "December 11, 2026" },
  "sippyscloset-dec16-2026": { id: "sippyscloset-dec16-2026", email: "styledby@sippyscloset.com", name: "Sophia", description: "Booth Fee — Wednesday, December 16, 2026", amountCents: 10000, dueDate: "December 16, 2026" },
  "adkfragrance-dec1620-2026": { id: "adkfragrance-dec1620-2026", email: "yen@adkfragrancefarm.com", name: "Yen", description: "Booth Fee — December 16–20, 2026", amountCents: 75000, dueDate: "December 15, 2026" },
  "adkfragrance-dec2124-2026": { id: "adkfragrance-dec2124-2026", email: "yen@adkfragrancefarm.com", name: "Yen", description: "Booth Fee — December 21–24, 2026", amountCents: 40000, dueDate: "December 13, 2026" },
  "harathistore-dec26-31-2026": { id: "harathistore-dec26-31-2026", email: "harathiinc@gmail.com", name: "Sharmila", description: "Harathi Store — Booth Fee, December 26–27 & 31, 2026", amountCents: 75000, dueDate: "December 21, 2026" },
  "nicolelauren-dec8-11-deposit-2026": { id: "nicolelauren-dec8-11-deposit-2026", email: "nicolealauren@myyahoo.com", name: "Nicole", description: "Booth Fee — December 8–11, 2026 · Deposit ($100 of $400)", amountCents: 10000, dueDate: "December 7, 2026" },
};

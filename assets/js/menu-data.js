/*
 * Ambra — menü verisi
 * Tüm içerik bu dosyadan yönetilir: fiyat değiştirmek, ürünü "tükendi" yapmak
 * ya da yeni ürün eklemek için sadece burayı düzenlemek yeterli.
 *
 * tags:      chef | new | popular | veg | vegan | gf | spicy
 * allergens: gluten | milk | egg | nuts | peanut | sesame | soy | fish |
 *            crustacean | mollusc | celery | mustard | sulphite | lupin
 */
window.MENU = {
  brand: {
    name: "Ambra",
    tagline: { tr: "Kahve · Mutfak · Bar", en: "Coffee · Kitchen · Bar" },
    since: "2019",
    city: { tr: "Moda, Kadıköy — İstanbul", en: "Moda, Kadıköy — Istanbul" },
    address: "Moda Cad. No:12, Kadıköy / İstanbul",
    phone: "+90 (216) 000 00 00",
    instagram: "ambra.demo",
    wifi: { ssid: "Ambra_Guest", password: "kahve2026" },
    currency: "₺",
    serviceCharge: 0,
    updated: "2026-10-03",
    // 0 = Pazar … 6 = Cumartesi. close > 24 → ertesi gün (ör. 24.5 = 00:30)
    hours: [
      { day: 0, open: 9, close: 23 },
      { day: 1, open: 8, close: 23 },
      { day: 2, open: 8, close: 23 },
      { day: 3, open: 8, close: 23 },
      { day: 4, open: 8, close: 23 },
      { day: 5, open: 8, close: 24.5 },
      { day: 6, open: 8, close: 24.5 }
    ],
    kitchenCloses: "22:30"
  },

  featured: ["serpme", "burrata", "risotto", "bonfile", "sansebastian", "spritz"],

  categories: [
    {
      id: "kahvalti",
      name: { tr: "Kahvaltı", en: "Breakfast" },
      note: { tr: "Her gün 14:00'e kadar", en: "Served daily until 14:00" },
      items: [
        {
          id: "serpme",
          name: { tr: "Ambra Serpme Kahvaltı", en: "Ambra Turkish Breakfast Spread" },
          desc: {
            tr: "İki kişilik. Ezine ve tulum peyniri, Afyon kaymağı ve çiçek balı, köy tereyağı, zeytin çeşitleri, sahanda sucuklu yumurta, ev reçelleri, sıcak simit ve sınırsız demleme çay.",
            en: "For two. Ezine & tulum cheese, clotted cream with blossom honey, village butter, olives, sujuk & eggs in a pan, house jams, warm simit and unlimited brewed tea."
          },
          price: 1250, kcal: 1850, gram: 1100, prep: 20, serves: 2,
          tags: ["chef", "popular"],
          allergens: ["gluten", "milk", "egg", "sesame", "nuts"],
          pairing: "turkkahvesi"
        },
        {
          id: "menemen",
          name: { tr: "Menemen", en: "Menemen" },
          desc: {
            tr: "Köy yumurtası, közlenmiş kapya biber, olgun domates ve taze kekik; ekşi maya ekmekle.",
            en: "Free-range eggs, roasted kapia pepper, ripe tomatoes and fresh thyme; with sourdough."
          },
          price: 340, kcal: 420, gram: 300, prep: 12,
          tags: ["veg"],
          allergens: ["egg", "gluten"],
          options: [
            {
              name: { tr: "Ekstra", en: "Extras" }, multi: true,
              choices: [
                { tr: "Kaşar peyniri", en: "Kashar cheese", add: 45 },
                { tr: "Kasap sucuk", en: "Butcher's sujuk", add: 70 }
              ]
            }
          ]
        },
        {
          id: "cilbir",
          name: { tr: "Çılbır", en: "Çılbır — Turkish Eggs" },
          desc: {
            tr: "Sarımsaklı süzme yoğurt üzerinde poşe yumurta, Urfa biberli kızgın tereyağı ve dereotu.",
            en: "Poached eggs on garlic strained yogurt, sizzling Urfa chili butter and dill."
          },
          price: 360, kcal: 480, gram: 280, prep: 12,
          tags: ["veg", "chef"],
          allergens: ["egg", "milk", "gluten"]
        },
        {
          id: "avokado",
          name: { tr: "Avokadolu Ekşi Maya", en: "Avocado Sourdough" },
          desc: {
            tr: "Kızarmış ekşi maya ekmek, limonlu ezilmiş avokado, poşe yumurta, çörek otu ve pul biber.",
            en: "Toasted sourdough, lemony smashed avocado, poached egg, nigella seeds and chili flakes."
          },
          price: 395, kcal: 510, gram: 260, prep: 10,
          tags: ["veg"],
          allergens: ["gluten", "egg"]
        },
        {
          id: "pancake",
          name: { tr: "Ricotta Pancake", en: "Ricotta Pancakes" },
          desc: {
            tr: "Ricotta'lı kabarık pancake, mevsim meyveleri, mascarpone kreması ve akçaağaç şurubu.",
            en: "Fluffy ricotta pancakes, seasonal berries, mascarpone cream and maple syrup."
          },
          price: 330, kcal: 640, gram: 290, prep: 12,
          tags: ["veg", "new"],
          allergens: ["gluten", "milk", "egg"],
          pairing: "flatwhite"
        },
        {
          id: "granola",
          name: { tr: "Granola Bowl", en: "Granola Bowl" },
          desc: {
            tr: "Glutensiz yulafla ev yapımı granola, hindistan cevizi yoğurdu, chia ve taze meyveler.",
            en: "House granola with gluten-free oats, coconut yogurt, chia and fresh fruit."
          },
          price: 290, kcal: 390, gram: 250, prep: 5,
          tags: ["vegan", "gf"],
          allergens: ["nuts"]
        }
      ]
    },

    {
      id: "paylasimlik",
      name: { tr: "Paylaşımlıklar", en: "To Share" },
      note: { tr: "Masaya ortaya, sohbete eşlik eder", en: "Small plates for the table" },
      items: [
        {
          id: "burrata",
          name: { tr: "Burrata & Domates", en: "Burrata & Heirloom Tomato" },
          desc: {
            tr: "Puglia burratası, renkli domatesler, fesleğen yağı, balzamik indirgeme ve kıtır ekşi maya.",
            en: "Pugliese burrata, heirloom tomatoes, basil oil, balsamic reduction and crisp sourdough."
          },
          price: 445, kcal: 520, gram: 280, prep: 8,
          tags: ["veg", "chef"],
          allergens: ["milk", "gluten", "sulphite"],
          pairing: "spritz"
        },
        {
          id: "humus",
          name: { tr: "Humus", en: "Hummus" },
          desc: {
            tr: "Tahinli humus, közlenmiş kırmızı biber, sumak, soğuk sıkım zeytinyağı ve sıcak pide.",
            en: "Tahini hummus, roasted red pepper, sumac, cold-pressed olive oil and warm pide."
          },
          price: 260, kcal: 410, gram: 240, prep: 6,
          tags: ["vegan"],
          allergens: ["sesame", "gluten"]
        },
        {
          id: "patates",
          name: { tr: "Trüflü Patates", en: "Truffle Fries" },
          desc: {
            tr: "Trüf yağı, 24 ay olgunlaşmış Parmigiano, maydanoz ve sarımsaklı aioli.",
            en: "Truffle oil, 24-month Parmigiano, parsley and garlic aioli."
          },
          price: 245, kcal: 560, gram: 220, prep: 10,
          tags: ["veg", "popular"],
          allergens: ["milk", "egg"]
        },
        {
          id: "karides",
          name: { tr: "Tereyağlı Karides", en: "Garlic Butter Prawns" },
          desc: {
            tr: "Sarımsak, pul biber ve limonlu tereyağında sotelenmiş karides; sosuna batırmak için ekmek.",
            en: "Prawns sautéed in garlic, chili and lemon butter; bread for mopping up the sauce."
          },
          price: 520, kcal: 430, gram: 250, prep: 12,
          tags: ["spicy"],
          allergens: ["crustacean", "milk", "gluten", "sulphite"]
        }
      ]
    },

    {
      id: "ana-yemek",
      name: { tr: "Ana Yemekler", en: "Mains" },
      note: { tr: "Mutfak 22:30'a kadar açık", en: "Kitchen open until 22:30" },
      items: [
        {
          id: "risotto",
          name: { tr: "Yabani Mantarlı Risotto", en: "Wild Mushroom Risotto" },
          desc: {
            tr: "Carnaroli pirinci, yabani mantarlar, trüf yağı, Parmigiano ve taze kekik.",
            en: "Carnaroli rice, wild mushrooms, truffle oil, Parmigiano and fresh thyme."
          },
          price: 485, kcal: 690, gram: 350, prep: 20,
          tags: ["veg", "gf", "chef"],
          allergens: ["milk", "celery", "sulphite"]
        },
        {
          id: "somon",
          name: { tr: "Izgara Norveç Somonu", en: "Grilled Norwegian Salmon" },
          desc: {
            tr: "Limonlu beurre blanc, kuşkonmaz, közlenmiş sebzeler ve tereyağlı yeni patates.",
            en: "Lemon beurre blanc, asparagus, roasted vegetables and buttered new potatoes."
          },
          price: 720, kcal: 610, gram: 380, prep: 18,
          tags: ["gf"],
          allergens: ["fish", "milk"]
        },
        {
          id: "burger",
          name: { tr: "Ambra Smash Burger", en: "Ambra Smash Burger" },
          desc: {
            tr: "2 × 90 gr dana smash köfte, cheddar, karamelize soğan, Ambra sos, brioche ekmek ve patates.",
            en: "2 × 90 g smashed beef patties, cheddar, caramelised onion, Ambra sauce, brioche and fries."
          },
          price: 540, kcal: 1080, gram: 420, prep: 15,
          tags: ["popular"],
          allergens: ["gluten", "milk", "egg", "mustard", "sesame"],
          options: [
            {
              name: { tr: "Ekstra", en: "Extras" }, multi: true,
              choices: [
                { tr: "Ekstra köfte", en: "Extra patty", add: 160 },
                { tr: "Dana füme", en: "Smoked beef", add: 90 },
                { tr: "Glutensiz ekmek", en: "Gluten-free bun", add: 40 }
              ]
            }
          ]
        },
        {
          id: "bonfile",
          name: { tr: "Dana Bonfile", en: "Beef Tenderloin" },
          desc: {
            tr: "200 gr dana bonfile, trüflü patates püresi, demi-glace sos ve közlenmiş sebzeler.",
            en: "200 g beef tenderloin, truffle mash, demi-glace and roasted vegetables."
          },
          price: 980, kcal: 820, gram: 400, prep: 25,
          tags: ["gf", "chef"],
          allergens: ["milk", "celery", "sulphite"],
          options: [
            {
              name: { tr: "Pişirme", en: "Doneness" }, required: true,
              choices: [
                { tr: "Az pişmiş", en: "Rare", add: 0 },
                { tr: "Orta az", en: "Medium rare", add: 0 },
                { tr: "Orta", en: "Medium", add: 0 },
                { tr: "İyi pişmiş", en: "Well done", add: 0 }
              ]
            }
          ]
        },
        {
          id: "linguine",
          name: { tr: "Pesto Linguine", en: "Pesto Linguine" },
          desc: {
            tr: "Taze fesleğen pestosu, kavrulmuş çam fıstığı, Parmigiano ve confit cherry domates.",
            en: "Fresh basil pesto, toasted pine nuts, Parmigiano and confit cherry tomatoes."
          },
          price: 430, kcal: 720, gram: 330, prep: 15,
          tags: ["veg"],
          allergens: ["gluten", "milk", "nuts"]
        }
      ]
    },

    {
      id: "salata",
      name: { tr: "Salata & Bowl", en: "Salads & Bowls" },
      note: { tr: "Günlük, mevsiminde yeşillikler", en: "Daily, seasonal greens" },
      items: [
        {
          id: "sezar",
          name: { tr: "Sezar Salata", en: "Caesar Salad" },
          desc: {
            tr: "Romaine marul, ızgara tavuk göğsü, Parmigiano, sarımsaklı kruton ve ev yapımı sezar sos.",
            en: "Romaine, grilled chicken breast, Parmigiano, garlic croutons and house Caesar dressing."
          },
          price: 410, kcal: 540, gram: 320, prep: 10,
          tags: ["popular"],
          allergens: ["gluten", "milk", "egg", "fish", "mustard"],
          options: [
            {
              name: { tr: "Protein", en: "Protein" }, required: true,
              choices: [
                { tr: "Izgara tavuk", en: "Grilled chicken", add: 0 },
                { tr: "Karides", en: "Prawns", add: 140 },
                { tr: "Proteinsiz", en: "No protein", add: -60 }
              ]
            }
          ]
        },
        {
          id: "kinoa",
          name: { tr: "Kinoa & Nar Bowl", en: "Quinoa & Pomegranate Bowl" },
          desc: {
            tr: "Üç renkli kinoa, avokado, edamame, fırın tatlı patates, nar ve tahinli limon sos.",
            en: "Tri-colour quinoa, avocado, edamame, roasted sweet potato, pomegranate and tahini-lemon dressing."
          },
          price: 385, kcal: 470, gram: 340, prep: 8,
          tags: ["vegan", "gf", "new"],
          allergens: ["sesame", "soy"]
        },
        {
          id: "kecipeynir",
          name: { tr: "Keçi Peynirli Salata", en: "Goat Cheese Salad" },
          desc: {
            tr: "Keçi peyniri, karamelize ceviz, armut, roka, kuru üzüm ve nar ekşili sos.",
            en: "Goat cheese, caramelised walnuts, pear, rocket, raisins and pomegranate molasses dressing."
          },
          price: 395, kcal: 450, gram: 280, prep: 8,
          tags: ["veg", "gf"],
          allergens: ["milk", "nuts"]
        }
      ]
    },

    {
      id: "tatli",
      name: { tr: "Tatlılar", en: "Desserts" },
      note: { tr: "Her sabah atölyemizde hazırlanır", en: "Made fresh every morning in our pastry lab" },
      items: [
        {
          id: "sansebastian",
          name: { tr: "San Sebastian Cheesecake", en: "Basque Burnt Cheesecake" },
          desc: {
            tr: "Bask usulü yanık cheesecake, sıcak Belçika çikolatası sosuyla.",
            en: "Basque-style burnt cheesecake with warm Belgian chocolate sauce."
          },
          price: 295, kcal: 520, gram: 180, prep: 3,
          tags: ["veg", "popular", "chef"],
          allergens: ["milk", "egg", "gluten"],
          pairing: "v60"
        },
        {
          id: "tiramisu",
          name: { tr: "Tiramisu", en: "Tiramisu" },
          desc: {
            tr: "Ambra espressosuna batırılmış savoiardi, mascarpone kreması ve kakao.",
            en: "Savoiardi soaked in Ambra espresso, mascarpone cream and cocoa."
          },
          price: 285, kcal: 460, gram: 170, prep: 3,
          tags: ["veg"],
          allergens: ["gluten", "milk", "egg"],
          pairing: "espresso"
        },
        {
          id: "sufle",
          name: { tr: "Çikolatalı Sufle", en: "Chocolate Fondant" },
          desc: {
            tr: "İçi akışkan Belçika çikolatalı sufle ve Madagaskar vanilyalı dondurma.",
            en: "Molten Belgian chocolate fondant with Madagascar vanilla ice cream."
          },
          price: 310, kcal: 610, gram: 190, prep: 14,
          tags: ["veg"],
          allergens: ["gluten", "milk", "egg"]
        },
        {
          id: "kruvasan",
          name: { tr: "Fıstıklı Kruvasan", en: "Pistachio Croissant" },
          desc: {
            tr: "Tereyağlı kruvasan, Antep fıstığı kreması ve kıyılmış fıstık.",
            en: "All-butter croissant filled with Antep pistachio cream."
          },
          price: 220, kcal: 430, gram: 120, prep: 4,
          tags: ["veg", "new"],
          allergens: ["gluten", "milk", "egg", "nuts"],
          pairing: "flatwhite"
        },
        {
          id: "baklava",
          name: { tr: "Fıstıklı Baklava", en: "Pistachio Baklava" },
          desc: {
            tr: "Dört dilim Antep fıstıklı baklava ve Maraş dondurması.",
            en: "Four pieces of Antep pistachio baklava with Maraş ice cream."
          },
          price: 340, kcal: 680, gram: 200, prep: 4,
          tags: ["veg"],
          allergens: ["gluten", "milk", "nuts"],
          soldOut: true
        }
      ]
    },

    {
      id: "kahve",
      name: { tr: "Kahve", en: "Coffee" },
      note: { tr: "Kendi kavurduğumuz nitelikli çekirdekler", en: "Specialty beans, roasted in-house" },
      items: [
        {
          id: "espresso",
          name: { tr: "Espresso", en: "Espresso" },
          desc: {
            tr: "Etiyopya Yirgacheffe; bitter çikolata ve yasemin notaları.",
            en: "Ethiopia Yirgacheffe; notes of dark chocolate and jasmine."
          },
          price: 120, kcal: 5, prep: 2,
          tags: ["vegan", "gf"],
          allergens: [],
          options: [
            {
              name: { tr: "Shot", en: "Shot" }, required: true,
              choices: [
                { tr: "Tek", en: "Single", add: 0 },
                { tr: "Duble", en: "Double", add: 30 }
              ]
            }
          ]
        },
        {
          id: "turkkahvesi",
          name: { tr: "Türk Kahvesi", en: "Turkish Coffee" },
          desc: {
            tr: "Bakır cezvede, közde ağır ağır pişirilir; yanında lokum ve su ile.",
            en: "Slow-brewed over embers in a copper cezve; served with Turkish delight and water."
          },
          price: 130, kcal: 10, prep: 6,
          tags: ["gf"],
          allergens: [],
          options: [
            {
              name: { tr: "Şeker", en: "Sugar" }, required: true,
              choices: [
                { tr: "Sade", en: "No sugar", add: 0 },
                { tr: "Az şekerli", en: "A little", add: 0 },
                { tr: "Orta", en: "Medium", add: 0 },
                { tr: "Şekerli", en: "Sweet", add: 0 }
              ]
            }
          ]
        },
        {
          id: "flatwhite",
          name: { tr: "Flat White", en: "Flat White" },
          desc: {
            tr: "Duble ristretto ve ipeksi mikro köpük.",
            en: "Double ristretto with silky micro-foam."
          },
          price: 165, kcal: 110, prep: 3,
          tags: ["popular"],
          allergens: ["milk"],
          options: [
            {
              name: { tr: "Süt", en: "Milk" }, required: true,
              choices: [
                { tr: "İnek sütü", en: "Whole milk", add: 0 },
                { tr: "Laktozsuz", en: "Lactose-free", add: 0 },
                { tr: "Yulaf sütü", en: "Oat milk", add: 25 },
                { tr: "Badem sütü", en: "Almond milk", add: 25 }
              ]
            }
          ]
        },
        {
          id: "latte",
          name: { tr: "Caffè Latte", en: "Caffè Latte" },
          desc: {
            tr: "Espresso, buharda ısıtılmış süt ve ince bir köpük katmanı.",
            en: "Espresso, steamed milk and a thin layer of foam."
          },
          price: 160, kcal: 150, prep: 3,
          tags: [],
          allergens: ["milk"],
          options: [
            {
              name: { tr: "Boy", en: "Size" }, required: true,
              choices: [
                { tr: "Küçük", en: "Small", add: 0 },
                { tr: "Orta", en: "Medium", add: 20 },
                { tr: "Büyük", en: "Large", add: 35 }
              ]
            },
            {
              name: { tr: "Süt", en: "Milk" }, required: true,
              choices: [
                { tr: "İnek sütü", en: "Whole milk", add: 0 },
                { tr: "Laktozsuz", en: "Lactose-free", add: 0 },
                { tr: "Yulaf sütü", en: "Oat milk", add: 25 },
                { tr: "Badem sütü", en: "Almond milk", add: 25 }
              ]
            },
            {
              name: { tr: "Şurup", en: "Syrup" }, multi: true,
              choices: [
                { tr: "Vanilya", en: "Vanilla", add: 20 },
                { tr: "Karamel", en: "Caramel", add: 20 },
                { tr: "Fındık", en: "Hazelnut", add: 20 }
              ]
            }
          ]
        },
        {
          id: "ispanyol",
          name: { tr: "Iced Spanish Latte", en: "Iced Spanish Latte" },
          desc: {
            tr: "Duble espresso, yoğunlaştırılmış süt, soğuk süt ve bol buz.",
            en: "Double espresso, condensed milk, cold milk and plenty of ice."
          },
          price: 185, kcal: 230, prep: 3,
          tags: ["popular"],
          allergens: ["milk"]
        },
        {
          id: "v60",
          name: { tr: "V60 — Günün Demlemesi", en: "V60 — Brew of the Day" },
          desc: {
            tr: "Kolombiya Huila; kırmızı meyve, karamel ve portakal kabuğu. Barista önerisi.",
            en: "Colombia Huila; red fruit, caramel and orange zest. Barista's pick."
          },
          price: 175, kcal: 5, prep: 5,
          tags: ["vegan", "gf", "chef"],
          allergens: []
        },
        {
          id: "coldbrew",
          name: { tr: "Cold Brew", en: "Cold Brew" },
          desc: {
            tr: "18 saat soğuk demleme; yumuşak, düşük asitli ve ferah.",
            en: "Steeped cold for 18 hours; smooth, low-acid and refreshing."
          },
          price: 170, kcal: 5, prep: 2,
          tags: ["vegan", "gf"],
          allergens: [],
          options: [
            {
              name: { tr: "Servis", en: "Style" }, required: true,
              choices: [
                { tr: "Sade", en: "Black", add: 0 },
                { tr: "Tonik ile", en: "With tonic", add: 30 }
              ]
            }
          ]
        }
      ]
    },

    {
      id: "soguk",
      name: { tr: "Soğuk İçecekler", en: "Cold Drinks" },
      note: { tr: "Taze sıkım, ev yapımı, alkolsüz", en: "Fresh, house-made, alcohol-free" },
      items: [
        {
          id: "matcha",
          name: { tr: "Iced Matcha Latte", en: "Iced Matcha Latte" },
          desc: {
            tr: "Seremonyal Uji matcha, yulaf sütü ve buz.",
            en: "Ceremonial-grade Uji matcha, oat milk and ice."
          },
          price: 195, kcal: 140, prep: 3,
          tags: ["vegan", "new"],
          allergens: []
        },
        {
          id: "limonata",
          name: { tr: "Ev Yapımı Limonata", en: "House Lemonade" },
          desc: {
            tr: "Taze sıkılmış limon, misket limonu ve bahçe nanesi.",
            en: "Freshly squeezed lemon, lime and garden mint."
          },
          price: 140, kcal: 120, prep: 2,
          tags: ["vegan", "gf"],
          allergens: []
        },
        {
          id: "smoothie",
          name: { tr: "Orman Meyveli Smoothie", en: "Berry Smoothie" },
          desc: {
            tr: "Orman meyveleri, muz, süzme yoğurt ve bal.",
            en: "Mixed berries, banana, strained yogurt and honey."
          },
          price: 185, kcal: 260, prep: 4,
          tags: ["veg", "gf"],
          allergens: ["milk"]
        },
        {
          id: "spritz",
          name: { tr: "Ambra Spritz", en: "Ambra Spritz" },
          desc: {
            tr: "Alkolsüz. Kan portakalı, biberiye, alkolsüz bitter aperitivo ve tonik.",
            en: "Alcohol-free. Blood orange, rosemary, zero-proof bitter aperitivo and tonic."
          },
          price: 210, kcal: 90, prep: 3,
          tags: ["vegan", "gf", "chef"],
          allergens: []
        }
      ]
    },

    {
      id: "cay",
      name: { tr: "Çay", en: "Tea" },
      note: { tr: "Taze demlenir, demlikte servis", en: "Freshly brewed, served in a pot" },
      items: [
        {
          id: "cay",
          name: { tr: "Demleme Çay", en: "Turkish Tea" },
          desc: {
            tr: "Rize'den, ince belli bardakta.",
            en: "From Rize, served in a tulip glass."
          },
          price: 60, kcal: 2, prep: 1,
          tags: ["vegan", "gf"],
          allergens: [],
          options: [
            {
              name: { tr: "Boy", en: "Size" }, required: true,
              choices: [
                { tr: "Normal", en: "Regular", add: 0 },
                { tr: "Duble", en: "Double", add: 30 }
              ]
            }
          ]
        },
        {
          id: "bitki",
          name: { tr: "Bitki Çayları", en: "Herbal Infusions" },
          desc: {
            tr: "Demlikte; ıhlamur, papatya, adaçayı ya da kış çayı.",
            en: "In a teapot; linden, chamomile, sage or winter blend."
          },
          price: 140, kcal: 2, prep: 5,
          tags: ["vegan", "gf"],
          allergens: [],
          options: [
            {
              name: { tr: "Çeşit", en: "Blend" }, required: true,
              choices: [
                { tr: "Ihlamur", en: "Linden", add: 0 },
                { tr: "Papatya", en: "Chamomile", add: 0 },
                { tr: "Adaçayı", en: "Sage", add: 0 },
                { tr: "Kış çayı", en: "Winter blend", add: 0 }
              ]
            }
          ]
        }
      ]
    }
  ]
};

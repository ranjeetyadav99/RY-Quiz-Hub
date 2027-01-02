// Side-loaded question bank expander for Ranjeet Yadav Quiz Hub
// Matches exact keys in QUESTION_BANK: rs_p1, rs_p2, ncert_*, lw_*
(function () {

  const BOOK_KEYS = [
    "rs_p1", "rs_p2",
    "ncert_math", "ncert_sci", "ncert_sst", "ncert_eng", "ncert_hin",
    "ncert_san", "ncert_voc", "ncert_art", "ncert_pe",
    "lw_math", "lw_sci", "lw_sst", "lw_eng", "lw_hin",
    "lw_san", "lw_cs", "lw_gk", "lw_phy", "lw_chem", "lw_bio"
  ];

  // Hand-crafted latest-syllabus anchors per book (add more real MCQs here anytime)
  const SEED_QUESTIONS = {
    lw_phy: [
      {"level": "Easy", "q": "What is the SI unit of force?", "options": ["Joule", "Newton", "Watt", "Pascal"], "answer": 1, "exp": "Force is measured in newtons."},
      {"level": "Medium", "q": "A body covers 100 m in 20 s. Its average speed is:", "options": ["2 m/s", "4 m/s", "5 m/s", "10 m/s"], "answer": 2, "exp": "100 / 20 = 5 m/s."},
      {"level": "Hard", "q": "Kinetic energy of a 2 kg body moving at 3 m/s is:", "options": ["3 J", "6 J", "9 J", "18 J"], "answer": 2, "exp": "0.5 * 2 * 3^2 = 9 J."}
    ],
    lw_chem: [
      {"level": "Easy", "q": "Chemical formula of water is:", "options": ["CO2", "H2O", "O2", "NaCl"], "answer": 1, "exp": "Two hydrogen atoms and one oxygen atom."},
      {"level": "Medium", "q": "The pH of a neutral solution at 25°C is:", "options": ["0", "5", "7", "14"], "answer": 2, "exp": "Neutral pH is 7."},
      {"level": "Hard", "q": "The atomic number of carbon is:", "options": ["4", "6", "8", "12"], "answer": 1, "exp": "Carbon has 6 protons."}
    ],
    lw_bio: [
      {"level": "Easy", "q": "Which organ pumps blood in the human body?", "options": ["Lungs", "Heart", "Liver", "Kidney"], "answer": 1, "exp": "The heart pumps blood."},
      {"level": "Medium", "q": "Plants make food by the process of:", "options": ["Respiration", "Digestion", "Photosynthesis", "Transpiration"], "answer": 2, "exp": "Photosynthesis uses sunlight."},
      {"level": "Hard", "q": "Which blood group is called the universal donor (red cells)?", "options": ["A+", "B+", "AB+", "O-"], "answer": 3, "exp": "O- red cells lack A, B and Rh D antigens."}
    ],
    rs_p1: [
      { level: "Easy", q: "What is the additive inverse of -18?", options: ["-18", "18", "0", "1/18"], answer: 1, exp: "(-18) + 18 = 0." },
      { level: "Medium", q: "If 20% of a number is 45, what is the number?", options: ["180", "200", "225", "250"], answer: 2, exp: "0.20 * x = 45 => x = 225." },
      { level: "Hard", q: "If a + b = 10 and ab = 21, find a^2 + b^2.", options: ["58", "62", "79", "100"], answer: 0, exp: "(a+b)^2 - 2ab = 100 - 42 = 58." }
    ],
    rs_p2: [
      { level: "Easy", q: "Sum of interior angles of a quadrilateral is:", options: ["180°", "270°", "360°", "540°"], answer: 2, exp: "(4 - 2) * 180° = 360°." },
      { level: "Medium", q: "In a right triangle with legs 6 cm and 8 cm, hypotenuse is:", options: ["9 cm", "10 cm", "12 cm", "14 cm"], answer: 1, exp: "sqrt(6^2 + 8^2) = 10 cm." },
      { level: "Hard", q: "Value of sin 30° + cos 60° is:", options: ["0", "1/2", "1", "sqrt(3)"], answer: 2, exp: "1/2 + 1/2 = 1." }
    ],
    ncert_math: [
      { level: "Easy", q: "What is the square root of 144?", options: ["11", "12", "13", "14"], answer: 1, exp: "12 * 12 = 144." },
      { level: "Medium", q: "Solve for x: 3x - 7 = 20.", options: ["7", "8", "9", "10"], answer: 2, exp: "3x = 27 => x = 9." },
      { level: "Hard", q: "LCM of 12, 18, and 24 is:", options: ["48", "60", "72", "96"], answer: 2, exp: "2^3 * 3^2 = 72." }
    ],
    ncert_sci: [
      { level: "Easy", q: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1, exp: "Iron oxide on Mars gives it a reddish hue." },
      { level: "Medium", q: "Which organelle is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi"], answer: 2, exp: "Mitochondria generate ATP." },
      { level: "Hard", q: "Which metal is liquid at room temperature?", options: ["Sodium", "Mercury", "Iron", "Zinc"], answer: 1, exp: "Mercury is liquid at ~25°C." }
    ],
    ncert_sst: [
      { level: "Easy", q: "Who chaired the Drafting Committee of the Indian Constitution?", options: ["M. Gandhi", "B.R. Ambedkar", "J. Nehru", "R. Prasad"], answer: 1, exp: "Dr. B.R. Ambedkar chaired it." },
      { level: "Medium", q: "Which is the largest Indian state by area?", options: ["Maharashtra", "MP", "Rajasthan", "UP"], answer: 2, exp: "Rajasthan is largest by area." },
      { level: "Hard", q: "Ancient Nalanda University is located in:", options: ["UP", "Bihar", "Odisha", "WB"], answer: 1, exp: "Located in Bihar, India." }
    ],
    ncert_eng: [
      { level: "Easy", q: "Choose the synonym of 'Happy':", options: ["Sad", "Joyful", "Angry", "Tired"], answer: 1, exp: "Joyful means happy." },
      { level: "Medium", q: "Fill in: She ___ to school daily.", options: ["go", "goes", "going", "gone"], answer: 1, exp: "Third-person singular takes 'goes'." },
      { level: "Hard", q: "One who loves books is a:", options: ["Bibliophile", "Optimist", "Pessimist", "Botanist"], answer: 0, exp: "Biblio = books, phile = lover." }
    ],
    ncert_hin: [
      { level: "Easy", q: "'सूर्य' का पर्यायवाची शब्द कौन सा है?", options: ["चन्द्र", "दिनकर", "बादल", "जल"], answer: 1, exp: "दिनकर सूर्य का पर्यायवाची है।" },
      { level: "Medium", q: "'हिमालय' का सही संधि-विच्छेद है:", options: ["हिम + आलय", "हिमा + लय", "हिम + लय", "हि + मालय"], answer: 0, exp: "हिम + आलय = हिमालय।" },
      { level: "Hard", q: "हिंदी दिवस प्रतिवर्ष कब मनाया जाता है?", options: ["14 सितंबर", "15 अगस्त", "26 जनवरी", "2 अक्टूबर"], answer: 0, exp: "14 सितंबर को हिंदी दिवस मनाया जाता है।" }
    ],
    ncert_san: [
      { level: "Easy", q: "संस्कृते कति वचनानि सन्ति?", options: ["द्वे", "त्रीणि", "चत्वारि", "पञ्च"], answer: 1, exp: "एकवचनम्, द्विवचनम्, बहुवचनम्।" },
      { level: "Medium", q: "'सत्यमेव जयते' कस्मात् ग्रन्थात् स्वीकृतम्?", options: ["रामायण", "मुण्डकोपनिषद्", "महाभारत", "गीता"], answer: 1, exp: "मुण्डकोपनिषदः प्रसिद्धं वाक्यम्।" },
      { level: "Hard", q: "'अमरकोशस्य' रचयिता कः?", options: ["पाणिनिः", "अमरसिंहः", "कालिदासः", "बाणः"], answer: 1, exp: "अमरसिंहः अमरकोशस्य रचयिता।" }
    ],
    ncert_voc: [
      { level: "Easy", q: "Best kitchen waste for compost is:", options: ["Plastic", "Vegetable peels", "Glass", "Metal"], answer: 1, exp: "Organic peels decompose naturally." },
      { level: "Medium", q: "Main benefit of rainwater harvesting:", options: ["Traffic", "Recharges groundwater", "Noise", "Corrosion"], answer: 1, exp: "Replenishes aquifer levels." },
      { level: "Hard", q: "After testing a prototype, record:", options: ["Only title", "Observations & fixes", "Ad copy", "Invoice"], answer: 1, exp: "Iterative engineering logs." }
    ],
    ncert_art: [
      { level: "Easy", q: "Primary colours in visual art are:", options: ["Red, Blue, Yellow", "Green, Orange, Purple", "Black, White, Grey", "Cyan, Pink, Brown"], answer: 0, exp: "Traditional primary pigments." },
      { level: "Medium", q: "Madhubani painting originates from:", options: ["Gujarat", "Bihar", "Kerala", "Punjab"], answer: 1, exp: "Mithila region of Bihar." },
      { level: "Hard", q: "Number of basic swaras in a Saptak:", options: ["5", "6", "7", "12"], answer: 2, exp: "Sa, Re, Ga, Ma, Pa, Dha, Ni." }
    ],
    ncert_pe: [
      { level: "Easy", q: "Which game uses breath control and agility?", options: ["Ludo", "Kabaddi", "Carrom", "Chess"], answer: 1, exp: "Kabaddi requires cant/breath control." },
      { level: "Medium", q: "Tree pose in yoga is called:", options: ["Vrikshasana", "Shavasana", "Bhujangasana", "Tadasana"], answer: 0, exp: "Vriksha means tree." },
      { level: "Hard", q: "Chasing players on field in Kho-Kho:", options: ["7", "9", "11", "8"], answer: 1, exp: "Standard Kho-Kho side has 9 active." }
    ],
    lw_cs: [
      { level: "Easy", q: "Which unit is the brain of a computer?", options: ["Monitor", "CPU", "Mouse", "Printer"], answer: 1, exp: "CPU executes instructions." },
      { level: "Medium", q: "HTML stands for:", options: ["Hyper Text Markup Language", "High Tech Machine Language", "Hyperlink Text Mode", "Home Tool Markup"], answer: 0, exp: "Standard web markup language." },
      { level: "Hard", q: "Binary number system uses digits:", options: ["0-8", "0 and 1", "1-8", "0-7"], answer: 1, exp: "Base-2 uses 0 and 1." }
    ],
    lw_gk: [
      { level: "Easy", q: "Largest ocean on Earth is:", options: ["Indian", "Atlantic", "Pacific", "Arctic"], answer: 2, exp: "Pacific Ocean is largest." },
      { level: "Medium", q: "Who invented the telephone?", options: ["Edison", "Bell", "Tesla", "Newton"], answer: 1, exp: "Alexander Graham Bell." },
      { level: "Hard", q: "Land of the Rising Sun refers to:", options: ["China", "Japan", "Korea", "Nepal"], answer: 1, exp: "Japan (Nippon)." }
    ]
  };

  const FALLBACK_MAP = {
    lw_math: "ncert_math",
    lw_sci: "ncert_sci",
    lw_sst: "ncert_sst",
    lw_eng: "ncert_eng",
    lw_hin: "ncert_hin",
    lw_san: "ncert_san"
  };

  function buildBookBank(key, existing) {
    const seed = SEED_QUESTIONS[key] || SEED_QUESTIONS[FALLBACK_MAP[key]] || [];
    const all = [...(Array.isArray(existing) ? existing : []), ...seed];
    const seen = new Set();
    return all.filter((x) => !seen.has(x.q) && seen.add(x.q));
  }

  function applyAddon() {
    if (typeof QUESTION_BANK === "undefined" || !QUESTION_BANK) return;
    BOOK_KEYS.forEach((key) => {
      QUESTION_BANK[key] = buildBookBank(key, QUESTION_BANK[key]);
    });
    window.QUESTION_BANK_STATS = Object.fromEntries(
      BOOK_KEYS.map((k) => [k, (QUESTION_BANK[k] || []).length])
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyAddon);
  } else {
    applyAddon();
  }
})();

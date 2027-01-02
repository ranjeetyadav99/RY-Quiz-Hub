// Class 8 question bank. Pair = left=right ; क्रम: पहले Easy (20%), फिर Medium (50%), आख़िर में Hard (30%)
(function () {
const F = {
phy:['SI unit of “…”','Which quantity has SI unit “…”?','Force=newton;Length=metre;Time=second;Mass=kilogram;Electric current=ampere;Pressure=pascal;Energy=joule;Power=watt;Frequency=hertz;Temperature=kelvin;Electric charge=coulomb;Potential difference=volt;Resistance=ohm;Area=square metre;Volume=cubic metre;Speed=metre per second;Acceleration=metre per second squared;Density=kilogram per cubic metre;Luminous intensity=candela;Amount of substance=mole;Capacitance=farad;Magnetic flux=weber;Magnetic flux density=tesla;Inductance=henry;Conductance=siemens;Illuminance=lux'],
chem:['Chemical symbol/formula of “…”','Which substance is “…”?','Oxygen gas=O2;Water=H2O;Carbon dioxide=CO2;Hydrogen gas=H2;Common salt=NaCl;Iron=Fe;Gold=Au;Silver=Ag;Copper=Cu;Sodium=Na;Potassium=K;Lead=Pb;Methane=CH4;Ammonia=NH3;Quicklime=CaO;Limestone=CaCO3;Hydrochloric acid=HCl;Sulphuric acid=H2SO4;Mercury=Hg;Tin=Sn;Nitric acid=HNO3;Baking soda=NaHCO3;Washing soda (anhydrous)=Na2CO3;Slaked lime=Ca(OH)2;Glucose=C6H12O6;Tungsten=W'],
bio:['“…” is associated with:','Which is associated with “…”?','Heart=pumping blood;Lungs=gas exchange;Chloroplast=photosynthesis;Kidney=filtering blood to make urine;Stomata=leaf pores for transpiration;Mitochondria=cellular respiration;Ribosome=protein synthesis;Nucleus=control of cell activities;Xylem=water transport in plants;Phloem=food transport in plants;Rhizobium=nitrogen fixation;Yeast=alcoholic fermentation;Pancreas=insulin secretion;Liver=bile production;Small intestine=most nutrient absorption;Haemoglobin=carrying oxygen;Platelets=blood clotting;White blood cells=defence against germs;Cerebellum=body balance;Thyroid=thyroxine secretion;Lactobacillus=curd formation;Plasmodium=malaria;Lysosome=digesting worn-out cell parts;Adrenal gland=adrenaline secretion;Fallopian tube=site of fertilisation;Penicillium=source of penicillin'],
sst:['“…” is linked to:','Which is linked to “…”?','B.R. Ambedkar=chairing the Drafting Committee;Rajendra Prasad=first President of India;Jawaharlal Nehru=first Prime Minister of India;26 January 1950=Constitution coming into force;1857=the first major revolt against British rule;1757=Battle of Plassey;1764=Battle of Buxar;1885=founding of the Indian National Congress;1905=Partition of Bengal;1919=Jallianwala Bagh massacre;1920=launch of Non-Cooperation Movement;1930=Dandi March;1942=Quit India Movement;Lord Dalhousie=Doctrine of Lapse;Lord Cornwallis=Permanent Settlement;Raja Ram Mohan Roy=founding Brahmo Samaj;Swami Dayanand=founding Arya Samaj;Jyotirao Phule=founding Satyashodhak Samaj;Article 17=abolition of untouchability;Article 21A=right to education;Article 32=constitutional remedies;Black soil=cotton cultivation;Mangal Pandey=Barrackpore uprising;Bal Gangadhar Tilak=the newspaper Kesari;Subhas Chandra Bose=leading the Azad Hind Fauj'],
gk:['“…” is the capital of:','The capital of “…” is:','New Delhi=India;Tokyo=Japan;Beijing=China;Paris=France;London=United Kingdom;Kathmandu=Nepal;Dhaka=Bangladesh;Moscow=Russia;Rome=Italy;Berlin=Germany;Cairo=Egypt;Thimphu=Bhutan;Kabul=Afghanistan;Tehran=Iran;Baghdad=Iraq;Bangkok=Thailand;Hanoi=Vietnam;Madrid=Spain;Canberra=Australia;Ottawa=Canada;Brasília=Brazil;Nairobi=Kenya;Ankara=Turkey;Wellington=New Zealand;Ulaanbaatar=Mongolia;Buenos Aires=Argentina'],
eng:['Synonym of “…”:','“…” is a synonym of:','Happy=Joyful;Big=Huge;Quick=Rapid;Begin=Commence;Brave=Courageous;Rich=Wealthy;Silent=Quiet;Ancient=Old-fashioned;Assist=Help;Enormous=Gigantic;Difficult=Arduous;Honest=Truthful;Famous=Renowned;Angry=Furious;Enough=Sufficient;Abundant=Plentiful;Fragile=Delicate;Timid=Shy;Diligent=Hardworking;Candid=Frank;Lucid=Clear;Obsolete=Outdated;Benevolent=Kind;Frugal=Thrifty;Meticulous=Careful;Vacant=Empty'],
hin:['“…” का पर्यायवाची है:','“…” किस शब्द का पर्यायवाची है?','सूर्य=दिनकर;चंद्रमा=शशि;जल=नीर;आकाश=गगन;पृथ्वी=धरा;वायु=पवन;अग्नि=पावक;कमल=पंकज;नदी=सरिता;पर्वत=गिरि;वृक्ष=तरु;बादल=जलद;समुद्र=सागर;रात=निशा;दिन=वासर;फूल=सुमन;राजा=नृप;घर=सदन;आँख=नयन;हाथी=गज;घोड़ा=अश्व;सिंह=केसरी;साँप=भुजंग;सोना=कनक;भौंरा=मधुप;बिजली=दामिनी'],
san:['“…” का संस्कृत शब्द है:','“…” का अर्थ है:','पानी=जलम्;फल=फलम्;किताब=पुस्तकम्;घर=गृहम्;फूल=पुष्पम्;पेड़=वृक्षः;स्कूल=विद्यालयः;दोस्त=मित्रम्;घोड़ा=अश्वः;हाथी=गजः;शेर=सिंहः;बंदर=वानरः;मोर=मयूरः;आँख=नेत्रम्;कान=कर्णः;हाथ=हस्तः;पैर=पादः;आज=अद्य;कल (आने वाला)=श्वः;कल (बीता)=ह्यः;यहाँ=अत्र;वहाँ=तत्र;कहाँ=कुत्र;कब=कदा;हमेशा=सर्वदा;धीरे=शनैः'],
cs:['“…” stands for / means:','Which term matches “…”?','CPU=Central Processing Unit;RAM=Random Access Memory;ROM=Read Only Memory;WWW=World Wide Web;PC=Personal Computer;USB=Universal Serial Bus;HTML=HyperText Markup Language;URL=Uniform Resource Locator;LAN=Local Area Network;WAN=Wide Area Network;ALU=Arithmetic Logic Unit;HTTP=HyperText Transfer Protocol;IP=Internet Protocol;PDF=Portable Document Format;OS=Operating System;GUI=Graphical User Interface;CSS=Cascading Style Sheets;SQL=Structured Query Language;BIOS=Basic Input Output System;DNS=Domain Name System;SSD=Solid State Drive;HDMI=High-Definition Multimedia Interface;FTP=File Transfer Protocol;VPN=Virtual Private Network;SMTP=Simple Mail Transfer Protocol;GPU=Graphics Processing Unit'],
art:['“…” belongs to:','Which comes from “…”?','Madhubani painting=Bihar;Warli painting=Maharashtra;Kathakali=Kerala;Bharatanatyam=Tamil Nadu;Bihu=Assam;Garba=Gujarat;Bhangra=Punjab;Kuchipudi=Andhra Pradesh;Odissi=Odisha;Ghoomar=Rajasthan;Lavani dance=the Marathi tradition;Pattachitra=Odisha and Bengal scrolls;Sattriya=Assamese monasteries;Yakshagana=Karnataka;Chhau=eastern India masked dance;Kalamkari=pen-drawn textiles;Thangka=Buddhist scroll art;Pashmina=Kashmir;Chikankari=Lucknow;Phulkari=Punjabi embroidery;Gond painting=Madhya Pradesh;Mohiniyattam=women’s classical dance of Kerala;Manipuri=Ras Leela dance;Zardozi=metallic thread embroidery;Dhokra=lost-wax metal casting'],
pe:['“…” is associated with:','Which is associated with “…”?','Cricket=wicket;Badminton=shuttlecock;Chess=checkmate;Kabaddi=raider;Hockey=penalty corner;Football=offside;Basketball=slam dunk;Volleyball=spike and libero;Tennis=deuce and Wimbledon;Table tennis=paddle and 40 mm ball;Golf=birdie;Boxing=knockout;Wrestling=takedown and pin;Archery=bullseye;Swimming=butterfly stroke;Athletics=baton relay;Polo=chukker;Billiards=cue and cannon;Weightlifting=snatch;Kho-Kho=sitting chasers;Baseball=pitcher;Fencing=épée;Judo=ippon;Rowing=oars;Shooting=clay pigeon'],
voc:['“…” is used for:','Which is used for “…”?','Compost=turning kitchen waste into manure;Rainwater harvesting=recharging groundwater;Drip irrigation=watering roots drop by drop;Solar cooker=cooking with sunlight;Thermometer=measuring temperature;Barometer=measuring air pressure;Hygrometer=measuring humidity;Lactometer=checking milk purity;Vermicompost=making manure using earthworms;Greenhouse=growing plants in controlled warmth;Pasteurisation=killing germs in milk by heating;Multimeter=testing electrical circuits;Soldering iron=joining electronic parts;Spirit level=checking a flat surface;Secateurs=pruning plants;Sickle=harvesting crops by hand;Grafting=joining parts of two plants;Invoice=billing a customer;Anemometer=measuring wind speed;Rain gauge=measuring rainfall;Mulching=keeping soil moisture in;Fuse=protecting a circuit from excess current;Vernier caliper=measuring small dimensions;Incubator=hatching eggs;Winnowing=separating husk from grain']
};
const R = n => Math.floor(Math.random() * n);
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const make = (level, q, right, wrong, exp) => {
  const options = mix([right, ...wrong].map(String));
  return { level, q, options, answer: options.indexOf(String(right)), exp: exp || 'सही उत्तर: ' + right };
};
function facts(name) {
  const [t1, t2, data] = F[name], p = data.split(';').map(x => x.split('=')), out = [];
  p.forEach(([a, b], i) => {
    const level = i < p.length * 0.2 ? 'Easy' : i < p.length * 0.7 ? 'Medium' : 'Hard';
    [[t1, 0, 1], [t2, 1, 0]].forEach(([t, from, to]) => {
      const right = p[i][to];
      const others = mix([...new Set(p.map(x => x[to]).filter(v => v !== right))]).slice(0, 3);
      out.push(make(level, t.replace('…', p[i][from]), right, others, a + ' — ' + b));
    });
  });
  return out;
}
// गणित: हर बार नए अंक
const num = (level, q, v, exp) => make(level, q, v, mix([-10, -3, -2, -1, 1, 2, 3, 10]).slice(0, 3).map(d => v + d), exp);
const MATH = [
  () => { const a = 11 + R(30); return num('Easy', `Square of ${a} is:`, a * a); },
  () => { const a = 2 + R(15); return num('Easy', `Cube root of ${a ** 3} is:`, a); },
  () => { const x = 2 + R(40), a = 2 + R(9), b = 1 + R(30); return num('Medium', `Solve: ${a}x + ${b} = ${a * x + b}`, x); },
  () => { const p = 5 * (1 + R(15)), n = 20 * (1 + R(40)); return num('Medium', `${p}% of ${n} is:`, p * n / 100); },
  () => { const p = 100 * (5 + R(90)), r = 2 + R(11), t = 2 + R(5); return num('Medium', `Simple interest on ₹${p} at ${r}% for ${t} years (₹):`, p * r * t / 100); },
  () => { const l = 5 + R(40), b = 2 + R(30); return num('Medium', `Perimeter of a ${l} cm × ${b} cm rectangle (cm):`, 2 * (l + b)); },
  () => { const a = 50 + R(60), b = 40 + R(60), c = 30 + R(60); return num('Medium', `Three angles of a quadrilateral are ${a}°, ${b}°, ${c}°. Fourth angle (degrees):`, 360 - a - b - c); },
  () => { const s = 5 + R(25), p = 1 + R(s * s / 4 - 1); return num('Hard', `If a + b = ${s} and ab = ${p}, then a² + b² =`, s * s - 2 * p); },
  () => { const p = 400 * (1 + R(50)); return num('Hard', `Compound interest on ₹${p} at 10% for 2 years (₹):`, p * 21 / 100); },
  () => { const k = 1 + R(12); return num('Hard', `Hypotenuse for legs ${3 * k} and ${4 * k}:`, 5 * k); },
  () => { const l = 3 + R(18), b = 3 + R(15), h = 2 + R(12); return num('Hard', `Volume of a ${l} × ${b} × ${h} cm cuboid (cm³):`, l * b * h); },
  () => { const c = 20 * (5 + R(100)), p = 5 * (1 + R(8)); return num('Hard', `Cost ₹${c}, profit ${p}%. Selling price (₹):`, c + c * p / 100); }
];
const math = () => Array.from({ length: 400 }, (_, i) => MATH[i % MATH.length]());
const sci = ['phy', 'chem', 'bio'];
const MAP = { sci, sst: ['sst'], eng: ['eng'], hin: ['hin'], san: ['san'], voc: ['voc'], art: ['art'], pe: ['pe'], cs: ['cs'], gk: ['gk'], phy: ['phy'], chem: ['chem'], bio: ['bio'] };
window.freshQuestions = key => /math|rs_p/.test(key) ? math() : (MAP[key.split('_')[1]] || ['gk']).flatMap(facts);
})();

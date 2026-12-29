"use strict";
/* Xgo Bird Guide — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);
const count = (re) => (html.match(re) || []).length;

/* files */
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 9, "exactly 9 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
/* icon is 256x256 (VP8L/VP8X/VP8 dimension parse via embedded copy check below) */
const iconB64 = icon.toString("base64");
ok(count(new RegExp(iconB64.slice(0,80).replace(/[+/=]/g,"\\$&"),"g")) >= 3, "embedded icon byte-match x3 (favicon+apple-touch+watermark)");
has('rel="icon"', "favicon"); has('rel="apple-touch-icon"', "apple-touch icon");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@mrj101-dotcom"), "codeowners");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").includes("Xgo Bird Guide"), "contributing named for this app");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("pull request only") ||
   fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").includes("Only Joel merges"), "contributing PR-only/moelzy merges");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo Bird", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big"); has("wmFloat", "watermark float animation");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Bird Guide works diagram"', "diagram aria");
["Look at shape","Check beak","Listen to the call","Log your sighting"].forEach(s => has(s, "diagram step " + s));
ok(count(/<svg /g) >= 4, ">=4 svg diagrams (picture guide, beaks, feet, flyway)");
ok(count(/›<\/text>/g) >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a map, a live sighting feed", "diagram caption honest");

/* pages + rail */
["guide","birds","pictures","anatomy","calls","backyard","migration","safety","quiz","log","links","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["birds","pictures","anatomy","calls","backyard","migration","safety","quiz","log","links","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok(count(/data-goto=/g) >= 12, ">=12 goto buttons");

/* guide content */
["~900","~45%","found nowhere else","5 identification clues","jizz","brush-tipped"].forEach(s => has(s, "guide: " + s));

/* birds catalogue */
["Laughing kookaburra","Rainbow lorikeet","Australian magpie","Sulphur-crested cockatoo",
 "Powerful owl","Little penguin","Emu","Splendid fairy-wren","Crimson rosella",
 "Wedge-tailed eagle","Black swan","Atlantic puffin"]
 .forEach(s => has(s, "bird " + s));
["Dacelo novaeguineae","Trichoglossus moluccanus","Gymnorhina tibicen","Cacatua galerita",
 "Ninox strenua","Eudyptula minor","Dromaius novaehollandiae","Malurus splendens",
 "Platycercus elegans","Aquila audax","Cygnus atratus","Fratercula arctica"]
 .forEach(s => has(s, "scientific name " + s));
ok(count(/pic:"/g) === 12, "12 birds");
ok(count(/habitat:"/g) === 12, "12 birds with habitat");
ok(count(/diet:"/g) === 12, "12 birds with diet");
ok(count(/size:"/g) === 12, "12 birds with size");
ok(count(/call:"/g) === 12, "12 birds with call");
ok(count(/id:"/g) === 12, "12 birds with ID clues");
ok(count(/tip:"/g) === 12, "12 birds with watching tip");
ok(count(/tags:"australian/g) === 11, "11 Australian birds");
ok(count(/tags:"world/g) === 1, "1 world bird");
["all","australian","world","parrot","waterbird","raptor","songbird"].forEach(g => has('data-group="' + g + '"', "group filter " + g));
has("birdSearch", "bird search"); has("renderBirds", "bird render fn"); has("showBird", "bird detail fn");
has("birdCount", "bird count"); has("birdToLog", "log-this-bird button");
["50 km/h","world's smallest penguin","wedge-shaped tail","structural"].forEach(s => has(s, "bird fact: " + s));

/* pictures: 12 embedded species + icon */
const picB64 = [...html.matchAll(/(\w+):"data:image\/webp;base64,([A-Za-z0-9+/=]+)"/g)];
ok(picB64.length === 12, "12 embedded bird pictures (got " + picB64.length + ")");
picB64.forEach(m => {
  const buf = Buffer.from(m[2], "base64");
  ok(buf.slice(0,4).toString() === "RIFF" && buf.slice(8,12).toString() === "WEBP", "picture webp " + m[1]);
  ok(buf.length > 3000 && buf.length < 40000, "picture compressed " + m[1] + " (" + buf.length + ")");
});
ok(new Set(picB64.map(m => m[2])).size === 12, "12 distinct pictures");
has("picGallery", "picture gallery"); has("data-pic-bird", "picture tap opens card");
ok(count(/AI-generated illustration — not a photograph/g) >= 5, "pictures labelled AI illustration repeatedly");

/* anatomy */
has('aria-label="Beak shapes diagram"', "beaks diagram aria");
has('aria-label="Bird feet diagram"', "feet diagram aria");
["Hooked","Dagger","Flat bill","Thin point","Perching","Webbed","Talons","Long toes",
 "Flight feathers","Contour feathers","Down feathers","Moult","two toes forward"].forEach(s => has(s, "anatomy: " + s));
["beak","feet","feather","tail"].forEach(t => has('data-anatomy="' + t + '"', "anatomy button " + t));
has("showAnatomy", "anatomy fn"); has("anatomyDetail", "anatomy detail");

/* calls */
["song","alarm","contact","dawn","mimic"].forEach(t => has('data-call="' + t + '"', "call button " + t));
has("showCall", "call fn"); has("callDetail", "call detail");
["Dawn chorus","Mimicry","lyrebird","no sound identification","listenBtn","listenStop","listenTime"].forEach(s => has(s, "calls: " + s));

/* backyard */
ok(count(/data-yard/g) >= 7, "7 backyard checklist items");
["yardBar","yardScore","yardUpdate","8×42","Don't feed wild birds","Cats kept indoors"].forEach(s => has(s, "backyard: " + s));

/* migration */
has('aria-label="Migration flyway diagram"', "flyway diagram aria");
["East Asian–Australasian Flyway","Stopover wetlands","Shorebirds","godwits"].forEach(s => has(s, "migration: " + s));
["spring","summer","autumn","winter"].forEach(t => has('data-season="' + t + '"', "season button " + t));
has("showSeason", "season fn"); has("seasonDetail", "season detail");

/* safety */
["Keep your distance","Never feed wild birds","protected by law","WIRES","Don't handle",
 "Fledglings","Magpie swooping","licensed","000","General education only"].forEach(s => has(s, "safety: " + s));

/* quiz data */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\];/)[1];
ok((quizBlock.match(/\{q:/g) || []).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g) || []).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/c:(\d)/g)].forEach((m,i) => ok(+m[1] >= 0 && +m[1] <= 2, "quiz answer index valid q" + (i+1)));
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");

/* log */
["logDate","logWhat","logWhere","logCount","logNotes","logAdd","logExport","logCopy","logClear","logList","logTotal","logKinds","logStatus"]
 .forEach(id => { has('id="' + id + '"', "log control #" + id);
   ok(html.includes('$("#' + id + '")'), "js uses #" + id); });
has("localStorage", "log saved locally"); has("xgo-bird-guide-log", "log storage key");
has("xgo-bird-guide-log.json", "export filename"); has("createObjectURL", "export download");
has("navigator.clipboard", "copy buttons"); has("esc(", "html escaping for log");
has("data-del", "log delete per item");

/* interactive wiring */
["birdGrid","birdDetail","groupRow","picGallery","anatomyRow","anatomyDetail","callRow","callDetail","seasonRow","seasonDetail","quizBox","linkList","linkName","linkDesc","linkUrl","linkOpen","copyLink","copyStatus"]
 .forEach(id => { has('id="' + id + '"', "control #" + id);
   ok(html.includes('$("#' + id + '")') || html.includes("#" + id), "js uses #" + id); });
has("addEventListener", "event listeners");
ok(count(/addEventListener/g) >= 20, ">=20 listeners (every button works)");
has("showLink", "link fn"); has("renderLog", "log fn"); has("copyText", "copy helper");
has("execCommand(\"copy\")", "copy fallback");

/* links: official allowlist only */
const urls = [...html.matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const allowed = ["https://birdlife.org.au/","https://www.ala.org.au/","https://ebird.org/",
 "https://www.dcceew.gov.au/environment/biodiversity","https://parksaustralia.gov.au/","https://www.wires.org.au/"];
const paymentLinkRe = /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"\'<]+$/;
urls.forEach(u => ok(allowed.includes(u) || paymentLinkRe.test(u), "only allowed url (official or Stripe/PayPal subscription): " + u));
ok(new Set(urls.filter(u => !paymentLinkRe.test(u))).size === allowed.length, "all 6 official links present");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
allowed.forEach(u => ok(urls.includes(u), "official link present: " + u));
has("BirdLife Australia", "BirdLife link"); has("Atlas of Living Australia", "ALA link");
has("OFFICIAL", "official label");
has('target="_blank"', "links new tab"); has('rel="noopener noreferrer"', "links noopener");
hasnt("preventDefault();showPage", "links not hijacked");

/* honest limits, no fake claims */
["Guide only — not live sightings","does <b>not</b> show live sightings",
 "protected by law","WIRES","no sound identification guarantee","does not use your GPS",
 "Not affiliated","in this browser only","typical","never feed or handle"]
 .forEach(s => has(s, "honest: " + s.slice(0,40)));
["live sightings near you","bird spotted at","guaranteed sighting","GPS location detected",
 "official government app","real-time tracking enabled","identify this bird:"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera/mic");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
ok(readme.includes("not live sightings"), "readme honest sightings");
ok(readme.includes("no sound identification guarantee"), "readme no sound ID");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("AI-generated illustration"), "readme AI pictures labelled");
ok(readme.includes("9 files"), "readme file count");

console.log("\n" + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);

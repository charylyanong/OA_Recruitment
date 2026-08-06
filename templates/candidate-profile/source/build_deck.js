/* OA Candidate Profile — reusable branded template generator
 *
 * Regenerate the .pptx from source:
 *   1) python3 make_bg.py          # (re)build the background art into ../assets
 *   2) npm install pptxgenjs
 *   3) node build_deck.js          # writes ../OA_Candidate_Profile_Template.pptx
 *
 * Assets (logos + backgrounds) are read from ../assets, relative to this file.
 */
const path = require("path");
const pptxgen = require("pptxgenjs");
const S = path.join(__dirname, "..", "assets"); // brand assets (logos + backgrounds)
const OUT = path.join(__dirname, "..");

// ---- Brand tokens ----
const TEAL = "02b99f";
const GOLD = "f5b947";
const MINT = "ebf4f3";
const BLACK = "000000";
const WHITE = "ffffff";
const INK = "223330";      // body text (dark teal-charcoal)
const MUTED = "6d827e";    // captions / helper text
const FONT = "Montserrat"; // brand typeface

const BG_COVER = `${S}/bg_cover.png`;
const BG_CONTENT = `${S}/bg_content.png`;
const BG_CLOSING = `${S}/bg_closing.png`;
const LOGO_WHITE = `${S}/oa_logo_white.png`;
const LOGO_COLOR = `${S}/oa_logo_color.png`;
const LOGO_RATIO = 411 / 2843; // h/w

const p = new pptxgen();
p.defineLayout({ name: "OA", width: 13.333, height: 7.5 });
p.layout = "OA";
p.author = "Outsourcing Angel";
p.company = "Outsourcing Angel";
p.title = "Candidate Profile Template";

// ---- helpers ----
function logo(slide, src, w, x, y) {
  slide.addImage({ path: src, x, y, w, h: w * LOGO_RATIO });
}
function contentSlide() {
  const s = p.addSlide();
  s.background = { path: BG_CONTENT };
  return s;
}
// eyebrow + big section title (top-left), clear of the teal top-right corner
function heading(s, eyebrow, title) {
  s.addText(eyebrow, {
    x: 0.75, y: 0.5, w: 8.5, h: 0.3, fontFace: FONT, fontSize: 12,
    bold: true, color: GOLD, charSpacing: 3, align: "left",
  });
  s.addText(title, {
    x: 0.72, y: 0.78, w: 9.4, h: 0.7, fontFace: FONT, fontSize: 30,
    bold: true, color: TEAL, align: "left",
  });
}
function footerLogo(s) {
  logo(s, LOGO_COLOR, 1.7, 11.05, 6.92);
}
// gold rounded CTA button (brand spec: yellow bg, black bold uppercase)
function ctaButton(s, label, x, y, w = 1.9) {
  s.addText(label.toUpperCase(), {
    shape: p.ShapeType.roundRect, rectRadius: 0.2,
    x, y, w, h: 0.5, fill: { color: GOLD }, color: BLACK,
    fontFace: FONT, fontSize: 12, bold: true, align: "center", valign: "middle",
    charSpacing: 1,
  });
}
// mint rounded card
function card(s, x, y, w, h) {
  s.addShape(p.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.12, fill: { color: MINT }, line: { type: "none" },
  });
}
// small helper note (clearly deletable) — muted italic
function helperNote(s, text, x, y, w) {
  s.addText(text, {
    x, y, w, h: 0.3, fontFace: FONT, fontSize: 10, italic: true,
    color: MUTED, align: "left",
  });
}
// build bulleted paragraph objects with gold bullets
function bullets(items, opts = {}) {
  return items.map((t, i) => ({
    text: t,
    options: {
      bullet: { code: "2022", indent: 18 }, color: opts.color || INK,
      fontFace: FONT, fontSize: opts.fontSize || 13, breakLine: true,
      paraSpaceAfter: opts.gap != null ? opts.gap : 8, align: "left",
    },
  }));
}

/* =========================================================
   SLIDE 1 — COVER
========================================================= */
{
  const s = p.addSlide();
  s.background = { path: BG_COVER };
  logo(s, LOGO_WHITE, 2.6, 0.75, 0.6);
  s.addText("CANDIDATE PROFILE", {
    x: 0.78, y: 2.15, w: 8, h: 0.35, fontFace: FONT, fontSize: 15,
    bold: true, color: GOLD, charSpacing: 4,
  });
  s.addText("[ Candidate Full Name ]", {
    x: 0.72, y: 2.55, w: 8.6, h: 0.95, fontFace: FONT, fontSize: 46,
    bold: true, color: WHITE,
  });
  s.addText("[ Role / Position Applied For ]", {
    x: 0.78, y: 3.55, w: 8, h: 0.5, fontFace: FONT, fontSize: 19,
    color: MINT, italic: true,
  });
  s.addText("HIGHLIGHTS", {
    x: 0.78, y: 4.45, w: 6, h: 0.35, fontFace: FONT, fontSize: 14,
    bold: true, color: WHITE, charSpacing: 3,
  });
  s.addText(
    bullets([
      "[ Highlight 1 — a standout strength or headline achievement ]",
      "[ Highlight 2 — a core capability relevant to the role ]",
      "[ Highlight 3 — a differentiator that sets this candidate apart ]",
    ], { color: WHITE, fontSize: 15, gap: 10 }).map((b) => {
      b.options.bullet = { code: "2022", indent: 18 };
      b.options.color = WHITE;
      return b;
    }),
    { x: 0.85, y: 4.85, w: 8.0, h: 1.9, valign: "top" }
  );
}

/* =========================================================
   SLIDE 2 — INTRODUCTION VIDEO
========================================================= */
{
  const s = contentSlide();
  heading(s, "GET TO KNOW THE CANDIDATE", "Introduction Video");
  // placeholder video frame
  const fx = 2.35, fy = 1.95, fw = 8.6, fh = 4.15;
  s.addShape(p.ShapeType.roundRect, {
    x: fx, y: fy, w: fw, h: fh, rectRadius: 0.15,
    fill: { color: MINT }, line: { color: TEAL, width: 1.5, dashType: "dash" },
  });
  // play button
  s.addShape(p.ShapeType.ellipse, {
    x: fx + fw / 2 - 0.55, y: fy + fh / 2 - 0.95, w: 1.1, h: 1.1,
    fill: { color: TEAL }, line: { type: "none" },
  });
  s.addShape(p.ShapeType.triangle, {
    x: fx + fw / 2 - 0.16, y: fy + fh / 2 - 0.65, w: 0.5, h: 0.5,
    fill: { color: WHITE }, line: { type: "none" }, rotate: 90,
  });
  s.addText("[ Paste the introduction video link, or embed the video here ]", {
    x: fx, y: fy + fh / 2 + 0.35, w: fw, h: 0.5, fontFace: FONT, fontSize: 14,
    color: MUTED, align: "center", italic: true,
  });
  ctaButton(s, "Watch Here", fx + fw / 2 - 0.95, fy + fh - 0.85, 1.9);
  footerLogo(s);
}

/* =========================================================
   SLIDE 3 — INTRODUCTION (cover letter)
========================================================= */
{
  const s = contentSlide();
  heading(s, "IN THEIR OWN WORDS", "Introduction");
  s.addText("Hi, I'm [ First Name ],", {
    x: 0.75, y: 1.75, w: 11, h: 0.45, fontFace: FONT, fontSize: 18,
    bold: true, color: INK,
  });
  s.addText(
    "[ Introduction / cover-letter body. Replace this with 2–3 short paragraphs in the candidate's " +
      "voice: years and areas of experience, the type of clients they've supported, the specific skills " +
      "and tools they bring to this role, and what makes them a strong fit. Keep it warm, concise and " +
      "confident. ]\n\n" +
      "[ Second paragraph — expand on the most relevant experience for this particular role, with a " +
      "concrete example or result where possible. ]",
    {
      x: 0.75, y: 2.35, w: 11.6, h: 3.05, fontFace: FONT, fontSize: 13.5,
      color: INK, align: "left", lineSpacingMultiple: 1.15, valign: "top",
    }
  );
  s.addText("Best regards,\n[ Candidate Full Name ]", {
    x: 0.75, y: 5.6, w: 6, h: 0.7, fontFace: FONT, fontSize: 13.5,
    color: INK, bold: true, align: "left",
  });
  footerLogo(s);
}

/* =========================================================
   SLIDE 4 — PERSONAL INFORMATION
========================================================= */
{
  const s = contentSlide();
  heading(s, "AT A GLANCE", "Personal Information");
  const items = [
    ["Sex", "[ Male / Female ]"],
    ["Currently employed by another company?", "[ Yes / No — add hours if project-based ]"],
    ["Work availability", "[ e.g. Can work on given hours / Full-time / Part-time ]"],
    ["Education", "[ School or University ]\n[ Degree / Course ]"],
  ];
  const cw = 5.55, ch = 1.85, gx = 0.75, gy = 1.9, mx = 0.5, my = 0.35;
  items.forEach((it, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = gx + col * (cw + mx), y = gy + row * (ch + my);
    card(s, x, y, cw, ch);
    s.addText(it[0].toUpperCase(), {
      x: x + 0.35, y: y + 0.28, w: cw - 0.7, h: 0.6, fontFace: FONT,
      fontSize: 12.5, bold: true, color: TEAL, charSpacing: 1, valign: "top",
    });
    s.addText(it[1], {
      x: x + 0.35, y: y + 0.88, w: cw - 0.7, h: 0.8, fontFace: FONT,
      fontSize: 13, color: INK, valign: "top",
    });
  });
  footerLogo(s);
}

/* =========================================================
   SLIDE 5 — SKILLS & PROFICIENCIES
========================================================= */
{
  const s = contentSlide();
  heading(s, "CORE COMPETENCIES", "Skills & Proficiencies");
  const cats = [
    ["[ Skill Category e.g. Creatives ]", ["[ Sub-skill ]", "[ Sub-skill ]", "[ Sub-skill ]"]],
    ["[ Skill Category e.g. Social Media Mgmt ]", ["[ Sub-skill ]", "[ Sub-skill ]", "[ Sub-skill ]"]],
    ["[ Skill Category e.g. Digital Marketing ]", ["[ Sub-skill ]", "[ Sub-skill ]", "[ Sub-skill ]"]],
    ["[ Skill Category e.g. Administration ]", ["[ Sub-skill ]", "[ Sub-skill ]", "[ Sub-skill ]"]],
    ["[ Skill Category e.g. Customer Support ]", ["[ Sub-skill ]", "[ Sub-skill ]", "[ Sub-skill ]"]],
    ["[ Skill Category e.g. E-Commerce ]", ["[ Sub-skill ]", "[ Sub-skill ]", "[ Sub-skill ]"]],
  ];
  const cw = 3.72, ch = 2.05, gx = 0.75, gy = 1.9, mx = 0.28, my = 0.3;
  cats.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = gx + col * (cw + mx), y = gy + row * (ch + my);
    card(s, x, y, cw, ch);
    s.addText(c[0], {
      x: x + 0.28, y: y + 0.22, w: cw - 0.56, h: 0.55, fontFace: FONT,
      fontSize: 12.5, bold: true, color: TEAL, valign: "top",
    });
    s.addText(bullets(c[1], { fontSize: 11.5, gap: 4 }), {
      x: x + 0.32, y: y + 0.82, w: cw - 0.6, h: 1.1, valign: "top",
    });
  });
  helperNote(s, "Add, rename or remove categories to match the candidate — mirror the role's requirements.", 0.75, 6.95, 9.5);
  footerLogo(s);
}

/* =========================================================
   SLIDE 6 — TOOLS & SOFTWARE
========================================================= */
{
  const s = contentSlide();
  heading(s, "PLATFORMS & TOOLS", "Tools & Software");
  const colA = ["[ Tool / Software ]", "[ Tool / Software ]", "[ Tool / Software ]", "[ Tool / Software ]", "[ Tool / Software ]"];
  const colB = ["[ Tool / Software ]", "[ Tool / Software ]", "[ Tool / Software ]", "[ Tool / Software ]", "[ Tool / Software ]"];
  card(s, 0.75, 1.95, 5.55, 3.9);
  card(s, 6.85, 1.95, 5.55, 3.9);
  s.addText(bullets(colA, { fontSize: 14, gap: 12 }), { x: 1.15, y: 2.3, w: 4.9, h: 3.2, valign: "top" });
  s.addText(bullets(colB, { fontSize: 14, gap: 12 }), { x: 7.25, y: 2.3, w: 4.9, h: 3.2, valign: "top" });
  s.addText("AI Platforms: [ e.g. ChatGPT, Gemini, and other AI platforms ]", {
    x: 0.75, y: 6.05, w: 11.6, h: 0.5, fontFace: FONT, fontSize: 13, bold: true,
    color: INK, align: "left",
  });
  footerLogo(s);
}

/* =========================================================
   SLIDE 7 — WORK EXPERIENCE (repeatable)
========================================================= */
{
  const s = contentSlide();
  heading(s, "PROFESSIONAL BACKGROUND", "Work Experience");
  // role block
  s.addText("[ Job Title ]", {
    x: 0.75, y: 1.85, w: 11.5, h: 0.5, fontFace: FONT, fontSize: 20,
    bold: true, color: INK,
  });
  s.addText("[ Company Name — Location ]   •   [ Start Date ] – [ End Date ]", {
    x: 0.75, y: 2.35, w: 11.5, h: 0.4, fontFace: FONT, fontSize: 13,
    bold: true, color: TEAL,
  });
  s.addText(
    bullets([
      "[ Responsibility or achievement — start with an action verb and quantify the impact where possible. ]",
      "[ Responsibility or achievement. ]",
      "[ Responsibility or achievement. ]",
      "[ Responsibility or achievement. ]",
      "[ Responsibility or achievement. ]",
    ], { fontSize: 13, gap: 9 }),
    { x: 0.85, y: 2.95, w: 11.4, h: 3.6, valign: "top" }
  );
  helperNote(s, "▸ Duplicate this slide for each role. Keep to 4–6 bullets per role; list roles in reverse-chronological order.", 0.75, 6.95, 9.9);
  footerLogo(s);
}

/* =========================================================
   SLIDE 8 — WORK SAMPLES (portfolio)
========================================================= */
{
  const s = contentSlide();
  heading(s, "PROOF OF WORK", "Work Samples");
  const fx = 2.35, fy = 2.15, fw = 8.6, fh = 3.35;
  s.addShape(p.ShapeType.roundRect, {
    x: fx, y: fy, w: fw, h: fh, rectRadius: 0.15,
    fill: { color: MINT }, line: { color: TEAL, width: 1.5, dashType: "dash" },
  });
  s.addText("Portfolio & Sample Work", {
    x: fx, y: fy + 0.75, w: fw, h: 0.5, fontFace: FONT, fontSize: 18,
    bold: true, color: TEAL, align: "center",
  });
  s.addText("[ Link to the candidate's portfolio, drive folder, or sample gallery ]", {
    x: fx + 0.6, y: fy + 1.35, w: fw - 1.2, h: 0.6, fontFace: FONT, fontSize: 13,
    color: MUTED, align: "center", italic: true,
  });
  ctaButton(s, "See More", fx + fw / 2 - 0.95, fy + fh - 1.0, 1.9);
  footerLogo(s);
}

/* =========================================================
   SLIDE 9 — WORK SAMPLES (video reels)
========================================================= */
{
  const s = contentSlide();
  heading(s, "PROOF OF WORK", "Work Samples");
  const tw = 3.55, th = 2.75, gy = 2.25, mx = 0.42;
  const gx = (13.333 - (tw * 3 + mx * 2)) / 2;
  for (let i = 0; i < 3; i++) {
    const x = gx + i * (tw + mx);
    s.addShape(p.ShapeType.roundRect, {
      x, y: gy, w: tw, h: th, rectRadius: 0.12,
      fill: { color: MINT }, line: { color: TEAL, width: 1.25, dashType: "dash" },
    });
    // play button
    s.addShape(p.ShapeType.ellipse, {
      x: x + tw / 2 - 0.42, y: gy + 0.55, w: 0.84, h: 0.84,
      fill: { color: TEAL }, line: { type: "none" },
    });
    s.addShape(p.ShapeType.triangle, {
      x: x + tw / 2 - 0.12, y: gy + 0.78, w: 0.38, h: 0.38,
      fill: { color: WHITE }, line: { type: "none" }, rotate: 90,
    });
    s.addText(`[ Sample ${i + 1} title ]`, {
      x: x + 0.2, y: gy + 1.42, w: tw - 0.4, h: 0.42, fontFace: FONT,
      fontSize: 12.5, bold: true, color: INK, align: "center",
    });
    ctaButton(s, "Watch Here", x + tw / 2 - 0.85, gy + th - 0.72, 1.7);
  }
  helperNote(s, "Add or remove tiles to match the number of samples. Each button should link to a specific piece of work.", gx, 6.9, 9.8);
  footerLogo(s);
}

/* =========================================================
   SLIDE 10 — PRINCIPLES YOU (archetype)
========================================================= */
{
  const s = contentSlide();
  heading(s, "PRINCIPLES YOU  ·  VA PROFILING TEST", "Working Style");
  s.addText("“[ Archetype Name — e.g. The Planner ]”", {
    x: 0.75, y: 2.25, w: 11.5, h: 0.9, fontFace: FONT, fontSize: 34,
    bold: true, color: GOLD, align: "left",
  });
  s.addText(
    "[ Paste the archetype description from the candidate's Principles You (VA Profiling Test) result. " +
      "This summarises how the candidate is naturally wired to work — their strengths, tendencies and how " +
      "they approach tasks and collaboration. ]",
    {
      x: 0.75, y: 3.35, w: 10.8, h: 2.4, fontFace: FONT, fontSize: 15,
      color: INK, align: "left", lineSpacingMultiple: 1.2, valign: "top",
    }
  );
  footerLogo(s);
}

/* =========================================================
   SLIDE 11 — PRINCIPLES YOU (results)
========================================================= */
{
  const s = contentSlide();
  heading(s, "PRINCIPLES YOU  ·  VA PROFILING TEST", "Profile Results");
  const fx = 2.35, fy = 1.95, fw = 8.6, fh = 4.2;
  s.addShape(p.ShapeType.roundRect, {
    x: fx, y: fy, w: fw, h: fh, rectRadius: 0.15,
    fill: { color: MINT }, line: { color: TEAL, width: 1.5, dashType: "dash" },
  });
  s.addText("[ Insert the Principles You results chart / screenshot here ]", {
    x: fx + 0.6, y: fy + fh / 2 - 0.3, w: fw - 1.2, h: 0.6, fontFace: FONT,
    fontSize: 14, color: MUTED, align: "center", italic: true,
  });
  footerLogo(s);
}

/* =========================================================
   SLIDE 12 — TECHNICAL REQUIREMENTS
========================================================= */
{
  const s = contentSlide();
  heading(s, "HOME OFFICE SETUP", "Technical Requirements");
  const specs = [
    ["Computer Specs", ["Processor: [ e.g. Intel i5 / Ryzen 5 ]", "RAM: [ e.g. 8 GB ]", "Storage: [ e.g. 256 GB SSD ]", "OS: [ e.g. Windows 11 / macOS ]"]],
    ["Internet Speed", ["Download: [ e.g. 50 Mbps ]", "Upload: [ e.g. 20 Mbps ]", "Backup connection: [ Yes / No ]", "Ping: [ e.g. < 30 ms ]"]],
  ];
  const cw = 5.55, ch = 3.7, gy = 1.95, mx = 0.5;
  specs.forEach((sp, i) => {
    const x = 0.75 + i * (cw + mx);
    card(s, x, gy, cw, ch);
    s.addText(sp[0], {
      x: x + 0.4, y: gy + 0.35, w: cw - 0.8, h: 0.5, fontFace: FONT,
      fontSize: 17, bold: true, color: TEAL,
    });
    s.addText(bullets(sp[1], { fontSize: 13.5, gap: 12 }), {
      x: x + 0.45, y: gy + 1.15, w: cw - 0.9, h: 2.3, valign: "top",
    });
  });
  s.addText("Note: These tests were run via remote desktop with the VA.", {
    x: 0.75, y: 5.95, w: 11.6, h: 0.4, fontFace: FONT, fontSize: 11.5,
    italic: true, color: MUTED,
  });
  footerLogo(s);
}

/* =========================================================
   SLIDE 13 — THANK YOU
========================================================= */
{
  const s = p.addSlide();
  s.background = { path: BG_CLOSING };
  s.addText("Thank you for your time.", {
    x: 0.9, y: 2.7, w: 10.5, h: 1.0, fontFace: FONT, fontSize: 40,
    bold: true, color: WHITE,
  });
  s.addText("[ www.outsourcingangel.com  ·  hello@outsourcingangel.com ]", {
    x: 0.95, y: 3.75, w: 10, h: 0.5, fontFace: FONT, fontSize: 15, color: MINT,
  });
  logo(s, LOGO_WHITE, 2.6, 0.9, 6.1);
}

p.writeFile({ fileName: `${OUT}/OA_Candidate_Profile_Template.pptx` }).then((f) =>
  console.log("WROTE", f)
);

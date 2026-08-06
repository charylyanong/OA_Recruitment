# OA Candidate Profile — Reusable Template

A branded, reusable PowerPoint template for presenting candidates to clients. Built on the
**Outsourcing Angel Brand Guidelines (2026)** and modelled on our existing candidate-profile
decks, so every profile we send looks consistent and on-brand.

**Template file:** [`OA_Candidate_Profile_Template.pptx`](./OA_Candidate_Profile_Template.pptx)

![Deck overview](./preview/deck-overview.png)

---

## How to use it

1. **Duplicate the template** — never edit the master. In Google Slides: *File → Make a copy*.
   In PowerPoint: *Save As* a new file named after the candidate (e.g. `Candidate_Profile_Jane_Karen.pptx`).
2. **Replace every `[ … ]` placeholder** with the candidate's real details. Bracketed text marks
   what to fill in; the wording inside is guidance, so delete the brackets when you're done.
3. **Add or remove slides** to fit the candidate (see *Slide-by-slide* below):
   - **Work Experience** (slide 7) is designed to be **duplicated** — one slide per role, most
     recent first. Duplicate the slide, don't cram multiple roles onto one.
   - **Skills**, **Tools** and **Work Sample** tiles can have rows/cards added or removed.
4. **Insert the media**: paste links behind the *Watch Here* / *See More* buttons, embed the
   intro video, and drop in the *Principles You* results screenshot.
5. **Delete the small italic helper notes** (e.g. "▸ Duplicate this slide for each role") before
   sending — they're instructions for the person building the profile, not for the client.
6. **Proof-read**: search the finished deck for a stray `[` to make sure no placeholder was missed.

> **Font:** the template uses **Montserrat** (the OA brand typeface). It's a free Google Font and
> is available by default in Google Slides. If you use desktop PowerPoint, install Montserrat first
> so the text renders as intended; otherwise PowerPoint will substitute a default font.

---

## Slide-by-slide

| # | Slide | What goes here |
|---|-------|----------------|
| 1 | **Cover** | Candidate name, role applied for, and 3 headline highlights |
| 2 | **Introduction Video** | Link to / embed of the candidate's intro video |
| 3 | **Introduction** | Short cover-letter-style intro in the candidate's voice |
| 4 | **Personal Information** | Sex · currently employed? · work availability · education |
| 5 | **Skills & Proficiencies** | Grouped skill categories with sub-skills (rename to match the role) |
| 6 | **Tools & Software** | Platforms and tools the candidate knows + AI platforms line |
| 7 | **Work Experience** | One role per slide — **duplicate for each role**, reverse-chronological |
| 8 | **Work Samples** | Link to portfolio / sample gallery |
| 9 | **Work Samples (video)** | Up to 3 sample tiles, each linking to a specific piece of work |
| 10 | **Working Style** | *Principles You* archetype name + description |
| 11 | **Profile Results** | *Principles You* results chart / screenshot |
| 12 | **Technical Requirements** | Computer specs + internet speed |
| 13 | **Thank You** | Closing slide with OA contact details |

---

## Brand reference (from the 2026 Guidelines)

| Token | Value | Use |
|-------|-------|-----|
| Primary (Teal) | `#02b99f` | Headings, brand shapes, accents |
| Secondary (Gold) | `#f5b947` | CTA buttons, eyebrow labels, accent curves |
| Mint | `#ebf4f3` | Card backgrounds, soft shapes |
| Black | `#000000` | CTA button text |
| White | `#ffffff` | Text on teal, page background |
| Typeface | **Montserrat** | All text |

CTA buttons follow the brand spec: rounded, gold background, **Montserrat Bold, black, UPPERCASE**.

---

## Regenerating / editing the master (optional)

The `.pptx` is generated from source so the master can be tweaked and rebuilt reproducibly.

```
source/make_bg.py    # draws the organic teal/gold background art into assets/
source/build_deck.js # builds OA_Candidate_Profile_Template.pptx from assets/
assets/              # OA logos (white + colour) and the background art
```

To rebuild:

```bash
cd templates/candidate-profile/source
python3 make_bg.py          # 1) regenerate background art (needs Pillow)
npm install pptxgenjs        # 2) one-time
node build_deck.js           # 3) writes ../OA_Candidate_Profile_Template.pptx
```

Everyday use does **not** require any of this — just copy the `.pptx` and fill it in.

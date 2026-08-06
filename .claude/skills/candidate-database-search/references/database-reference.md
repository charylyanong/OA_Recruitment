# Candidates Database — Reference

The database lives in Notion at **👨‍🔧 Candidates**
`https://app.notion.com/p/2b1143ab36584432a1f27d5c92a921c8`

- **Primary data source (collection) URL:** `collection://b4aa9d4c-01a3-4ce2-bda9-5b0aaf8434af`
- Use this URL as the table name in `notion-query-data-sources` SQL, and as `data_source_url`
  for semantic search in `notion-search`.
- Before writing a query, `notion-fetch` the database once if property names may have changed —
  Notion schemas drift. The names below were captured from the live schema.

## Fields that matter for JD matching

### Skillset (structured — match JD role to these tags)
Both `Skillsets` and `Skillset - FEATURED` are `multi_select` with the SAME option list.
`Skillset - FEATURED` is the curated/headline skill; `Skillsets` is the full set. Query both.

Options:
`Admin Support`, `Appointment Setting`, `Audio Editing`, `Automations`, `Bookkeeping`,
`Content Writing`, `Copywriter`, `Customer Service`, `Data Analyst`, `Digital Marketing`,
`Ecommerce`, `Email Marketing`, `Executive Assistant`, `Full Stack Developer`, `Graphics Design`,
`Landing Page Developer`, `Lead Generation`, `Media Buying`, `Project Manager`,
`Property Management`, `Recruitment`, `Sales Calls`, `SEO`, `Social Media Manager`,
`Software Development`, `Video Animations`, `Video Editing`, `Web Design`, `Web Development`

Map JD language to the closest option(s), e.g.:
- "cold caller / SDR / appointment booker" → `Appointment Setting`, `Sales Calls`, `Lead Generation`
- "EA / diary & inbox management" → `Executive Assistant`, `Admin Support`
- "paid ads / FB & Google ads" → `Media Buying`, `Digital Marketing`
- "e-com store manager / Shopify" → `Ecommerce`, `Admin Support`
- "bookkeeper / Xero / QuickBooks" → `Bookkeeping`
- "SMM / content" → `Social Media Manager`, `Content Writing`, `Graphics Design`

### Tools (structured)
`[vapage] Tools` is a `multi_select`. Match JD-named software to these options exactly.
Full option list (use exact spelling/casing when filtering):

Adobe Acrobat, Meta Business Suite, iMovie, Sony Vegas, Later, Beaver Builder, WP Bakery,
Elementor, Aweber, GetResponse, VS Code, Dreamweaver, Drip, Help Scout, GSuite, Hootsuite,
XPM, Buffer, Asana, Dropbox, Grammarly, Salesforce, Freshdesk, Zendesk, Klaviyo, Skype, Slack,
Jaspe.ai, Gemini AI, ChatGPT, Apollo.io, TikTok, eBay, Amazon, Shopify, Woocommerce, Wordpress,
Wix, Webflow, MYOB, Figma, ActiveCampaigns, Mailchimp, Brevo, Youtube, JustCall,
Make.com/Integromat, Zapier, Wave (accounting app), Zoho CRM, Zoho Books, Zoho Mail, Quickbooks,
Xero, Twilio, Custom Emails, Gmail, MS Outlook, Fathom.video, Loom, Zoom, Calendly,
Google Calendar, Google Slides, Google Sheets, Google Docs, Google Drive, Microsoft 365,
Linkedin Sales Navigator, Linkedin, Twitter/X, Instagram, Facebook, ManyChat, Tradify,
Suite Dash (CRM), Monday.com, Airtable, Notion, Basecamp, ClickUp, Trello, Canva,
Adobe Illustrator, Adobe Photoshop, Adobe Premiere, Filmora, Capcut, Hubspot, Data Entry,
GoFundme, Kajabi, InfusionSoft, AnyDesk, TeamViewer, Adobe Express, DocuSign, DocHub, LastPass,
Citrix, GoHighLevel, ClickFunnels, SignNow, Survey Monkey, Acuity, Circle, MSTeam, Dialpad,
Google Analytics, Eventbrite, Adobe Spark, Google Ads, PipeDrive, RingCentral, Avaya, Stripe,
Omnisend, Beehiiv, Whatsapp, Adobe Sign, SAP, Telegram, Google Meet, Shopee, Etsy,
Constant Contact, Taleo, Bullhorn, Indeed, Jobstreet, Adobe XD, Adobe Indesign, Talkwalker,
Campaign Builder, Ads Manager, Final cut Pro, Peachtree, Cin7, Miro, Discord, ConvertKit,
Zipify, Gempages, Funnelish, Adobe Creative, Adobe Audition, Pinterest, Adobe Lightroom, Zillow,
Walmart, Appfolio, Maximizer, Havealook, Gorgias, Adobe AfterEffects, KVCore, KW Command

### Free-text skill / tool / experience fields (search these too — never rely on tags alone)
- `Skills (Other Skill/Proficiencies List)` — free-form skills not in the tag list
- `Tools (Other Tools & Software)` — free-form tools not in the tag list
- `AI Tools` — AI tooling
- `Work Experience` — prior roles/industries
- `VA  Overview` — self-summary (note the double space in the name)
- `[vapage] Description` — profile blurb
- `[v2] Years of VA Experience`, `[v2] Course/Degree`, `[v2] College/University Attended`,
  `[v2] Educational Attainment`, `Education (Required if Graduated or Undergraduate)`

### Resume / attachments (open to verify claims)
- `CV / Resume` — `file` (the actual resume)
- `Cover Letter` — `file`
- `Profile Slides`, `OA VA Profile Folder`, `Samples / Portfolio (...)` — links/text
- `[vapage] Intro Video`, `Intro Video (...)` — video links

### Availability / filtering
- `[vapage] Availability` — `multi_select`: `Part-time`, `Full-time`
- `[vapage] Work Schedule` — `multi_select` timezones: `NY - United States`, `London - United Kingdom`,
  `Manila - Philippines`, `LA - United States`, `Sydney - Australia`
- `[vapage] Works on weekend` / `Weekend Work`
- `Time of day availability`, `Minimum expected salary`, `Offered Rate`
- `VA Type` — `select`: `OA VA`, `Candidate`
- `[vapage] Qualified VA` — `select`: `Yes`, `No`

### Status (use to include/exclude)
- `Hired Status` — `select`: `In Pool`, `Hired 2 Hrs`, `Hired 4+ HRS`, `Hired 8+ HRS`,
  `Benched`, `DO not Contact`, `Complete`
- `Status` — `status` (workflow stage)
- `Priority` — `select`: `Low`, `Medium`, `High`
- `Assigned Recruiter` — `person`; `Recruiter Email` — `select`

### Identity / contact (for the shortlist output)
- `Name` (title), `First Name`, `VA Name`, `Email`, `Personal Phone`, `Address`, `[v2] Province`

## Querying recipes

### A. SQL over the data source (`notion-query-data-sources`, mode `sql`)
Table name = the collection URL in double quotes. `multi_select` values are stored as text —
use `LIKE '%Value%'`. Always return identity + the fields you'll rank on.

Broad first pass (skillset OR tools OR free-text), excluding do-not-contact:
```sql
SELECT "Name", "Email", "Personal Phone", "Skillset - FEATURED", "Skillsets",
       "[vapage] Tools", "Tools (Other Tools & Software)", "AI Tools",
       "Skills (Other Skill/Proficiencies List)", "Work Experience", "VA  Overview",
       "[vapage] Availability", "Hired Status", "Priority", "Assigned Recruiter"
FROM "collection://b4aa9d4c-01a3-4ce2-bda9-5b0aaf8434af"
WHERE "Hired Status" IS NOT 'DO not Contact'
  AND (
        "Skillsets" LIKE '%Appointment Setting%'
     OR "Skillset - FEATURED" LIKE '%Appointment Setting%'
     OR "[vapage] Tools" LIKE '%Apollo.io%'
     OR "Tools (Other Tools & Software)" LIKE '%Apollo%'
     OR "Skills (Other Skill/Proficiencies List)" LIKE '%cold call%'
     OR "Work Experience" LIKE '%appointment%'
  )
LIMIT 100
```
- Widen with more OR clauses (synonyms) to maximise recall, then rank in a second pass.
- To favour available candidates: add `AND "[vapage] Availability" LIKE '%Full-time%'`.
- Parameterise with `?` + `params` when a value contains quotes.
- Checkbox columns use `'__YES__'` / `'__NO__'` (none critical here, but noted).

### B. Semantic search over resumes / free text (`notion-search`)
Best for concepts phrased differently than the tag vocabulary (e.g. "real estate cold calling",
"managed a Shopify store's abandoned-cart flows"). Pass the data source URL so it searches inside
the DB, then `notion-fetch` each hit's page id to read the full record.
```
notion-search: { query: "<key phrases from the JD>",
                 data_source_url: "collection://b4aa9d4c-01a3-4ce2-bda9-5b0aaf8434af" }
```
Run several targeted searches (one concept each) rather than one broad query.

### C. Reading a candidate's resume
`notion-fetch` the candidate page id to see property values and the `CV / Resume` file link.
If the resume is an attachment, `notion-download-attachment` to read its contents before
confirming any skill/tool as verified.

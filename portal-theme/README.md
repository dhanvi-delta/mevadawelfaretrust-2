# Member portal theme

Makes the CRM / online-payment portal (`https://crm.mevadawelfaretrust.com/`) look like the main
website, so members no longer feel they have landed on a different site when they press **Pay Online**.

The portal is a separate application and its code is not in this repository. This folder is a
ready-made kit for whoever maintains it: one stylesheet, a header, a footer and a sample page.
It is not part of the Next.js build.

| File | What it is |
| --- | --- |
| `mwt-portal.css` | The theme: the website's colours, fonts, buttons, form fields, tables, cards, header and footer |
| `header.html` | Top bar + header: Trust logo and name, the website menu, "Secure portal" badge, **Main website** button |
| `footer.html` | Footer: Trust name and registration, member-help links, office address, Delta Infosoft credit |
| `preview.html` | A sample "Pay contribution" page built with the kit (example data). Open it in a browser to see the result |
| `pay-online.html`, `pay-flow.css`, `pay-flow.js` | **The new payment screens**: the whole online payment in five easy steps, Gujarati first. See [Payment flow screens](#payment-flow-screens) |
| `assets/` | Trust logo and Delta Infosoft logo |

## Install in the portal

1. **Copy this folder** into the portal's web root as `/mwt-theme/`, so that
   `/mwt-theme/mwt-portal.css` and `/mwt-theme/assets/logo.png` open in the browser.
   (Another folder works too: then change the `/mwt-theme/assets/` paths in `header.html` and `footer.html`.)

2. **Add the fonts and the stylesheet** to the `<head>` of the master page / layout, *after* the portal's own CSS:

   ```html
   <link rel="preconnect" href="https://fonts.googleapis.com">
   <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
   <link rel="stylesheet" href="/mwt-theme/mwt-portal.css">
   ```

3. **Wrap the page**: add `class="mwt-portal"` to `<body>`, paste `header.html` right after `<body>`,
   put the page content inside `<main class="mwt-content">`, and paste `footer.html` before `</body>`.
   Remove the portal's old logo, header and footer.

   ASP.NET Web Forms (`Site.Master`):

   ```aspx
   <body class="mwt-portal">
       <!-- contents of header.html -->
       <form id="form1" runat="server">
           <main class="mwt-content">
               <div class="mwt-container">
                   <asp:ContentPlaceHolder ID="MainContent" runat="server" />
               </div>
           </main>
       </form>
       <!-- contents of footer.html -->
   </body>
   ```

   ASP.NET MVC (`_Layout.cshtml`): the same, with `@RenderBody()` in place of the placeholder.

4. **Payment pages**: copy the navy title band (`<section class="mwt-hero">`) and the step tracker from
   `preview.html`. Mark finished steps `class="is-done"` and the current one `class="is-active"`.
   The five steps are the same ones the main website's homepage explains:
   Find record → Update details → Check amount → Pay online → Digital receipt.

Nothing changes until `class="mwt-portal"` is on `<body>`, so the kit can be added one page at a time.

## What changes on its own

Inside `<main class="mwt-content">` the theme restyles, without any new classes:

- text boxes, drop-downs and text areas (also ASP.NET `TextBox` / `DropDownList` and Bootstrap `.form-control`)
- `input type="submit"` / `"button"` (ASP.NET `Button`) and Bootstrap `.btn`, `.btn-primary`, `.btn-success`, `.btn-secondary`
- tables (ASP.NET `GridView`, Bootstrap `.table`)
- Bootstrap `.card`, `.panel`, `.alert-danger`
- links and headings

These general rules are kept at low priority (`:where()`), so the portal's own specific styles and the
`mwt-*` classes below still win.

## Classes for new markup

| Class | Use |
| --- | --- |
| `mwt-container` | Centred page width, same as the website |
| `mwt-card`, `mwt-card__title`, `mwt-card__icon` | White rounded card with a title and round icon |
| `mwt-btn` | Teal pill button |
| `mwt-btn mwt-btn--gold` | Gold button: use it for the main **Pay** action only |
| `mwt-btn--outline`, `mwt-btn--block`, `mwt-btn--lg` | Outlined, full-width, large |
| `mwt-summary` (a `<dl>`), `mwt-summary__total` | Label / value rows for member and payment summaries; highlighted total row |
| `mwt-note`, `mwt-note--success`, `mwt-note--error` | Messages |
| `mwt-badge` | Small green status pill, e.g. "Active" |
| `mwt-layout`, `mwt-stack` | Main column + help sidebar; vertical spacing between cards |
| `mwt-hero`, `mwt-breadcrumb`, `mwt-eyebrow`, `mwt-hero__gu`, `mwt-steps` | Navy title band with breadcrumb and step tracker |
| `mwt-no-print` | Hide when printing (header, footer and top bar are hidden automatically, so receipts print clean) |

Mark Gujarati text with `lang="gu"` so it gets the Gujarati font and line height.

## Before going live

- Try every page on a phone (360 px wide) and on a computer: search, update details, pay, receipt, print.
- On the payment screens, try a real payment of a small amount from start to receipt, and a cancelled
  payment, before telling members about the new page.
- The bank / payment gateway's own checkout page cannot be restyled from here. In the gateway's merchant
  dashboard, set the Trust logo and the colour `#07596a` so that step looks familiar too.
- The main website's **Pay Online** links already open the portal in the same tab (`isPaymentPortal` in
  `src/lib/utils.ts`), so install this theme before that website version goes live: the portal's
  **Main website** button is how members get back.

## Payment flow screens

`pay-online.html` is a redesign of the portal's payment page. It follows the same five steps the main
website's homepage animates, one step per screen, so a member always sees one thing to do and one big
button to press:

| Step | Screen | What the member does |
| --- | --- | --- |
| 1 | સભાસદ શોધો · Find record | Types a member number (Gujarati digits work) or a name, then taps **આ હું છું · This is me** on their record |
| 2 | વિગત તપાસો · Check details | Sees address, mobile and e-mail; taps **સુધારો · Edit** only on what is wrong; one button saves and continues |
| 3 | રકમ જુઓ · Amount due | Sees the amount in large figures, with the notice, number group, late fee and total |
| 4 | ઓનલાઇન ભરો · Pay online | Chooses UPI, card or net banking; one gold button showing the amount |
| 5 | રસીદ મેળવો · Get receipt | Sees "payment successful" and the digital receipt, with **Print / save as PDF** |

Made for older members and first-time users:

- Gujarati first everywhere, with English underneath.
- Large text and buttons, and **A / A+ / A++** text-size buttons (remembered on that phone or computer).
- A step tracker at the top (on phones: the dots plus "પગલું ૨ / ૫" and the step's name), and a
  "what to do" line on every screen. Step 1 also lists what the member needs: member number or name,
  UPI / card / net banking, about 3 minutes.
- On phones the main button stays at the bottom of the screen while the step is in view, and **પાછળ · Back**
  sits at the top of the step, so the member never has to hunt for the next button.
- A side column on wide screens: **તમારી ચુકવણી · Your payment** (member, notice, method, total, "not paid
  yet" / "paid"), filling in as the member goes, then tips for the step, office phone numbers and collection centres.
- A safety strip under every step: secure connection, "you pay on the bank's own page", registered Trust,
  and the warning that the Trust never asks for OTP, UPI PIN or password. **CRM:** add the payment
  gateway's own "Secured by" logo there as a fourth item (see the comment in the HTML).
- The receipt shows the amount and a **PAID** stamp at the top. Where the phone can share, a
  **રસીદ મોકલો (WhatsApp)** button sends the receipt details to WhatsApp, SMS or e-mail.
- Clear messages in Gujarati and English: empty search, member not found, a wrong mobile number.
- The browser's Back button goes back one step. After paying, it cannot go back to the payment screen, so
  nobody pays twice by mistake.
- Works with keyboard and screen readers; plays no motion when the phone asks for reduced motion.
- Printing shows only the receipt.

### Practice page on the website

The website serves a **practice copy** at `https://mevadawelfaretrust.com/pay-online-practice`, so members
can try the five steps before paying for real. `scripts/practice-page.mjs` makes it from this folder into
`public/pay-online-practice/` (committed; `npm run dev` remakes it, so commit the copy after changing these files).
The copy adds `pf-practice` to `<body>`, which:

- shows the parts marked `data-practice="show"`: a "practice only, no real payment" banner with a
  **Pay for real** button, practice labels on the title, step 1, the Pay button and the processing box;
- hides the parts marked `data-practice="hide"`: the sample strip, "payment successful" and the receipt.
  Step 5 says "practice complete" and offers **હવે સાચો ફાળો ભરો · Now pay for real** (the real portal)
  and **ફરી પ્રેક્ટિસ કરો · Practise again**.

It is marked `noindex`, so search engines do not list it. In the real CRM, delete every
`data-practice="show"` element and the `pf-practice` rules; they are only for the website's copy.

**Try it:** open `pay-online.html` in a browser (double-click it). It runs on sample data and no money
moves: try member number 425, 1876 or 7160, or the name સભાસદ.

### Connecting it to the CRM

The screens do not talk to a server directly. Every request goes through one object, `crm`, at the top of
`pay-flow.js`. Today each function returns sample data after a short pause. Replace the body of each
function marked `CRM:` with a call to the portal's own code (a Web API, an `.ashx` handler or a page
method). The rest of the file, the HTML and the CSS do not need to change.

| Function | Called when | Must return (a Promise of) |
| --- | --- | --- |
| `searchMembers(query)` | Step 1, on Search | A list of `{ memberNo, name, village, address, mobile, email }`. `query` arrives with Gujarati digits already changed to 0–9 |
| `listVillages()` | Page load | A list of `{ village, villageEn }` |
| `searchByVillage(village)` | Step 1, on Search by village | A list of `{ memberNo, name, village }` only: the page is open without a login, so no addresses or mobiles. Picking a name then calls `searchMembers(memberNo)` |
| `saveDetails(member, details)` | Step 2, when the member edited something | The updated member. `details` is `{ address, mobile, email }`; the mobile is already checked to be 10 digits |
| `getAmountDue(memberNo)` | Step 3 | `{ amount, lateFee, total, notice: { period, periodGu, deceasedCount, url }, slab: { from, to } }` |
| `startPayment({ memberNo, amount, method })` | Step 4, on Pay | Usually: create the gateway order and send the browser to the bank's page (see below) |
| `getReceipt(receiptNo)` | Page load with `?receipt=` in the address | `{ receipt, member, due }`, where `receipt` is `{ receiptNo, paidAt, method, txnId, amount }` |

**Payment gateway.** A real gateway takes the member to the bank's page and back. Set the gateway's return
URL to `pay-online.html?receipt=<receipt number>#step-5` (or the portal's equivalent page). On load the
script calls `crm.getReceipt()` and opens the receipt screen. Before showing it, the server must confirm
the payment with the gateway (signature or status check); never trust the return URL alone. If the payment
failed, return to `#step-4` instead: the screen keeps the member's choice and shows a message.

`method` is `upi`, `card` or `netbanking`. Change the three choices in step 4 to match what the Trust's
gateway offers.

**Server checks.** The browser checks are only there to help the member. The server must still check
everything again: the member number, the amount (recalculate it, never take it from the browser), the
mobile number and the e-mail.

### Putting it in the portal

1. Copy `pay-online.html`, `pay-flow.css`, `pay-flow.js` next to `mwt-portal.css` (for example `/mwt-theme/`).
2. Move the content of `<main>` into the portal's payment page (or use the whole file as that page), and
   load `pay-flow.css` after `mwt-portal.css` and `pay-flow.js` at the end of the page.
3. ASP.NET Web Forms: forms cannot sit inside `<form runat="server">`, so there change the search box's
   `<form class="pf-search" data-form="search">` into a `<div>` with the same class and attribute. The script
   handles both. Every other button is `type="button"`, so nothing posts the page back.
4. Delete the yellow "sample page" strip at the top (`pf-demo-strip`) and the sample data in `pay-flow.js`.
5. Update the office phone numbers in the help column if they change.

## Keeping it in step with the website

The colours at the top of `mwt-portal.css` are copied from `src/app/globals.css`. If the website's colours
or logo change, update them here as well.

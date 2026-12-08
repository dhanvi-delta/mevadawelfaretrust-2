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
- The bank / payment gateway's own checkout page cannot be restyled from here. In the gateway's merchant
  dashboard, set the Trust logo and the colour `#07596a` so that step looks familiar too.
- The main website's **Pay Online** links already open the portal in the same tab (`isPaymentPortal` in
  `src/lib/utils.ts`), so install this theme before that website version goes live: the portal's
  **Main website** button is how members get back.

## Keeping it in step with the website

The colours at the top of `mwt-portal.css` are copied from `src/app/globals.css`. If the website's colours
or logo change, update them here as well.

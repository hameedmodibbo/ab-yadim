# AB Yadim Agro Chemical Services Ltd. - Website

Static catalogue and WhatsApp enquiry website. HTML5, CSS3 and vanilla JavaScript only. No build step, no backend.

## Run locally
Open `index.html` in a browser, or serve the folder (`python3 -m http.server`). Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Update products (most common task)
Edit **`js/products.js`** only. Products are in the `products` array; categories are in `CATEGORIES`.
- `price`: leave `null` to show "Contact us for price". Set a number (e.g. `12500`) only when the price is verified.
- `isPlaceholder`: `true` shows a "Sample listing" badge. Set to `false` for real products.
- `image`: path to the photo, e.g. `assets/images/my-product.jpg`. Use `width`/`height` close to 600x450.
- `featured: true` shows the product on the homepage.
- Current products are SAMPLE listings with generic names. No brands, sizes or prices have been invented.

## Business details
Phone, WhatsApp number, location and SMEDAN ID are in `js/whatsapp.js` (for enquiry links) and in the HTML pages (visible text). Change them in both places if they ever change.

## Still needed from the client
- Real product list, prices, brands, sizes and product photos
- Logo (a temporary text logo is used)
- Confirmed business hours (currently shown as "not confirmed")
- Real domain: replace `https://www.example.com/` in the `<link rel="canonical">` and `og:url` tags, and add an `og:image`
- Photos of the shop, if wanted

## Notes
- Header and footer are repeated in each HTML page (no JavaScript needed to show navigation). Edit all five pages when changing the menu.
- Images in `assets/images` are local SVG illustrations, not photographs of the business. Replace them with real photos when supplied.
- Google Maps link searches "Yola Main Market, Yola, Adamawa, Nigeria". No street address or coordinates were invented.
- Placeholder catalogue and homepage images use Unsplash image URLs. Replace them with verified business or product photos before launch.

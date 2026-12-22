# Agent instructions - AB Yadim website

Static site: HTML5, CSS3, vanilla JS. Do not add frameworks, a build step, a backend, a cart, checkout, auth or a database.

Rules
1. Never invent business information: prices, brands, sizes, history, certifications, testimonials, hours, street address or coordinates.
2. Products live only in `js/products.js`. Do not duplicate product data in HTML.
3. Placeholder products keep `isPlaceholder: true` and the "Sample listing" badge. Missing price = "Contact us for price".
4. The SMEDAN ID `SUID-3947-4406-5274-6274` must be labelled "SMEDAN ID", never as a CAC number.
5. Business hours stay unconfirmed until the client confirms them.
6. Brand colours: primary green #16803C, dark green #14532D, white; see CSS variables in `css/style.css`.
7. Keep it mobile-first, accessible (focus states, labels, contrast) and lightweight.
8. Test before claiming something works.

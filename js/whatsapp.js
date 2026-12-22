/* Business details and WhatsApp helpers. Shared by every page. */
const BUSINESS = {
  name: "AB Yadim Agro Chemical Services Ltd.",
  phoneDisplay: "0812 333 9668",
  phoneTel: "+2348123339668",
  whatsappNumber: "2348123339668",
  whatsappDisplay: "+234 812 333 9668",
  location: "Yola Main Market, Yola, Adamawa State, Nigeria",
  postalCode: "640001",
  smedanId: "SUID-3947-4406-5274-6274",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Yola Main Market, Yola, Adamawa, Nigeria")
};

/* Build a wa.me link, optionally with a prefilled message. */
function whatsappUrl(message) {
  const base = "https://wa.me/" + BUSINESS.whatsappNumber;
  return message ? base + "?text=" + encodeURIComponent(message) : base;
}

/* Format a verified price, or return null when no price is set. */
function formatPrice(price) {
  if (typeof price !== "number" || !isFinite(price)) return null;
  return "\u20A6" + price.toLocaleString("en-NG");
}

/* Product-specific enquiry link. Only mentions a price when one is set. */
function productEnquiryUrl(product) {
  let message = "Hello AB Yadim, I am interested in purchasing " + product.name +
    " listed on your website. Please provide more information about its availability and price.";
  const price = formatPrice(product.price);
  if (price) {
    message = "Hello AB Yadim, I am interested in purchasing " + product.name +
      " listed on your website at " + price +
      ". Please confirm its availability and current price.";
  }
  return whatsappUrl(message);
}

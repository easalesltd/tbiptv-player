/* Country-aware Amazon Appstore link for TBIPTV Xstream (ASIN B0HPZJ7YWL).
   Amazon does not switch a product URL to the shopper's store. The same ASIN
   is on each Appstore marketplace, and the host has to match the marketplace
   Amazon documents for that country. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TbiptvAmazon = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var UK = "amazon.co.uk";
  var US = "amazon.com";
  var DE = "amazon.de";
  var FR = "amazon.fr";
  var IT = "amazon.it";
  var ES = "amazon.es";
  var ASIN = "B0HPZJ7YWL";
  var COUNTRY_HOST = {
    GB: UK, UK: UK, GI: UK, GG: UK, IM: UK, JE: UK,
    DE: DE, AT: DE, LI: DE, NL: DE, FI: DE, IE: DE,
    FR: FR, MC: FR, BE: FR,
    IT: IT, VA: IT, SM: IT,
    ES: ES, AD: ES, PT: ES,
    CA: "amazon.ca",
    MX: "amazon.com.mx",
    BR: "amazon.com.br",
    JP: "amazon.co.jp",
    IN: "amazon.in",
    AU: "amazon.com.au",
    NZ: "amazon.com.au",
    CX: "amazon.com.au",
    CC: "amazon.com.au",
    NF: "amazon.com.au",
    CK: "amazon.com.au",
    NU: "amazon.com.au",
    TK: "amazon.com.au",
    HM: "amazon.com.au"
  };
  var UNKNOWN = { "": true, XX: true, T1: true, A1: true, A2: true, O1: true };

  function language(acceptLanguage) {
    if (!acceptLanguage) return "";
    var tag = String(acceptLanguage).split(",")[0].split(";")[0].trim().toLowerCase();
    return tag.split("-")[0] || "";
  }

  function hostFor(country, acceptLanguage) {
    var code = String(country || "").trim().toUpperCase();
    if (UNKNOWN[code]) return UK;
    if (code === "CH") {
      var swiss = language(acceptLanguage);
      if (swiss === "fr") return FR;
      if (swiss === "it") return IT;
      return DE;
    }
    if (code === "LU") return language(acceptLanguage) === "fr" ? FR : DE;
    return COUNTRY_HOST[code] || US;
  }

  function productUrl(host) {
    return "https://www." + host + "/gp/product/" + ASIN + "/ref=mas_ty";
  }

  function urlFor(country, acceptLanguage) {
    return productUrl(hostFor(country, acceptLanguage));
  }

  return {
    asin: ASIN,
    ukUrl: productUrl(UK),
    hostFor: hostFor,
    productUrl: productUrl,
    urlFor: urlFor
  };
});

const assert = require("assert");
const amazon = require("./amazon.js");

const uk = "https://www.amazon.co.uk/gp/product/B0HPZJ7YWL/ref=mas_ty";

assert.strictEqual(amazon.urlFor(""), uk);
assert.strictEqual(amazon.urlFor(null), uk);
assert.strictEqual(amazon.urlFor("XX"), uk);
assert.strictEqual(amazon.urlFor("GB"), uk);
assert.strictEqual(amazon.urlFor("uk"), uk);
assert.ok(amazon.urlFor("DE").startsWith("https://www.amazon.de/"));
assert.ok(amazon.urlFor("IE").includes("amazon.de"));
assert.ok(amazon.urlFor("NL").includes("amazon.de"));
assert.ok(amazon.urlFor("FR").includes("amazon.fr"));
assert.ok(amazon.urlFor("BE").includes("amazon.fr"));
assert.ok(amazon.urlFor("IT").includes("amazon.it"));
assert.ok(amazon.urlFor("ES").includes("amazon.es"));
assert.ok(amazon.urlFor("PT").includes("amazon.es"));
assert.ok(amazon.urlFor("CA").includes("amazon.ca"));
assert.ok(amazon.urlFor("MX").includes("amazon.com.mx"));
assert.ok(amazon.urlFor("BR").includes("amazon.com.br"));
assert.ok(amazon.urlFor("JP").includes("amazon.co.jp"));
assert.ok(amazon.urlFor("IN").includes("amazon.in"));
assert.ok(amazon.urlFor("AU").includes("amazon.com.au"));
assert.ok(amazon.urlFor("NZ").includes("amazon.com.au"));
assert.ok(amazon.urlFor("US").includes("www.amazon.com/"));
assert.ok(amazon.urlFor("PL").includes("www.amazon.com/"));
assert.ok(amazon.urlFor("CH", "fr-CH").includes("amazon.fr"));
assert.ok(amazon.urlFor("CH", "it-CH").includes("amazon.it"));
assert.ok(amazon.urlFor("CH", "de-CH").includes("amazon.de"));
assert.ok(amazon.urlFor("LU", "fr").includes("amazon.fr"));
assert.ok(amazon.urlFor("LU", "de").includes("amazon.de"));
assert.ok(amazon.urlFor("DE", "fr-FR").includes("amazon.de"));

console.log("amazon country links ok");

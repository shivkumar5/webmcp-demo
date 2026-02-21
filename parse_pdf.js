const fs = require("fs");
const pdf = require("pdf-parse");
let dataBuffer = fs.readFileSync("WebMCP Early Preview.pdf");
pdf(dataBuffer).then(function(data) {
  fs.writeFileSync("preview-text.txt", data.text);
  console.log("Parsed PDF");
}).catch(e => console.error(e));

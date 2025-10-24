const express = require("express");
// const bodyParser = require("body-parser"); /* deprecated */
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081",
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(express.json()); /* bodyParser.json() is deprecated */

// parse requests of content-type - application/x-www-form-urlencoded
app.use(
  express.urlencoded({ extended: true })
); /* bodyParser.urlencoded() is deprecated */

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome" });
});

/* const request = require("request");

const options = {
  method: "POST",
  url: "https://api.dojo.tech/payment-intents",
  headers: {
    "Content-Type": "application/json",
    Authorization:
      "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA", // Replace with your private sandbox key if needed
    Version: "2024-09-30",
  },
  body: JSON.stringify({
    amount: {
      value: 1000,
      currencyCode: "GBP",
    },
    reference: "Order-0001",
    paymentMethods: ["Card", "Wallet"],
  }),
};

request(options, function (error, response, body) {
  if (error) throw new Error(error);

  console.log(body);
}); */

require("./app/routes/dojo.routes.js")(app);
require("./app/routes/dojo.manage_payment_routes.js")(app);

// set port, listen for requests
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});

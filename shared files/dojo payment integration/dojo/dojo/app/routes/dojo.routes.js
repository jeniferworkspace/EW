module.exports = (app) => {
  const dojo = require("../controllers/dojo.controller.js");

  var router = require("express").Router();

  // Create a new Tutorial
  router.post("/create-intents", dojo.payment_intents);
  router.post("/createTerminalSession", dojo.createTerminalSession);
  router.get("/getTerminals", dojo.getTerminals);
  router.put("/SignatureVerification", dojo.SignatureVerification);
  router.put("/CancelSession", dojo.CancelSession);

  app.use("/api/dojo", router);
};

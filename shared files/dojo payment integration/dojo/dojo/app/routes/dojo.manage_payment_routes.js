module.exports = (app) => {
  const dojoManagePayments = require("../controllers/dojo.manage_payments_controller");

  var router = require("express").Router();

  // Create a new Tutorial
  router.post("/capture_payment", dojoManagePayments.capture_payment);
  // router.post("/createTerminalSession", dojo.createTerminalSession);
  // router.get("/getTerminals", dojo.getTerminals);
  // router.put("/SignatureVerification", dojo.SignatureVerification);
  // router.put("/CancelSession", dojo.CancelSession);

  app.use("/api/dojo", router);
};

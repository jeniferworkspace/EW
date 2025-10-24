const request = require("request");
exports.payment_intents = (req, res) => {
  const options = {
    method: "POST",
    url: "https://api.dojo.tech/payment-intents",
    headers: {
      "Content-Type": "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA", // Replace with your private sandbox key if needed
      Version: "2024-09-30",
    },
    body: JSON.stringify(req.body),
  };

  request(options, function (error, response, body) {
    if (error) throw new Error(error);

    res.send(body);
  });
};
exports.createTerminalSession = (req, res) => {
  const options = {
    method: "POST",
    url: "https://api.dojo.tech/terminal-sessions",
    headers: {
      version: "2024-09-30",
      "software-house-id": "SH660H38",
      "reseller-id": "SH660H38",
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA",
    },
    body: JSON.stringify(req.body),
  };

  request(options, function (error, response, body) {
    if (error) throw new Error(error);

    res.send(body);
  });
};
exports.getTerminals = (req, res) => {
  const options = {
    method: "GET",
    url: "https://api.dojo.tech/terminals?statuses=Available",
    headers: {
      version: "2024-09-30",
      "software-house-id": "SH660H38",
      "reseller-id": "SH660H38",
      Accept: "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA",
    },
  };
  request(options, function (error, response, body) {
    if (error) throw new Error(error);
    res.send(body);
  });
};
exports.SignatureVerification = (req, res) => {
  let terminalSession = req.body.terminalId;
  const options = {
    method: "PUT",
    url: `https://api.dojo.tech/terminal-sessions/${terminalSession}/signature`,
    headers: {
      version: "2024-09-30",
      "software-house-id": "SH660H38",
      "reseller-id": "SH660H38",
      Accept: "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA",
    },
    body: JSON.stringify({
      accepted: true,
    }),
  };

  request(options, function (error, response, body) {
    if (error) throw new Error(error);

    res.send(body);
  });
};
exports.CancelSession = (req, res) => {
  let terminalSession = req.body.terminalId;
  const options = {
    method: "PUT",
    url: `https://api.dojo.tech/terminal-sessions/${terminalSession}/cancel`,
    headers: {
      version: "2024-09-30",
      "software-house-id": "SH660H38",
      "reseller-id": "SH660H38",
      Accept: "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA",
    },
  };

  request(options, function (error, response, body) {
    if (error) throw new Error(error);

    res.send(body);
  });
};

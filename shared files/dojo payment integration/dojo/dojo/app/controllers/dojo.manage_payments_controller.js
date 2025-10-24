const request = require("request");
exports.capture_payment = (req, res) => {
  const request = require("request");

  const options1 = {
    method: "POST",
    url: "https://api.dojo.tech/payment-intents/pi_sandbox_B2_AcPAi2keAE3LZv4rUUQ/captures",
    headers: {
      version: "2024-09-30",
      "Content-Type": "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA", // Replace with your API key
    },
    json: true,
    body: {
      request: {
        amount: {
          value: 100, // Correct value, as a number
          currencyCode: "GBP", // Specify the currency code
        },
        tipsAmount: {
          value: 100, // Correct value for tips
          currencyCode: "GBP", // Specify the currency code for tips
        },
      },
    },
    json: true,
  };

  request(options1, function (error, response, body) {
    if (error) throw new Error(error);

    console.log(body);
  });
  const options = {
    method: "GET",
    url: "https://api.dojo.tech/payment-intents/pi_sandbox_B2_AcPAi2keAE3LZv4rUUQ", // Replace with your paymentIntentId
    headers: {
      version: "2024-09-30",
      "Content-Type": "application/json",
      Authorization:
        "Basic sk_sandbox_PnApegNsAL54oXLBIXcfBC1lIVALaLa4T9s3pb_mh4SebNAXH915aPJpu7Q2yJl26qi8BnWEcGyZJQpk1Ux3BA", // Replace with your API key
    },
  };

  request(options, function (error, response, body) {
    if (error) throw new Error(error);

    console.log(body); // Check the payment intent status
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

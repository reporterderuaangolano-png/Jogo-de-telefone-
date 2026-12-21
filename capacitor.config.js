const c = require("./app.config.json");
module.exports = {
  appId: c.appId,
  appName: c.appName,
  webDir: "www",
  server: { androidScheme: "https" },
  ios: { contentInset: "never" }
};

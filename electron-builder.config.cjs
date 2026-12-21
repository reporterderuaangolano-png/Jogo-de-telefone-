const c = require("./app.config.json");
const metadata = {};
if (c.authorName) metadata.author = c.authorEmail ? { name: c.authorName, email: c.authorEmail } : c.authorName;
if (c.homepage) metadata.homepage = c.homepage;
module.exports = {
  appId: c.appId,
  productName: c.productName,
  ...(c.authorName ? { copyright: "Copyright © " + new Date().getFullYear() + " " + c.authorName } : {}),
  extraMetadata: metadata,
  directories: { output: "dist", buildResources: "build" },
  files: ["electron/**", "www/**", "package.json", "app.config.json"],
  win: {
    icon: "build/icon.png",
    target: [{ target: "nsis", arch: ["x64"] }, { target: "portable", arch: ["x64"] }]
  },
  nsis: { oneClick: false, allowToChangeInstallationDirectory: true, artifactName: "${name}-${version}-win-${arch}-setup.${ext}" },
  portable: { artifactName: "${name}-${version}-win-${arch}-portable.${ext}" },
  mac: {
    icon: "build/icon.png",
    category: "public.app-category.trivia-games",
    hardenedRuntime: true,
    notarize: Boolean(process.env.APPLE_TEAM_ID),
    target: [{ target: "dmg", arch: ["x64", "arm64"] }, { target: "zip", arch: ["x64", "arm64"] }],
    artifactName: "${name}-${version}-mac-${arch}.${ext}"
  },
  linux: {
    icon: "build/icon.png",
    category: "Game",
    target: ["AppImage", "deb"],
    ...(c.authorName && c.authorEmail ? { maintainer: c.authorName + " <" + c.authorEmail + ">" } : {}),
    artifactName: "${name}-${version}-linux-${arch}.${ext}"
  }
};

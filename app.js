"use strict";
const releases = "https://github.com/Serzh-Shpalyutin/KeySail/releases/latest";
const releaseAPI = "https://api.github.com/repos/Serzh-Shpalyutin/KeySail/releases/latest";
const assetBase = "https://github.com/Serzh-Shpalyutin/KeySail/releases/download/";
function trustworthyAsset(asset, tag, extension) {
  if (!asset || typeof asset.name !== "string" || typeof asset.browser_download_url !== "string") return false;
  const version = tag.replace(/^v/, "");
  const exactNames = ["KeySail-" + version + "-arm64-unnotarized" + extension, "KeySail-" + version + "-arm64" + extension];
  return exactNames.includes(asset.name) && asset.browser_download_url === assetBase + tag + "/" + asset.name;
}
// Do not downgrade the last release explicitly published on the landing page
// if the public GitHub API returns a cached older response.
const publishedVersion = document.querySelector("[data-version]").textContent.trim();
function isOlder(candidate, current) {
  const a = candidate.slice(1).split(".").map(Number), b = current.slice(1).split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] < b[i];
  }
  return false;
}
async function loadRelease() {
  try {
    const response = await fetch(releaseAPI, { credentials: "omit", cache: "no-store", headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) return;
    const release = await response.json();
    if (release.draft || release.prerelease || typeof release.tag_name !== "string" || !/^v\d+\.\d+\.\d+$/.test(release.tag_name) || !Array.isArray(release.assets)) return;
    if (isOlder(release.tag_name, publishedVersion)) return;
    const dmg = release.assets.find(asset => trustworthyAsset(asset, release.tag_name, ".dmg"));
    if (!dmg) return;
    document.querySelectorAll("[data-download]").forEach(link => link.href = dmg.browser_download_url);
    document.querySelectorAll("[data-version]").forEach(element => element.textContent = release.tag_name);
    if (Number.isFinite(dmg.size) && dmg.size > 0) {
      document.querySelectorAll("[data-size]").forEach(element => element.textContent = (dmg.size / 1024 / 1024).toFixed(1).replace(".", ",") + " МБ · DMG");
    }
    const sha = release.assets.find(asset => trustworthyAsset(asset, release.tag_name, ".dmg.sha256"));
    document.querySelectorAll("[data-checksum]").forEach(link => link.href = sha ? sha.browser_download_url : releases);
  } catch {
    // Keep the verified release embedded in the HTML.
  }
}
const examples = {
  layout: ["Раскладка", "EN", "ghbdtn", "RU", "привет"],
  spelling: ["Опечатки", "RU", "превет", "RU", "привет"],
  capitalization: ["Капитализация", "RU", "добрый день", "RU", "Добрый день"]
};
document.querySelectorAll("[data-example]").forEach(button => {
  button.addEventListener("click", () => {
    const example = examples[button.dataset.example];
    if (!example) return;
    ["demo-mode", "demo-before-lang", "demo-before", "demo-after-lang", "demo-after"].forEach((id, i) => {
      document.getElementById(id).textContent = example[i];
    });
    document.querySelectorAll("[data-example]").forEach(other => {
      const selected = other === button;
      other.classList.toggle("selected", selected);
      other.setAttribute("aria-pressed", String(selected));
    });
  });
});
loadRelease();

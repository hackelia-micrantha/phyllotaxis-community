#!/usr/bin/env node
// Browser smoke for the published, allowlisted Pages artifact.
// This is not an accessibility certification or actual browser-zoom test.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const index = process.argv.indexOf("--site");
if (index < 0 || !process.argv[index + 1] || process.argv.length !== 4) {
  process.stderr.write("Usage: node tools/gallery-browser-smoke.mjs --site BUILT_SITE_DIRECTORY\n");
  process.exit(2);
}
const site = path.resolve(process.argv[index + 1]);
assert.ok(existsSync(path.join(site, "index.html")), "built site not found");

const PORT = 9517;
const driver = spawn(process.env.CHROMEDRIVER_BIN || "chromedriver", ["--port=" + PORT], {
  stdio: ["ignore", "pipe", "pipe"],
});
let log = "";
for (const stream of [driver.stdout, driver.stderr]) {
  stream.on("data", (data) => { log = (log + data.toString("utf8")).slice(-6000); });
}
let session;
let checks = 0;
const record = (name, condition) => {
  assert.ok(condition, name);
  checks += 1;
};
async function webdriver(method, route, body) {
  const response = await fetch("http://127.0.0.1:" + PORT + route, {
    method,
    headers: body === undefined ? {} : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  const payload = await response.json();
  if (!response.ok || payload.value?.error) {
    throw new Error(method + " " + route + ": " + JSON.stringify(payload.value).slice(0, 1000));
  }
  return payload.value;
}
async function ready() {
  for (let i = 0; i < 60; i += 1) {
    if (driver.exitCode !== null) throw new Error("chromedriver terminated: " + driver.exitCode);
    try { await webdriver("GET", "/status"); return; }
    catch { await new Promise((resolve) => setTimeout(resolve, 250)); }
  }
  throw new Error("chromedriver did not start");
}
const command = (method, endpoint, body) =>
  webdriver(method, "/session/" + session + endpoint, body);
const evalInPage = (script) => command("POST", "/execute/sync", { script, args: [] });
const cdp = (cmd, params) => command("POST", "/goog/cdp/execute", { cmd, params });
const navigate = (uri) => command("POST", "/url", { url: uri });
async function media(scheme, reduced = "no-preference", forced = "none") {
  await cdp("Emulation.setEmulatedMedia", {
    media: "screen",
    features: [
      { name: "prefers-color-scheme", value: scheme },
      { name: "prefers-reduced-motion", value: reduced },
      { name: "forced-colors", value: forced },
    ],
  });
}
const viewport = (width) => cdp("Emulation.setDeviceMetricsOverride", {
  width, height: 850, deviceScaleFactor: 1, mobile: false,
});
const pressKey = async (value) => {
  await command("POST", "/actions", { actions: [{
    type: "key", id: "keyboard-review", actions: [
      { type: "keyDown", value },
      { type: "keyUp", value },
    ],
  }] });
  await command("DELETE", "/actions");
};
function luminance(value) {
  const values = value.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  assert.ok(values && values.length === 3, "parse RGB: " + value);
  const channel = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(values[0]) + 0.7152 * channel(values[1]) + 0.0722 * channel(values[2]);
}
function ratio(first, second) {
  const a = luminance(first), b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
const indexUrl = pathToFileURL(path.join(site, "index.html")).href;
try {
  await ready();
  const response = await webdriver("POST", "/session", {
    capabilities: {
      alwaysMatch: {
        browserName: "chrome",
        pageLoadStrategy: "normal",
        "goog:chromeOptions": {
          binary: process.env.CHROMIUM_BIN || "chromium",
          args: ["--headless=new", "--disable-gpu", "--disable-dev-shm-usage", "--no-sandbox"],
        },
      },
    },
  });
  session = response.sessionId;
  assert.ok(session, "session ID returned");
  await navigate(indexUrl);

  const semantics = await evalInPage(`
    return {
      title: document.title,
      main: document.querySelectorAll("main").length,
      h1: document.querySelectorAll("h1").length,
      gallery: [...document.querySelectorAll(".example-link")].map(a => ({href: a.getAttribute("href"), text: a.textContent.trim()})),
      skip: document.querySelector("a.skip-link")?.getAttribute("href"),
      textRhythm: document.getElementById("text-rhythm-preview")?.getAttribute("href"),
      scripts: document.scripts.length
    };
  `);
  record("page title", semantics.title.includes("Phyllotaxis"));
  record("one main and one h1", semantics.main === 1 && semantics.h1 === 1);
  record("three linked examples", semantics.gallery.length === 3);
  record("references only existing example fixtures",
    semantics.gallery[0].href === "./examples/utility-reference.html" &&
    semantics.gallery[1].href === "./examples/dimensional-utility-reference.html" &&
    semantics.gallery[2].href === "./material-playground.html");
  record("semantic skip link", semantics.skip === "#content");
  record("gallery works without JavaScript", semantics.scripts === 0);
  record("TEXT-001 static review link", semantics.textRhythm === "./examples/text-rhythm-comparison.html");

  // Keyboard-generated focus is needed: focus() alone does not guarantee :focus-visible.
  await command("POST", "/actions", { actions: [{
    type: "key", id: "keyboard", actions: [
      { type: "keyDown", value: "\uE004" },
      { type: "keyUp", value: "\uE004" },
    ],
  }] });
  await command("DELETE", "/actions");
  const focus = await evalInPage(`
    const node = document.activeElement;
    return { skip: node?.classList.contains("skip-link"),
      outline: getComputedStyle(node).outlineStyle,
      width: getComputedStyle(node).outlineWidth };
  `);
  record("keyboard reaches skip link", focus.skip);
  record("keyboard focus visible", focus.outline !== "none" && focus.width !== "0px");

  const backgrounds = [];
  for (const scheme of ["light", "dark"]) {
    await media(scheme);
    for (const width of [320, 375, 1280, 1920]) {
      await viewport(width);
      const view = await evalInPage(`
        const items = [...document.querySelectorAll(".gallery > .example")];
        const first = items[0].getBoundingClientRect();
        const last = items.at(-1).getBoundingClientRect();
        const htmlColor = getComputedStyle(document.documentElement).backgroundColor;
        const bodyColor = getComputedStyle(document.body).backgroundColor;
        return {inner: innerWidth, scroll: document.documentElement.scrollWidth,
          cards: getComputedStyle(document.querySelector(".gallery")).gridTemplateColumns.split(" ").length,
          htmlColor, bodyColor, bodyWidth: document.body.getBoundingClientRect().width,
          first: {left:first.left, width:first.width}, last: {left:last.left,width:last.width} };
      `);
      record(scheme + " " + width + "px viewport applied", view.inner === width);
      record(scheme + " " + width + "px no horizontal overflow", view.scroll <= width + 1);
      record(scheme + " " + width + "px layout", width < 672 ? view.cards === 1 : view.cards === 2);
      record(scheme + " " + width + "px viewport background continuity", view.htmlColor === view.bodyColor);
      if (width === 1280 || width === 1920) {
        record(scheme + " " + width + "px intentional featured third card",
          Math.abs(view.first.left - view.last.left) < 2 && view.last.width >= 1.9 * view.first.width);
      }
      if (width === 1920) record(scheme + " wide body remains centered and constrained",
        view.bodyWidth < view.inner);
    }
    const colors = await evalInPage(`
      const base = document.querySelector(".example");
      const anchor = document.querySelector(".example-link");
      return { ink: getComputedStyle(document.body).color,
        page: getComputedStyle(document.body).backgroundColor,
        link: getComputedStyle(anchor).color,
        anchor: getComputedStyle(anchor).backgroundColor,
        base: getComputedStyle(base).backgroundColor };
    `);
    backgrounds.push(colors.page);
    record(scheme + " text contrast", ratio(colors.ink, colors.page) >= 4.5);
    record(scheme + " link background transparent", colors.anchor === "rgba(0, 0, 0, 0)");
    record(scheme + " link contrast (" + ratio(colors.link, colors.base).toFixed(2) + "; " + JSON.stringify(colors) + ")", ratio(colors.link, colors.base) >= 4.5);
  }
  record("light and dark use different backgrounds", backgrounds[0] !== backgrounds[1]);

  await media("light", "reduce");
  const reduced = await evalInPage(`
    return { transition: getComputedStyle(document.querySelector(".example-link")).transitionDuration,
      scroll: getComputedStyle(document.documentElement).scrollBehavior };
  `);
  record("reduced-motion transition disabled", reduced.transition.split(",").every(x => parseFloat(x) === 0));
  record("reduced-motion scroll not smooth", reduced.scroll === "auto");

  await media("light", "no-preference", "active");
  const forced = await evalInPage(`
    const node = document.querySelector(".example-link");
    const style = getComputedStyle(node);
    return { applied: matchMedia("(forced-colors: active)").matches, border: style.borderTopStyle };
  `);
  record("forced colors emulation active", forced.applied);
  record("forced colors preserves control border", forced.border !== "none");

  await media("light");
  await viewport(1280);
  for (const [idx, suffix] of ["utility-reference.html", "dimensional-utility-reference.html", "../material-playground.html"].entries()) {
    await navigate(indexUrl);
    await evalInPage("document.querySelectorAll('.example-link')[" + idx + "].click();");
    const currentUrl = await command("GET", "/url");
    record("fixture " + suffix + " navigates", currentUrl.endsWith(suffix.startsWith("../") ? "/material-playground.html" : "/examples/" + suffix));
    const content = await evalInPage("return {main: !!document.querySelector('main'), scripts: document.scripts.length};");
    record("fixture " + suffix + " semantic main", content.main);
    record("fixture " + suffix + " works without JS", content.scripts === 0);
  }

  // The material lab is source-only and needs no JavaScript or remote resources.
  const materialUrl = pathToFileURL(path.join(site, "material-playground.html")).href;
  for (const scheme of ["light", "dark"]) {
    await media(scheme);
    await navigate(materialUrl);
    for (const width of [320, 375, 1280]) {
      await viewport(width);
      const layout = await evalInPage(`
        const cards = document.querySelectorAll(".material-card");
        const grid = document.querySelector(".material-grid");
        const style = getComputedStyle(grid);
        return {inner: innerWidth, scroll: document.documentElement.scrollWidth,
          cards: cards.length, columns: style.gridTemplateColumns.split(" ").length,
          gap: parseFloat(style.columnGap), scripts: document.scripts.length,
          choices: [...document.querySelectorAll(".theme-option")].map(option => {
            const input = option.querySelector("input");
            const label = option.querySelector("label");
            const symbol = label.querySelector(".theme-symbol");
            const rect = label.getBoundingClientRect();
            const inputRect = input.getBoundingClientRect();
            return {id: input.id, label: label.htmlFor, text: label.textContent.trim(),
              width: rect.width, height: rect.height, aligned: inputRect.top >= rect.top && inputRect.bottom <= rect.bottom,
              symbol: symbol?.textContent, hidden: symbol?.getAttribute("aria-hidden"),
              visible: symbol ? symbol.getBoundingClientRect().width > 0 : true};
          })};
      `);
      record("material lab " + scheme + " " + width + "px viewport", layout.inner === width);
      record("material lab " + scheme + " " + width + "px no horizontal overflow",
        layout.scroll <= width + 1);
      record("material lab " + scheme + " roomy non-animated cards",
        layout.cards === 4 && layout.gap >= 20 && layout.columns === (width < 768 ? 1 : 2));
      record("material lab script-free", layout.scripts === 0);
      record("native theme choices retain labels, 44px targets and paired layout",
        layout.choices.length === 3 && layout.choices.every(c =>
          c.label === c.id && c.width >= 44 && c.height >= 44 && c.aligned));
      record("yin-yang choices retain visible text and decorative symbols",
        layout.choices[0].text === "System" &&
        layout.choices.slice(1).every(c => c.symbol === "☯︎" && c.hidden === "true" && c.visible &&
          c.text.endsWith(c.id === "mode-light" ? "Light" : "Dark")));
    }
    await viewport(1280);
    const materials = await evalInPage(`
      const style = selector => getComputedStyle(document.querySelector(selector));
      return {
        bevel: style(".material-bevel").boxShadow,
        raised: style(".material-raised").boxShadow,
        gloss: style(".material-gloss").backgroundImage,
        staticTransition: style(".material-raised").transitionDuration,
        linkTransition: style(".gloss-action").transitionDuration,
        darkMedia: matchMedia("(prefers-color-scheme: dark)").matches
      };
    `);
    record("material bevel, elevation and gloss are visually distinct",
      materials.bevel.includes("inset") && materials.raised !== "none" &&
      materials.gloss.includes("gradient") && materials.staticTransition === "0s");
    record("interactive-only short motion", materials.linkTransition.split(",")
      .every(x => parseFloat(x) >= .08 && parseFloat(x) <= .16));
    record("system scheme observable", materials.darkMedia === (scheme === "dark"));
  }

  // Exercise a genuine keyboard path, not programmatic clicks: tab from the
  // document into the native radio group, then arrow through light/dark modes.
  await media("light");
  await viewport(1280);
  await navigate(materialUrl);
  let radioFocus = null;
  for (let attempt = 0; attempt < 14; attempt += 1) {
    await pressKey("\uE004"); // Tab
    radioFocus = await evalInPage(`
      const node = document.activeElement;
      const label = node?.matches('.theme-switcher input') ? node.nextElementSibling : null;
      const style = label ? getComputedStyle(label) : null;
      return {id: node?.id, checked: node?.checked ?? false,
        focusVisible: node?.matches(':focus-visible') ?? false,
        labelOutline: style?.outlineStyle || 'none',
        labelOutlineWidth: style?.outlineWidth || '0px'};
    `);
    if (radioFocus.id === "mode-system") break;
  }
  record("keyboard Tab reaches selected system radio", radioFocus?.id === "mode-system" && radioFocus.checked);
  record("radio keyboard focus label visible",
    radioFocus.focusVisible && radioFocus.labelOutline !== "none" && parseFloat(radioFocus.labelOutlineWidth) >= 2);

  for (const [key, expected, scheme] of [
    ["\uE014", "mode-light", "light"], // Right arrow selects next native radio
    ["\uE014", "mode-dark", "dark"],
    ["\uE012", "mode-light", "light"], // Left arrow restores light
    ["\uE014", "mode-dark", "dark"],
    [" ", "mode-dark", "dark"],       // Space activates focused radio
  ]) {
    await pressKey(key);
    const selected = await evalInPage(`
      const n = document.activeElement;
      return {id:n?.id,checked:n?.checked,focusVisible:n?.matches(':focus-visible'),
        scheme:getComputedStyle(document.documentElement).colorScheme};
    `);
    record("native keyboard selection " + expected + " via " + JSON.stringify(key),
      selected.id === expected && selected.checked && selected.focusVisible && selected.scheme === scheme);
  }

  await media("light", "reduce", "active");
  await navigate(materialUrl);
  let forcedRadioFocus = null;
  for (let attempt = 0; attempt < 14; attempt += 1) {
    await pressKey("\uE004");
    forcedRadioFocus = await evalInPage(`
      const n = document.activeElement;
      const l = n?.matches('.theme-switcher input') ? n.nextElementSibling : null;
      return {id:n?.id, checked:n?.checked, focused:n?.matches(':focus-visible'),
        border:l && getComputedStyle(l).borderTopStyle,
        outline:l && getComputedStyle(l).outlineStyle};
    `);
    if (forcedRadioFocus.id === "mode-system") break;
  }
  record("forced-color reduced-motion keyboard radio focus survives",
    forcedRadioFocus?.id === "mode-system" && forcedRadioFocus.checked &&
    forcedRadioFocus.focused && forcedRadioFocus.border !== "none" &&
    forcedRadioFocus.outline !== "none");
  await pressKey("\uE014");
  const forcedNext = await evalInPage(`
    const n=document.activeElement;
    const label=n?.matches('.theme-switcher input') ? n.nextElementSibling : null;
    return {id:n?.id,checked:n?.checked,focused:n?.matches(':focus-visible'),
      labelBorder:label && getComputedStyle(label).borderTopStyle,
      labelOutline:label && getComputedStyle(label).outlineStyle,
      scheme:getComputedStyle(document.documentElement).colorScheme};
  `);
  // Forced-colors may override the computed color-scheme independently of the
  // theme radio. Check genuine selection/focus/affordance, not UA color mapping.
  record("forced-color reduced-motion keyboard theme selection remains native " + JSON.stringify(forcedNext),
    forcedNext.id === "mode-light" && forcedNext.checked && forcedNext.focused &&
    forcedNext.labelBorder !== "none" && forcedNext.labelOutline !== "none");

  await media("light");
  await navigate(materialUrl);
  const forcedThemes = await evalInPage(`
    const appearance = () => ({
      paper: getComputedStyle(document.body).backgroundColor,
      scheme: getComputedStyle(document.documentElement).colorScheme
    });
    document.getElementById("mode-dark").click();
    const dark = appearance();
    document.getElementById("mode-light").click();
    const light = appearance();
    document.getElementById("mode-system").click();
    const system = appearance();
    return {dark, light, system, radios: document.querySelectorAll(".theme-switcher input[type=radio]").length};
  `);
  record("CSS-only switch has three native radio options", forcedThemes.radios === 3);
  record("CSS-only dark/light controls change the page",
    forcedThemes.dark.scheme === "dark" && forcedThemes.light.scheme === "light" &&
    forcedThemes.dark.paper !== forcedThemes.light.paper);
  record("system theme restores system scheme", forcedThemes.system.scheme === "light dark");
  await media("dark");
  await navigate(materialUrl);
  const darkPreference = await evalInPage(`
    const appearance = () => ({paper:getComputedStyle(document.body).backgroundColor,
      scheme:getComputedStyle(document.documentElement).colorScheme});
    const system = appearance();
    document.getElementById("mode-light").click();
    const light = appearance();
    document.getElementById("mode-system").click();
    return {system, light, restored:appearance()};
  `);
  record("explicit light overrides dark OS; System restores dark appearance",
    darkPreference.system.scheme === "light dark" && darkPreference.light.scheme === "light" &&
    darkPreference.light.paper !== darkPreference.system.paper &&
    darkPreference.restored.paper === darkPreference.system.paper &&
    darkPreference.restored.scheme === "light dark");

  await media("light", "reduce");
  await navigate(materialUrl);
  const demoReduced = await evalInPage(`
    const link = getComputedStyle(document.querySelector(".gloss-action"));
    const staticPanel = getComputedStyle(document.querySelector(".material-raised"));
    return {duration: link.transitionDuration, transform: link.transform,
      staticDuration: staticPanel.transitionDuration};
  `);
  record("material demo reduced motion disabled", demoReduced.duration.split(",")
    .every(x=>parseFloat(x)===0) && demoReduced.transform === "none" &&
    demoReduced.staticDuration === "0s");

  await media("light", "no-preference", "active");
  await navigate(materialUrl);
  const demoForced = await evalInPage(`
    const a = getComputedStyle(document.querySelector(".gloss-action"));
    const card = getComputedStyle(document.querySelector(".material-raised"));
    return {active: matchMedia("(forced-colors: active)").matches,
      actionBorder: a.borderTopStyle, cardShadow: card.boxShadow};
  `);
  record("forced-colors removes decorative elevation and preserves control edges",
    demoForced.active && demoForced.actionBorder !== "none" && demoForced.cardShadow === "none");

  await navigate(indexUrl);
  await media("light");
  // A narrow effective CSS viewport is a reflow stress, not a native browser-zoom assertion.
  await viewport(160);
  const narrowStress = await evalInPage(`
    return { inner: innerWidth, scroll: document.documentElement.scrollWidth,
      overflow: [...document.querySelectorAll("*")].filter(el => el.getBoundingClientRect().right > innerWidth + 1)
        .slice(0, 6).map(el => el.tagName.toLowerCase() + "." + el.className) };
  `);
  record("160px effective viewport reflow stress (not native browser zoom; " + JSON.stringify(narrowStress) + ")",
    narrowStress.inner === 160 && narrowStress.scroll <= narrowStress.inner + 1);

  process.stdout.write("gallery browser smoke: " + checks + " assertions passed (Chromium; narrow viewport is not native browser zoom)\n");
} catch (error) {
  process.stderr.write((error.stack || error.message) + "\nchromedriver log:\n" + log + "\n");
  process.exitCode = 1;
} finally {
  if (session) {
    try { await command("DELETE", ""); } catch { /* best effort */ }
  }
  driver.kill("SIGTERM");
}

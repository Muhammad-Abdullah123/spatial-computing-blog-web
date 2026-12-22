import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { Script } from "node:vm";

const root = process.cwd();
const pages = [
  "blog.html",
  "slider.html",
  "hardware.html",
  "software-brain.html",
  "optics.html",
  "gen-user.html",
  "virtual-moving.html",
  "audio.html"
];

function readPage(file) {
  return readFileSync(resolve(root, file), "utf8");
}

test("all entry pages exist and declare responsive, accessible document basics", () => {
  for (const file of pages) {
    assert.ok(existsSync(resolve(root, file)), `Missing page: ${file}`);
    const html = readPage(file);
    assert.match(html, /<html[^>]+lang=/i, `${file} needs a document language`);
    assert.match(html, /name=["']viewport["']/i, `${file} needs a viewport meta tag`);
    assert.match(html, /responsive-accessibility\.css/i, `${file} must load shared UX styles`);
    assert.match(html, /class=["'][^"']*skip-link/i, `${file} needs a skip link`);
    assert.match(html, /id=["']main-content["']/i, `${file} needs a main content target`);
  }
});

test("all local page and asset references resolve", () => {
  const missing = [];
  for (const file of pages) {
    const html = readPage(file);
    const refs = [...html.matchAll(/(?:href|src)=["']([^"'#]+)["']/gi)].map(match => match[1]);
    for (const ref of refs) {
      if (/^(?:https?:|mailto:|tel:|data:|blob:|javascript:|\/\/)/i.test(ref)) continue;
      const clean = decodeURIComponent(ref.split("?")[0].split("#")[0]);
      if (!clean || clean.startsWith("#")) continue;
      const target = resolve(root, dirname(file), clean);
      if (!existsSync(target)) missing.push(`${file} -> ${ref}`);
    }
  }
  assert.deepEqual(missing, [], `Broken local references:\n${missing.join("\n")}`);
});

test("page IDs are unique and every image has alternative text", () => {
  for (const file of pages) {
    const html = readPage(file);
    const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    assert.deepEqual([...new Set(duplicates)], [], `${file} contains duplicate IDs`);
    const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
    for (const image of images) {
      assert.match(image, /\balt=["'][^"']*["']/i, `${file} has an image without alt text: ${image}`);
    }
  }
});

test("interactive spatial audio page and carousel keyboard controls are present", () => {
  const audio = readPage("audio.html");
  const slider = readPage("slider.html");
  assert.match(audio, /createStereoPanner/);
  assert.match(audio, /aria-live=["']polite["']/);
  assert.match(slider, /ArrowRight/);
  assert.match(slider, /ArrowLeft/);
  assert.match(slider, /aria-hidden/);
});

test("AI mode buttons update their pressed state without referencing an uninitialized variable", () => {
  for (const [file, selector] of [
    ["hardware.html", "document.getElementById('aiBtn')"],
    ["software-brain.html", "document.querySelector('.btn-ai')"]
  ]) {
    const html = readPage(file);
    const toggle = html.match(/function toggleAI\(\)\s*\{([\s\S]*?)\n\s*\}/);
    assert.ok(toggle, `${file} must define toggleAI()`);
    const body = toggle[1];
    const declarationIndex = body.indexOf(`const btn = ${selector};`);
    const useIndex = body.indexOf("btn.setAttribute('aria-pressed'");
    assert.notEqual(declarationIndex, -1, `${file} must select its AI button`);
    assert.notEqual(useIndex, -1, `${file} must update aria-pressed`);
    assert.ok(declarationIndex < useIndex, `${file} must declare btn before using it`);
  }
});

test("all pages provide search description and theme metadata", () => {
  for (const file of pages) {
    const html = readPage(file);
    assert.match(html, /<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i, `${file} needs a useful meta description`);
    assert.match(html, /<meta[^>]+name=["']theme-color["']/i, `${file} needs a theme color`);
  }
});

test("shared responsive layer keeps navigation touch-friendly and motion-aware", () => {
  const css = readFileSync(resolve(root, "responsive-accessibility.css"), "utf8");
  assert.match(css, /nav[\s\S]*flex-wrap:\s*wrap/);
  assert.match(css, /nav a[\s\S]*min-height:\s*44px/);
  assert.match(css, /max-width:\s*360px/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
});

test("landing particle animation avoids redundant work and respects user motion settings", () => {
  const html = readPage("blog.html");
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /document\.hidden/);
  assert.match(html, /cancelAnimationFrame/);
  assert.match(html, /b = a \+ 1/);
  assert.match(html, /distanceSquared/);
  assert.doesNotMatch(html, /shadowBlur/);
});


test("all inline JavaScript parses without syntax errors", () => {
  for (const file of pages) {
    const html = readPage(file);
    const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)]
      .map(match => match[1])
      .filter(source => source.trim());
    scripts.forEach((source, index) => {
      assert.doesNotThrow(
        () => new Script(source, { filename: file + " inline script " + (index + 1) }),
        file + " contains invalid JavaScript in inline script " + (index + 1)
      );
    });
  }
});

test("scroll reveal content stays visible when IntersectionObserver is unsupported", () => {
  const landing = readPage("blog.html");
  const cards = readPage("gen-user.html");
  assert.match(landing, /'IntersectionObserver' in window/);
  assert.match(landing, /revealElements\\.forEach\\(el => el\\.classList\\.add\\('active'\\)\\)/);
  assert.match(cards, /'IntersectionObserver' in window/);
  assert.match(cards, /cards\\.forEach\\(card => card\\.classList\\.add\\('visible'\\)\\)/);
});

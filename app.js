"use strict";

const templates = {
  arizona: {
    name: "Arizona",
    background: "./assets/arizona.png",
    color: "#ffffff",
    captions: [
      { text: "Arizona", x: 300, y: 63, size: 45, color: "#ffc627" },
      { text: "Arizona State University", x: 300, y: 248, size: 23, color: "#ffc627" },
    ],
    segments: [
      { start: 0, count: 6, x: 321, y: 206, width: 303, size: 157 },
    ],
  },
  maryland: {
    name: "Maryland",
    background: "./assets/maryland.png",
    color: "#000000",
    captions: [
      { text: "Maryland", x: 300, y: 63, size: 45, color: "#000000" },
      { text: "Arizona State", x: 300, y: 264, size: 30, color: "#000000" },
    ],
    segments: [
      { start: 0, count: 1, x: 222, y: 149, width: 49, size: 72 },
      { start: 1, count: 1, x: 222, y: 212, width: 49, size: 72 },
      { start: 2, count: 4, x: 417, y: 214, width: 258, size: 151 },
    ],
  },
  texas: {
    name: "Texas",
    background: "./assets/texas.png",
    color: "#ffffff",
    captions: [
      { text: "TEXAS", x: 300, y: 66, size: 54, color: "#ffffff", width: 270 },
      { text: "ASU SUN DEVILS", x: 300, y: 266, size: 25, color: "#8c1d40" },
    ],
    segments: [
      { start: 0, count: 6, x: 356, y: 220, width: 385, size: 170 },
    ],
  },
  pennsylvania: {
    name: "Pennsylvania",
    background: "./assets/pennsylvania.png",
    color: "#003865",
    captions: [
      { text: "PENNSYLVANIA", x: 300, y: 58, size: 42, color: "#a71930", width: 285 },
      { text: "ARIZONA STATE UNIVERSITY", x: 300, y: 270, size: 26, color: "#a71930", width: 324 },
      ...Array.from("SAMPLE", (text, index) => ({
        text, x: 491, y: 101 + index * 21, size: 23, color: "#003865",
      })),
    ],
    segments: [
      { start: 0, count: 4, x: 307, y: 218, width: 274, size: 181 },
      { start: 4, count: 1, x: 555, y: 123, width: 48, size: 62 },
      { start: 5, count: 1, x: 555, y: 214, width: 48, size: 62 },
    ],
  },
};

const numberInput = document.querySelector("#plate-number");
const stateOptions = document.querySelector(".state-options");
const preview = document.querySelector("#preview");
const art = document.querySelector("#plate-art");
const captions = document.querySelector("#plate-captions");
const characters = document.querySelector("#plate-characters");
const lines = characters.querySelectorAll("text");
const maxLength = numberInput.maxLength;
let drawnState;

function cleanNumber(value) {
  return value.replace(/[^a-z0-9]/gi, "").toUpperCase();
}

function drawCaptions(items) {
  const nodes = items.map(({ text, x, y, size, color, width }) => {
    const label = document.createElementNS(captions.namespaceURI, "text");
    label.textContent = text;
    label.setAttribute("x", x);
    label.setAttribute("y", y);
    label.setAttribute("font-size", size);
    label.setAttribute("font-weight", "700");
    label.setAttribute("fill", color);
    if (width) {
      label.setAttribute("lengthAdjust", "spacingAndGlyphs");
      label.setAttribute("textLength", width);
    }
    return label;
  });
  captions.replaceChildren(...nodes);
}

function drawPreview() {
  const state = stateOptions.querySelector(":checked").value;
  const template = templates[state];
  const number = cleanNumber(numberInput.value).slice(0, maxLength);

  if (drawnState !== state) {
    if (art.getAttribute("src") !== template.background) {
      art.src = template.background;
    }
    characters.setAttribute("fill", template.color);
    characters.dataset.state = state;
    drawCaptions(template.captions);
    drawnState = state;
  }
  preview.setAttribute("aria-label", `${template.name} license plate preview: ${number || "no plate number entered"}`);

  lines.forEach((line, index) => {
    const segment = template.segments[index];
    const text = segment ? number.slice(segment.start, segment.start + segment.count) : "";
    line.textContent = text;
    if (!text) return;

    line.setAttribute("x", segment.x);
    line.setAttribute("y", segment.y);
    line.setAttribute("font-size", segment.size);
    line.setAttribute("lengthAdjust", "spacingAndGlyphs");
    // Match the available space while keeping partial entries at full character size.
    line.setAttribute("textLength", segment.width * text.length / segment.count);
  });
}

function onNumberInput(event) {
  if (event.isComposing) return;
  const value = numberInput.value;
  const clean = cleanNumber(value).slice(0, maxLength);
  if (value !== clean) {
    const caret = Math.min(cleanNumber(value.slice(0, numberInput.selectionStart)).length, maxLength);
    numberInput.value = clean;
    numberInput.setSelectionRange(caret, caret);
  }
  drawPreview();
}

numberInput.addEventListener("input", onNumberInput);
numberInput.addEventListener("compositionend", onNumberInput);
numberInput.addEventListener("paste", (event) => {
  if (!event.clipboardData) return;
  event.preventDefault();

  const { selectionStart, selectionEnd, value } = numberInput;
  const available = maxLength - (value.length - (selectionEnd - selectionStart));
  const pasted = cleanNumber(event.clipboardData.getData("text")).slice(0, Math.max(0, available));
  if (!pasted) return;

  numberInput.setRangeText(pasted, selectionStart, selectionEnd, "end");
  drawPreview();
});

stateOptions.addEventListener("change", drawPreview);
drawPreview();

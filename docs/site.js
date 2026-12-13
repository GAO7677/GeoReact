"use strict";

const byId = (id) => document.getElementById(id);
const mediaDirectory = "assets/media/";
const narrowScreen = window.matchMedia("(max-width: 44rem)");
const lastFrame = 48;
const fps = 24;

function markChoice(buttons, selected) {
  buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === selected)));
}

function loadClip(video, stem) {
  const token = String((Number(video.dataset.switchToken || 0) + 1));
  video.dataset.switchToken = token;
  const posterUrl = mediaDirectory + stem + ".webp";
  video.classList.add("is-switching");
  video.pause();
  video.poster = posterUrl;
  video.querySelector('source[type="video/mp4"]').src = mediaDirectory + stem + ".mp4";
  video.querySelector('source[type="video/webm"]').src = mediaDirectory + stem + ".webm";
  const fallbackLink = video.querySelector("a");
  if (fallbackLink) fallbackLink.href = mediaDirectory + stem + ".mp4";
  video.load();

  const reveal = () => {
    if (video.dataset.switchToken === token) video.classList.remove("is-switching");
  };
  video.addEventListener("loadeddata", reveal, { once: true });
  const img = new Image();
  img.onload = reveal;
  img.onerror = reveal;
  img.src = posterUrl;
  setTimeout(reveal, 350);
}

function clampFrame(frame) {
  return Math.max(0, Math.min(lastFrame, Math.round(frame)));
}

// ==================== 1. HERO EXPOSURE SWITCHER ====================
const exposureMeta = {
  wide: {
    badge: "Falls through",
    alt: "Six sampled positions of a basketball rolling across a purple tabletop into a wide opening, falling through, and continuing along the floor underneath."
  },
  narrow: {
    badge: "Rolls across",
    alt: "Six sampled positions of a basketball rolling smoothly across a purple tabletop right over a narrow square opening without falling."
  }
};

const apertureButtons = document.querySelectorAll("[data-aperture]");
apertureButtons.forEach((button) => button.addEventListener("click", () => {
  const mode = button.dataset.aperture;
  const meta = exposureMeta[mode];
  const image = byId("exposure-photo");
  const targetSrc = mediaDirectory + "exposure-aperture-" + mode + ".webp?v=3";
  if (image.getAttribute("src") === targetSrc) return;
  image.style.opacity = "0.78";
  image.src = targetSrc;
  image.alt = meta.alt;
  byId("exposure-badge").textContent = meta.badge;
  markChoice(apertureButtons, button);
  requestAnimationFrame(() => { image.style.opacity = "1"; });
}));

// ==================== 2. MODEL COMPARISON PLAYER ====================
const cases = {
  hump: {
    model: "Cosmos-Predict2.5",
    title: "Hump height",
    conditions: ["Higher hump", "Lower hump"],
    baseline: "Pretrained",
    prefix: 5,
    defaultFrame: 18
  },
  table: {
    model: "Cosmos-Nano",
    title: "Table support",
    conditions: ["Shorter table", "Extended table"],
    baseline: "Pretrained",
    prefix: 5,
    defaultFrame: 18
  },
  "wan-gate": {
    model: "Wan2.2",
    title: "Opening width",
    conditions: ["Narrow opening", "Wide opening"],
    baseline: "V2V Base",
    prefix: 5,
    defaultFrame: 18
  },
  "ltx-gate": {
    model: "LTX-2.3",
    title: "Opening width",
    conditions: ["Narrow opening", "Wide opening"],
    baseline: "Pretrained",
    prefix: 9,
    defaultFrame: 18
  }
};

const inputVideo = byId("input-video");
const inputPlayBtn = byId("play-input");
const inputPauseBtn = byId("pause-input");
const compVideo = byId("comparison-video");
const compSlider = byId("frame-slider");
const compPlayBtn = byId("play-comparison");
const compPauseBtn = byId("pause-comparison");
const compScrubberWrap = byId("comp-scrubber-wrap");
let activeCase = cases.table;
let compFrameToLoad = activeCase.defaultFrame;
let compAnim = 0;
let compResumeAfterLoad = false;
let inputResumeAfterLoad = false;

function clampContFrame(frame) {
  return Math.max(activeCase.prefix, Math.min(lastFrame, Math.round(frame)));
}

function displayCompFrame(frame) {
  const f = clampContFrame(frame);
  const pct = ((f - activeCase.prefix) / (lastFrame - activeCase.prefix)) * 100;
  compSlider.value = String(f);
  compSlider.setAttribute("aria-valuetext", "Continuation frame " + f + " of " + lastFrame);
  byId("frame-value").value = String(f).padStart(2, "0");
  compScrubberWrap.style.setProperty("--prog-pct", pct.toFixed(1) + "%");
}

function seekCompFrame(frame) {
  compFrameToLoad = clampContFrame(frame);
  displayCompFrame(compFrameToLoad);
  if (compVideo.readyState >= HTMLMediaElement.HAVE_METADATA) {
    const localFrame = compFrameToLoad - activeCase.prefix;
    compVideo.currentTime = (localFrame + 0.08) / fps;
  }
}

function readCompFrame() {
  if (!compVideo.seeking && compVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    const localFrame = Math.floor(compVideo.currentTime * fps + 0.0001);
    compFrameToLoad = clampContFrame(activeCase.prefix + localFrame);
    displayCompFrame(compFrameToLoad);
  }
}

function tickComp() {
  readCompFrame();
  if (!compVideo.paused) compAnim = requestAnimationFrame(tickComp);
}

function setTransportState(playBtn, pauseBtn, state) {
  playBtn.classList.toggle("loading", state === "loading");
  playBtn.classList.toggle("is-active", state !== "playing");
  playBtn.disabled = state !== "paused";
  pauseBtn.classList.toggle("is-active", state === "playing");
  pauseBtn.disabled = state === "paused";
}

function updateInputPlayBtn() {
  setTransportState(inputPlayBtn, inputPauseBtn, !inputVideo.paused ? "playing" : "paused");
}

function updateCompPlayBtn() {
  const playing = !compVideo.paused;
  setTransportState(compPlayBtn, compPauseBtn, playing ? "playing" : "paused");
  cancelAnimationFrame(compAnim);
  if (playing) compAnim = requestAnimationFrame(tickComp);
}

function reportCompError() {
  setTransportState(compPlayBtn, compPauseBtn, "paused");
  const status = byId("video-status");
  status.replaceChildren("The comparison video could not play in this browser. ");
  const link = document.createElement("a");
  link.href = compVideo.querySelector("source").src;
  link.textContent = "Open the MP4 file";
  status.append(link);
  status.hidden = false;
}

async function playInput() {
  if (!inputVideo.paused) return;
  stopTrain();
  stopBench();
  try {
    await inputVideo.play();
  } catch (error) {
    if (error.name !== "AbortError") pauseInput();
  }
}

function pauseInput() {
  inputVideo.pause();
}

function toggleInputPlayback() {
  if (inputVideo.paused) playInput();
  else pauseInput();
}

async function playComp() {
  if (!compVideo.paused) return;
  stopTrain();
  stopBench();
  if (Number(compSlider.value) >= lastFrame) seekCompFrame(activeCase.prefix);
  try {
    await compVideo.play();
    byId("video-status").hidden = true;
  } catch (error) {
    if (error.name !== "AbortError") reportCompError();
  }
}

function pauseComp() {
  compVideo.pause();
}

function stopComparisonSection() {
  pauseInput();
  pauseComp();
}

function toggleCompPlayback() {
  if (compVideo.paused) playComp();
  else pauseComp();
}

const modelButtons = document.querySelectorAll("[data-case]");
modelButtons.forEach((button) => button.addEventListener("click", () => {
  if (button.getAttribute("aria-pressed") === "true") return;
  const wasCompPlaying = !compVideo.paused;
  const wasInputPlaying = !inputVideo.paused;
  markChoice(modelButtons, button);
  const key = button.dataset.case;
  activeCase = cases[key];
  compResumeAfterLoad = wasCompPlaying;
  inputResumeAfterLoad = wasInputPlaying;

  byId("case-model").textContent = activeCase.model;
  byId("case-title").textContent = activeCase.title;
  byId("condition-a").textContent = activeCase.conditions[0];
  byId("condition-b").textContent = activeCase.conditions[1];
  byId("mobile-in-a").textContent = activeCase.conditions[0];
  byId("mobile-in-b").textContent = activeCase.conditions[1];
  byId("mobile-condition-a").textContent = activeCase.conditions[0];
  byId("mobile-condition-b").textContent = activeCase.conditions[1];
  byId("baseline-label").textContent = activeCase.baseline;
  byId("input-header-label").textContent = "Input (0–" + (activeCase.prefix - 1) + ")";
  byId("prefix-note").textContent = "Input 0–" + (activeCase.prefix - 1) + " · Continuation " + activeCase.prefix + "–48";
  compSlider.min = String(activeCase.prefix);
  inputVideo.setAttribute("aria-label", activeCase.model + " input prefix frames 0 to " + (activeCase.prefix - 1) + ". " + activeCase.conditions.join(" and ") + ".");
  compVideo.setAttribute("aria-label", activeCase.model + " continuation frames " + activeCase.prefix + " to 48. " + activeCase.conditions.join(" and ") + ". Simulation, " + activeCase.baseline + " and GeoReact.");
  byId("video-status").hidden = true;

  compFrameToLoad = wasCompPlaying ? activeCase.prefix : activeCase.defaultFrame;
  loadClip(inputVideo, key + "-input");
  loadClip(compVideo, key + "-future");
  displayCompFrame(compFrameToLoad);
  updateInputPlayBtn();
  updateCompPlayBtn();
}));

const columns = document.querySelectorAll("[data-column]");
columns.forEach((button) => button.addEventListener("click", () => {
  markChoice(columns, button);
  const col = button.dataset.column;
  const grid = byId("board-grid");
  const viewer = byId("comparison");
  if (col === "input") {
    grid.classList.add("show-input");
    viewer.classList.add("show-input");
  } else {
    grid.classList.remove("show-input");
    viewer.classList.remove("show-input");
    byId("board").style.setProperty("--column", col);
  }
}));

compSlider.addEventListener("input", () => {
  pauseComp();
  seekCompFrame(Number(compSlider.value));
});
inputPlayBtn.addEventListener("click", playInput);
inputPauseBtn.addEventListener("click", pauseInput);
inputVideo.addEventListener("click", toggleInputPlayback);
inputVideo.addEventListener("loadedmetadata", () => {
  if (inputResumeAfterLoad) {
    inputResumeAfterLoad = false;
    playInput();
  }
});
inputVideo.addEventListener("play", updateInputPlayBtn);
inputVideo.addEventListener("pause", updateInputPlayBtn);

compPlayBtn.addEventListener("click", playComp);
compPauseBtn.addEventListener("click", pauseComp);
compVideo.addEventListener("click", toggleCompPlayback);
compVideo.addEventListener("loadedmetadata", () => {
  seekCompFrame(compFrameToLoad);
  if (compResumeAfterLoad) {
    compResumeAfterLoad = false;
    playComp();
  }
});
compVideo.addEventListener("seeked", readCompFrame);
compVideo.addEventListener("play", updateCompPlayBtn);
compVideo.addEventListener("pause", updateCompPlayBtn);
compVideo.addEventListener("error", reportCompError);
inputVideo.controls = false;
compVideo.controls = false;
seekCompFrame(compFrameToLoad);

// ==================== SHARED GALLERY HELPERS ====================
const training = geoReactGallery.training;
const benchmark = geoReactGallery.bench;
const sourceNames = { pipeline: "Full collection", finetune: "Fine-tuning subset" };
const relationNames = { changing: "Motion-changing", preserving: "Motion-preserving" };

function groupOptions(select, items, getGroup, getValue, getLabel) {
  const groups = new Map();
  for (const item of items) {
    const label = getGroup(item);
    if (!groups.has(label)) {
      const group = document.createElement("optgroup");
      group.label = label;
      groups.set(label, group);
    }
    groups.get(label).append(new Option(getLabel(item), getValue(item)));
  }
  select.replaceChildren(...groups.values());
  select.value = getValue(items[0]);
}

// Keyboard + click sync between button index and native select (handles both CSS Grid and Flex!)
function wireIndex(index, select, onUserPick) {
  const buttons = [...index.querySelectorAll("button")];
  const choose = (button) => {
    select.value = button.dataset.value;
    select.dispatchEvent(new Event("change"));
    if (onUserPick) onUserPick(button);
  };
  buttons.forEach((button, i) => {
    button.addEventListener("click", () => choose(button));
    button.addEventListener("keydown", (event) => {
      const style = getComputedStyle(index);
      const isGrid = style.display.includes("grid");
      const cols = isGrid ? style.gridTemplateColumns.trim().split(/\s+/).length : 1;
      let destination;
      if (event.key === "ArrowLeft") destination = i - 1;
      else if (event.key === "ArrowRight") destination = i + 1;
      else if (event.key === "ArrowUp") destination = isGrid ? i - cols : i - 1;
      else if (event.key === "ArrowDown") destination = isGrid ? i + cols : i + 1;
      else if (event.key === "Home") destination = 0;
      else if (event.key === "End") destination = buttons.length - 1;
      if (destination === undefined) return;
      event.preventDefault();
      const next = buttons[Math.max(0, Math.min(buttons.length - 1, destination))];
      choose(next);
      next.focus();
    });
  });

  function reflectSelection() {
    for (const button of buttons) {
      const selected = button.dataset.value === select.value;
      button.setAttribute("aria-pressed", String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && index.scrollWidth > index.clientWidth) {
        const left = button.getBoundingClientRect().left - index.getBoundingClientRect().left + index.scrollLeft;
        index.scrollTo({ left: left - (index.clientWidth - button.clientWidth) / 2, behavior: "smooth" });
      }
    }
  }
  select.addEventListener("change", reflectSelection);
  reflectSelection();
}

function switchSource(player, stem) {
  const targetPoster = mediaDirectory + stem + ".webp";
  if (player.getAttribute("poster") !== targetPoster) {
    loadClip(player, stem);
    return true;
  }
  return false;
}

// ==================== 3. UNIFIED TRAINING GALLERY PLAYER ====================
const trainVideo = byId("train-video");
const trainMechanism = byId("train-mechanism");
const trainExample = byId("train-example");
const trainPlayBtn = byId("train-play");
const trainPauseBtn = byId("train-pause");
const trainSlider = byId("train-frame");
let mechanism = training[0];
let trainFrame = 0;
let trainAnim = 0;

function displayTrainFrame(frame) {
  trainFrame = clampFrame(frame);
  trainSlider.value = String(trainFrame);
  trainSlider.setAttribute("aria-valuetext", "Frame " + trainFrame + " of " + lastFrame);
  byId("train-frame-value").value = String(trainFrame).padStart(2, "0");
}

function seekTrainFrame(frame) {
  displayTrainFrame(frame);
  if (trainVideo.readyState >= HTMLMediaElement.HAVE_METADATA) {
    trainVideo.currentTime = (trainFrame + 0.08) / fps;
  }
}

function readTrainFrame() {
  if (!trainVideo.seeking && trainVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    displayTrainFrame(Math.min(lastFrame, Math.floor(trainVideo.currentTime * fps + 0.0001)));
  }
}

function tickTrain() {
  readTrainFrame();
  if (!trainVideo.paused) trainAnim = requestAnimationFrame(tickTrain);
}

function stopTrain() {
  trainVideo.pause();
  cancelAnimationFrame(trainAnim);
  setTransportState(trainPlayBtn, trainPauseBtn, "paused");
}

function updateTrainPlayBtn() {
  const playing = !trainVideo.paused;
  setTransportState(trainPlayBtn, trainPauseBtn, playing ? "playing" : "paused");
  cancelAnimationFrame(trainAnim);
  if (playing) trainAnim = requestAnimationFrame(tickTrain);
}

async function playTrain() {
  if (!trainVideo.paused) return;
  stopComparisonSection();
  stopBench();
  if (trainFrame >= lastFrame) seekTrainFrame(0);
  try {
    await trainVideo.play();
  } catch (error) {
    if (error.name !== "AbortError") stopTrain();
  }
}

function toggleTrainPlayback() {
  if (trainVideo.paused) playTrain();
  else stopTrain();
}

function showTrainingExample() {
  const example = mechanism.samples.find((sample) => sample.id === trainExample.value);
  const tall = narrowScreen.matches;
  const isTriplet = example.panels.length === 3;
  const propLabel = example.property ? example.property + ": " : "";

  stopTrain();
  displayTrainFrame(0);
  byId("train-title").textContent = example.title;
  byId("train-origin").textContent = sourceNames[example.sourceKind];
  byId("train-caption").textContent = example.caption;

  const labelsBox = byId("train-labels");
  labelsBox.classList.toggle("is-triplet", isTriplet);
  const posWords = isTriplet
    ? (tall ? ["Top", "Middle", "Bottom"] : ["Left", "Center", "Right"])
    : (tall ? ["Top", "Bottom"] : ["Left", "Right"]);

  for (let i = 0; i < 3; i++) {
    const panel = example.panels[i];
    if (i === 2) byId("train-p2-wrap").hidden = !isTriplet;
    if (!panel) continue;
    byId("train-p" + i + "-pos").textContent = posWords[i] + " · " + panel.role;
    byId("train-p" + i + "-val").textContent = propLabel + panel.value;
  }

  trainVideo.setAttribute("aria-label", example.title + ". " + example.panels.map((p) => p.role + ", " + propLabel + p.value).join(". "));
  if (isTriplet) {
    trainVideo.width = tall ? 560 : 1680;
    trainVideo.height = tall ? 1098 : 366;
  } else {
    trainVideo.width = tall ? 448 : 896;
    trainVideo.height = tall ? 512 : 256;
  }
  switchSource(trainVideo, tall ? example.tallStem : example.stem);
}

function showMechanism() {
  mechanism = training.find((item) => item.id === trainMechanism.value);
  // Showcase featured samples first, then fine-tuning triplets/pairs, then full collection pairs
  const ordered = [...mechanism.samples].sort((a, b) => {
    const score = (s) => (s.featured ? 4 : 0) + (s.sourceKind === "finetune" ? 2 : 0) + (s.panels.length === 3 ? 1 : 0);
    return score(b) - score(a);
  });
  groupOptions(trainExample, ordered, (item) => sourceNames[item.sourceKind], (item) => item.id, (item) => item.title);
  showTrainingExample();
}

trainVideo.controls = false;
trainPlayBtn.addEventListener("click", playTrain);
trainPauseBtn.addEventListener("click", stopTrain);
trainVideo.addEventListener("click", toggleTrainPlayback);
trainSlider.addEventListener("input", () => { trainVideo.pause(); seekTrainFrame(Number(trainSlider.value)); });
trainVideo.addEventListener("loadedmetadata", () => { seekTrainFrame(trainFrame); });
trainVideo.addEventListener("seeked", readTrainFrame);
trainVideo.addEventListener("play", updateTrainPlayBtn);
trainVideo.addEventListener("pause", updateTrainPlayBtn);

trainMechanism.addEventListener("change", showMechanism);
trainExample.addEventListener("change", showTrainingExample);
narrowScreen.addEventListener("change", showTrainingExample);
wireIndex(byId("train-index"), trainMechanism);
showMechanism();

// ==================== 4. BENCHMARK ATLAS & SYNCHRONIZED PAIR PLAYER ====================
const benchScene = byId("bench-select");
const benchVariant = byId("bench-variant");
const benchClips = [byId("bench-reference"), byId("bench-variant-video")];
const benchFrameInput = byId("bench-frame");
const benchButton = byId("bench-play");
const benchPauseBtn = byId("bench-pause");
const atlasReadout = byId("atlas-readout");

let benchGroup = benchmark[0];
let benchFrame = 0;
let benchRun = null;
let benchAnimation = 0;

function showBenchFrame(frame) {
  benchFrame = clampFrame(frame);
  benchFrameInput.value = String(benchFrame);
  benchFrameInput.setAttribute("aria-valuetext", "Frame " + benchFrame + " of " + lastFrame);
  byId("bench-frame-value").value = String(benchFrame).padStart(2, "0");
}

function seekBenchClip(clip) {
  if (clip.readyState < HTMLMediaElement.HAVE_METADATA) return;
  const time = (benchFrame + 0.08) / fps;
  if (Math.abs(clip.currentTime - time) > 0.002) clip.currentTime = time;
}

function seekBenchPair(frame, requestData = false) {
  showBenchFrame(frame);
  for (const clip of benchClips) {
    if (requestData && clip.preload === "none" && clip.readyState < HTMLMediaElement.HAVE_METADATA) {
      clip.preload = "metadata";
      clip.load();
    }
    seekBenchClip(clip);
  }
}

function stopBench() {
  if (benchRun) benchRun.abort();
  benchRun = null;
  cancelAnimationFrame(benchAnimation);
  for (const clip of benchClips) clip.pause();
  setTransportState(benchButton, benchPauseBtn, "paused");
}

function finishBench() {
  stopBench();
  seekBenchPair(lastFrame);
}

function trackBench() {
  const [reference, variant] = benchClips;
  if (!benchRun) return;
  // Wait cleanly if either clip is temporarily buffering
  if (reference.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || variant.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    benchAnimation = requestAnimationFrame(trackBench);
    return;
  }
  if (!reference.seeking) {
    showBenchFrame(Math.min(lastFrame, Math.floor(reference.currentTime * fps + 0.0001)));
    // Only resync variant if drift exceeds 1.5 frames to prevent micro-stutter seeks
    if (!variant.seeking && Math.abs(variant.currentTime - reference.currentTime) > 1.5 / fps) {
      variant.currentTime = reference.currentTime;
    }
  }
  benchAnimation = requestAnimationFrame(trackBench);
}

function readyForPair(clip, signal) {
  if (clip.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return Promise.resolve();
  return new Promise((resolve, reject) => {
    clip.addEventListener("canplay", resolve, { once: true, signal });
    clip.addEventListener("error", () => reject(new Error("Video unavailable")), { once: true, signal });
    signal.addEventListener("abort", () => reject(new DOMException("Selection changed", "AbortError")), { once: true });
    if (clip.preload !== "auto") {
      clip.preload = "auto";
      if (clip.readyState === HTMLMediaElement.HAVE_NOTHING) clip.load();
    }
  });
}

async function playBench() {
  if (benchRun) return;
  stopComparisonSection();
  stopTrain();
  if (benchFrame >= lastFrame) seekBenchPair(0);

  const run = new AbortController();
  benchRun = run;
  setTransportState(benchButton, benchPauseBtn, "loading");
  byId("bench-error").hidden = true;

  try {
    await Promise.all(benchClips.map((clip) => readyForPair(clip, run.signal)));
    if (run.signal.aborted) return;
    for (const clip of benchClips) seekBenchClip(clip);
    await Promise.all(benchClips.map((clip) => clip.play()));
    if (run.signal.aborted) return;
    setTransportState(benchButton, benchPauseBtn, "playing");
    benchAnimation = requestAnimationFrame(trackBench);
  } catch (error) {
    if (run.signal.aborted) return;
    stopBench();
    const status = byId("bench-error");
    const links = benchClips.map((clip) => clip.querySelector("a").cloneNode(true));
    status.replaceChildren("The pair could not play in this browser. ", links[0], " · ", links[1]);
    status.hidden = false;
  }
}

function pauseBench() {
  stopBench();
  seekBenchPair(benchFrame);
}

function toggleBench() {
  if (benchRun) pauseBench();
  else playBench();
}

function updateAtlasReadout(group) {
  if (!atlasReadout || !group) return;
  atlasReadout.textContent = group.id.slice(-2) + " · " + group.mechanism + " · " + group.title;
}

function showBenchPair() {
  const variant = benchGroup.variants.find((item) => item.stem === benchVariant.value);
  stopBench();
  showBenchFrame(0);
  byId("bench-error").hidden = true;
  byId("bench-ref-label").textContent = variant.referenceLabel;
  byId("bench-var-label").textContent = variant.control;

  const relEl = byId("bench-relation");
  const isChanging = variant.relation === "changing";
  relEl.textContent = relationNames[variant.relation];
  relEl.classList.toggle("is-changing", isChanging);
  relEl.classList.toggle("is-preserving", !isChanging);
  byId("bench-interpretation").textContent = isChanging
    ? "Motion changes under this edit."
    : "Motion stays unchanged under this edit.";

  // Preserve already-buffered shared reference clip instead of forcing preload="none" reset!
  const stems = [variant.referenceStem, variant.stem];
  benchClips.forEach((clip, idx) => {
    const changed = switchSource(clip, stems[idx]);
    if (changed) clip.preload = "none";
  });

  benchClips[0].setAttribute("aria-label", benchGroup.title + ". Reference simulation. " + variant.referenceLabel);
  benchClips[1].setAttribute("aria-label", benchGroup.title + ". Geometric variant. " + variant.control);
  seekBenchPair(0);
}

function showBenchScene() {
  benchGroup = benchmark.find((group) => group.id === benchScene.value);
  byId("bench-mechanism").textContent = "Scene " + benchGroup.id.slice(-2) + " · " + benchGroup.mechanism;
  byId("bench-title").textContent = benchGroup.title;
  byId("bench-caption").textContent = benchGroup.caption;
  updateAtlasReadout(benchGroup);
  groupOptions(benchVariant, benchGroup.variants, (v) => relationNames[v.relation], (v) => v.stem, (v) => v.label + " · " + v.control);
  showBenchPair();
}

benchClips.forEach((clip) => {
  clip.controls = false;
  clip.addEventListener("loadedmetadata", () => { seekBenchClip(clip); });
  clip.addEventListener("ended", () => { if (benchRun) finishBench(); });
  clip.addEventListener("click", toggleBench);
});
benchFrameInput.addEventListener("input", () => { stopBench(); seekBenchPair(Number(benchFrameInput.value), true); });
benchButton.addEventListener("click", playBench);
benchPauseBtn.addEventListener("click", pauseBench);

function stepBenchScene(delta) {
  const idx = benchmark.findIndex((g) => g.id === benchScene.value);
  const next = benchmark[(idx + delta + benchmark.length) % benchmark.length];
  benchScene.value = next.id;
  benchScene.dispatchEvent(new Event("change"));
}
byId("bench-prev-scene").addEventListener("click", () => stepBenchScene(-1));
byId("bench-next-scene").addEventListener("click", () => stepBenchScene(1));

// Hover readout & smart scroll-to-player on 28-tile Atlas
const benchIndex = byId("bench-index");
benchIndex.querySelectorAll("button").forEach((btn) => {
  const g = benchmark.find((item) => item.id === btn.dataset.value);
  btn.addEventListener("mouseenter", () => updateAtlasReadout(g));
  btn.addEventListener("focus", () => updateAtlasReadout(g));
});
benchIndex.addEventListener("mouseleave", () => updateAtlasReadout(benchGroup));

wireIndex(benchIndex, benchScene, () => {
  const panel = byId("bench-panel");
  const rect = panel.getBoundingClientRect();
  if (rect.top > window.innerHeight * 0.82) {
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});
benchScene.addEventListener("change", showBenchScene);
benchVariant.addEventListener("change", showBenchPair);
showBenchScene();

// Mutual exclusion & tab visibility pause
inputVideo.addEventListener("play", () => { stopTrain(); stopBench(); });
compVideo.addEventListener("play", () => { stopTrain(); stopBench(); });
trainVideo.addEventListener("play", () => { stopComparisonSection(); stopBench(); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopComparisonSection();
    stopTrain();
    stopBench();
  }
});

// ==================== 5. COPY BIBTEX ====================
const copyBtn = byId("copy-bibtex");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const text = byId("bibtex-text").textContent;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copyBtn.textContent = "Copied ✓";
    copyBtn.classList.add("copied");
    setTimeout(() => {
      copyBtn.textContent = "Copy BibTeX";
      copyBtn.classList.remove("copied");
    }, 1800);
  });
}

// ==================== 6. RELIABLE SCROLLSPY ====================
const navLinks = [...document.querySelectorAll("nav a")];
const spySections = navLinks.map((link) => ({ link, el: document.querySelector(link.hash) })).filter((item) => item.el);
let spyTicking = false;

function updateScrollSpy() {
  spyTicking = false;
  const scrollPos = window.scrollY + 130;
  let active = null;
  for (const item of spySections) {
    if (item.el.offsetTop <= scrollPos) active = item.link;
  }
  // If scrolled to the very bottom, keep last nav item active
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && spySections.length) {
    active = spySections[spySections.length - 1].link;
  }
  for (const link of navLinks) {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", () => {
  if (!spyTicking) {
    spyTicking = true;
    requestAnimationFrame(updateScrollSpy);
  }
}, { passive: true });
updateScrollSpy();

document.documentElement.classList.add("js");

// Prevent empty placeholder links (e.g. blank arXiv href="") from reloading the page
document.querySelectorAll('a[href=""]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Preload alternate hero exposure and other backbone posters after initial load
window.addEventListener("load", () => {
  ["exposure-aperture-narrow.webp?v=3", "wan-gate-input.webp", "wan-gate-future.webp", "hump-input.webp", "hump-future.webp", "ltx-gate-input.webp", "ltx-gate-future.webp"].forEach((file) => {
    const img = new Image();
    img.src = mediaDirectory + file;
  });
}, { once: true });

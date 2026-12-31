// Device tests and image tools. Behavior lives in /tools/kit.js; parts of it come from Open Jellykit (MIT), see /open-source/.
import { scarfCredits } from "./scarf.mjs";
import { readFileSync } from "node:fs";
export const kitUrl = "https://kit.how-to-do.one/";
export const creditsRoute = "/open-source/";
const stat = (label, id, value = "—", note = "") => `<div><span>${label}</span><output id="${id}">${value}</output>${note ? `<small id="${note}"></small>` : ""}</div>`;
const drop = (id, accept, label, hint) => `<label class="kit-drop" id="${id}-drop"><input id="${id}" type="file" accept="${accept}" multiple><strong>${label}</strong><span>${hint}</span></label>`;

const keyRows = [
  "Escape F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12",
  "Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace",
  "Tab KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash",
  "CapsLock KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Enter",
  "ShiftLeft KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight",
  "ControlLeft MetaLeft AltLeft Space AltRight MetaRight ContextMenu ControlRight"
];
const navRows = ["PrintScreen ScrollLock Pause", "Insert Home PageUp", "Delete End PageDown", "", "- ArrowUp -", "ArrowLeft ArrowDown ArrowRight"];
const padRows = ["", "NumLock NumpadDivide NumpadMultiply NumpadSubtract", "Numpad7 Numpad8 Numpad9 NumpadAdd", "Numpad4 Numpad5 Numpad6 -", "Numpad1 Numpad2 Numpad3 NumpadEnter", "Numpad0 NumpadDecimal -"];
const capText = { Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/",
  ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", Escape: "Esc", Backspace: "Backspace", CapsLock: "Caps", ShiftLeft: "Shift", ShiftRight: "Shift", ControlLeft: "Ctrl", ControlRight: "Ctrl",
  AltLeft: "Alt", AltRight: "Alt", MetaLeft: "Win ⌘", MetaRight: "Win ⌘", ContextMenu: "Menu", PrintScreen: "PrtSc", ScrollLock: "ScrLk", Insert: "Ins", Delete: "Del", PageUp: "PgUp", PageDown: "PgDn",
  NumLock: "Num", NumpadDivide: "/", NumpadMultiply: "*", NumpadSubtract: "-", NumpadAdd: "+", NumpadEnter: "Enter", NumpadDecimal: "." };
const capWidth = { Backspace: 2, Tab: 1.5, Backslash: 1.5, CapsLock: 1.75, Enter: 2.25, ShiftLeft: 2.25, ShiftRight: 2.75, ControlLeft: 1.25, MetaLeft: 1.25, AltLeft: 1.25, Space: 6.25, AltRight: 1.25, MetaRight: 1.25, ContextMenu: 1.25, ControlRight: 1.25, Numpad0: 2, Escape: 1.5, F12: 1.5 };
const cap = (c) => c === "-" ? `<i style="--w:1"></i>` : `<b data-code="${c}" style="--w:${capWidth[c] || 1}">${(capText[c] || c.replace(/^(Key|Digit|Numpad)/, "")).replace("<", "&lt;")}</b>`;
const block = (rows, name) => `<div class="kit-keys-${name}">${rows.map((r) => `<div>${r.split(" ").filter(Boolean).map(cap).join("")}</div>`).join("")}</div>`;
export const keyCount = [...keyRows, ...navRows, ...padRows].join(" ").split(" ").filter((c) => c && c !== "-").length;

export const kitTools = [
{
  route: "/tools/speaker-test/", id: "speaker", group: "device", name: "Speaker Test",
  title: "Speaker Test – Check Left and Right Sound Online",
  description: "Play a tone through the left speaker, the right speaker or both. Check headphones, earbuds and stereo wiring in a few seconds, with nothing to install.",
  panel: `<section class="lab-panel" aria-label="Speaker test">
 <p class="kit-note"><strong>Turn your volume down first.</strong> Test tones can sound louder than music. Raise the volume slowly.</p>
 <div class="kit-speakers" aria-hidden="true"><div id="spk-left"><svg viewBox="0 0 48 48"><path d="M8 18v12h8l10 8V10L16 18z"/><path class="wave" d="M32 17a10 10 0 0 1 0 14M37 12a17 17 0 0 1 0 24"/></svg><span>Left</span></div><div id="spk-right"><svg viewBox="0 0 48 48"><path d="M8 18v12h8l10 8V10L16 18z"/><path class="wave" d="M32 17a10 10 0 0 1 0 14M37 12a17 17 0 0 1 0 24"/></svg><span>Right</span></div></div>
 <p class="kit-status" id="spk-status" role="status">Nothing is playing.</p>
 <div class="kit-actions"><button type="button" class="lab-primary" data-play="left">Left speaker</button><button type="button" class="lab-primary" data-play="right">Right speaker</button><button type="button" data-play="both">Both</button><button type="button" data-play="alternate">Left, then right</button><button type="button" data-play="sweep">Low to high sweep</button><button type="button" id="spk-stop" disabled>Stop</button></div>
 <label class="kit-range">Tone level <span id="spk-level-text">−24 dB</span><input id="spk-level" type="range" min="-60" max="-6" value="-24"></label>
 <p class="lab-muted" id="spk-output"></p>
</section>`,
  steps: ["Turn the volume down and put on your headphones, or sit between your speakers.", "Press **Left speaker**. You should hear three beeps on the left side only.", "Press **Right speaker** and listen for the same beeps on the right.", "Press **Left, then right** to hear the tone move from side to side.", "Press **Low to high sweep** to hear the range from deep bass to very high tones. Press **Stop** or Escape at any time."],
  sections: [
    ["What the results mean", `<ul><li><strong>Each tone comes from the correct side:</strong> the left and right channels work.</li><li><strong>The sides are swapped:</strong> the earbuds are in the wrong ears, or the speaker cables are crossed.</li><li><strong>Both tones come from the middle:</strong> the output is mono. A phone with one speaker, many Bluetooth speakers and the <em>Mono audio</em> accessibility setting all do this.</li><li><strong>One side is silent or weak:</strong> check the balance setting first, then clean the earbud mesh and try another cable or device.</li></ul>`],
    ["If one earbud is quiet", `<p>Test the same earbuds on a second device. If the quiet side stays quiet, the problem is in the earbud. If it moves or disappears, look at the first device's balance setting. For AirPods, try <a href="/guide/reset-airpods/">resetting them</a>. On a PC that does not connect at all, see <a href="/guide/airpods-not-connecting-windows-11/">AirPods not connecting to Windows 11</a>.</p>`],
    ["What this test cannot tell you", `<p>The page sends sound to each channel, but it cannot hear your speakers. You are the judge. The sweep is not a hearing test: very high tones fade for most adults, and small speakers play little below about 100 Hz.</p>`]],
  faqs: [["Why do I hear both sides when I press Left?", "Open speakers always reach both ears. Use headphones for a clear answer. If headphones still play both sides, look for a Mono audio setting in the accessibility options of your phone or computer."],
    ["Why do I hear nothing at all?", "Check that the tab and the device are not muted, that the right output is selected, and that the tone level is not too low. On an iPhone, also check the silent switch or Action button."],
    ["Does it work with Bluetooth headphones?", "Yes. Connect them before you press a button. A short delay at the start of the first beep is normal for Bluetooth."]],
  related: ["/tools/mic-camera-test/", "/guide/airpods-noise/", "/guide/reset-airpods/"]
},
{
  route: "/tools/mic-camera-test/", id: "mic", group: "device", name: "Mic and Camera Test",
  title: "Mic Test and Webcam Test – Check Before a Call",
  description: "See if your microphone picks up your voice, record a short clip and play it back, and preview your webcam. Sound and video stay on your device.",
  panel: `<section class="lab-panel" aria-label="Microphone and camera test">
 <div class="kit-two">
  <div class="kit-box"><h2>Microphone</h2>
   <div class="kit-actions"><button type="button" class="lab-primary" id="mic-start">Start microphone</button><button type="button" id="mic-record" disabled>Record 5 seconds</button></div>
   <label class="kit-field" id="mic-device-wrap" hidden>Microphone in use<select id="mic-device"></select></label>
   <div class="kit-meter" id="mic-meter" role="meter" aria-label="Microphone level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><b></b></div>
   <p class="kit-status" id="mic-status" role="status">The microphone is off. Your browser will ask for permission.</p>
   <audio id="mic-audio" controls hidden></audio>
   <p class="lab-muted" id="mic-info"></p>
  </div>
  <div class="kit-box"><h2>Camera</h2>
   <div class="kit-actions"><button type="button" class="lab-primary" id="cam-start">Start camera</button><label class="lab-check"><input id="cam-mirror" type="checkbox" checked> Mirror</label></div>
   <label class="kit-field" id="cam-device-wrap" hidden>Camera in use<select id="cam-device"></select></label>
   <div class="kit-video"><video id="cam-video" autoplay playsinline muted class="mirror"></video><span id="cam-empty">Camera is off</span></div>
   <p class="kit-status" id="cam-status" role="status">The camera is off. Your browser will ask for permission.</p>
  </div>
 </div>
</section>`,
  steps: ["Press **Start microphone** and choose **Allow** when the browser asks.", "Speak in your normal voice. The bar should move with every word.", "Press **Record 5 seconds**, say a sentence, then play the clip to hear how you sound to others.", "Press **Start camera** to see yourself and read the picture size.", "Press the same buttons again to turn the microphone and camera off."],
  sections: [
    ["The bar does not move", `<ol><li>Pick another device in <strong>Microphone in use</strong>. Laptops often choose a headset or monitor by mistake.</li><li>Look for a mute key or a mute switch on the headset cable.</li><li>Check the system permission. On Windows, open <strong>Settings › Privacy &amp; security › Microphone</strong>. On a Mac, open <strong>System Settings › Privacy &amp; Security › Microphone</strong> and allow your browser.</li><li>Close other apps that may hold the microphone, then reload this page.</li></ol>`],
    ["The camera stays black", `<p>Slide the privacy shutter open, close other video apps and choose the correct camera from the list. Some laptops also have a camera key that switches it off. If the picture is only dark, turn a second screen into a <a href="/whitescreen/screen-light/">light for your face</a>.</p>`],
    ["Is the recording private?", `<p>Yes. The sound level, the clip and the video preview are handled by your browser on this device. This page does not upload or save them. The clip disappears when you close the page.</p>`]],
  faqs: [["Why does my voice sound different in the clip?", "You normally hear your own voice through your bones as well as the air. A recording has only the sound in the air, so it sounds thinner. Others hear you the way the clip sounds."],
    ["Why is my picture mirrored?", "Most call apps show you a mirrored preview because it feels natural. Turn Mirror off to see what the other person sees."],
    ["How do I undo the permission?", "Select the icon next to the address in your browser and set Microphone and Camera back to Ask or Block."]],
  related: ["/tools/speaker-test/", "/guide/airpods-laptop/", "/guide/record-iphone-call/"]
},
{
  route: "/tools/keyboard-test/", id: "keyboard", group: "device", name: "Keyboard Test",
  title: "Keyboard Test – Check Every Key Online",
  description: "Press each key and watch it light up. Find dead keys, stuck keys and keys that type twice on a laptop or external keyboard.",
  panel: `<section class="lab-panel" aria-label="Keyboard test">
 <div class="lab-stats lab-touch-stats">${stat("Keys tested", "key-tested", "0", "key-total")}${stat("Held now", "key-held", "0")}${stat("Most held at once", "key-peak", "0")}${stat("Double presses", "key-double", "0")}</div>
 <p class="kit-status" id="key-status" role="status">Press any key to begin.</p>
 <div class="kit-keys" id="key-board" tabindex="0" aria-label="Diagram of a US keyboard. Keys fill in as you press them.">${block(keyRows, "main")}${block(navRows, "nav")}${block(padRows, "pad")}</div>
 <div class="lab-legend"><span><i class="lab-dot kit-now"></i> Held now</span><span><i class="lab-dot kit-ok"></i> Works</span><span><i class="lab-dot kit-bad"></i> Pressed twice very quickly</span></div>
 <div class="kit-actions"><button type="button" id="key-reset">Reset test</button></div>
 <p class="lab-muted" id="key-touch" hidden>This looks like a touch device. Connect a physical keyboard to use the test.</p>
</section>`,
  steps: ["Click once on the page so the browser receives your keys.", "Press every key, one at a time. A working key turns green.", "Look for keys that stay gray. Press them again, slightly to the left and right.", "Hold several keys together to see how many your keyboard can report at once.", "Press **Reset test** to start again with another keyboard."],
  sections: [
    ["How to read the result", `<ul><li><strong>Green:</strong> the browser received the key.</li><li><strong>Blue and never released:</strong> the key is stuck, or the computer missed the release. Tap it again.</li><li><strong>Orange:</strong> the same key arrived twice within 50 milliseconds. That is faster than people type and often means a worn or dirty switch.</li><li><strong>Gray after several presses:</strong> the key is dead, or the system keeps it for itself.</li></ul>`],
    ["Keys that may stay gray on a good keyboard", `<p>The browser cannot see every key. <strong>Fn</strong>, brightness and volume keys often never reach a web page. Windows and macOS can also hold back the Windows key, Print Screen or some function keys. A Mac laptop has no number pad, Insert or Print Screen key, so those stay gray too.</p>`],
    ["Before you replace the keyboard", `<p>Turn it off, hold it upside down and tap it gently, then use short bursts of compressed air around the bad key. Test the keyboard on a second computer. If a wireless keyboard misses keys, charge it or change the battery and move the receiver closer.</p>`]],
  faqs: [["Is anything I type recorded?", "No. The page keeps a count and the state of each key in the open tab. It does not save or send what you press. Even so, never type a real password into a test page."],
    ["Why do only some key combinations work?", "Many keyboards can report only a few keys at once in certain positions. This is called key rollover. It matters mainly for games."],
    ["My layout is not US. Does the test still work?", "Yes. The diagram follows the position of the key, not the letter printed on it. On a French keyboard, the key marked A lights up the position marked Q."]],
  related: ["/tools/mouse-double-click-test/", "/tools/touch-screen-test/", "/guide/slow-boot-mac/"]
},
{
  route: "/tools/mouse-double-click-test/", id: "mouse", group: "device", name: "Mouse Double Click Test",
  title: "Mouse Double Click Test – Find a Faulty Switch",
  description: "Click once and see if your mouse sends two clicks. Test the left, right, middle and side buttons and the scroll wheel in your browser.",
  panel: `<section class="lab-panel" aria-label="Mouse button test">
 <div class="lab-stats lab-touch-stats">${stat("Clicks", "mouse-clicks", "0")}${stat("Suspicious doubles", "mouse-doubles", "0")}${stat("Last gap", "mouse-gap")}${stat("Shortest gap", "mouse-min")}</div>
 <div class="kit-mouse">
  <div class="kit-click" id="mouse-area" tabindex="0" role="application" aria-label="Click area. Click here with any mouse button."><strong>Click here, one click at a time</strong><span>Try every button and the wheel</span></div>
  <ul class="kit-buttons" id="mouse-buttons"><li data-button="0">Left <b>0</b></li><li data-button="1">Middle <b>0</b></li><li data-button="2">Right <b>0</b></li><li data-button="3">Back <b>0</b></li><li data-button="4">Forward <b>0</b></li><li data-button="up">Wheel up <b>0</b></li><li data-button="down">Wheel down <b>0</b></li></ul>
 </div>
 <p class="kit-status" id="mouse-status" role="status">No clicks yet.</p>
 <label class="kit-range">Count as suspicious below <span id="mouse-limit-text">80 ms</span><input id="mouse-limit" type="range" min="30" max="150" step="5" value="80"></label>
 <div class="kit-actions"><button type="button" id="mouse-reset">Reset test</button></div>
</section>`,
  steps: ["Click the box with the left button. Make single, separate clicks, about one per second.", "Do this at least 30 times. A failing switch often misbehaves only now and then.", "Watch **Suspicious doubles**. On a healthy mouse it stays at 0.", "Repeat with the right, middle and side buttons, then roll the wheel both ways.", "Press and hold while you drag. A new click during the drag also points to a bad switch."],
  sections: [
    ["What counts as a bad double click?", `<p>The test measures the time between two presses of the same button. A quick, deliberate double click usually takes 100 to 300 milliseconds. A worn switch bounces and sends the second press much sooner, often within 50 milliseconds. The limit is set at 80 milliseconds. Lower it if you click very fast on purpose.</p>`],
    ["Rule out other causes", `<ol><li>Connect the mouse to another computer. If the problem follows the mouse, the switch is the likely cause.</li><li>Charge the mouse or change the battery, and move the receiver closer.</li><li>Update or remove the mouse software, then test again.</li><li>Check that files are not set to open with a single click.</li></ol>`],
    ["Can it be repaired?", `<p>Often, yes. A new switch costs little, but the job needs soldering. If your mouse is under warranty, ask for a replacement first. Our guide to <a href="/guide/repair-logitech-mx-anywhere-3-click-switch/">replacing the click switch in a Logitech MX Anywhere 3</a> shows what the work involves.</p>`]],
  faqs: [["The test shows no doubles, but my mouse still double-clicks. Why?", "The fault can come and go. Test for longer, after the mouse has been in use for a while, and try light and firm clicks. Also check the single-click setting in your file manager."],
    ["Does a trackpad work here?", "You can click with it, but tap-to-click is handled by software, so the timing says little about the hardware."],
    ["Why do the side buttons go back a page?", "Browsers use them for Back and Forward. The test tries to stop that inside the box. Some mouse software sends a keyboard shortcut instead, and then the buttons are not counted."]],
  related: ["/tools/keyboard-test/", "/guide/repair-logitech-mx-anywhere-3-click-switch/", "/tools/touch-screen-test/"]
},
{
  route: "/tools/heic-to-jpg/", id: "heic", group: "image", name: "HEIC to JPG Converter",
  title: "HEIC to JPG Converter – Free, No Upload",
  description: "Turn iPhone HEIC photos into JPG or PNG files in your browser. Convert one photo or a whole batch without uploading anything.",
  panel: `<section class="lab-panel" aria-label="HEIC converter">
 ${drop("heic-files", ".heic,.heif,image/heic,image/heif", "Choose HEIC photos", "or drop them here. They stay on your device.")}
 <div class="kit-options"><label class="kit-field">Save as<select id="heic-format"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option></select></label><label class="kit-range" id="heic-quality-wrap">JPG quality <span id="heic-quality-text">90</span><input id="heic-quality" type="range" min="50" max="100" value="90"></label></div>
 <p class="kit-status" id="heic-status" role="status">The converter (about 1.5 MB) loads when you add the first photo.</p>
 <ul class="kit-files" id="heic-list"></ul>
 <div class="kit-actions"><button type="button" class="lab-primary" id="heic-all" hidden>Download all (ZIP)</button><button type="button" id="heic-clear" hidden>Clear list</button></div>
</section>`,
  steps: ["Copy the HEIC photos to this device, or open this page on the phone that has them.", "Select **Choose HEIC photos** and pick one or more files.", "Leave **JPG quality** at 90 for a good balance, or choose PNG for a lossless copy.", "Wait for the preview, then select **Download** next to each photo.", "For several photos, use **Download all (ZIP)**."],
  sections: [
    ["What changes in the new file", `<p>The picture keeps its full size in pixels and the correct rotation. A JPG is often larger than the HEIC it came from, because HEIC compresses better. The new file does <strong>not</strong> contain the date, camera details or location of the original, so keep the HEIC file if those matter to you.</p>`],
    ["Make your iPhone take JPG photos", `<p>Open <strong>Settings › Camera › Formats</strong> and choose <strong>Most Compatible</strong>. New photos are then saved as JPG and use more space. Our guide explains <a href="/guide/heic-jpg/">every way to turn HEIC photos into JPG</a>, including the built-in tools on Windows and Mac.</p>`],
    ["If a photo does not convert", `<p>Check that the file ends in .heic or .heif and that it copied completely. Very large panoramas can need more memory than a phone browser allows, so try them on a computer. A Live Photo gives you the still picture only.</p>`]],
  faqs: [["Are my photos uploaded?", "No. The decoder is downloaded to your browser and the photos are converted on your device."],
    ["Does it work on an iPhone?", "Yes, in Safari. When you pick photos from the library, iOS may convert them to JPG by itself. In that case the page tells you the file is already a JPG. Pick the photo through the Files app to keep the HEIC format."],
    ["How many photos can I convert at once?", "There is no fixed limit. The page works through them one at a time. On a phone, batches of about 20 are safer."]],
  related: ["/guide/heic-jpg/", "/tools/compress-image/", "/tools/stitch-screenshots/"]
},
{
  route: "/tools/compress-image/", id: "compress", group: "image", name: "Image Compressor",
  title: "Image Compressor – Shrink JPG, PNG and WebP",
  description: "Make photos and screenshots smaller for email, forms and websites. Set the quality and size, compare the result and download. No upload.",
  panel: `<section class="lab-panel" aria-label="Image compressor">
 ${drop("comp-files", "image/jpeg,image/png,image/webp,image/avif,image/bmp", "Choose images", "JPG, PNG, WebP, AVIF or BMP. They stay on your device.")}
 <div class="kit-options"><label class="kit-field">Save as<select id="comp-format"><option value="same">Same as original</option><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option><option value="image/png">PNG</option></select></label><label class="kit-range">Quality <span id="comp-quality-text">80</span><input id="comp-quality" type="range" min="20" max="100" value="80"></label><label class="kit-field">Longest side<select id="comp-side"><option value="0">Keep original size</option><option value="3000">3000 px</option><option value="2048">2048 px</option><option value="1600">1600 px</option><option value="1200">1200 px</option><option value="800">800 px</option></select></label></div>
 <p class="kit-status" id="comp-status" role="status">Add an image to see how small it can get.</p>
 <ul class="kit-files" id="comp-list"></ul>
 <div class="kit-actions"><button type="button" class="lab-primary" id="comp-all" hidden>Download all (ZIP)</button><button type="button" id="comp-clear" hidden>Clear list</button></div>
</section>`,
  steps: ["Select **Choose images** and add one or more files.", "Start with quality 80. Most people cannot see the difference from the original.", "Choose a **Longest side** if the picture is much bigger than you need. This saves the most.", "Compare the old and new size next to each file.", "Download the files one by one or as a ZIP."],
  sections: [
    ["Which setting should I use?", `<div class="kit-table"><table><thead><tr><th>Use</th><th>Format</th><th>Quality</th><th>Longest side</th></tr></thead><tbody><tr><td>Email or messaging</td><td>JPG</td><td>75–80</td><td>1600 px</td></tr><tr><td>Online form with a size limit</td><td>JPG</td><td>70</td><td>1200 px</td></tr><tr><td>Photo on a website</td><td>WebP</td><td>75–80</td><td>1200–2048 px</td></tr><tr><td>Screenshot with small text</td><td>PNG or WebP</td><td>90</td><td>Original</td></tr></tbody></table></div>`],
    ["Why a PNG hardly shrinks", `<p>PNG keeps every pixel, so the quality slider does not affect it. A browser can only store the same pixels again. To make a photo saved as PNG much smaller, choose JPG or WebP. JPG has no transparency, so clear areas become white.</p>`],
    ["Good to know", `<p>If the new file would be larger than the original, the page keeps the original. Compressed copies do not include camera details or location, which is useful before you share a photo. Moving pictures, such as animated GIFs, are not supported because only the first frame would remain.</p>`]],
  faqs: [["Can I get under an exact size, such as 200 KB?", "Lower the longest side first, then the quality, and watch the size next to the file. It updates after each change."],
    ["Is there a limit on the number of files?", "No fixed limit. Very large pictures use a lot of memory on a phone, so add a few at a time there."],
    ["Can I open iPhone HEIC photos here?", "Convert them with the HEIC to JPG tool first. Then compress the JPG here if you need a smaller file."]],
  related: ["/tools/heic-to-jpg/", "/tools/stitch-screenshots/", "/guide/screenshot-windows/"]
},
{
  route: "/tools/stitch-screenshots/", id: "stitch", group: "image", name: "Stitch Screenshots",
  title: "Stitch Screenshots Into One Long Image",
  description: "Join screenshots top to bottom or side by side. Trim repeated bars, set the order and save one long PNG or JPG. Works on phone and computer.",
  panel: `<section class="lab-panel" aria-label="Screenshot stitcher">
 ${drop("st-files", "image/*", "Choose screenshots", "Add two or more. They stay on your device.")}
 <ul class="kit-files" id="st-list"></ul>
 <div class="kit-options"><label class="kit-field">Direction<select id="st-direction"><option value="v">Top to bottom</option><option value="h">Side by side</option></select></label><label class="kit-field">Trim top of images 2 and later (px)<input id="st-top" type="number" min="0" max="2000" value="0" inputmode="numeric"></label><label class="kit-field">Trim bottom of all but the last (px)<input id="st-bottom" type="number" min="0" max="2000" value="0" inputmode="numeric"></label><label class="kit-field">Space between (px)<input id="st-gap" type="number" min="0" max="200" value="0" inputmode="numeric"></label><label class="kit-field">Save as<select id="st-format"><option value="image/png">PNG</option><option value="image/jpeg">JPG</option></select></label></div>
 <p class="kit-status" id="st-status" role="status">Add at least two screenshots.</p>
 <div class="kit-preview" id="st-preview" hidden><canvas id="st-canvas" role="img" aria-label="Preview of the joined image"></canvas></div>
 <div class="kit-actions"><button type="button" class="lab-primary" id="st-save" hidden>Download image</button><button type="button" id="st-clear" hidden>Clear list</button></div>
</section>`,
  steps: ["Take the screenshots in order. Let each one overlap the last by a line or two.", "Select **Choose screenshots** and add all of them.", "Use the arrows to put them in the right order.", "Trim the status bar and toolbar that repeat in every screenshot. Watch the preview while you change the numbers.", "Select **Download image**."],
  sections: [
    ["How to find the right trim values", `<p>Start with the top. On a phone screenshot the status bar is often 100 to 180 pixels tall, and an app header adds to that. Raise the number until the repeated bar is gone at every join. Then do the same for the bottom toolbar. The same value is used for each image, so take all screenshots in the same app and in the same orientation.</p>`],
    ["When you do not need to stitch", `<p>Some devices can capture a whole page at once. Try that first: see how to take a <a href="/guide/full-page-screenshot-iphone/">full-page screenshot on iPhone</a>, or a scrolling capture on <a href="/guide/screenshot-windows/">Windows</a> and <a href="/guide/screenshot-mac/">Mac</a>. Stitching is useful for chats and apps where a full-page capture is not offered.</p>`],
    ["Size limits", `<p>Browsers limit how large one picture can be. If the result would be too big, the page scales it down and tells you. For very long chats, make two images instead of one.</p>`]],
  faqs: [["What if the screenshots have different widths?", "They are matched to the narrowest one when you stack them, or to the shortest one side by side. Nothing is stretched."],
    ["PNG or JPG?", "Choose PNG for sharp text. Choose JPG if the file is too large to send."],
    ["Are my chats uploaded?", "No. The images are joined on your device and are not sent anywhere."]],
  related: ["/guide/full-page-screenshot-iphone/", "/tools/compress-image/", "/guide/screenshot-chromebook/"]
}];

const howTo = { speaker: "How to test left and right speakers", mic: "How to test your microphone and camera", keyboard: "How to test a keyboard online", mouse: "How to test a mouse for double clicking",
  heic: "How to convert HEIC to JPG", compress: "How to make an image smaller", stitch: "How to stitch screenshots together" };
// A short answer that stands on its own, for readers in a hurry and for AI search.
const answer = {
  speaker: "To <strong>test your speakers online</strong>, lower the volume, press <em>Left speaker</em> and then <em>Right speaker</em>. Each beep should come only from the matching side. If both beeps come from the middle, the output is mono. If the sides are swapped, the earbuds or cables are the wrong way round.",
  mic: "To <strong>test your microphone and camera</strong>, press <em>Start microphone</em>, allow access and speak. If the bar moves, the microphone works. Record five seconds to hear how you sound, then press <em>Start camera</em> to see your picture and its size.",
  keyboard: "To <strong>test a keyboard online</strong>, press every key once. A key that works turns green. A key that stays gray after several presses may be dead, and a key that turns orange was received twice within 50 milliseconds, which often means a worn or dirty switch.",
  mouse: "To run a <strong>mouse double click test</strong>, click the box about 30 times, one click at a time. A healthy mouse shows 0 suspicious doubles. If one click is counted as two presses less than 80 milliseconds apart, the switch is probably failing.",
  heic: "To <strong>convert HEIC to JPG</strong>, choose your iPhone photos and wait for the preview, then download each JPG or all of them as a ZIP. The picture keeps its full size and is converted on your device, so nothing is uploaded.",
  compress: "To <strong>make an image smaller</strong>, choose the file, keep the quality near 80 and pick a longest side such as 1600 pixels. The page shows the old and new size at once. For photos, JPG or WebP shrinks far more than PNG.",
  stitch: "To <strong>stitch screenshots into one long image</strong>, add them in order, trim the status bar that repeats at the top of each one, check the preview and download a PNG or JPG. It works on a phone or computer and the pictures stay on your device."
};
const shotAlt = { speaker: "Speaker test playing a tone on the left side", mic: "Microphone level bar moving in the mic and camera test", keyboard: "Keyboard test with working keys in green and a double press in orange", mouse: "Mouse test warning about two presses very close together",
  heic: "HEIC to JPG converter with the photo picker, format and quality settings", compress: "Image compressor showing the size before and after", stitch: "Two screenshots joined into one long image with the repeated bar trimmed" };
export const toolShot = (route) => { const t = kitTools.find((x) => x.route === route); return t && { url: `/assets/img/tool-${t.id}.jpg`, alt: shotAlt[t.id] }; };
// Links from guides to the tool that helps with the same job.
const audio = 'Check each side with the <a href="/tools/speaker-test/">Speaker Test</a>, then see if the microphone picks you up with the <a href="/tools/mic-camera-test/">Mic and Camera Test</a>.';
const shots = 'Join several captures into one long picture with <a href="/tools/stitch-screenshots/">Stitch Screenshots</a>, or make a large file smaller with the <a href="/tools/compress-image/">Image Compressor</a>.';
export const guideTools = {
  "heic-jpg": 'Turn HEIC photos into JPG in your browser with the <a href="/tools/heic-to-jpg/">HEIC to JPG Converter</a>. Need a smaller file? Use the <a href="/tools/compress-image/">Image Compressor</a>. Your photos are not uploaded.',
  "airpods-laptop": audio, "airpods-noise": audio, "reset-airpods": audio, "airpods-not-connecting-windows-11": audio,
  "repair-logitech-mx-anywhere-3-click-switch": 'Confirm the fault before you open the mouse, and check the repair afterward, with the <a href="/tools/mouse-double-click-test/">Mouse Double Click Test</a>.',
  "unresponsive-touch": 'Find the exact area that does not respond with the <a href="/tools/touch-screen-test/">Touch Screen Test</a>.',
  "full-page-screenshot-iphone": shots, "screenshot-windows": shots, "screenshot-mac": shots, "screenshot-chromebook": shots
};
const bold = (t) => t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
export const kitGroups = { device: "Device tests", image: "Image tools" };
export const kitFaqSchema = (route, url) => {
  const t = kitTools.find((x) => x.route === route);
  return t ? [{ "@type": "HowTo", "@id": `${url}#howto`, name: howTo[t.id], description: t.description, image: new URL(toolShot(route).url, url).href, step: t.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s.replaceAll("**", "") })) },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: t.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : [];
};
export function renderKitTool(route, nameOf) {
  const t = kitTools.find((x) => x.route === route);
  return { title: t.title + " · how-to-do", description: t.description, html: `<div class="lab-page kit-page" data-kit="${t.id}"><nav class="lab-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/tools/">Tools</a> / ${t.name}</nav><h1 class="page-title">${t.name}</h1><p class="lede">${t.description}</p>${t.panel}<noscript><p>Enable JavaScript to use the interactive tool. The written guide is available without JavaScript.</p></noscript>
<article class="static prose lab-guide"><h2>Quick answer</h2><p>${answer[t.id]}</p><h2>${howTo[t.id]}</h2><ol>${t.steps.map((s) => `<li>${bold(s)}</li>`).join("")}</ol><figure class="shot"><img src="/assets/img/tool-${t.id}.webp" srcset="/assets/img/tool-${t.id}-480.webp 480w, /assets/img/tool-${t.id}.webp 1200w" sizes="(max-width: 780px) 100vw, 780px" width="1200" height="750" loading="lazy" alt="${shotAlt[t.id]}"></figure>${t.sections.map(([h, b]) => `<h2>${h}</h2>${b}`).join("")}<h2>Frequently asked questions</h2>${t.faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("")}<h2>Related</h2><p>${t.related.map((r) => `<a href="${r}">${nameOf(r)}</a>`).join(" · ")} · <a href="/tools/">All tools</a></p><p class="lab-muted">Parts of this tool use open-source code. See <a href="${creditsRoute}">credits and licenses</a>.</p></article></div>` };
}

// Questions written straight into the HTML of the older tools: <h3>question</h3><p>answer</p>.
export const htmlFaqSchema = (html, url) => {
  const part = html.split("<h2>Frequently asked questions</h2>")[1]?.split("<h2>")[0] || "", text = (s) => s.replace(/<[^>]+>/g, "").replaceAll("&amp;", "&").trim();
  const list = [...part.matchAll(/<h3>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gs)];
  return list.length ? [{ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: list.map(([, q, a]) => ({ "@type": "Question", name: text(q), acceptedAnswer: { "@type": "Answer", text: text(a) } })) }] : [];
};
const license = () => readFileSync(new URL("./open-jellykit-LICENSE.txt", import.meta.url), "utf8").replaceAll("&", "&amp;").replaceAll("<", "&lt;").trim();
export const renderCredits = () => ({ title: "Open-source credits · how-to-do", description: "The open-source projects used in the how-to-do online tools, with their copyright notices and licenses.",
  html: `<div class="static prose kit-credits"><p class="kicker">Credits</p><h1 class="page-title">Open-source credits</h1><p class="lede">Some of our online tools use code that others share freely. Thank you to the people who wrote it.</p>
<h2>Open Jellykit</h2><p>Parts of the speaker, microphone, keyboard, HEIC, compression and stitching tools are adapted from <a href="https://github.com/OpenJellyKit/openjellykit" rel="noopener">Open Jellykit</a> under the MIT License. The larger toolbox at <a href="${kitUrl}">kit.how-to-do.one</a> is a modified copy of the same project. how-to-do is not affiliated with Open Jellykit.</p><pre>${license()}</pre>
<h2>libheif and libde265</h2><p>The <a href="/tools/heic-to-jpg/">HEIC to JPG Converter</a> reads photos with libheif and libde265, which are licensed under the GNU Lesser General Public License, version 3. They are served as separate, unmodified files, so you can replace them with your own build.</p><ul><li><a href="/tools/vendor/heif/LICENSE.txt">License text</a></li><li><a href="/tools/vendor/heif/SOURCE.txt">Where the source code is and how it was built</a></li><li><a href="/tools/vendor/heif/third-party/libheif/COPYING.txt">libheif copying terms</a> · <a href="/tools/vendor/heif/third-party/libde265/COPYING.txt">libde265 copying terms</a></li></ul>${scarfCredits()}</div>` });

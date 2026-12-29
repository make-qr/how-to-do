window.SITE = {
  categories: [
    { slug: "iphone-ipad", name: "iPhone & iPad", blurb: "Calls, messages, cache, and the settings Apple buries one menu too deep." },
    { slug: "windows-pc", name: "Windows & PC", blurb: "Screenshots, updates, startup clutter, and the fixes you need before calling IT." },
    { slug: "mac-chromebook", name: "Mac & Chromebook", blurb: "Shortcuts for Apple and ChromeOS when a window freezes or you need a picture of the screen." },
    { slug: "apps-accounts", name: "Apps, Social & Accounts", blurb: "Leave an app, change a password, and close an account without losing the files you still want." },
    { slug: "internet-files", name: "Internet & Files", blurb: "Browsers, routers, and the small checks that keep a connection from going stale." },
    { slug: "airpods-watch", name: "AirPods & Apple Watch", blurb: "Pairing, noise control, and the reset that clears a stubborn Bluetooth ghost." },
    { slug: "everyday-skills", name: "Everyday Skills", blurb: "Small things worth knowing by heart, shown one move at a time." }
  ],
  series: [
    { slug: "screenshot-mastery", name: "Screenshot Mastery", blurb: "Every everyday way to grab the screen, from a full desktop to a phone recording.", category: "mac-chromebook" },
    { slug: "apple-device-tips", name: "Apple Device Tips", blurb: "Short setups for iPhone, AirPods, and Apple Pencil when the default is almost right.", category: "iphone-ipad" },
    { slug: "tech-troubleshooting", name: "Tech Troubleshooting Basics", blurb: "The first fixes worth trying before you reinstall anything.", category: "windows-pc" },
    { slug: "account-care", name: "Account Care", blurb: "Delete, lock, and replace logins without handing the account to the next person.", category: "apps-accounts" }
  ],
  guides: [
    {
      slug: "record-iphone-call",
      title: "How to Record a Phone Call on iPhone",
      dek: "Use the call controls Apple added in recent iOS versions, then find the audio and transcript in Notes.",
      category: "iphone-ipad",
      series: "apple-device-tips",
      minutes: 6,
      stepsCount: 6,
      level: "Easy",
      date: "2026-08-21",
      tone: 1,
      mark: "iOS",
      outcome: "You can start a recording from the call screen and open it later from Notes.",
      intro: "iOS can record a phone call on supported models and regions. The other person hears a notice that recording started. If the button is missing, Apple has not enabled the feature for that country or carrier.",
      steps: [
        { h: "Update before you look for the button", p: "Open Settings, tap General, then Software Update. Call recording lives on current iOS builds. An older phone will not grow the control after a settings toggle." },
        { h: "Place or answer the call", p: "Stay on the in-call screen. The record control sits with the usual mute, keypad, and speaker buttons. If you do not see it, the feature is unavailable for this region." },
        { h: "Tap record and leave the notice on", p: "Recording starts after a short spoken announcement. Do not try to silence that announcement. Hiding it can break the feature, and in many places recording without notice is not allowed." },
        { h: "Stop when the conversation is done", p: "Tap the record control again, or simply end the call. Stopping early keeps the file shorter and avoids capturing the next conversation by accident." },
        { h: "Open the note", p: "The recording lands in the Notes app, usually in a Call Recordings folder. Tap the note to play the audio. A transcript appears when your language is supported." },
        { h: "Save or share a copy", p: "Use the share sheet on the note if you need the audio in Files or Mail. Delete the note when you no longer need it. Notes can sync through iCloud, so a recording is not only on this phone." }
      ],
      tip: "Check local rules before you record. Some places require every person on the call to agree. The announcement is not a substitute for that judgment.",
      faqs: [
        { q: "Why is there no record button?", a: "Apple limits the feature by region. A missing button means this iPhone is outside a supported country, not that a hidden switch is off." },
        { q: "Does the other person know?", a: "Yes. iOS plays an announcement when recording starts. Both sides can hear it." }
      ]
    },
    {
      slug: "delete-instagram",
      title: "How to Delete Your Instagram Account",
      dek: "Close the account from a browser, not only the app, and decide what to download first.",
      category: "apps-accounts",
      series: "account-care",
      minutes: 7,
      stepsCount: 5,
      level: "Easy",
      date: "2026-07-02",
      tone: 2,
      mark: "IG",
      outcome: "The profile is scheduled for deletion instead of merely logged out.",
      intro: "Deleting the app leaves the account online. Instagram only removes a profile after you confirm deletion on the website while you are signed in.",
      steps: [
        { h: "Download anything you still want", p: "In the app, open Settings and privacy, then Accounts Center, then Your information and permissions, then Download your information. Wait for the file before you delete. Photos in the app are not a backup." },
        { h: "Sign in on the website", p: "Use a desktop or mobile browser and open instagram.com. Stay in the account you mean to close. A second saved login is the usual way people delete the wrong profile." },
        { h: "Open the deletion page", p: "Go to the accounts center deletion flow from Settings, or visit the delete-account page while signed in. The app’s “log out” button is not this page." },
        { h: "Choose a reason and your password", p: "Pick any reason, enter the password, and confirm. If you sign in with Facebook, you may be asked to confirm that login instead." },
        { h: "Wait out the grace period", p: "The profile is hidden and then removed after a waiting window. Logging back in during that window cancels the deletion. Leave the account alone if you want it gone." }
      ],
      tip: "Deactivating hides the profile and can be undone. Deletion is the path that removes the account after the waiting period.",
      faqs: [
        { q: "Will my photos disappear from other people’s phones?", a: "Copies they already saved stay with them. The live profile, posts, and messages tied to the account are what Instagram removes." },
        { q: "Can I reuse the username?", a: "Often yes, after the account is fully removed. Someone else can claim it too. Do not count on the name remaining reserved." }
      ]
    },
    {
      "slug": "screenshot-windows",
      "keyword": "how to screenshot on windows",
      "title": "How to Screenshot on Windows 11 and 10",
      "seoTitle": "How to Screenshot on Windows 11 & 10: All Shortcuts",
      "metaDescription": "Learn how to screenshot on Windows 11 and 10: Win + Shift + S for an area, Win + PrtSc to save a file, Alt + PrtSc for one window, and where screenshots go.",
      "dek": "Grab the whole screen, one window, or a rectangle, and know which shortcut saves a file.",
      "category": "windows-pc",
      "series": "screenshot-mastery",
      "minutes": 6,
      "stepsCount": 5,
      "level": "Easy",
      "date": "2026-06-18",
      "updated": "2026-12-29",
      "tone": 3,
      "mark": "Win",
      "image": "windows-screenshot-shortcuts",
      "alt": "Three Windows screenshot shortcuts: Win + Shift + S for an area, Win + PrtSc for the full screen and Alt + PrtSc for one window",
      "answer": "To screenshot on Windows, press Win + Shift + S and drag over the area you want. Press Win + Print Screen to save the whole screen as a file in Pictures > Screenshots, or Alt + Print Screen to copy only the active window. Paste a copied screenshot with Ctrl + V.",
      "outcome": "You can capture the screen and find the picture afterward.",
      "intro": "The quickest way to take a ***screenshot on Windows*** depends on what you need next: a file to keep, or a picture to paste. **Win + Shift + S** suits most jobs because you choose the area first. The other shortcuts help when you want *the full screen saved at once* or *just one window*.",
      "takeaways": [
        "**Win + Shift + S** captures an area, a window or the full screen.",
        "**Win + Print Screen** saves the full screen as a file straight away.",
        "**Alt + Print Screen** copies only the active window.",
        "Look for saved pictures in **Pictures > Screenshots**."
      ],
      "steps": [
        {
          "h": "Snip an area with Win + Shift + S",
          "p": "Press **Win + Shift + S** together. The screen dims and a small bar appears at the top. Drag a rectangle, or choose *window*, *full screen* or *freeform* on that bar.",
          "more": [
            "The picture goes to the clipboard and a notification appears. Click it to crop, draw or save a copy in **Snipping Tool**."
          ]
        },
        {
          "h": "Save the full screen with Win + Print Screen",
          "p": "Hold the Windows key and press **Print Screen** (often labeled *PrtSc* or *PrtScn*). The display dims for a moment and Windows saves a PNG in **Pictures > Screenshots**.",
          "more": [
            "On some laptops you also need to hold **Fn**, because Print Screen shares a key with another function."
          ]
        },
        {
          "h": "Capture one window with Alt + Print Screen",
          "p": "Click the window you want, then press **Alt + Print Screen**. Only that window is copied. Paste it into an email, chat or document with **Ctrl + V**."
        },
        {
          "h": "Use the Print Screen key by itself",
          "p": "On current versions of Windows 11, **Print Screen** opens the same snipping bar as Win + Shift + S. On Windows 10, or with that setting off, it copies the whole screen to the clipboard.",
          "more": [
            "To change it, open **Settings > Accessibility > Keyboard** and look for *Use the Print Screen key to open screen capture*."
          ]
        },
        {
          "h": "Capture a menu with a delay",
          "p": "Some menus close as soon as you press a key. Open **Snipping Tool** from Start, choose a delay such as *5 seconds*, select **New**, then open the menu and wait for the screen to dim."
        }
      ],
      "tip": "If you can’t find a screenshot, press Ctrl + V in a document first. It may be on the clipboard rather than in a folder.",
      "sections": [
        {
          "h": "Windows screenshot shortcuts at a glance",
          "table": {
            "head": [
              "Shortcut",
              "What it captures",
              "Where it goes"
            ],
            "rows": [
              [
                "Win + Shift + S",
                "Area, window or full screen",
                "Clipboard and Snipping Tool"
              ],
              [
                "Win + Print Screen",
                "Full screen",
                "File in Pictures > Screenshots"
              ],
              [
                "Alt + Print Screen",
                "Active window",
                "Clipboard"
              ],
              [
                "Print Screen",
                "Snipping bar, or the full screen on older setups",
                "Clipboard"
              ]
            ]
          }
        },
        {
          "h": "Where do screenshots go on Windows?",
          "p": [
            "Files from **Win + Print Screen** are in **Pictures > Screenshots**. Current versions of Snipping Tool also save image snips to the *Screenshots* folder automatically, and you can change the folder or turn this off in its settings.",
            "If OneDrive backs up your Pictures folder, open **OneDrive > Pictures > Screenshots** instead."
          ]
        },
        {
          "h": "Windows screenshot not working?",
          "list": [
            "**Nothing happens with PrtSc:** hold **Fn** as well, or use Win + Shift + S.",
            "**The picture is black:** some streaming apps block captures of protected video.",
            "**The snip is missing:** open Snipping Tool, then check its settings and the Screenshots folder.",
            "**You need a different size:** crop it in Snipping Tool, or measure the result with an [online ruler](/tools/online-ruler/)."
          ]
        },
        {
          "h": "Screenshots on other devices",
          "p": [
            "The keys are different elsewhere. See [how to screenshot on Mac](/guide/screenshot-mac/), [how to screenshot on a Chromebook](/guide/screenshot-chromebook/) and [how to take a full-page screenshot on iPhone](/guide/full-page-screenshot-iphone/). If a capture shows an odd dot, check your monitor with the [dead pixel test](/whitescreen/dead-pixel-test/): a screenshot never records a faulty pixel."
          ]
        }
      ],
      "faqs": [
        {
          "q": "What is the shortcut to screenshot on Windows 11?",
          "a": "Win + Shift + S. Drag over the area you want, or choose window or full screen on the bar at the top."
        },
        {
          "q": "How do I screenshot on Windows without the Print Screen key?",
          "a": "Use Win + Shift + S, or open Snipping Tool from the Start menu. Neither needs a Print Screen key."
        },
        {
          "q": "How do I screenshot only one monitor?",
          "a": "Press Win + Shift + S and drag over that monitor. Win + Print Screen captures all connected displays together."
        },
        {
          "q": "Can I copy text from a screenshot?",
          "a": "Yes, in current versions of Snipping Tool. Open the snip and select Text actions, then copy the text you need."
        }
      ],
      "related": [
        "screenshot-mac",
        "screenshot-chromebook",
        "record-screen-windows-11"
      ],
      "sources": [
        {
          "label": "Microsoft Support · Use Snipping Tool to capture screenshots",
          "url": "https://support.microsoft.com/en-us/windows/use-snipping-tool-to-capture-screenshots-00246869-1843-655f-f220-97299b865f6b"
        },
        {
          "label": "Microsoft Support · Keyboard shortcuts in Windows",
          "url": "https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec"
        }
      ]
    },
    {
      "slug": "screenshot-mac",
      "keyword": "how to screenshot on mac",
      "title": "How to Screenshot on Mac: Shortcuts, Saving and Fixes",
      "seoTitle": "How to Screenshot on Mac: Shortcuts & Save Tips",
      "metaDescription": "Learn how to screenshot on Mac or MacBook: full screen, selected area, window, clipboard, save location, and fixes for shortcuts that do not work.",
      "dek": "Take a screenshot on Mac or MacBook, capture exactly what you need, then save, find, copy, or edit it.",
      "category": "mac-chromebook",
      "series": "screenshot-mastery",
      "minutes": 6,
      "stepsCount": 6,
      "level": "Easy",
      "date": "2026-06-11",
      "updated": "2026-12-29",
      "tocSections": true,
      "tone": 4,
      "mark": "Mac",
      "image": "mac-screenshot-shortcuts",
      "alt": "Illustration of a Mac laptop with screenshot selection and the Shift, Command and number keys",
      "answer": "To screenshot on Mac, press Shift + Command + 3 for the entire screen, or Shift + Command + 4 to drag over part of the screen. Press Shift + Command + 4, then Space, to capture a window. Press Shift + Command + 5 for the Screenshot toolbar, or add Control to copy a capture to your clipboard instead of saving a file.",
      "outcome": "By default the screenshot appears on your desktop; if you choose another save location or use Control, it goes there or to the clipboard.",
      "intro": "A ***screenshot on Mac*** is useful when you need to show a colleague an error, save a receipt, or include an image in a tutorial. MacBook Air, MacBook Pro, iMac and desktop Macs use the same built-in shortcuts on a standard Mac keyboard. You do not need to install an app. Pick the capture method below for the type of screenshot you want; the methods are alternatives, not a sequence you have to complete. Keyboard and menu labels may differ by macOS version.",
      "takeaways": [
        "**Shift + Command + 3** captures everything on the display.",
        "**Shift + Command + 4** captures only the region you select; follow it with Space for a window.",
        "**Shift + Command + 5** opens the toolbar on macOS Mojave 10.14 or newer.",
        "Add **Control** to a capture shortcut if you want to *paste* rather than keep a file."
      ],
      "steps": [
        {
          "h": "Full-screen screenshot (Shift + Command + 3)",
          "p": "Press **Shift, Command and 3** together, then release them. macOS captures the screen immediately. On a Mac with multiple active displays, check for a separate capture for each display.",
          "more": [
            "Look for the small preview near the bottom-right. Click it if you need to mark up the screenshot, or leave it alone until it saves. The Desktop is the normal location when you have not changed the Screenshot settings.",
            "Use this shortcut for a complete workspace or an error that covers the screen. Hide any passwords, private messages or account details before capturing."
          ],
          "fig": {
            "src": "mac-screenshot-full-screen",
            "alt": "Mac display illustration with the whole screen outlined and Shift Command 3 keys",
            "cap": "Full-screen capture: Shift + Command + 3."
          }
        },
        {
          "h": "Screenshot a selected area (Shift + Command + 4)",
          "p": "Press **Shift + Command + 4**. Your pointer switches to a crosshair. Position it near one corner of the content, hold the mouse or trackpad button and drag to the opposite corner. Release to capture that rectangle.",
          "more": [
            "If you need to move your selection before the capture, keep the mouse button held and hold Space while dragging. Press Esc to back out and begin again.",
            "This is the most useful choice when only a chart, error dialog or short piece of text is relevant. Leave a little space around the important content so the image is easy to interpret."
          ],
          "fig": {
            "src": "mac-screenshot-selected-area",
            "alt": "Illustration of a crosshair and selection rectangle over part of a Mac screen",
            "cap": "Drag over the specific area rather than capturing the entire desktop."
          }
        },
        {
          "h": "Capture one window or menu (Shift + Command + 4, then Space)",
          "p": "Open the window or menu you want. Press Shift + Command + 4, release, then tap Space. You should see a camera pointer. Move it over the desired window and click when the correct window is highlighted.",
          "more": [
            "For a clean rectangular image without the surrounding drop shadow, hold Option as you click. To leave this mode without taking a screenshot, press Esc.",
            "A window capture is a good way to document an app without including your desktop background or other open windows."
          ],
          "fig": {
            "src": "mac-screenshot-window",
            "alt": "Illustration of a camera-shaped cursor highlighting a single Mac app window",
            "cap": "Window capture: highlight the window and click."
          }
        },
        {
          "h": "Copy a screenshot and paste it on Mac",
          "p": "Add Control to the capture shortcut. For the entire display, press Control + Shift + Command + 3. For a portion, use Control + Shift + Command + 4, then select the area. To copy a window, use the latter combination followed by Space and click the window.",
          "more": [
            "Switch to an app that accepts images, place the cursor where the image belongs, and press Command + V. For example, paste into a document, an email draft or Notes.",
            "If you used the basic shortcut instead, you can also use the screenshot thumbnail: Control-click it and choose Save to Clipboard. The clipboard is temporary; copying another item can replace the image. If you need a permanent file, save it to a folder instead."
          ]
        },
        {
          "h": "Use the Screenshot app (Shift + Command + 5)",
          "p": "On macOS Mojave 10.14 and newer, press **Shift + Command + 5**. At the toolbar, select entire screen, selected window or selected portion, then click Capture. If you cannot use the keyboard shortcut, search Spotlight for Screenshot, or open it from Applications > Utilities.",
          "more": [
            "The toolbar also includes screen-recording tools. Be sure you are selecting a still screenshot rather than a video recording if you only want an image.",
            "Open Options to choose a timer, the save location, and whether to display the thumbnail. A short delay lets you open a menu before taking a screenshot."
          ],
          "fig": {
            "src": "mac-screenshot-toolbar",
            "alt": "Illustration of the Mac Screenshot toolbar with screen, window, area, Options and Capture controls",
            "cap": "Screenshot toolbar for capture modes and save options."
          }
        },
        {
          "h": "Save and find screenshots on Mac",
          "p": "If you did not change the Screenshot settings, look on the **Desktop** in Finder. The file name contains the capture date and time. Double-click the image to inspect it in Preview. If you added Control, use Command + V in a suitable app instead; a separate saved file may not exist.",
          "more": [
            "To save future screenshots to a different folder, open Shift + Command + 5, select Options, then choose a location under Save to. Choose Other Location and select a folder such as Documents/Screenshots if you want a dedicated folder. Capture a test image, then open that folder in Finder to confirm the setting.",
            "For an existing screenshot, locate it in Finder and move it to your chosen folder. If the Desktop is synced with iCloud Drive, check the Desktop folder in Finder rather than assuming the image was deleted."
          ]
        }
      ],
      "tip": "If your goal is to share the image immediately, copy to the clipboard. If you must keep a record or send the original file later, choose a dedicated save folder.",
      "sections": [
        {
          "h": "Mac screenshot shortcuts cheat sheet",
          "table": {
            "head": [
              "What you want",
              "Keyboard shortcut",
              "Result"
            ],
            "rows": [
              [
                "Full display",
                "Shift + Command + 3",
                "Image file"
              ],
              [
                "Selected region",
                "Shift + Command + 4",
                "Draw a capture rectangle"
              ],
              [
                "Window or menu",
                "Shift + Command + 4, then Space",
                "Click the highlighted window"
              ],
              [
                "Full display to clipboard",
                "Control + Shift + Command + 3",
                "Paste with Command + V"
              ],
              [
                "Selected area to clipboard",
                "Control + Shift + Command + 4",
                "Select the area, then paste"
              ],
              [
                "Screenshot toolbar",
                "Shift + Command + 5",
                "Choose mode, save location or timer"
              ]
            ]
          }
        },
        {
          "h": "How to crop, annotate or change the file format",
          "p": [
            "To adjust an image right after taking it, open the floating thumbnail. If it has already disappeared, open the saved file in Preview. Use the Markup controls to highlight a detail or crop the image. Save a copy if you need to preserve the unedited screenshot.",
            "The standard screenshot is normally PNG. On supported models running macOS Tahoe 26 or later, the Screenshot app offers SDR (PNG) and HDR (HEIF) capture settings. If a website needs a JPEG instead, open the file in Preview, choose File > Export, and select JPEG. Verify the new file before deleting the original.",
            "Before sharing a troubleshooting screenshot, cover personal information with solid shapes or crop it away, and check the exported image. For other devices, compare our guides to [taking a screenshot on Windows](/guide/screenshot-windows/) and [capturing a Chromebook screen](/guide/screenshot-chromebook/), or save a [full page on iPhone](/guide/full-page-screenshot-iphone/). To rule out a display fault, run the [dead pixel test](/whitescreen/dead-pixel-test/): a faulty pixel never shows up in a screenshot."
          ]
        },
        {
          "h": "Mac screenshot not working? Check these first",
          "list": [
            "Test Shift + Command + 3 on your ordinary Desktop. If only one app is affected, the app may restrict screenshots (for example, certain video playback windows). Do not assume the keyboard is broken.",
            "Open System Settings > Keyboard > Keyboard Shortcuts > Screenshots. Verify that the shortcuts are enabled and that another keyboard command is not using the same combination. Older macOS versions put these settings under System Preferences.",
            "Try the Screenshot app via Spotlight. If it opens, check Options > Save to and take a test screenshot. A file in an unexpected location can look like a failed capture.",
            "If the image went to the clipboard, paste it using Command + V. If you do not see the corner preview, check Show Floating Thumbnail in the toolbar Options.",
            "If a key is unresponsive, test the keyboard with a simple text entry and try another working keyboard. Save open work before restarting your Mac."
          ]
        },
        {
          "h": "Choose the right method for a real task",
          "p": [
            "For a bug report, capture the window and include only the relevant error. For a quick note to a colleague, select an area and copy it to the clipboard. For a record you need next month, save to a dated folder. If you need a moving demonstration rather than a still picture, use the screen recording controls in Screenshot instead."
          ]
        }
      ],
      "faqs": [
        {
          "q": "How do I save a screenshot on Mac?",
          "a": "Use Shift + Command + 3 or Shift + Command + 4 without Control. The file normally saves to your Desktop. To choose another folder, open Shift + Command + 5 > Options > Save to."
        },
        {
          "q": "Where are screenshots saved on Mac?",
          "a": "The default place is the Desktop. If you changed the location in the Screenshot toolbar, check the folder you selected under Options > Save to."
        },
        {
          "q": "How do I copy and paste a screenshot on a Mac?",
          "a": "Add Control to Shift + Command + 3 for the entire display or Shift + Command + 4 for a selected area. Then paste into an app that accepts images using Command + V."
        },
        {
          "q": "How do I take a screenshot on a MacBook without using shortcuts?",
          "a": "On macOS Mojave or later, open Spotlight, search for Screenshot and open the app, or find it under Applications > Utilities. Select a capture method and click Capture."
        },
        {
          "q": "What is the Mac equivalent of Print Screen?",
          "a": "Shift + Command + 3 captures the full screen. Shift + Command + 4 captures a selected area. A Mac does not need a dedicated Print Screen key."
        },
        {
          "q": "Why is my screenshot missing from the Desktop?",
          "a": "The save location may have changed, or you may have copied the screenshot to the clipboard. Check Shift + Command + 5 > Options > Save to, then take a test screenshot."
        },
        {
          "q": "Why is my screenshot black or blank?",
          "a": "Some protected media apps prevent screen capture. Try capturing your Desktop to determine whether the shortcut itself works, and respect the affected app’s capture restrictions."
        },
        {
          "q": "Can I take a screenshot of one window without its shadow?",
          "a": "Yes. Use Shift + Command + 4, then Space. Hold Option while clicking the highlighted window to capture it without the shadow."
        }
      ],
      "related": [
        "screenshot-windows",
        "screenshot-chromebook",
        "force-quit-mac"
      ],
      "sources": [
        {
          "label": "Apple Support · Take a screenshot on Mac",
          "url": "https://support.apple.com/en-us/102646"
        },
        {
          "label": "Apple Mac User Guide · Take screenshots or screen recordings on Mac",
          "url": "https://support.apple.com/guide/mac-help/take-a-screenshot-mh26782/mac"
        }
      ]
    },
    {
      slug: "install-git-windows",
      title: "How to Install Git on Windows 11",
      dek: "Put Git on the PATH so Terminal, PowerShell, and editors can all see the same git command.",
      category: "windows-pc",
      series: null,
      minutes: 8,
      stepsCount: 4,
      level: "Medium",
      date: "2026-09-03",
      tone: 5,
      mark: "Git",
      outcome: "git --version prints a version number in a new terminal window.",
      intro: "Windows does not ship Git. The official installer is enough for most people. Package managers work too, but only if you already use one.",
      steps: [
        { h: "Download the installer from git-scm.com", p: "Get the Windows 64-bit installer from the Git site. Skip random mirrors. The file name looks like Git-2.x.x-64-bit.exe." },
        { h: "Run it and keep the PATH option", p: "Accept the license. On the PATH screen, choose “Git from the command line and also from 3rd-party software.” That is the choice editors expect. The other defaults are fine for a first install." },
        { h: "Finish and open a new terminal", p: "Close any terminal that was already open. PATH changes apply to new windows only. Open Terminal or PowerShell from Start." },
        { h: "Check the command", p: "Type git --version and press Enter. You should see a version line. Then run git config --global user.name and git config --global user.email once, using the name and address you want on commits." }
      ],
      tip: "If Windows asks for a credential later, Git Credential Manager is already part of the official installer. Sign in when a browser window opens.",
      faqs: [
        { q: "PowerShell says git is not recognized.", a: "The terminal was open during install, or PATH was not selected. Open a fresh window. If it still fails, rerun the installer and choose the PATH option." },
        { q: "Do I need Git Bash?", a: "It comes with the installer and is useful, but Windows Terminal works once Git is on PATH." }
      ]
    },
    {
      slug: "update-chrome",
      title: "How to Update Google Chrome",
      dek: "Make Chrome install the version it already downloaded, then confirm the number in About.",
      category: "internet-files",
      series: null,
      minutes: 4,
      stepsCount: 4,
      level: "Easy",
      date: "2026-05-14",
      tone: 6,
      mark: "Web",
      outcome: "About Chrome shows that the browser is up to date.",
      intro: "Chrome updates itself, then waits for a restart. An old tab can sit on a vulnerable version for weeks if the browser never fully quits.",
      steps: [
        { h: "Open the menu", p: "Click the three dots at the top right. If an update is waiting, the icon is colored. Green, orange, and red only describe how long the update has been sitting there." },
        { h: "Choose Help, then About Google Chrome", p: "Chrome starts checking as soon as this page opens. Let the bar finish. You do not need to download a new installer for a normal update." },
        { h: "Relaunch", p: "Click Relaunch when it appears. Chrome reopens the same windows. A pending download finishes only after this restart." },
        { h: "Read the version", p: "The About page should say Chrome is up to date and show a version number. If it keeps failing, check that a work policy is not freezing updates, or that the disk is not full." }
      ],
      tip: "Quit every Chrome window, including one sitting in the system tray, if Relaunch seems to do nothing.",
      faqs: [
        { q: "Work Chrome will not update.", a: "A company policy can pin the version. About Chrome usually says that updates are managed by your organization. You cannot override that on a managed profile." },
        { q: "Is a fresh download safer?", a: "Use it only when About Chrome cannot reach Google. Get the installer from google.com/chrome, not from a search ad." }
      ]
    },
    {
      slug: "router-firmware",
      title: "How to Update Your Router Firmware",
      dek: "Sign in to the router you actually own, install the vendor file, and wait without unplugging it.",
      category: "internet-files",
      series: null,
      minutes: 12,
      stepsCount: 5,
      level: "Medium",
      date: "2026-04-09",
      tone: 2,
      mark: "Net",
      outcome: "The admin page shows a newer firmware date or version than before.",
      intro: "A router update is a vendor file for that exact model. The right page is printed on the sticker under the device, or in the ISP app if they supplied the box.",
      steps: [
        { h: "Find the model", p: "Look at the label on the router for the brand and full model, including letters at the end. A file for a similar model can brick the device. Photograph the label before you start." },
        { h: "Connect with a cable if you can", p: "Plug a computer into a LAN port. Wi-Fi drops while the router restarts, and a wireless admin session is the one most likely to die mid-update." },
        { h: "Open the admin page", p: "Try the address on the sticker, often 192.168.1.1 or 192.168.0.1. Sign in with the admin password on that sticker, or the one you set. This is not your Wi-Fi password in every brand." },
        { h: "Use the built-in updater first", p: "Look for Administration, Advanced, or Firmware. If the page can check the vendor automatically, use that. Otherwise download the file only from the maker’s support site, matching the model, and upload it there." },
        { h: "Wait through the reboot", p: "Leave the power connected for several minutes after the bar hits 100%. The lights will blink and the Wi-Fi name may vanish, then return. Sign in again and confirm the new version." }
      ],
      tip: "If an ISP owns the router, update it from their app. Uploading a retail firmware onto a locked ISP unit often fails or voids support.",
      faqs: [
        { q: "The page will not load.", a: "You may be on a guest network, a VPN, or cellular data. Join the main Wi-Fi or use a cable, and pause the VPN." },
        { q: "It never came back.", a: "Wait ten minutes. Then power-cycle once. If the admin page is still gone, use the vendor’s recovery tool for that model rather than flashing random files." }
      ]
    },
    {
      slug: "windows-firewall",
      title: "How to Turn On the Windows Firewall",
      dek: "Check the three network profiles and switch Microsoft Defender Firewall back on.",
      category: "windows-pc",
      series: "tech-troubleshooting",
      minutes: 5,
      stepsCount: 4,
      level: "Easy",
      date: "2026-03-22",
      tone: 3,
      mark: "FW",
      outcome: "Domain, private, and public profiles show the firewall as on.",
      intro: "Windows has one firewall with three profiles. A laptop can be protected at home and wide open on public Wi-Fi if only one profile was changed.",
      steps: [
        { h: "Open Windows Security", p: "Search for Windows Security and open it. Choose Firewall & network protection. You will see Domain, Private, and Public networks." },
        { h: "Open each profile that says Off", p: "Click the profile, then switch Microsoft Defender Firewall on. Repeat for every profile that was off. Public is the one that matters on cafe and hotel Wi-Fi." },
        { h: "Leave a third-party suite alone", p: "If another security app manages the firewall, Windows will say so. Turning on both filters at once causes odd blocks. Use that app’s own switch instead." },
        { h: "Review a block only when something breaks", p: "Come back to this page and open “Allow an app through firewall” if a known program stops connecting. Add the app, do not turn the whole firewall off to test it." }
      ],
      tip: "A VPN or “tune-up” tool is a common reason the firewall was disabled. After you turn it back on, see whether that tool switches it off again.",
      faqs: [
        { q: "The switch snaps back to off.", a: "Security software or a workplace policy is winning. Check the other antivirus, or ask IT if the PC is enrolled." },
        { q: "Does the firewall replace updates?", a: "No. It filters connections. You still want Windows Update and current apps." }
      ]
    },
    {
      slug: "windows-update",
      title: "How to Fix a Windows Update Error",
      dek: "Clear a stuck download, restart the update services, and read the code before you reinstall Windows.",
      category: "windows-pc",
      series: "tech-troubleshooting",
      minutes: 12,
      stepsCount: 5,
      level: "Medium",
      date: "2026-08-02",
      tone: 1,
      mark: "Upd",
      outcome: "Windows Update either finishes or shows a specific error you can look up.",
      intro: "Most failures are a full disk, a pending restart, or a broken download. The error code on the Windows Update page is more useful than a generic retry.",
      steps: [
        { h: "Write down the code", p: "Open Settings, Windows Update. If it failed, note the code, such as 0x80070002. Click Retry once after a restart so you are not chasing a stale message." },
        { h: "Free a few gigabytes", p: "Updates unpack into a temporary folder. Empty the Recycle Bin and remove large unused files until the system drive has several gigabytes free." },
        { h: "Restart, then try again", p: "A restart finishes the previous update that is blocking the next one. Shut down fully. Fast startup can leave the old session half-open." },
        { h: "Run the troubleshooter", p: "Search for “Troubleshoot settings,” open Other troubleshooters, and run Windows Update. It restarts the update services and clears a stuck queue." },
        { h: "Retry from Windows Update", p: "Go back to Settings and check again. If the same code returns, search that code on Microsoft’s support site. A repair install is the later step, not the first." }
      ],
      tip: "Pause updates only to get through a deadline. A pause that lasts for weeks is how a machine collects a pile of failed patches.",
      faqs: [
        { q: "It fails at the same percentage.", a: "Unplug extra disks and docks, then retry on a cable instead of weak Wi-Fi. A drop at the same percent is often the download, not the PC." },
        { q: "Should I delete SoftwareDistribution?", a: "Let the troubleshooter do that. Deleting the folder by hand while services are running just makes the next error harder to read." }
      ]
    },
    {
      slug: "debloat-windows",
      title: "How to Debloat Windows 11",
      dek: "Remove the apps you never open and stop the startup items that only slow the sign-in.",
      category: "windows-pc",
      series: "tech-troubleshooting",
      minutes: 13,
      stepsCount: 4,
      level: "Medium",
      date: "2026-07-19",
      tone: 4,
      mark: "11",
      outcome: "Fewer store apps launch at startup, and the Start menu is shorter.",
      intro: "You can lighten Windows without a random “debloat script.” Scripts that turn off security, updates, or the store tend to break the next feature update.",
      steps: [
        { h: "Uninstall apps from Installed apps", p: "Open Settings, Apps, Installed apps. Sort by size or name. Uninstall games, trials, and toolbars you recognize and do not want. Leave Microsoft Store, your browser, and anything labeled as a driver." },
        { h: "Turn off startup apps", p: "In the same Apps area, open Startup. Disable chat apps, updaters, and launchers you do not need the second you sign in. You can still open them later from Start." },
        { h: "Unpin the Start menu", p: "Right-click tiles you never use and choose Unpin. This does not uninstall them. It only stops the menu from advertising them." },
        { h: "Leave security and updates on", p: "Do not disable Windows Update, Defender, or the firewall to “save resources.” If a PC is still slow after the cleanup, check Task Manager for a disk that is full or a single app using the CPU." }
      ],
      tip: "A new Windows feature update can restore some inbox apps. Repeating the uninstall is safer than locking the system with a script.",
      faqs: [
        { q: "An uninstall button is missing.", a: "That package is part of Windows. Unpin it. Removing system packages with PowerShell can remove the Settings page that would let you undo it." },
        { q: "Is a debloat tool fine if it is popular?", a: "Read what it disables. If it turns off Defender, Windows Update, or telemetry you cannot switch back on, skip it." }
      ]
    },
    {
      slug: "deleted-messages-iphone",
      title: "How to See Deleted Messages on iPhone",
      dek: "Open Recently Deleted in Messages. That folder is the only built-in place iOS keeps them.",
      category: "iphone-ipad",
      series: "apple-device-tips",
      minutes: 9,
      stepsCount: 4,
      level: "Easy",
      date: "2026-05-28",
      tone: 5,
      mark: "Msg",
      outcome: "You can recover a thread that is still inside the 30-day folder.",
      intro: "Messages does not hide a second archive. If you deleted a conversation, it sits in Recently Deleted for a limited time, then it is gone from the phone.",
      steps: [
        { h: "Open Messages filters", p: "In the Messages list, tap Filters in the top corner, or tap Edit and then Show Recently Deleted if your iOS version puts it there." },
        { h: "Tap Recently Deleted", p: "The folder lists conversations removed in the last few weeks. If the folder is empty, the messages were deleted too long ago or were erased with “Delete and Report.”" },
        { h: "Recover the thread", p: "Open the conversation, tap Recover, and confirm. It returns to the main list. Recovering does not restore a message the other person deleted on their own phone." },
        { h: "Check a backup only if the folder failed", p: "An iCloud or computer backup made before the delete can hold the old thread. Restoring a full backup replaces the phone’s current data, so it is a last resort, not a preview." }
      ],
      tip: "There is no Apple setting that reads someone else’s deleted chats. If it is not in Recently Deleted or your own backup, it is not on this iPhone.",
      faqs: [
        { q: "How long do they stay?", a: "Recently Deleted keeps items for about 30 days, then removes them automatically." },
        { q: "Can a third-party app pull them back?", a: "Apps that promise hidden message recovery are not using an Apple feature. Stick to Recently Deleted and your own backups." }
      ]
    },
    {
      slug: "reset-network-iphone",
      title: "How to Reset Network Settings on iPhone",
      dek: "Wipe saved Wi-Fi passwords and VPN profiles when the phone joins a network and still has no internet.",
      category: "iphone-ipad",
      series: "tech-troubleshooting",
      minutes: 7,
      stepsCount: 4,
      level: "Easy",
      date: "2026-04-30",
      tone: 6,
      mark: "Wi-Fi",
      outcome: "Radios return to defaults and you rejoin Wi-Fi with the password.",
      intro: "Reset Network Settings does not erase photos or apps. It does forget every Wi-Fi password, VPN, and custom DNS on the phone.",
      steps: [
        { h: "Try one toggle first", p: "Turn Airplane Mode on for fifteen seconds, then off. If only one network is broken, forget that network under Wi-Fi and join it again. Use the full reset when several networks fail." },
        { h: "Open Transfer or Reset", p: "Go to Settings, General, then Transfer or Reset iPhone. Tap Reset, then Reset Network Settings. On older iOS the row is labeled Reset and sits directly under General." },
        { h: "Enter the passcode", p: "Confirm the reset. The phone restarts. Cellular settings from a carrier profile may need a moment to return." },
        { h: "Join Wi-Fi again", p: "Open Settings, Wi-Fi, pick the network, and type the password. Reinstall a VPN app’s profile if you use one. Personal Hotspot passwords on this phone are reset too." }
      ],
      tip: "Write down the home Wi-Fi password before you start if it is not saved anywhere else. The iPhone will not show it to you after the reset.",
      faqs: [
        { q: "Did this delete my pictures?", a: "No. Network reset leaves photos, messages, and apps. Erase All Content and Settings is the dangerous row on that same screen." },
        { q: "Cellular data is still dead.", a: "Toggle Cellular Data, reseat a physical SIM if you have one, and check for a carrier settings update under General, About." }
      ]
    },
    {
      slug: "block-sites-chrome",
      title: "How to Block Websites on Chrome",
      dek: "Use a supervised Google account when you need a block that survives a new window.",
      category: "internet-files",
      series: null,
      minutes: 6,
      stepsCount: 4,
      level: "Easy",
      date: "2026-02-17",
      tone: 1,
      mark: "Stop",
      outcome: "A chosen site does not load in the supervised Chrome profile.",
      intro: "Chrome itself has no secret block list for a normal adult profile. The durable control is Family Link on a supervised account, or a site blocker you install on purpose for your own habits.",
      steps: [
        { h: "Decide who the block is for", p: "For a child, use a Google account you supervise with Family Link. For your own distraction list, a reputable site-blocker extension is the lighter option. A hosts-file edit is easy to forget you made." },
        { h: "Add the site in Family Link", p: "Open familylink.google.com, pick the child, then Manage settings, Filters on Google Chrome, and Manage sites. Add the address and set it to Block." },
        { h: "Turn on supervision in Chrome", p: "On the child’s device, sign into Chrome with that supervised account. Blocks apply to that profile. A different Chrome profile, or another browser, is outside this list." },
        { h: "Test in a new tab", p: "Visit the site. Chrome should show a block page. If it opens, you are in an unsupervised profile or the address you blocked was only one subdomain." }
      ],
      tip: "Blocking one hostname does not block the whole company. Add the addresses you actually see in the address bar.",
      faqs: [
        { q: "Can I do this without another Google account?", a: "An extension can hide sites in your own profile. It is not a parental control. Anyone who can open Extensions can remove it." },
        { q: "Will this block the site on a phone?", a: "Family Link covers supervised Chrome on that child’s devices. A desktop extension stays on that desktop profile." }
      ]
    },
    {
      "slug": "screenshot-chromebook",
      "keyword": "how to screenshot on chromebook",
      "title": "How to Screenshot on a Chromebook",
      "seoTitle": "How to Screenshot on a Chromebook: Full or Partial",
      "metaDescription": "Learn how to screenshot on a Chromebook with the Screenshot key or Ctrl + Show windows, capture part of the screen, and find the file in Downloads.",
      "dek": "Capture the full screen, one window or a selected area, then find the file in Downloads.",
      "category": "mac-chromebook",
      "series": "screenshot-mastery",
      "minutes": 5,
      "stepsCount": 4,
      "level": "Easy",
      "date": "2026-01-20",
      "updated": "2026-12-29",
      "tone": 2,
      "mark": "CrOS",
      "image": "chromebook-screenshot-keys",
      "alt": "Chromebook screenshot keys: the Screenshot key, Ctrl + Show windows, and Ctrl + Shift + Show windows",
      "answer": "To screenshot on a Chromebook, press Ctrl + Show windows for the full screen. Press Ctrl + Shift + Show windows, or the Screenshot key if your keyboard has one, to choose a full, partial or window capture. The image is saved in Downloads and copied to the clipboard.",
      "outcome": "The image is saved in Downloads and copied to your clipboard.",
      "intro": "A ***Chromebook screenshot*** uses the **Show windows** key, the one with a *rectangle and two lines* in the top row. Newer models may also have a dedicated **Screenshot key** with a camera icon. Both work without installing anything.",
      "takeaways": [
        "**Ctrl + Show windows** captures the full screen.",
        "**Ctrl + Shift + Show windows** opens the capture menu.",
        "On an external keyboard, use **F5** in place of Show windows.",
        "Files go to **Downloads** unless you pick another folder."
      ],
      "steps": [
        {
          "h": "Capture the full screen",
          "p": "Press **Ctrl + Show windows**. A preview appears in the corner when the capture is done."
        },
        {
          "h": "Capture part of the screen",
          "p": "Press the **Screenshot key**, or **Ctrl + Shift + Show windows**. In the menu at the bottom choose *partial screenshot*, drag over the area and select **Capture**.",
          "more": [
            "Drag the corners to adjust the area before you capture it."
          ]
        },
        {
          "h": "Capture one window",
          "p": "Open the same menu, choose *window screenshot* and click the window you want. This leaves out the shelf and the wallpaper."
        },
        {
          "h": "Find or paste the picture",
          "p": "Open **Files > Downloads**, or press **Ctrl + V** to paste the picture where you need it. To use another folder, open the capture menu and look in its settings."
        }
      ],
      "tip": "No keyboard at hand? Select the time at the bottom right, then Screen capture.",
      "sections": [
        {
          "h": "Chromebook screenshot shortcuts",
          "table": {
            "head": [
              "What you want",
              "Chromebook keyboard",
              "External keyboard"
            ],
            "rows": [
              [
                "Full screen",
                "Ctrl + Show windows",
                "Ctrl + F5"
              ],
              [
                "Part of the screen or a window",
                "Ctrl + Shift + Show windows",
                "Ctrl + Shift + F5"
              ],
              [
                "Capture menu",
                "Screenshot key",
                "Ctrl + Shift + F5"
              ]
            ]
          }
        },
        {
          "h": "Chromebook screenshot not working?",
          "list": [
            "**The page reloads:** you pressed *Refresh*, not Show windows. They sit close together.",
            "**Nothing is saved:** check the folder chosen in the capture menu and the free space in Files.",
            "**School or work Chromebook:** an administrator can turn screenshots off."
          ]
        },
        {
          "h": "Record the screen instead",
          "p": [
            "Open the capture menu with **Ctrl + Shift + Show windows**, choose *Screen record* and select the full screen, an area or a window. Stop the recording with the button at the bottom right."
          ]
        },
        {
          "h": "Screenshots on other devices",
          "p": [
            "Compare the steps for [Windows](/guide/screenshot-windows/), [Mac](/guide/screenshot-mac/) and [full pages on iPhone](/guide/full-page-screenshot-iphone/). To check a Chromebook display, open the [white screen](/whitescreen/)."
          ]
        }
      ],
      "faqs": [
        {
          "q": "Where is the Show windows key?",
          "a": "In the top row, usually where F5 sits on other keyboards. It shows a rectangle with two lines beside it."
        },
        {
          "q": "Where do Chromebook screenshots go?",
          "a": "To the Downloads folder in the Files app, unless you chose another folder. They are also copied to the clipboard."
        },
        {
          "q": "How do I screenshot on a Chromebook with a Windows keyboard?",
          "a": "Press Ctrl + F5 for the full screen or Ctrl + Shift + F5 for the capture menu."
        },
        {
          "q": "Why can’t I take screenshots on my school Chromebook?",
          "a": "The school may have turned the feature off. Ask the administrator; there is no personal setting that overrides it."
        }
      ],
      "related": [
        "screenshot-windows",
        "screenshot-mac",
        "full-page-screenshot-iphone"
      ],
      "sources": [
        {
          "label": "Google · Take a screenshot or record your screen",
          "url": "https://support.google.com/chromebook/answer/10474268?hl=en"
        }
      ]
    },
    {
      slug: "force-quit-mac",
      title: "How to Force Quit on a Mac",
      dek: "Close one frozen app without restarting, then restart if the whole Mac stopped drawing windows.",
      category: "mac-chromebook",
      series: "tech-troubleshooting",
      minutes: 6,
      stepsCount: 4,
      level: "Easy",
      date: "2026-03-08",
      tone: 3,
      mark: "Quit",
      outcome: "The stuck app closes and the rest of the Mac keeps running.",
      intro: "Force quit throws away unsaved work in that app. Try a normal Quit first. Use the force option when the beachball never ends.",
      steps: [
        { h: "Use the keyboard", p: "Press Option + Command + Escape. The Force Quit window lists running apps. Select the one that is stuck and click Force Quit." },
        { h: "Or use the Apple menu", p: "Click the Apple logo and choose Force Quit. It is the same window. You cannot force quit Finder this way in older habits: select Finder and the button becomes Relaunch." },
        { h: "Watch the Dock", p: "A frozen app often shows a dot that never clears. After it quits, the dot disappears. Open the app again and see if the document recovered from an autosave." },
        { h: "Restart if the pointer is stuck", p: "If you cannot click anything, hold the power button until the Mac turns off, wait a few seconds, and turn it on. That is a last step, not the way to close one app." }
      ],
      tip: "Activity Monitor, in Applications then Utilities, can quit a helper process. Sort by CPU if the fan is loud and no window looks stuck.",
      faqs: [
        { q: "Will I lose the file?", a: "Unsaved changes in that app are usually lost. Pages, TextEdit, and some others reopen a recovered copy. Do not count on it." },
        { q: "Force Quit will not open.", a: "The Mac is stuck below the window server. Use the power button to shut down, as in the last step." }
      ]
    },
    {
      slug: "reset-airpods",
      title: "How to Reset AirPods",
      dek: "Forget them on the iPhone, then reset the case so the next phone gets a clean pair.",
      category: "airpods-watch",
      series: "apple-device-tips",
      minutes: 7,
      stepsCount: 5,
      level: "Easy",
      date: "2026-06-02",
      tone: 4,
      mark: "Pods",
      outcome: "AirPods show the setup animation and pair as a new device.",
      intro: "A reset clears Bluetooth pairings stored in the case. It does not fix a dead battery. Charge first if either bud or the case is empty.",
      steps: [
        { h: "Put both buds in the case and close the lid", p: "Wait thirty seconds. This is the ordinary reconnect, and it solves a bud that simply slept. Continue only if they still fail." },
        { h: "Forget the device on your phone", p: "Open Settings, Bluetooth, tap the info button beside the AirPods, and choose Forget This Device. On a Mac, remove them from System Settings, Bluetooth." },
        { h: "Reset the case", p: "Put both AirPods in the case, close the lid, wait 30 seconds, then open the lid. Press and hold the setup button on the back for about 15 seconds, until the status light flashes amber, then white." },
        { h: "Pair again", p: "Hold the open case near the iPhone. The animation should appear. Tap Connect. If you use Find My, you may need to remove the old pair there before the animation returns." },
        { h: "Rejoin other devices", p: "Automatic switching follows the Apple ID. Non-Apple phones need a new Bluetooth pair from their own settings after this reset." }
      ],
      tip: "Amber then white is the reset. A light that never changes usually means the case battery is too low. Charge for fifteen minutes and try again.",
      faqs: [
        { q: "Only one AirPod plays.", a: "Check the balance slider in Bluetooth settings for the AirPods, and clean the mesh on the quiet bud. A reset is next if the bud still will not show a battery reading." },
        { q: "They pair to the wrong iPhone.", a: "Forget them on the other phone that shares your iCloud account, then pair beside the phone you want." }
      ]
    },
    {
      slug: "clear-cache-iphone",
      title: "How to Clear Cache on iPhone",
      dek: "Clear the browser website data you mean to clear, and offload a heavy app before you erase the phone.",
      category: "iphone-ipad",
      series: "tech-troubleshooting",
      minutes: 7,
      stepsCount: 4,
      level: "Easy",
      date: "2026-02-02",
      tone: 5,
      mark: "Cache",
      outcome: "Safari or one app drops stored website data without a full erase.",
      intro: "iOS does not have one “clear cache” switch for every app. Safari has website data. Most other apps clear their own storage from inside the app, or when you offload them.",
      steps: [
        { h: "Clear Safari", p: "Open Settings, Apps, Safari, then Advanced or the Safari history section depending on your iOS version. Choose Clear History and Website Data if you want cookies and saved logins in Safari gone. This signs you out of sites in Safari." },
        { h: "Clear one site only", p: "Settings, Safari, Advanced, Website Data. Search for the site, swipe left, and delete it. Other logins stay." },
        { h: "Offload a bloated app", p: "Settings, General, iPhone Storage. Tap the app. Offload App removes the program and keeps its documents. Delete App removes both. Reinstall from the App Store after an offload." },
        { h: "Empty the app’s own cache", p: "Social and map apps often have a clear-cache row in their settings. Use that before you delete the app. iOS will not show a folder of cache files you can drag to the trash." }
      ],
      tip: "Low storage is more often photos and messages than Safari. Check iPhone Storage’s list before you wipe browser data you still need.",
      faqs: [
        { q: "Will this delete my photos?", a: "No. Safari website data and an app offload leave the Photos library alone." },
        { q: "Chrome on iPhone is separate.", a: "Open Chrome, then Settings, Privacy and Security, then Clear Browsing Data. The iOS Safari switch does not empty Chrome." }
      ]
    },
    {
      slug: "screen-record-iphone",
      title: "How to Screen Record on iPhone",
      dek: "Add the control to Control Center, start a recording, and pull the video from Photos.",
      category: "iphone-ipad",
      series: "screenshot-mastery",
      minutes: 6,
      stepsCount: 4,
      level: "Easy",
      date: "2026-01-08",
      tone: 6,
      mark: "Rec",
      outcome: "A video of the screen is saved in Photos.",
      intro: "Screen Recording is a Control Center button, not a camera mode. The first time you use it, iOS asks whether the microphone should be included.",
      steps: [
        { h: "Add the button", p: "Open Settings, Control Center, and add Screen Recording. On newer iOS, Control Center controls are edited from the Control Center page directly." },
        { h: "Start from Control Center", p: "Swipe down from the top-right corner on Face ID phones, or up from the bottom on the Home button. Tap the record icon. A three-second countdown gives you time to leave Control Center." },
        { h: "Turn the microphone on only if you need it", p: "Press and hold the record button to see the microphone switch. Leave it off when you are capturing a silent demo. Leave it on when you are explaining the screen out loud." },
        { h: "Stop and find the video", p: "Tap the red status bar or the Control Center button again to stop. Photos files the video in Recents. Trim it in Photos with the edit tools." }
      ],
      tip: "Some apps, especially paid video, show a black screen in the recording. That is the app blocking capture, not a broken Control Center button.",
      faqs: [
        { q: "There is no sound in the video.", a: "The microphone was off, or the app blocked internal audio. Record again with the mic enabled if your voice is enough." },
        { q: "The button is missing.", a: "It was never added, or a Focus mode is hiding controls. Edit Control Center and add Screen Recording again." }
      ]
    },
    {
      slug: "airpods-noise",
      title: "How to Use Noise Cancellation on AirPods",
      dek: "Switch among noise cancellation, transparency, and off from the iPhone or the stem.",
      category: "airpods-watch",
      series: "apple-device-tips",
      minutes: 5,
      stepsCount: 3,
      level: "Easy",
      date: "2026-05-02",
      tone: 1,
      mark: "ANC",
      outcome: "You can change noise control without taking the AirPods out.",
      intro: "Noise cancellation is on AirPods Pro and AirPods Max. Standard AirPods do not have it. If the control is missing, the pair you are wearing does not support the feature.",
      steps: [
        { h: "Use the volume slider", p: "With the AirPods in your ears, open Control Center and press and hold the volume slider. The noise-control buttons appear: Noise Cancellation, Transparency, and Off." },
        { h: "Or press the stem", p: "On AirPods Pro, press and hold the stem to cycle the modes you left enabled. Choose which modes are in that cycle under Settings, Bluetooth, the info button, then the AirPods’ press-and-hold settings." },
        { h: "Leave Adaptive on if you like", p: "Newer Pro models add Adaptive, which mixes cancellation and transparency. Turn it on from the same Control Center card. Turn it off when you want full cancellation on a flight." }
      ],
      tip: "A poor seal makes cancellation feel weak. Try another tip size. The fit test is in Bluetooth settings for the AirPods.",
      faqs: [
        { q: "I only see Off and Transparency.", a: "Those are AirPods without Pro noise cancellation, or one bud is not connected. Check both battery readings." },
        { q: "It switches by itself.", a: "Automatic switching or Adaptive audio is on. Turn Adaptive off, and check Conversation Awareness in the AirPods settings." }
      ]
    },
    {
      slug: "apple-pencil",
      title: "How to Connect Apple Pencil to iPad",
      dek: "Attach the pencil magnetically, or plug the older one into the port, until the Pair button appears.",
      category: "airpods-watch",
      series: "apple-device-tips",
      minutes: 5,
      stepsCount: 4,
      level: "Easy",
      date: "2026-04-12",
      tone: 2,
      mark: "Pen",
      outcome: "The pencil shows a battery in Widgets and draws in Notes.",
      intro: "Each Pencil generation pairs differently. A second-generation pencil sticks to the side. A USB-C or first-generation pencil uses a plug. The iPad model decides which pencil fits.",
      steps: [
        { h: "Confirm the pair", p: "Check Apple’s compatibility list for your iPad model. A Pencil that physically does not sit on the magnet is the wrong generation, not a dead battery." },
        { h: "Attach a magnetic Pencil", p: "Set Bluetooth on. Snap the pencil to the magnetic edge. A Pair button appears on screen. Tap it. The pencil charges while it is attached." },
        { h: "Plug a Pencil that uses a cable or cap", p: "Remove the cap and plug the pencil into the iPad, or use the USB-C cable. Tap Pair. Unplug after pairing. Charge it the same way later." },
        { h: "Test in Notes", p: "Open Notes and write. If the pencil pairs but will not draw, look in Settings, Apple Pencil, and make sure Scribble or Only Draw with Apple Pencil is set the way you expect." }
      ],
      tip: "If Pair never appears, forget the pencil under Settings, Bluetooth, charge it for ten minutes, and attach it again.",
      faqs: [
        { q: "It pairs and then disconnects.", a: "The battery is nearly empty, or another iPad nearby is grabbing it. Charge on the right iPad and forget the pencil on the other one." },
        { q: "Hover works on one iPad and not another.", a: "Hover needs a recent iPad Pro or Air and a matching Pencil. Older iPads still draw without hover." }
      ]
    },
    {
      slug: "fix-gps",
      title: "How to Fix GPS on iPhone",
      dek: "Give the map permission to use location, then reset location services if the dot stays in the wrong city.",
      category: "iphone-ipad",
      series: "tech-troubleshooting",
      minutes: 8,
      stepsCount: 4,
      level: "Easy",
      date: "2026-03-01",
      tone: 3,
      mark: "GPS",
      outcome: "Maps shows a blue dot that moves when you do.",
      intro: "A wrong pin is usually permission, a case that covers the antennas, or a confused location cache. Hardware failure is the rare case.",
      steps: [
        { h: "Check the app permission", p: "Open Settings, Privacy & Security, Location Services. Turn Location Services on. Open Maps and set it to While Using the App. Precise Location should be on for navigation." },
        { h: "Step outside", p: "GPS needs a view of the sky. Test on a sidewalk, not in a parking garage. Take off a thick metal case for the test." },
        { h: "Toggle location and restart", p: "Switch Location Services off, wait ten seconds, switch it on, and restart the phone. Open Maps and tap the location arrow." },
        { h: "Reset location warnings", p: "If the dot is still stuck, go to Settings, General, Transfer or Reset iPhone, Reset, and choose Reset Location & Privacy. Apps will ask for location permission again. Your photos stay." }
      ],
      tip: "Date and time set to automatic helps. A wrong manual time zone makes some location fixes look broken.",
      faqs: [
        { q: "Maps works and another app does not.", a: "That app has its own permission. Set it to Precise Location in the Location Services list." },
        { q: "The dot is a few streets off.", a: "Wi-Fi and Bluetooth positioning do that indoors. Outdoors, give it a minute. Calibration improves if you walk with Maps open." }
      ]
    },
    {
      slug: "change-password",
      title: "How to Change a Password You Still Know",
      dek: "Replace a reused password from the account’s own security page, then store the new one in a manager.",
      category: "apps-accounts",
      series: "account-care",
      minutes: 6,
      stepsCount: 4,
      level: "Easy",
      date: "2026-08-28",
      tone: 4,
      mark: "Key",
      outcome: "The account uses a new unique password and the old one no longer signs in.",
      intro: "Changing a password is different from resetting one you forgot. If you still know it, you should not need a reset email. Go to the service while you are already signed in.",
      steps: [
        { h: "Open the real security page", p: "Use a bookmark or type the site yourself. Account menus hide the control under Password, Security, or Login & recovery. Ignore a link in an unexpected email." },
        { h: "Enter the current password", p: "The site should ask for the password you know, and sometimes a second factor. If it only asks for an email code, stop and confirm you are on the right site." },
        { h: "Save a new unique password", p: "Let a password manager generate it. Do not add a 1 to the old password. Sign out of other sessions if the page offers that, especially after a shared computer." },
        { h: "Update the places that stored the old one", p: "Phones, browsers, and mail apps will start failing. Replace the saved password there. Remove the old entry so autofill does not keep offering it." }
      ],
      tip: "Turn on a second factor after the change. A new password does not help if the same mailbox is the only thing protecting it.",
      faqs: [
        { q: "I do not know the current password.", a: "Use the service’s forgot-password flow on its real site. This guide assumes you can still sign in." },
        { q: "The site mailed me a new password.", a: "Legitimate sites send a reset link, not a finished password. If a message contains a password, do not use it. Go to the site directly." }
      ]
    }
  ]
};

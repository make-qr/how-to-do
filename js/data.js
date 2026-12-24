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
      slug: "screenshot-windows",
      title: "How to Screenshot on Windows",
      dek: "Grab the whole screen, one window, or a rectangle, and know which shortcut saves a file.",
      category: "windows-pc",
      series: "screenshot-mastery",
      minutes: 6,
      stepsCount: 5,
      level: "Easy",
      date: "2026-06-18",
      tone: 3,
      mark: "Win",
      outcome: "You can capture the screen and find the picture afterward.",
      intro: "Windows 11 gives you a snip bar, a clipboard copy, and a saved file. They are three different shortcuts. Mixing them up is why a screenshot seems to vanish.",
      steps: [
        { h: "Snip a region with Win + Shift + S", p: "Press the Windows key, Shift, and S together. The screen dims and a small bar appears. Drag a rectangle, or pick the window and full-screen icons on that bar. The image is copied, and a preview pops up." },
        { h: "Copy the entire screen with Print Screen", p: "Press PrtSc. Nothing flashes. The picture is on the clipboard. Open Paint or a document and press Ctrl + V to see it." },
        { h: "Save a file with Win + Print Screen", p: "Hold the Windows key and tap Print Screen. The display blinks. Windows writes a PNG into Pictures, then Screenshots." },
        { h: "Capture one window", p: "Click the window you want, then press Alt + Print Screen. Paste with Ctrl + V. This ignores the other monitors and the desktop around that window." },
        { h: "Delay a shot in Snipping Tool", p: "Open Snipping Tool from Start when you need a menu that disappears on click. Set a delay of a few seconds, start the snip, open the menu, and wait for the screen to dim." }
      ],
      tip: "Win + Shift + S copies. Win + Print Screen saves. If you cannot find a file, try pasting before you search the disk.",
      faqs: [
        { q: "Where did the file go?", a: "Only Win + Print Screen and the Snipping Tool save button write a file. Look in Pictures\\Screenshots. A plain PrtSc shot exists only on the clipboard until you paste it." },
        { q: "Can I map Print Screen to the snip bar?", a: "Yes. In Settings, open Bluetooth & devices, then Keyboard, and turn on the option that uses the Print Screen key to open screen capture." }
      ]
    },
    {
      slug: "screenshot-mac",
      title: "How to Screenshot on Mac",
      dek: "Capture the full display, one window, or a selection, and change the save folder if the desktop is a mess.",
      category: "mac-chromebook",
      series: "screenshot-mastery",
      minutes: 6,
      stepsCount: 4,
      level: "Easy",
      date: "2026-06-11",
      tone: 4,
      mark: "Mac",
      outcome: "A PNG lands on the desktop, or on the clipboard if you hold Control.",
      intro: "Mac screenshots all start with Shift + Command. The third key decides what you capture. A thumbnail appears in the corner so you can edit before the file is written.",
      steps: [
        { h: "Full screen", p: "Press Shift + Command + 3. Each display is saved as its own PNG on the desktop. The filename starts with “Screenshot” and the date." },
        { h: "A selected area", p: "Press Shift + Command + 4. Drag across the region you want. Press Escape if you change your mind before you release the mouse." },
        { h: "One window", p: "Press Shift + Command + 4, then tap the space bar. The pointer becomes a camera. Click the window. The shot includes the window shadow unless you hold Option while clicking." },
        { h: "Copy instead of saving", p: "Add Control to any of those shortcuts. The image goes to the clipboard so you can paste it into Mail, Notes, or a chat. Change the default folder from the screenshot toolbar: press Shift + Command + 5 and pick Options." }
      ],
      tip: "Shift + Command + 5 opens the toolbar for timers and screen recording. Use it when the thing you need is not on screen yet.",
      faqs: [
        { q: "The shortcut does nothing.", a: "Open System Settings, Keyboard, Keyboard Shortcuts, and Screenshots. Another app may have taken those keys. Reset them or turn the conflicting shortcut off." },
        { q: "Can I screenshot the Touch Bar?", a: "On older MacBook Pro models, press Shift + Command + 6. Newer MacBooks do not have a Touch Bar." }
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
      slug: "screenshot-chromebook",
      title: "How to Screenshot on a Chromebook",
      dek: "Use the same key combo for a full screen or a dragged selection, then open the file from the shelf.",
      category: "mac-chromebook",
      series: "screenshot-mastery",
      minutes: 5,
      stepsCount: 3,
      level: "Easy",
      date: "2026-01-20",
      tone: 2,
      mark: "CrOS",
      outcome: "A PNG is saved in Downloads and a preview sits on the shelf.",
      intro: "Chromebook keyboards print a rectangle on the key above the number row, usually where F5 would be. That is the screenshot key. External keyboards use a function-key equivalent.",
      steps: [
        { h: "Capture everything", p: "Press Ctrl + the overview/screenshot key. On many models that is Ctrl + F5. The screen flashes and a thumbnail appears at the bottom." },
        { h: "Capture a region", p: "Press Ctrl + Shift + the screenshot key. The pointer changes. Drag around the area you want. Click a window to grab just that window when the highlight appears." },
        { h: "Open the file", p: "Click the preview to annotate, or open the Files app and look in Downloads. Names start with “Screenshot”. Partial shots and full shots land in the same folder." }
      ],
      tip: "On an external keyboard, try Ctrl + F5 and Ctrl + Shift + F5. The overview key is the one that shows all windows.",
      faqs: [
        { q: "Nothing happens.", a: "You may be holding the Search key instead of Ctrl, or the function-key row is in media mode. Hold the Search key as a modifier only if your keyboard map says so in Settings, Keyboard." },
        { q: "Can I record the screen too?", a: "Yes. Press Shift + Ctrl + the screenshot key to start a recording, then stop it from the panel." }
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

(function () {
  const drop = new Set([
    "install-git-windows",
    "update-chrome",
    "router-firmware",
    "windows-firewall",
    "change-password"
  ]);
  const guides = window.SITE.guides.filter((g) => !drop.has(g.slug));
  const instagram = guides.find((g) => g.slug === "delete-instagram");
  if (instagram) instagram.series = "account-deletion";
  const pencil = guides.find((g) => g.slug === "apple-pencil");
  if (pencil) pencil.category = "iphone-ipad";

  function add(guide) {
    guide.stepsCount = guide.steps.length;
    guides.push(guide);
  }

  add({
    slug: "install-claude-code",
    title: "How to Install Claude Code on Windows 11",
    dek: "Put the official command-line tool on your PATH, then start it inside a project folder.",
    category: "windows-pc",
    series: null,
    minutes: 8,
    level: "Medium",
    date: "2026-09-12",
    tone: 5,
    mark: "CLI",
    outcome: "A new terminal accepts the claude command and opens a sign-in window.",
    intro: "Claude Code is a terminal app. Windows 11 already has Terminal. You install the tool from the publisher, then open a fresh window so PATH updates apply.",
    steps: [
      { h: "Open Windows Terminal", p: "Search for Terminal and open it. If you have never used a terminal, leave the default PowerShell tab. You do not need a separate Git install just to start the official setup." },
      { h: "Run the publisher install", p: "Use the install command on Anthropic's Claude Code page, not a reposted script from a forum. The installer adds the claude command. Approve the Windows prompt if it asks." },
      { h: "Open a new terminal", p: "Close the window you installed from and open Terminal again. Type claude and press Enter. An old window will still say the command is missing." },
      { h: "Sign in and pick a folder", p: "Complete the browser sign-in. Start the tool from the project folder you want it to read. Do not point it at Windows or Program Files." }
    ],
    tip: "If the command is still missing, the terminal was already open during install. A brand-new window is the whole fix.",
    faqs: [
      { q: "Does this change my other apps?", a: "It adds one command and a sign-in. It does not replace Windows Terminal or your editor." },
      { q: "Can I use it without an account?", a: "The tool asks you to sign in before it will run. Use the account the publisher expects." }
    ]
  });

  add({
    slug: "java4shell",
    title: "How to Check and Patch Java4Shell (CVE-2026-114938)",
    dek: "Find the Java runtime your app really uses, then install the fixed release from the vendor.",
    category: "internet-files",
    series: "tech-troubleshooting",
    minutes: 12,
    level: "Hard",
    date: "2026-12-11",
    tone: 2,
    mark: "Java",
    outcome: "The app reports a Java version the vendor lists as fixed, after a restart.",
    intro: "This is a patch check, not a breakdown of the bug. You only need to know whether Java is installed, which build it is, and whether the vendor has a newer build for CVE-2026-114938.",
    steps: [
      { h: "See if Java is on the machine", p: "Open a terminal and run java -version. Also check the app's own settings or install folder. A PC can have one Java for the terminal and another bundled inside a server." },
      { h: "Read the vendor advisory", p: "Open the advisory for CVE-2026-114938 from the Java vendor or the app maker. Note the release they say is fixed. Ignore posts that offer a demo of the bug." },
      { h: "Install that release", p: "Download the update from the vendor site that matches your app. Replace the runtime the app is configured to use. A second, unused Java install does not patch the one that is running." },
      { h: "Restart and read the version again", p: "Restart the app or service. Run java -version, or the app's version page, and confirm the string matches the fixed release. If it does not, the old runtime is still first on PATH." }
    ],
    tip: "If you do not run Java at all, there is nothing to patch. The version after a restart is the check that counts.",
    faqs: [
      { q: "A scanner only printed the CVE name.", a: "That is a hint to look, not a finished update. Confirm the running version against the advisory." },
      { q: "Should I turn Java off instead?", a: "If nothing you use needs it, uninstalling the unused runtime is fine. If an app needs Java, update it rather than deleting it." }
    ]
  });

  add({
    slug: "ruby2shell",
    title: "How to Check and Patch Ruby2Shell (CVE-2026-132825)",
    dek: "Check the Ruby your project loads, then move to the release the advisory marks as fixed.",
    category: "internet-files",
    series: "tech-troubleshooting",
    minutes: 12,
    level: "Hard",
    date: "2026-12-11",
    tone: 3,
    mark: "Ruby",
    outcome: "ruby -v, inside the app's environment, shows the fixed release.",
    intro: "Ruby apps often carry their own version through a version manager. The system Ruby and the app Ruby are frequently different. Patch the one the app boots.",
    steps: [
      { h: "Ask the project which Ruby it uses", p: "In the project folder, run ruby -v. If the project has a version file, read that too. A global ruby -v from another folder can lie." },
      { h: "Match it to the advisory", p: "Look up CVE-2026-132825 on the Ruby project or your host's security page. Write down the fixed version. Skip any write-up that walks through an attack." },
      { h: "Install the fixed Ruby and update gems the app pins", p: "Use the same version manager the project already uses. Then install the dependency updates the advisory names, from the normal package source." },
      { h: "Restart the app", p: "Stop the process and start it again so it cannot keep the old interpreter in memory. Check ruby -v in that environment one more time." }
    ],
    tip: "A container or deploy image can still be old after your laptop is fixed. Rebuild that image from the same updated Ruby.",
    faqs: [
      { q: "We do not run Ruby.", a: "Then this advisory is not about this machine. A gem folder left over from an old tutorial is not a running app." },
      { q: "Which Ruby versions fix CVE-2026-132825?", a: "The CVE record lists Ruby 3.3.14, 3.4.13, and 4.0.10 as the first fixed releases of each branch." },
      { q: "Bundle update changed a lot of gems.", a: "Update the ones the advisory names. A blanket update can be a separate change you test on purpose." }
    ]
  });

  add({
    slug: "nginx2root",
    title: "How to Check and Patch NGINX2Root (CVE-2026-123007)",
    dek: "Read the nginx version that is actually serving traffic, then install the vendor package.",
    category: "internet-files",
    series: "tech-troubleshooting",
    minutes: 15,
    level: "Hard",
    date: "2026-12-11",
    tone: 4,
    mark: "Web",
    outcome: "nginx -v matches a release the advisory calls fixed, and the service has been reloaded.",
    intro: "Patch nginx from the package you already use. This guide does not describe how the bug works. It checks the running version and replaces it with the fixed package.",
    steps: [
      { h: "Ask the running server", p: "On the host that serves the site, run nginx -v. If a control panel or container runs nginx, check inside that environment. Your laptop's copy is irrelevant if the site is elsewhere." },
      { h: "Find the fixed package", p: "Open the advisory for CVE-2026-123007 and the nginx download or your distro's security repo. Note the package version they publish as fixed." },
      { h: "Update through the package manager", p: "Install that package the same way you installed nginx. Do not replace the binary with a file from a random archive. Keep your existing config." },
      { h: "Reload and confirm", p: "Reload the service, then run nginx -v again. Hit the site once to be sure it still starts. If the version did not change, a second nginx is the one on the path." }
    ],
    tip: "If a host manages nginx for you, the fix is their update button or a ticket, not a binary you upload yourself.",
    faqs: [
      { q: "Which nginx versions fix CVE-2026-123007?", a: "For open source nginx, the CVE record lists 1.30.7 and 1.31.9 as the first fixed releases. It affects configurations that use HTTP/2. A distro package can carry the fix under an older version number, so check your distro's advisory too." },
      { q: "The site is on shared hosting.", a: "You often cannot patch their nginx. Ask the host whether that CVE is already patched on the plan you use." },
      { q: "Reload failed the config test.", a: "The update did not invent that error. Fix the config line nginx names, then reload again. Do not leave the old binary in place to avoid the test." }
    ]
  });

  add({
    slug: "motherboard",
    title: "How to Check Your Motherboard Model",
    dek: "Read the board name from Windows without opening the case.",
    category: "windows-pc",
    series: "tech-troubleshooting",
    minutes: 5,
    level: "Easy",
    date: "2026-03-14",
    tone: 1,
    mark: "Board",
    outcome: "You have the manufacturer and the product name of the motherboard.",
    intro: "Driver pages ask for the exact board. Windows already stores that string. You only need a command, not a screwdriver.",
    steps: [
      { h: "Open System Information", p: "Search for System Information and open it. Go to System Summary. BaseBoard Manufacturer and BaseBoard Product are the motherboard." },
      { h: "Or use one PowerShell line", p: "Run Get-CimInstance Win32_BaseBoard and read Manufacturer and Product. The same names appear there." },
      { h: "Write down the whole product string", p: "A chipset name is not enough. The product line often includes a revision. That is the string the support page expects." },
      { h: "Check the case only if Windows says empty", p: "Some custom builds leave the fields blank. Then the model is printed on the board itself, between the slots. Power off and unplug before you look." }
    ],
    tip: "A laptop's BaseBoard Product is often an internal code. Pair it with the laptop's model from the bottom sticker when you search for a BIOS file.",
    faqs: [
      { q: "The fields say To Be Filled By O.E.M.", a: "The builder left the defaults blank. Use the PC maker's model number, or read the board after you shut down." },
      { q: "I need a BIOS update next.", a: "Only get that file from the board maker, matching this exact product. A close model is the wrong file." }
    ]
  });

  add({
    slug: "slow-dns",
    title: "How to Fix a Slow DNS Lookup",
    dek: "See whether names are the slow part, then point the adapter at a resolver you choose.",
    category: "internet-files",
    series: "tech-troubleshooting",
    minutes: 8,
    level: "Medium",
    date: "2026-04-02",
    tone: 6,
    mark: "DNS",
    outcome: "Pages start resolving again without a long pause before they connect.",
    intro: "A slow lookup feels like the internet is down until the address appears. The connection itself may be fine. Test the name first, then change DNS only on the adapter you use.",
    steps: [
      { h: "Time a lookup", p: "In a terminal, run nslookup example.com. If the answer takes several seconds, or the server address is your router and it stalls, DNS is the delay." },
      { h: "Flush the local cache", p: "On Windows run ipconfig /flushdns. On a Mac run sudo dscacheutil -flushcache. Retry the lookup before you change servers." },
      { h: "Set a resolver on the adapter", p: "In the active Wi-Fi or Ethernet settings, set DNS to the resolver you want, such as your ISP's published addresses or a public resolver you trust. Leave a second address filled in." },
      { h: "Reconnect", p: "Turn Wi-Fi off and on, or unplug Ethernet for a moment. Load a site you have not opened today so you are not seeing a cached page." }
    ],
    tip: "A VPN and a manual DNS fight each other. If a VPN is on, change DNS inside the VPN app or disconnect it for the test.",
    faqs: [
      { q: "Only one site is slow.", a: "That name may be the problem, not your resolver. Try another site before you edit the adapter." },
      { q: "The router hands out DNS again.", a: "Some routers overwrite the adapter. Set the resolver in the router admin page so every device inherits it." }
    ]
  });

  add({
    slug: "cancel-youtube-tv",
    title: "How to Cancel YouTube TV",
    dek: "End the membership from the account that pays, before the next bill.",
    category: "apps-accounts",
    series: "subscription-cancellation",
    minutes: 6,
    level: "Easy",
    date: "2026-02-11",
    tone: 2,
    mark: "TV",
    outcome: "The membership page says the plan will not renew.",
    intro: "Deleting the app leaves the subscription running. Cancel inside the YouTube TV membership page while you are signed into the paying Google account.",
    steps: [
      { h: "Sign in as the payer", p: "Open tv.youtube.com in a browser. Check the avatar. A family member's login cannot cancel a plan that sits on someone else's Google account." },
      { h: "Open Settings, then Membership", p: "Choose the membership row. The page shows the price and the next charge date. Cancel there." },
      { h: "Confirm you do not want to pause by accident", p: "Pause and cancel are different. Pause keeps the plan and resumes billing. Cancel stops the renewal." },
      { h: "Read the end date", p: "Access usually lasts until the period you already paid. The page should say it will not renew. Screenshot that line." }
    ],
    tip: "If you subscribed through Apple or Google Play, the cancel button lives in that store's subscriptions list, not only on the website.",
    faqs: [
      { q: "I still see a charge.", a: "A charge dated before the cancel is the period you kept. The next date should be empty. If a new charge appears, you canceled a pause or the wrong account." },
      { q: "The button is missing.", a: "You are not the account owner, or a bundle from your TV provider manages the plan. Check that provider." }
    ]
  });

  add({
    slug: "reset-apple-watch",
    title: "How to Reset an Apple Watch",
    dek: "Erase the watch from the watch or from the iPhone, then pair it again.",
    category: "airpods-watch",
    series: "apple-device-tips",
    minutes: 8,
    level: "Easy",
    date: "2026-05-19",
    tone: 4,
    mark: "Watch",
    outcome: "The watch shows the pairing animation and can join an iPhone.",
    intro: "Reset erases the watch. It does not erase the iPhone. Unpair from the phone when you can. Use the watch itself when the phone no longer sees it.",
    steps: [
      { h: "Unpair from the iPhone if it still connects", p: "Open the Watch app, pick My Watch, tap All Watches, tap the info button, and choose Unpair. This saves a backup and tells Activation Lock the watch is leaving." },
      { h: "Or erase on the watch", p: "On the watch go to Settings, General, Reset, then Erase All Content and Settings. Enter the passcode. The cellular plan may ask to be kept or removed." },
      { h: "Wait until the Apple logo finishes", p: "Leave it on the charger. When the language screen or pairing animation appears, the erase is done." },
      { h: "Pair it again", p: "Hold the watch near the iPhone and follow the Watch app. Restore the backup if you want the old faces and apps." }
    ],
    tip: "Activation Lock stays if you erase a watch that is still tied to an Apple ID you do not know. Unpair while you know the password, or remove it at iCloud.com under devices.",
    faqs: [
      { q: "The iPhone says the watch is unreachable.", a: "Erase from the watch with the steps above. Then remove the old watch in the Watch app so the new pairing is clean." },
      { q: "Will my activity history vanish?", a: "Workouts already sent to the iPhone stay in the Fitness app. The watch itself is empty until you restore." }
    ]
  });

  add({
    slug: "schedule-text",
    title: "How to Schedule a Text on iPhone",
    dek: "Use Send Later in Messages when your iOS version shows it, and leave the phone able to send at that time.",
    category: "iphone-ipad",
    series: "apple-device-tips",
    minutes: 4,
    level: "Easy",
    date: "2026-06-09",
    tone: 1,
    mark: "SMS",
    outcome: "The message sits in the thread with a send time instead of going out now.",
    intro: "Recent iOS versions can hold an iMessage until a time you pick. The control is on the send button. SMS to a non-Apple phone may send only if the phone is online at that time.",
    steps: [
      { h: "Write the message", p: "Open the conversation and type. Do not tap the arrow yet." },
      { h: "Press the send button", p: "Touch and hold the send arrow. Choose Send Later, then pick the date and time. Confirm." },
      { h: "Check the bubble", p: "The thread shows the message as scheduled. You can tap it to edit the time or delete it before it sends." },
      { h: "Leave the phone available", p: "At the chosen time the iPhone should be on, with a network. A phone that is off will send when it next connects, which may be late." }
    ],
    tip: "If holding the arrow does nothing, that iOS version does not include Send Later. Update in Settings, General, Software Update.",
    faqs: [
      { q: "It sent immediately.", a: "A quick tap sends now. The later time is only on the press-and-hold menu." },
      { q: "Can I schedule an SMS to Android?", a: "Send Later is built for iMessage. A green SMS bubble may ignore the schedule and need the phone awake on the cell network." }
    ]
  });

  add({
    slug: "blocked-you",
    title: "How to Tell If Someone Blocked You",
    dek: "Compare what the app still lets you see. No setting reveals a block for certain on every service.",
    category: "apps-accounts",
    series: null,
    minutes: 6,
    level: "Easy",
    date: "2026-01-22",
    tone: 3,
    mark: "Block",
    outcome: "You can separate a block from a muted account, a full inbox, or a phone that is simply off.",
    intro: "Apps rarely have a badge that says you are blocked. You infer it from missing actions. One failed call is not proof.",
    steps: [
      { h: "Check the profile from your account", p: "See whether the photo, name, and posts still load. A removed or deactivated account looks empty for everyone, not only for you." },
      { h: "Try one ordinary action", p: "A message that never shows a delivered state, a call that fails at once, or a follow button you cannot use can fit a block. Try once. Repeating it does not add proof." },
      { h: "Rule out the boring causes", p: "Their phone can be off, the inbox full, or you muted. Ask in a channel you both still use if the relationship allows it." },
      { h: "Stop when the signs disagree", p: "If you can still see new posts, you are probably not blocked. If everything vanished, they may have blocked you or deleted the account. The app will not confirm which." }
    ],
    tip: "A third-party app that claims it can detect a block is guessing, and it wants your login. Do not give it one.",
    faqs: [
      { q: "Their last-seen time froze.", a: "They may have hidden last seen for everyone. That setting is not a block." },
      { q: "I can see them, they cannot see me.", a: "That is the shape of a one-way block or a privacy setting. You still cannot force the app to label it." }
    ]
  });

  add({
    slug: "unhide-apps",
    title: "How to Unhide Apps on iPhone",
    dek: "Bring a hidden Home Screen app back, including one inside the App Library hidden folder.",
    category: "iphone-ipad",
    series: "apple-device-tips",
    minutes: 4,
    level: "Easy",
    date: "2026-02-28",
    tone: 5,
    mark: "Apps",
    outcome: "The app icon is on a Home Screen page again.",
    intro: "Hiding an app removes the icon from the Home Screen. The app is still installed. Recent iOS versions also hide apps in a locked folder.",
    steps: [
      { h: "Open the App Library", p: "Swipe left past the last Home Screen page. Use the search field and type the app name." },
      { h: "Add it back", p: "Touch and hold the icon and choose Add to Home Screen. If you only see it in the library, that was a hide, not a delete." },
      { h: "Check the hidden folder", p: "On iOS versions with a Hidden folder in App Library, authenticate and look there. Unhide from that folder's menu." },
      { h: "Reinstall only if search finds nothing", p: "If the name is absent from the library, the app was deleted. Download it again from the App Store. Your account must be the one that bought it." }
    ],
    tip: "Screen Time can hide an app too. Settings, Screen Time, Content & Privacy Restrictions, Allowed Apps. Turn the app back on there.",
    faqs: [
      { q: "I hid the whole page.", a: "Edit the Home Screen, tap the page dots, and turn the page back on. That is separate from hiding one icon." },
      { q: "The app asks for a face scan.", a: "It is in the locked hidden folder. Authenticate, then unhide. That is the point of the folder." }
    ]
  });

  add({
    slug: "heic-jpg",
    title: "How to Convert HEIC to JPG",
    dek: "Turn iPhone photos into JPG from the Photos app or from a Mac, without a random converter site.",
    category: "internet-files",
    series: null,
    minutes: 5,
    level: "Easy",
    date: "2026-03-03",
    tone: 6,
    mark: "HEIC",
    outcome: "You have a JPG copy and the original can stay in Photos.",
    intro: "HEIC is the iPhone's default photo format. Windows and some websites still want JPG. Convert a copy. You do not have to upload the picture to a website to do it.",
    steps: [
      { h: "On iPhone, duplicate as JPEG from the share sheet", p: "Open the photo, tap Share, and look for Save as JPEG or a shortcut you added for that. If the option is missing, the Mac steps are the reliable path." },
      { h: "Or email a compatible copy", p: "Settings, Apps, Photos, and the transfer setting most often called Automatic. When you share by Mail or AirDrop to a non-Apple device, iOS can send a JPEG." },
      { h: "On a Mac, export", p: "Open the photo in Preview or Photos, choose Export, and set the format to JPEG. Pick a quality and a folder." },
      { h: "On Windows, open and save", p: "Current Photos and Paint can open many HEIC files once the HEIF extension from the Microsoft Store is installed. Open the file and save a copy as JPEG." }
    ],
    tip: "Converting does not improve the picture. Keep the HEIC if you still want the smaller original.",
    faqs: [
      { q: "Windows says it cannot open the file.", a: "Install the HEIF Image Extensions from the Microsoft Store, then try Paint again." },
      { q: "A website asked me to upload the photo.", a: "You do not need that. Export on the phone or the computer so the file never leaves the device." }
    ]
  });

  add({
    slug: "cancel-spotify",
    title: "How to Cancel Spotify Premium",
    dek: "Cancel the plan where you subscribed: Spotify, Apple, or Google Play.",
    category: "apps-accounts",
    series: "subscription-cancellation",
    minutes: 6,
    level: "Easy",
    date: "2026-04-16",
    tone: 1,
    mark: "Music",
    outcome: "Premium shows an end date and the account returns to free after that day.",
    intro: "Spotify's own cancel page only works when Spotify bills you. If the charge comes from Apple or Google, that store owns the cancel button.",
    steps: [
      { h: "See who charges you", p: "Check a bank line. Spotify, Apple, and Google are three different cancels. The app's upgrade screen is not enough to tell them apart." },
      { h: "If Spotify bills you", p: "Open spotify.com in a browser, go to Account, then Manage your plan, and cancel Premium. Confirm the date Premium ends." },
      { h: "If Apple bills you", p: "On the iPhone open Settings, tap your name, Subscriptions, Spotify, and Cancel. Deleting the app does not cancel this." },
      { h: "If Google Play bills you", p: "Open the Play Store, tap your photo, Payments & subscriptions, Subscriptions, then Spotify, and cancel." }
    ],
    tip: "A family plan must be canceled by the family manager. Members can only leave the plan.",
    faqs: [
      { q: "I canceled and Premium is still on.", a: "It stays until the day you already paid through. The account page should name that day." },
      { q: "Spotify's site has no cancel button.", a: "The subscription belongs to Apple or Google. Use that store's list." }
    ]
  });

  add({
    slug: "tiktok-live",
    title: "How to Go Live on TikTok",
    dek: "Meet the account requirements, then start a live video from the create button.",
    category: "apps-accounts",
    series: null,
    minutes: 7,
    level: "Easy",
    date: "2026-05-07",
    tone: 2,
    mark: "Live",
    outcome: "The LIVE button is available and a broadcast can start from the phone.",
    intro: "TikTok only shows LIVE after the account is old enough and in a region that allows it. There is no hidden switch that skips those rules.",
    steps: [
      { h: "Check the account", p: "You need to be signed in, within TikTok's age rules for live video, and usually past a minimum follower count. The in-app help page lists the current numbers for your region." },
      { h: "Update the app", p: "An old app hides LIVE even when the account qualifies. Install the current version from the App Store or Play Store." },
      { h: "Open the create button", p: "Tap the plus, swipe to LIVE, and allow the camera and microphone. Add a title. Tap Go Live when the preview looks right." },
      { h: "End it on purpose", p: "Use the close control and confirm. Locking the phone does not reliably end a live video." }
    ],
    tip: "If LIVE never appears, the account has not met the rule yet. Buying followers does not satisfy TikTok's check.",
    faqs: [
      { q: "The button is grey.", a: "Read the message on that screen. It names the missing requirement, often age, region, or followers." },
      { q: "Can I go live from a computer?", a: "TikTok's live studio is a separate app where it is offered. The phone path above is the one most accounts use." }
    ]
  });

  add({
    slug: "airpods-laptop",
    title: "How to Connect AirPods to a Laptop",
    dek: "Pair them as Bluetooth headphones on Windows or a Mac that is not signed into your iPhone.",
    category: "airpods-watch",
    series: "apple-device-tips",
    minutes: 6,
    level: "Easy",
    date: "2026-06-21",
    tone: 3,
    mark: "Pair",
    outcome: "The laptop plays sound through the AirPods and the microphone is selectable.",
    intro: "AirPods hop between your own Apple devices automatically. A Windows laptop, or a Mac on another Apple ID, needs a normal Bluetooth pair.",
    steps: [
      { h: "Put the AirPods in pairing mode", p: "Place both buds in the case, open the lid, and hold the setup button on the back until the light flashes white." },
      { h: "On Windows", p: "Settings, Bluetooth & devices, Add device, Bluetooth. Choose the AirPods name. If the iPhone keeps grabbing them, turn the iPhone's Bluetooth off for the minute you pair." },
      { h: "On a Mac", p: "System Settings, Bluetooth, and connect when the AirPods appear. Your own Mac that shares an Apple ID may connect without the button." },
      { h: "Pick them as the output", p: "Select the AirPods in the sound menu. For calls, also choose them as the input or the other person will hear the laptop mic." }
    ],
    tip: "One bud in the case and one in your ear will not enter pairing mode. Both go in the case first.",
    faqs: [
      { q: "They connect and then drop.", a: "The iPhone is still the preferred device. Pause Bluetooth on the phone, or take the phone out of range, and reconnect on the laptop." },
      { q: "There is no microphone.", a: "The sound output and the input are separate choices on Windows. Set both to the AirPods." }
    ]
  });

  add({
    slug: "find-my",
    title: "How to Turn Off Find My iPhone",
    dek: "Sign out of Find My before you sell or give away the phone, using the Apple ID password.",
    category: "iphone-ipad",
    series: "apple-device-tips",
    minutes: 5,
    level: "Easy",
    date: "2026-07-01",
    tone: 4,
    mark: "Find",
    outcome: "Activation Lock is off and the next owner can start setup.",
    intro: "Find My is what keeps a stolen phone from being reused. Turn it off only when you mean to release the phone. You need the Apple ID password.",
    steps: [
      { h: "Open the Apple ID page", p: "Settings, then your name at the top. Find My is listed there." },
      { h: "Turn Find My iPhone off", p: "Open Find My and switch Find My iPhone off. Enter the Apple ID password when asked. Face ID is not a substitute on this switch." },
      { h: "Turn off the other Find My rows you are done with", p: "Find My network and Send Last Location can stay on while you still own the phone. Turn them off too if you are erasing it for someone else." },
      { h: "Erase only after Find My is off", p: "Settings, General, Transfer or Reset iPhone, Erase All Content and Settings. If Find My is still on, the erase can leave Activation Lock for the next person." }
    ],
    tip: "If you forgot the password, reset it at iforgot.apple.com before you reach this screen. There is no bypass on the phone.",
    faqs: [
      { q: "I already erased it and the new owner is stuck.", a: "Remove the phone at iCloud.com, Find Devices, with the same Apple ID. That releases the lock." },
      { q: "The switch is grey.", a: "Screen Time or a company profile can block account changes. Check Restrictions, or the profile under VPN & Device Management." }
    ]
  });

  add({
    slug: "recall-outlook",
    title: "How to Recall an Email in Outlook",
    dek: "Try a recall when you and the recipient are on the same Microsoft 365 organization.",
    category: "apps-accounts",
    series: null,
    minutes: 5,
    level: "Medium",
    date: "2026-01-30",
    tone: 5,
    mark: "Mail",
    outcome: "You either replace the unread message or you learn that recall was not available.",
    intro: "Recall only works for some work and school mailboxes on Microsoft 365, and only if the other person has not read the message. It does not reach Gmail or a personal Outlook.com inbox reliably.",
    steps: [
      { h: "Open the message in Sent Items", p: "Use the Outlook desktop app or the new Outlook, signed into the work account that sent the mail. The website's recall control is missing on many accounts." },
      { h: "Choose Recall This Message", p: "On the message window, open the more actions or message menu and pick recall. You can delete the unread copies or replace them with a new message." },
      { h: "Send the recall", p: "Confirm. Outlook sends a recall request. It is not instant, and it fails if the message was already opened." },
      { h: "Read the result mail", p: "You get a report per recipient. Success means their mailbox deleted or replaced the unread copy. Failure means they already read it or their server ignored the request." }
    ],
    tip: "If the person uses Gmail, recall will not pull the message back. Send a short correction instead.",
    faqs: [
      { q: "I do not see Recall.", a: "The account is not the kind Microsoft allows, or you opened the message on the web. Try the desktop app on a work account." },
      { q: "It says succeeded but they still reply to the old text.", a: "They had already read it on a phone that reported success late. Treat the correction email as the real fix." }
    ]
  });

  add({
    slug: "delete-cash-app",
    title: "How to Delete Your Cash App Account",
    dek: "Cash out the balance, then close the account from the app's support flow.",
    category: "apps-accounts",
    series: "account-deletion",
    minutes: 8,
    level: "Medium",
    date: "2026-02-19",
    tone: 6,
    mark: "Cash",
    outcome: "The balance is in your bank and the account is closed, not only signed out.",
    intro: "Uninstalling Cash App leaves the balance and the account. Move the money first. A pending payment can block the close.",
    steps: [
      { h: "Move the money", p: "Cash out the balance to the linked bank. Wait until the transfer is no longer pending. Close or cancel anything still in flight." },
      { h: "Open the account close path", p: "In the app, go to your profile, Support, and look for Account Settings or Close Account. Some versions start the close from a chat with support." },
      { h: "Confirm it is a close", p: "Sign out is not the same row. The close flow asks you to confirm and may ask why. Finish that prompt." },
      { h: "Check for a confirmation", p: "You should get an email or an in-app note that the account is closed. Then you can delete the app." }
    ],
    tip: "A remaining stock or Bitcoin balance has its own cash-out. The dollar balance alone is not the whole account.",
    faqs: [
      { q: "Close Account never appears.", a: "A pending transfer, a negative balance, or an open dispute hides it. Clear those, then ask support from the profile menu." },
      { q: "I still get emails.", a: "The account is not closed yet. Signing out keeps the profile. Repeat the close flow." }
    ]
  });

  add({
    slug: "delete-telegram",
    title: "How to Delete Your Telegram Account",
    dek: "Delete the account from Settings so the number can leave Telegram, not only this phone.",
    category: "apps-accounts",
    series: "account-deletion",
    minutes: 5,
    level: "Easy",
    date: "2026-03-27",
    tone: 1,
    mark: "TG",
    outcome: "The account is scheduled for deletion and other devices are signed out.",
    intro: "Telegram ties the account to your phone number. Deleting the app on one phone leaves the chats on Telegram's servers and on your other devices.",
    steps: [
      { h: "Open Settings, then Privacy and Security or the account row", p: "The delete control sits near the bottom of Settings, or under Privacy depending on the version. It is labeled Delete Account." },
      { h: "Read what disappears", p: "Your messages in ordinary chats are removed for you. People may still have their copy of what you sent. Channels you own may need a new owner first." },
      { h: "Confirm with the number", p: "Telegram asks you to confirm. This starts deletion. It is not the inactivity timer in Privacy, which only deletes an unused account months later." },
      { h: "Stop signing back in", p: "A login with the same number during the short window can cancel the deletion. Leave the code unread if you want the account gone." }
    ],
    tip: "Secret chats live on the devices. Deleting the account does not edit a copy someone already saved.",
    faqs: [
      { q: "I only wanted this phone removed.", a: "Settings, Devices, and terminate the session. Delete Account is for the whole number." },
      { q: "The number still shows as on Telegram.", a: "Contacts cache that. After deletion finishes, a new message to the number should fail or offer a fresh account." }
    ]
  });

  add({
    slug: "delete-reddit",
    title: "How to Delete Your Reddit Account",
    dek: "Close the account from Reddit's website while signed in, after you save anything you want to keep.",
    category: "apps-accounts",
    series: "account-deletion",
    minutes: 6,
    level: "Easy",
    date: "2026-04-08",
    tone: 2,
    mark: "Red",
    outcome: "The username no longer signs in and the profile is gone after Reddit finishes the delete.",
    intro: "The Reddit app is a poor place to delete an account. The setting lives on the website. Posts may remain in some form even after the profile is removed, so delete the ones you care about first if the site still lets you.",
    steps: [
      { h: "Sign in on reddit.com", p: "Use a browser. Confirm the username in the corner. A second saved login is easy to delete by mistake." },
      { h: "Open the account settings", p: "Go to Settings, then Account. The deactivate or delete area is at the bottom of that page." },
      { h: "Delete and enter the password", p: "Choose delete, type the username and password, and confirm. Reddit may email a link. Use that link." },
      { h: "Do not sign in again", p: "A login can interrupt a deletion that is still processing. Wait for the email that says the account is deleted." }
    ],
    tip: "Deactivate, when offered, is reversible. Delete is the one that removes the account.",
    faqs: [
      { q: "My old posts are still up.", a: "Some content can remain after the user is gone, often with the name removed. Delete important posts before you close the account." },
      { q: "I signed in with Google and have no password.", a: "Set a password on the account first, from the same settings page, then run the delete." }
    ]
  });

  add({
    slug: "delete-tiktok",
    title: "How to Delete Your TikTok Account",
    dek: "Start deletion inside the app and confirm it before the waiting period ends.",
    category: "apps-accounts",
    series: "account-deletion",
    minutes: 6,
    level: "Easy",
    date: "2026-05-23",
    tone: 3,
    mark: "Tok",
    outcome: "The account is in the deletion window and will close if you do not sign back in.",
    intro: "TikTok does not delete the account when you remove the app. The control is under Account in settings, and signing in again during the wait cancels it.",
    steps: [
      { h: "Download a copy if you want one", p: "Settings, Account, Download your data. Request the file before you delete. Videos saved only in the app are not a backup." },
      { h: "Open Deactivate or delete", p: "Settings and privacy, Account, Deactivate or delete account. Choose Delete, not Deactivate." },
      { h: "Confirm", p: "Pick a reason if asked and confirm. TikTok starts a short waiting period and signs you out." },
      { h: "Stay signed out", p: "Opening the app and logging in during that window restores the account. Leave it until the period ends." }
    ],
    tip: "Deactivate hides the profile and is reversible. Only Delete starts the removal.",
    faqs: [
      { q: "Someone else still has my video.", a: "Duet and download copies are theirs. Deletion removes your account, not every copy on another phone." },
      { q: "I cannot find Delete.", a: "Update the app. The row is Deactivate or delete account, then a second choice for Delete." }
    ]
  });

  add({
    slug: "slow-boot-mac",
    title: "How to Fix a Slow Mac Startup",
    dek: "See which login items delay the desktop, then remove the ones you do not need at boot.",
    category: "mac-chromebook",
    series: "tech-troubleshooting",
    minutes: 8,
    level: "Easy",
    date: "2026-06-04",
    tone: 4,
    mark: "Boot",
    outcome: "The desktop appears without a long row of apps launching first.",
    intro: "A slow start is often login items and a full disk, not a failing Mac. Change those before you reinstall macOS.",
    steps: [
      { h: "Open Login Items", p: "System Settings, General, Login Items. Look at the apps allowed to open at login. Switch off updaters, chat apps, and launchers you can open yourself later." },
      { h: "Free some disk space", p: "Apple menu, System Settings, General, Storage. A disk that is nearly full makes the first minutes after login feel stuck. Remove large files you have copied elsewhere." },
      { h: "Restart once and time it", p: "Shut down fully, wait a few seconds, and turn it on. Note whether the delay is the Apple logo or the desktop filling with windows." },
      { h: "Update macOS if the logo itself is the wait", p: "A long logo, then a normal desktop, can be a pending update. Install it and restart again before you assume the drive is failing." }
    ],
    tip: "Safe Mode is the test when a login item will not stay off. Shut down, hold the power button until the options appear, pick the disk, hold Shift, and continue in Safe Mode. Then restart normally.",
    faqs: [
      { q: "It spins only after I sign in.", a: "That is login items and apps reopening windows. Turn on close-windows-when-quitting behavior by deselecting reopen windows in the shutdown dialog." },
      { q: "The logo takes many minutes every time.", a: "Back up, then check the disk with Disk Utility First Aid. A repeatedly slow logo is the point to ask Apple or a shop, not to keep deleting apps." }
    ]
  });

  add({
    slug: "unresponsive-touch",
    title: "How to Fix a Phone Screen That Will Not Respond",
    dek: "Rule out a case, moisture, and a frozen system before you assume the glass is dead.",
    category: "iphone-ipad",
    series: "tech-troubleshooting",
    minutes: 7,
    level: "Easy",
    date: "2026-07-15",
    tone: 5,
    mark: "Tap",
    outcome: "The screen answers taps again, or you know it needs a repair.",
    intro: "A screen that ignores taps is sometimes a frozen phone, a wet port, or a protector that has lifted. Restart before you book a repair.",
    steps: [
      { h: "Clean and uncover it", p: "Take off the case and a loose screen protector. Dry the glass. A drop of water on the glass makes touches land in the wrong place." },
      { h: "Force a restart", p: "On a Face ID iPhone, quickly press volume up, volume down, then hold the side button until the Apple logo. On older phones, hold the side and a volume button, or the top and Home button, until the logo." },
      { h: "Update if you can get in", p: "After it boots, install a pending iOS update. If only part of the glass fails, note which edge. A dead strip after a drop is physical." },
      { h: "Stop if the logo never appears or touches stay dead", p: "A screen that stays blank or never accepts a tap after a restart needs service. Back up if the phone still connects to a computer." }
    ],
    tip: "A wet charging port can disable the touchscreen until it dries. Leave the phone unplugged in open air. Do not put it in rice and keep charging it.",
    faqs: [
      { q: "Only the edges fail.", a: "That pattern is usually the display, not software. A restart will not redraw a cracked digitizer." },
      { q: "AssistiveTouch still works.", a: "The software is alive and the glass is the problem. Use AssistiveTouch only long enough to back up." }
    ]
  });

  add({
    slug: "overheating",
    title: "How to Fix a Laptop That Overheats",
    dek: "Give the vents air, close the runaway app, and only then think about dust.",
    category: "windows-pc",
    series: "tech-troubleshooting",
    minutes: 8,
    level: "Easy",
    date: "2026-08-06",
    tone: 6,
    mark: "Heat",
    outcome: "The fan settles after the heavy app quits, and the laptop is no longer sitting on bedding.",
    intro: "Most hot laptops are blocked vents or one app using the processor. Opening the case is the later step.",
    steps: [
      { h: "Put it on a hard surface", p: "A duvet and a lap block the intake. Use a table. Make sure a sleeve or a sticker is not covering the side vent." },
      { h: "Find the hot app", p: "Open Task Manager or Activity Monitor and sort by CPU. Quit the app at the top if you do not need it. A browser with a pile of tabs is a common cause." },
      { h: "Update and restart", p: "Install the current system update and restart. An stuck update process can pin the CPU for hours." },
      { h: "Clean the vent from the outside", p: "Shut down, unplug, and blow across the vent from the outside. If it still overheats on a desk with nothing heavy running, a shop should clean the fan. Do not pry the bottom off while it is plugged in." }
    ],
    tip: "A laptop that only gets hot while charging and playing a game is often working as designed. The problem is heat when it is idle.",
    faqs: [
      { q: "It shuts down on its own.", a: "That is thermal protection. Keep using it on a desk after the steps above. Repeated shutdowns mean the fan or paste needs service." },
      { q: "Should I undervolt it?", a: "Not as a first step. Air and a quiet CPU fix the usual case without a tool that can make the machine unstable." }
    ]
  });

  add({
    slug: "youtube-mp3",
    title: "How to Save Audio from YouTube Legally",
    dek: "Use offline saves inside YouTube, or a file you already have the right to keep.",
    category: "internet-files",
    series: null,
    minutes: 5,
    level: "Easy",
    date: "2026-02-06",
    tone: 1,
    mark: "Audio",
    outcome: "You can listen later without sending the video to a converter site.",
    intro: "A site that turns any YouTube link into an mp3 is not the legal path. YouTube and the music services already have offline listening for people who are allowed to hear the track.",
    steps: [
      { h: "If the video is yours", p: "Open YouTube Studio and use the download on that video. You already have the file you uploaded." },
      { h: "If you want to listen later", p: "YouTube Premium can download videos for offline play inside the YouTube app. The file stays in the app and expires if you cancel. That is the listen-later feature." },
      { h: "If it is a song", p: "Stream or buy it in a music service, or play a copy you own. Ripping someone else's upload is not covered by the offline button." },
      { h: "Skip converter sites", p: "Those pages ask you to paste a link and then push a download full of ads. They are not YouTube's download, and you do not control what else they save." }
    ],
    tip: "A download button on YouTube itself, when the creator or YouTube shows one, is the other legitimate control. Use that button, not a lookalike.",
    faqs: [
      { q: "Premium downloads are not mp3 files.", a: "They play inside YouTube. That is the offline feature YouTube offers. It is not a file you drop into another app." },
      { q: "I recorded the audio myself.", a: "A recording you made, and have the right to keep, can be exported from the app you recorded it in. That is separate from downloading someone else's video." }
    ]
  });

  add({
    slug: "share-location",
    title: "How to Share Your Location on iPhone",
    dek: "Share once from Maps, or keep sharing with one person in Find My.",
    category: "iphone-ipad",
    series: "apple-device-tips",
    minutes: 5,
    level: "Easy",
    date: "2026-03-18",
    tone: 2,
    mark: "Pin",
    outcome: "The person you picked can see the share, and you can stop it.",
    intro: "There are two shares. Maps can send where you are right now. Find My can keep sharing with a contact until you turn it off.",
    steps: [
      { h: "Turn Location Services on", p: "Settings, Privacy & Security, Location Services. Find My and Maps need permission while you use them." },
      { h: "Send a one-time pin", p: "Open Maps, tap the blue dot, and share your location from that card. Pick a contact. That message is a snapshot, not a live track." },
      { h: "Or share live in Find My", p: "Open Find My, People, Start Sharing Location. Choose the person and how long. They need a device that can accept the share." },
      { h: "Stop it", p: "In Find My, tap the person and Stop Sharing. A Maps pin you already sent cannot be pulled out of their messages, but it does not keep updating." }
    ],
    tip: "Share My Location in Settings, your name, Find My, is the master switch. If it is off, the People tab cannot start a share.",
    faqs: [
      { q: "They see an old street.", a: "The phone last updated indoors. Open Find My once outside and wait a minute." },
      { q: "I do not want this on for my Apple ID.", a: "Turn Share My Location off. Family members who already had access lose the live update." }
    ]
  });

  add({
    slug: "unpair-apple-watch",
    title: "How to Unpair an Apple Watch",
    dek: "Unpair from the Watch app so the backup is saved and Activation Lock is cleared.",
    category: "airpods-watch",
    series: "apple-device-tips",
    minutes: 6,
    level: "Easy",
    date: "2026-04-25",
    tone: 3,
    mark: "Pair",
    outcome: "The watch is erased, the iPhone forgets it, and a backup exists for a later pair.",
    intro: "Unpair is the clean way to move a watch to another phone or to sell it. Erasing on the watch alone can leave Activation Lock.",
    steps: [
      { h: "Keep the watch near the iPhone", p: "Bluetooth on, watch on your wrist or charger. Open the Watch app." },
      { h: "Open All Watches", p: "Tap All Watches at the top, then the info button next to this watch." },
      { h: "Tap Unpair Apple Watch", p: "Confirm. Enter the Apple ID password if asked. The iPhone saves a backup and tells the watch to erase." },
      { h: "Wait for the animation", p: "When the watch shows the start screen, it is ready for a new phone. On a cellular model, choose whether to keep the plan." }
    ],
    tip: "If the watch is lost, use Find My to erase it instead. Unpair needs the watch nearby.",
    faqs: [
      { q: "Unpair fails halfway.", a: "Put the watch on the charger, toggle Bluetooth, and try again. If the watch is already wiped, remove it from iCloud.com so the lock clears." },
      { q: "Where is the backup?", a: "On the iPhone that unpaired it. A new pairing with that phone can restore it. A different phone will not see that backup." }
    ]
  });

  add({
    slug: "block-tiktok",
    title: "How to Block Someone on TikTok",
    dek: "Block from their profile so they cannot message you or see your videos as themselves.",
    category: "apps-accounts",
    series: null,
    minutes: 3,
    level: "Easy",
    date: "2026-05-11",
    tone: 4,
    mark: "Stop",
    outcome: "Their profile says blocked, and they disappear from your followers.",
    intro: "Block is on the profile share menu. Restrict is a quieter option that limits comments without the same break.",
    steps: [
      { h: "Open their profile", p: "Tap the name from a comment, a message, or search. You need the profile, not only a video." },
      { h: "Open the share arrow", p: "Tap the arrow at the top, then Block. Confirm." },
      { h: "Check the result", p: "Their follow should drop, and new comments from that account stop. You will not see their videos in the usual way while signed in." },
      { h: "Unblock later from settings if you want", p: "Settings, Privacy, Block list. Remove them there. They are not told that you blocked them by a special alert, but they can tell they lost access." }
    ],
    tip: "Blocking does not delete a screen recording they already made. Report the video as well if it breaks TikTok's rules.",
    faqs: [
      { q: "They made a second account.", a: "Block that profile too. A block is per account, not per person." },
      { q: "I only wanted fewer comments.", a: "Use Restrict on the same menu. They can comment, and you choose whether the comment is visible." }
    ]
  });

  add({
    slug: "magnet-links",
    title: "How to Open a Magnet Link",
    dek: "Hand a magnet link to a download client when the file is one you are allowed to have.",
    category: "internet-files",
    series: null,
    minutes: 6,
    level: "Medium",
    date: "2026-01-15",
    tone: 5,
    mark: "Link",
    outcome: "The browser opens your download client for a file you have the right to save.",
    intro: "A magnet link is an address, not the file. A download client turns it into a transfer. Use it for files the publisher actually offers that way, such as a Linux image or a Creative Commons download. It is not a path for someone else's movie or album.",
    steps: [
      { h: "Install a client you choose", p: "Pick a mainstream download client from its own site and install it. The first launch usually offers to handle magnet links." },
      { h: "Allow the browser to open it", p: "Click a magnet link from the project that published the file. The browser asks which app should open magnet addresses. Choose the client and allow it." },
      { h: "Start the transfer", p: "The client shows the file name and size. Confirm it matches what the publisher described, then start it. Save into a folder you can find later." },
      { h: "Stop if it is not your file to take", p: "Close the client if the name is a commercial work you do not have a right to copy. A magnet link does not make that copy legal." }
    ],
    tip: "If the browser downloads a tiny text file instead of opening the app, the magnet handler is not set. Open the client and use its add-link box, or set the browser permission again.",
    faqs: [
      { q: "Nothing happens when I click.", a: "The browser blocked the external app. Allow magnet links in the site permission, or paste the link into the client's add box." },
      { q: "The transfer sits at zero.", a: "Nobody is sharing that exact file right now, or a firewall is blocking the client. That is a dead transfer, not a broken link format." }
    ]
  });

  add({
    slug: "declutter-files",
    title: "How to Declutter Digital Files",
    dek: "Sort one folder, delete exact duplicates, and stop the desktop from being the inbox.",
    category: "internet-files",
    series: null,
    minutes: 9,
    level: "Easy",
    date: "2026-08-14",
    tone: 6,
    mark: "Files",
    outcome: "Downloads and the desktop have a place for new files, and obvious duplicates are gone.",
    intro: "A full cleanup of every disk in one sitting stalls. Empty the incoming folders first. Those are where the clutter actually grows.",
    steps: [
      { h: "Start with Downloads and the desktop", p: "Sort by date. Move anything you still need into Documents, inside a folder named for the year or the project. Delete installers you already ran." },
      { h: "Trash exact duplicates", p: "Sort by name or size. Two files with the same name and size, ending in 'copy', can go once you open one and recognize it. Do not delete the only copy of a scan or a tax PDF." },
      { h: "Empty the bin after you look", p: "The recycle bin and the Mac Bin still hold the files. Empty them when the moved folders look right, not before." },
      { h: "Give new files one landing spot", p: "Once a week, clear Downloads the same way. A second system of tags can wait. The weekly pass is what keeps the folder small." }
    ],
    tip: "Photos belong in the photo library, not in a pile of exported duplicates. Import the ones you want and delete the exports.",
    faqs: [
      { q: "I am afraid to delete anything.", a: "Move first, into a folder called Review. Delete that folder next month if you never opened it." },
      { q: "Cloud storage is also full.", a: "The same Downloads folder is often synced. Cleaning the local folder cleans the copy in the cloud after it syncs." }
    ]
  });

  add({
    "slug": "record-screen-windows-11",
    "title": "How to Screen Record on Windows 11",
    "dek": "Record part of your screen with Snipping Tool, or capture one app with Xbox Game Bar.",
    "category": "windows-pc",
    "series": "screenshot-mastery",
    "image": "screenshot-windows",
    "mark": "Record",
    "outcome": "You’ll have a video you can replay and share.",
    "intro": "Use Snipping Tool to record a rectangle on your desktop, including areas where you switch between apps. Use Xbox Game Bar for a clip of one game or app.",
    "tip": "Record a few seconds first and play it back before recording anything lengthy. Close notifications and move private information outside the capture area.",
    "minutes": 5,
    "level": "Easy",
    "date": "2026-12-15",
    "tone": 1,
    "steps": [
      {
        "h": "Open the recording overlay",
        "p": "Press Windows + Shift + R. You can also open Snipping Tool from Start, switch to Record, and choose New."
      },
      {
        "h": "Select what to capture",
        "p": "Drag a rectangle around the area you want to record. Check that it includes the menus or dialogs you’ll use, then choose Start."
      },
      {
        "h": "Stop and review the video",
        "p": "Choose Stop in the recording bar. Play the clip in Snipping Tool to check the framing and sound, then use Save as to choose a folder you can find again."
      },
      {
        "h": "Use Game Bar for one app",
        "p": "Open the game or app you want to capture. Press Windows + Alt + R to start and press it again to stop. Windows saves the MP4 in Videos → Captures."
      }
    ],
    "faqs": [
      {
        "q": "Why can’t Game Bar record my desktop or File Explorer?",
        "a": "Game Bar is designed to capture a game or app. Use Snipping Tool to select the part of the desktop you need."
      },
      {
        "q": "What if Snipping Tool has no Record button?",
        "a": "On Windows 11, check Microsoft Store → Library for a Snipping Tool update, then try opening the app again."
      }
    ],
    "sources": [
      {
        "label": "Microsoft · Snipping Tool",
        "url": "https://support.microsoft.com/en-us/windows/apps/use-snipping-tool-to-capture-screenshots"
      },
      {
        "label": "Microsoft · Xbox Game Bar recording",
        "url": "https://support.microsoft.com/en-us/accessibility/windows/use-a-screen-reader-to-record-your-screen-with-xbox-game-bar"
      }
    ]
  });

  add({
      "slug": "full-page-screenshot-iphone",
      "keyword": "full page screenshot iphone",
      "title": "How to Take a Full-Page Screenshot on iPhone",
      "seoTitle": "Full-Page Screenshot on iPhone: Capture a Whole Page",
      "metaDescription": "Take a full-page screenshot on iPhone: capture a whole Safari page, tap Full Page, then save it as a PDF or image. Includes fixes when the option is missing.",
      "dek": "Capture a whole Safari page, including the part below the screen, and save it as a PDF or image.",
      "category": "iphone-ipad",
      "series": "screenshot-mastery",
      "image": "iphone-full-page-screenshot",
      "alt": "iPhone with both screenshot buttons highlighted beside a long page captured from top to bottom",
      "mark": "Capture",
      "minutes": 5,
      "level": "Easy",
      "date": "2026-12-15",
      "updated": "2026-12-29",
      "tone": 2,
      "stepsCount": 4,
      "answer": "To take a full-page screenshot on iPhone, open the page in Safari and press the side button and volume up together. Tap the thumbnail, choose Full Page, check the preview, then save it as a PDF or image.",
      "outcome": "A copy of the whole page that you can read or share without reopening Safari.",
      "intro": "A normal screenshot records only what is on the display. A ***full-page screenshot on iPhone***, sometimes called a *scrolling screenshot*, also includes the part you would have to scroll to. It is built in, so you don’t need another app.",
      "takeaways": [
        "It works best with **web pages in Safari**.",
        "The **Full Page** option appears only after you open the screenshot.",
        "You can crop the long image before saving it."
      ],
      "steps": [
        {
          "h": "Open the page in Safari",
          "p": "Wait for the text and images to load. Scroll to the bottom once if pictures appear only as you scroll, and close any pop-up that covers the page."
        },
        {
          "h": "Take a screenshot",
          "p": "On an iPhone with Face ID, quickly press the **side button and volume up** together. On a model with a Home button, press **Home and the side button**.",
          "more": [
            "If a *thumbnail* appears in the lower left, tap it before it slides away."
          ]
        },
        {
          "h": "Tap Full Page",
          "p": "Choose **Full Page** in the editor. Drag along the preview on the right to check the whole page. Use the crop handles if you need only one part."
        },
        {
          "h": "Save or share it",
          "p": "Tap **Done** or the check mark and choose where to save. A **PDF** goes to the Files app; an *image* goes to Photos when that choice is offered."
        }
      ],
      "tip": "Check the last part of the preview before you share it. Pages that load more content as you scroll may be cut short.",
      "sections": [
        {
          "h": "PDF or image: which should you save?",
          "table": {
            "head": [
              "Format",
              "Best for",
              "Where to find it"
            ],
            "rows": [
              [
                "PDF",
                "Long articles, printing, sharp text",
                "Files, in the folder you chose"
              ],
              [
                "Image",
                "Chats and social posts",
                "Photos"
              ]
            ]
          }
        },
        {
          "h": "Why is Full Page missing?",
          "list": [
            "**The app doesn’t offer it.** Open the same page in Safari and try again.",
            "**The thumbnail disappeared.** Take the screenshot again and tap it at once.",
            "**The page fits on one screen.** There is nothing more to capture."
          ]
        },
        {
          "h": "Screenshots on other devices",
          "p": [
            "On a computer the steps are different: see [Windows](/guide/screenshot-windows/), [Mac](/guide/screenshot-mac/) and [Chromebook](/guide/screenshot-chromebook/). You can also turn the phone into an [online ruler](/tools/online-ruler/)."
          ]
        }
      ],
      "faqs": [
        {
          "q": "Can I take a scrolling screenshot in any iPhone app?",
          "a": "No. It depends on the app. Web pages in Safari are the most dependable choice."
        },
        {
          "q": "Where did my full-page screenshot go?",
          "a": "A PDF is in the folder you selected in Files. If you saved it as an image, look in Photos."
        },
        {
          "q": "How do I crop a full-page screenshot?",
          "a": "Use the crop control in the Full Page view, then drag the handles to keep only the part you need."
        }
      ],
      "related": [
        "screen-record-iphone",
        "screenshot-mac",
        "screenshot-windows"
      ],
      "sources": [
        {
          "label": "Apple · Take a screenshot on iPhone",
          "url": "https://support.apple.com/guide/iphone/take-a-screenshot-iphc872c0115/ios"
        }
      ]
    });

  add({
    "slug": "airpods-not-connecting-windows-11",
    "title": "How to Fix AirPods Not Connecting to Windows 11",
    "dek": "Get AirPods to appear in Bluetooth, clear a failed pairing, or fix a connection with no sound.",
    "category": "airpods-watch",
    "series": "tech-troubleshooting",
    "image": "airpods-laptop",
    "mark": "Fix",
    "outcome": "You’ll know whether the problem is discovery, pairing, or audio output.",
    "intro": "Start with the symptom you see. If Windows already says Connected, check audio output first. If the AirPods never appear, check pairing mode before changing drivers.",
    "tip": "While pairing, disconnect the AirPods on nearby devices you’ve already paired. This helps you tell whether the PC is holding the connection on its own.",
    "minutes": 5,
    "level": "Easy",
    "date": "2026-12-15",
    "tone": 3,
    "steps": [
      {
        "h": "If the AirPods don’t appear, check the white light",
        "p": "Charge the earbuds and case and keep them near the PC. Open the case with both earbuds inside. On a case with a setup button, hold it until the light flashes white. For AirPods 4, AirPods 5, or AirPods Pro 3, double-tap the front of the open case. For AirPods Max, hold the listening mode button until the light flashes white."
      },
      {
        "h": "If a saved connection fails, pair again",
        "p": "In Settings → Bluetooth & devices → Devices, open the menu next to your AirPods and choose Remove device. Put them back in pairing mode. Choose Add device → Bluetooth and select the AirPods when they appear."
      },
      {
        "h": "If they connect without sound, check the output",
        "p": "Go to Settings → System → Sound and select the AirPods under Output. Play a clip. For a call, check the app’s own audio settings too, because it may still be using a different speaker or microphone."
      },
      {
        "h": "If no Bluetooth headphones connect, check Windows",
        "p": "Turn Bluetooth off, wait 10 seconds, and turn it on again. If another Bluetooth headset also fails, run the Bluetooth troubleshooter in Windows Get Help. For an adapter or driver problem, check Windows Update and the PC manufacturer’s support page."
      }
    ],
    "faqs": [
      {
        "q": "Do I need a full AirPods reset first?",
        "a": "Start by removing the saved Windows pairing and adding it again. That’s enough to test whether the saved connection was the issue."
      },
      {
        "q": "Why does the sound change during calls?",
        "a": "Windows or the calling app may switch audio modes when it starts using the AirPods microphone. Try selecting the laptop microphone while leaving AirPods as the output."
      }
    ],
    "sources": [
      {
        "label": "Apple · Pair AirPods with a non-Apple device",
        "url": "https://support.apple.com/en-gb/108786"
      },
      {
        "label": "Microsoft · Troubleshoot Bluetooth not connecting",
        "url": "https://support.microsoft.com/en-us/windows/hardware/bluetooth/troubleshoot-bluetooth-not-connecting-in-windows"
      },
      {
        "label": "Microsoft · Bluetooth connected but no sound",
        "url": "https://support.microsoft.com/en-us/windows/hardware/bluetooth/fix-bluetooth-connected-but-no-sound-issue-on-windows"
      }
    ]
  });

  window.SITE.series = [
    { slug: "screenshot-mastery", name: "Screenshot Mastery", blurb: "Every everyday way to grab the screen, from a full desktop to a phone recording.", category: "mac-chromebook" },
    { slug: "apple-device-tips", name: "Apple Device Tips", blurb: "Short setups for iPhone, AirPods, Apple Watch, and Apple Pencil.", category: "iphone-ipad" },
    { slug: "tech-troubleshooting", name: "Tech Troubleshooting Basics", blurb: "The first fixes worth trying before you reinstall anything.", category: "windows-pc" },
    { slug: "account-deletion", name: "Account Deletion Guides", blurb: "Close the account itself, not only the app on this phone.", category: "apps-accounts" },
    { slug: "subscription-cancellation", name: "Subscription Cancellation Guides", blurb: "Stop the next charge at the store that actually bills you.", category: "apps-accounts" },
    {
      slug: "tying-and-folding",
      name: "Tying & Folding",
      blurb: "How to tie a tie, a scarf, and the knots worth knowing, with a picture for every step and 3D models you can turn.",
      category: "everyday-skills"
    }
  ];

  const order = [
    "record-screen-windows-11",
    "full-page-screenshot-iphone",
    "airpods-not-connecting-windows-11",
    "record-iphone-call",
    "delete-instagram",
    "screenshot-windows",
    "screenshot-mac",
    "install-claude-code",
    "java4shell",
    "ruby2shell",
    "nginx2root",
    "windows-update",
    "debloat-windows",
    "deleted-messages-iphone",
    "reset-network-iphone",
    "block-sites-chrome",
    "screenshot-chromebook",
    "force-quit-mac",
    "reset-airpods",
    "clear-cache-iphone",
    "screen-record-iphone",
    "airpods-noise",
    "apple-pencil",
    "fix-gps",
    "motherboard",
    "slow-dns",
    "cancel-youtube-tv",
    "reset-apple-watch",
    "schedule-text",
    "blocked-you",
    "unhide-apps",
    "heic-jpg",
    "cancel-spotify",
    "tiktok-live",
    "airpods-laptop",
    "find-my",
    "recall-outlook",
    "delete-cash-app",
    "delete-telegram",
    "delete-reddit",
    "delete-tiktok",
    "slow-boot-mac",
    "unresponsive-touch",
    "overheating",
    "youtube-mp3",
    "share-location",
    "unpair-apple-watch",
    "block-tiktok",
    "magnet-links",
    "declutter-files"
  ];

  const map = Object.fromEntries(guides.map((g) => [g.slug, g]));
  const missing = order.filter((slug) => !map[slug]);
  const extra = guides.map((g) => g.slug).filter((slug) => !order.includes(slug));
  if (missing.length || extra.length) {
    console.warn("guide mismatch", { missing, extra });
  }
  // Photos that match the subject better than the file named after the guide.
  Object.assign(map["delete-reddit"], { image: "blocked-you" });
  Object.assign(map["delete-tiktok"], { image: "block-tiktok" });
  Object.assign(map["tiktok-live"], { image: "unhide-apps" });
  Object.assign(map["airpods-laptop"], { image: "reset-airpods" });
  Object.assign(map["airpods-not-connecting-windows-11"], { image: "reset-airpods" });

  window.SITE.guides = order.map((slug) => map[slug]);
})();

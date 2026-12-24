// Longer guides. Text fields accept [link text](/guide/slug/) links.
// Extra fields: answer, takeaways, step.more, step.fig, sections, related, video { id, title, date }.
(function () {
  const { guides } = window.SITE;

  const long = [
    {
      slug: "turn-off-mutual-friends-snapchat",
      keyword: "how to turn off mutual friends on snapchat",
      title: "How to Turn Off Mutual Friends on Snapchat",
      dek: "Hide your Mutual Friends list in Snapchat settings, then limit who finds you through shared contacts.",
      category: "apps-accounts", series: null, minutes: 3, level: "Easy", date: "2026-12-24", tone: 3, mark: "Snap",
      answer: "To turn off Mutual Friends on Snapchat, open your profile, tap the gear icon for Settings, find Mutual Friends in the privacy settings, and switch off Show Mutual Friends. Your friends stay your friends. The list of friends you share with someone stops showing between the two of you.",
      outcome: "Other people no longer see which friends you have in common through this feature.",
      intro: "Snapchat [announced Mutual Friends on November 17, 2026](https://newsroom.snap.com/snapchat-introduces-mutual-friends). It lets two people see the friends they share, right on each other’s profile. It’s off by default and only works when both people have opted in, so if you never agreed to it, you may have nothing to turn off. It’s easy to accept the prompt while looking at someone’s profile, though, so it’s worth a quick check.",
      takeaways: [
        "The switch is called Show Mutual Friends. It’s in Settings, with the other privacy options.",
        "Both people must have it on. If you turn yours off, the shared list stops showing for both of you.",
        "Friend suggestions are a separate setting, called See Me in Find Friends."
      ],
      steps: [
        { h: "Open Snapchat settings", p: "Tap your profile icon in the top corner, then tap the gear icon on your profile to open Settings. The steps are the same idea on iPhone and Android.",
          more: ["If you don’t recognize the menus, update Snapchat from the App Store or Google Play first. This is a new feature, and an older version of the app may not have the setting yet."],
          fig: { src: "snap-mutual-settings", alt: "Drawing of a phone showing a profile screen with the gear icon in the corner highlighted", cap: "Start from your profile. The gear opens Settings." } },
        { h: "Find Mutual Friends in the privacy settings", p: "Scroll to the privacy section and tap Mutual Friends. Snapchat’s help pages describe the section in two ways: one says Privacy Controls, and another puts it under App & Privacy → My Privacy & Data.",
          more: ["If you see both names or neither, look for the group that also holds See My Location and View My Story. Mutual Friends sits with those options."] },
        { h: "Switch off Show Mutual Friends", p: "Turn the Show Mutual Friends toggle off. Go back one screen and open it again to make sure it stayed off.",
          more: ["Do you have a Public Profile? There’s a shortcut. Tap the edit icon on your profile and turn off the same toggle there."],
          fig: { src: "snap-mutual-toggle", alt: "Drawing of a phone settings screen with the Show Mutual Friends switch turned off", cap: "The switch you want is Show Mutual Friends. Grey means off." } },
        { h: "Limit friend suggestions too", p: "In My Privacy & Data, open See Me in Find Friends and choose who can find you. Snapchat says a change here can take up to 72 hours to take effect.",
          more: ["This step is optional. Mutual Friends controls the list on your profile. Find Friends controls whether Snapchat suggests you to people, including friends of friends."] }
      ],
      sections: [
        { h: "Mutual Friends or Find Friends: which one do you need?", p: ["The two settings sound alike, and several older tutorials mix them up. Many of them still tell you to turn off Quick Add, which was the earlier name for friend suggestions. Use this table to pick the right one."],
          table: { head: ["What you want to stop", "Setting to change", "When it takes effect"], rows: [
            ["Someone seeing which friends you share", "Mutual Friends → Show Mutual Friends", "Snapchat gives no delay"],
            ["Snapchat suggesting you to people", "See Me in Find Friends", "Up to 72 hours"],
            ["Strangers sending you Snaps or Chats", "Contact Me → Friends", "Snapchat gives no delay"]
          ] } },
        { h: "What happens after you turn it off", p: [
          "Nobody is removed from your friends list, your chats stay where they are, and your Streaks aren’t part of this setting. The change only affects the shared list.",
          "Snapchat says no one is notified when you turn the feature on or when you look at someone’s list. It doesn’t mention a notice for turning it off either. Someone who used to see the list may still notice that it’s gone.",
          "It also changes what you can see. Because both people have to share, you lose the list on their profile as well. You can switch it back on at any time in the same place."
        ] },
        { h: "Why you can’t find the setting", p: ["Snapchat lists a few reasons the feature may be missing."],
          list: [
            "It isn’t in your country yet. At launch, Snapchat named the US, Australia, France, and Sweden.",
            "Your account doesn’t have it. Snapchat says availability can differ by account and region.",
            "Your app is out of date. Update it, close it fully, and open it again.",
            "You’re looking at someone who isn’t sharing. In that case there’s no list to see, whatever your own setting says."
          ] },
        { h: "Other privacy settings worth checking", p: [
          "While you’re in Settings, look at who can see your location on the Snap Map and who can view your Story. If you share your location outside Snapchat as well, here’s [how location sharing works on iPhone](/guide/share-location/) and how to stop it.",
          "If one person is the problem, a privacy setting may not be enough, and blocking them is more direct. The idea is similar in other apps: see [how to block someone on TikTok](/guide/block-tiktok/). If you think it happened the other way around, read [how to tell if someone blocked you](/guide/blocked-you/)."
        ] }
      ],
      tip: "Ask a friend to open your profile after you change the setting. It’s the quickest way to confirm what other people see.",
      faqs: [
        { q: "Does Snapchat tell people when I turn off Mutual Friends?", a: "Snapchat says no one is notified when you turn the feature on or view a list. Its help page doesn’t mention any notification for turning it off." },
        { q: "Is Mutual Friends on by default?", a: "No. Snapchat says it’s off by default, and both people must opt in before a shared list appears." },
        { q: "Can I hide only one friend from the list?", a: "Snapchat’s help pages describe one switch for the whole feature and no option for a single friend. A friend who hasn’t turned on Mutual Friends won’t appear in the list." },
        { q: "Does turning it off remove me from friend suggestions?", a: "No. Suggestions are controlled by See Me in Find Friends. Change that setting too, and allow up to 72 hours." },
        { q: "Can I still see someone else’s mutual friends?", a: "No. You both need to be sharing. When your switch is off, the list doesn’t show for you either." }
      ],
      related: ["blocked-you", "share-location", "block-tiktok"],
      sources: [
        { label: "Snapchat Support · How do I see mutual friends on Snapchat?", url: "https://help.snapchat.com/hc/en-us/articles/45494078314388-How-do-I-see-mutual-friends-on-Snapchat" },
        { label: "Snapchat Support · Change your privacy settings", url: "https://help.snapchat.com/hc/en-us/articles/7012343074580-How-do-I-change-my-privacy-settings-on-Snapchat" },
        { label: "Snap Newsroom · Snapchat introduces Mutual Friends", url: "https://newsroom.snap.com/snapchat-introduces-mutual-friends" }
      ],
      alt: "Drawing of two profile circles joined by shared friends, with a switch turned off below them"
    },
    {
      slug: "change-siri-name",
      keyword: "how to change siri name",
      title: "How to Change Siri’s Name on iPhone",
      dek: "Give Siri a custom wake name with Vocal Shortcuts, and learn what the workaround can’t do.",
      category: "iphone-ipad", series: "apple-device-tips", minutes: 5, level: "Easy", date: "2026-12-24", tone: 2, mark: "Siri",
      answer: "You can’t fully rename Siri, but an iPhone with iOS 18 or later can answer to a name you choose. Go to Settings → Accessibility → Vocal Shortcuts, tap Set Up Vocal Shortcuts, choose Siri as the action, type the name, and say it three times. After that, say the name, pause, and give your request.",
      outcome: "Your iPhone opens Siri when you say the name you picked.",
      intro: "Apple has no setting that renames Siri. What it does have is Vocal Shortcuts, an accessibility feature that runs an action when you say a phrase. If the action is Siri and the phrase is “Jarvis”, you have something very close to a new name. It takes a few minutes, and you can undo it whenever you like.",
      takeaways: [
        "You need iOS 18 or later. The setting is under Accessibility, not under Siri.",
        "Choose Siri as the action. Siri Request is a different option that runs one fixed request.",
        "Pause after the name. Siri has to open before it can hear your request."
      ],
      steps: [
        { h: "Open Vocal Shortcuts", p: "Open Settings, tap Accessibility, and scroll down to Vocal Shortcuts in the Speech section. Tap Set Up Vocal Shortcuts, then Continue.",
          more: ["If the option isn’t there, check your version in Settings → General → Software Update. The feature arrived with iOS 18, so an older iPhone that can’t install it won’t have this setting."],
          fig: { src: "siri-vocal-shortcuts", alt: "Drawing of the iPhone Accessibility settings with the Vocal Shortcuts row highlighted", cap: "Vocal Shortcuts is in Accessibility, close to the other speech settings." } },
        { h: "Choose Siri as the action", p: "In the list of actions, scroll to the System group and tap Siri. Don’t choose Siri Request.",
          more: ["The two are easy to confuse. Siri opens the assistant and waits for you to talk. Siri Request asks you to type one request in advance, such as “turn on the lights”, and runs only that request each time."] },
        { h: "Type the name and say it three times", p: "Enter the name you want to use. Your iPhone asks you to say it out loud three times so it can learn how you pronounce it. Do this in a quiet room, in your normal voice, then tap Continue.",
          fig: { src: "siri-new-name", alt: "Drawing of an iPhone asking the user to say the custom name Jarvis three times", cap: "Say the name the way you’d say it on an ordinary day." } },
        { h: "Say the name, pause, then ask", p: "Say your new name and wait for Siri to appear. Then ask for something simple, such as a timer. The pause matters: with “Siri” you can say everything in one breath, but with a Vocal Shortcut you can’t.",
          more: ["If Siri opens and then does nothing, you probably spoke too soon. Try again and wait about a second."] }
      ],
      sections: [
        { h: "Pick a name that works", p: ["Your iPhone listens for the sound of the phrase, so some names work better than others."],
          list: [
            "Use two or three syllables. “Jarvis” and “Computer” are popular for a reason.",
            "Avoid names of people you live with, and words you say all the time.",
            "Avoid anything that rhymes with a common word, or Siri may open in the middle of a conversation.",
            "If you keep getting false starts, add a word in front, such as “Hey Jarvis”."
          ] },
        { h: "What changes and what doesn’t", p: ["The shortcut gives Siri another way to be called. Everything else about Siri stays the same."],
          table: { head: ["", "“Siri” or “Hey Siri”", "Your custom name"], rows: [
            ["Name and request in one breath", "Yes", "No, pause first"],
            ["Works on HomePod", "Yes", "No"],
            ["Copies to your other devices", "Set on each device", "No, it stays on this iPhone"],
            ["Changes Siri’s voice", "No", "No"]
          ] } },
        { h: "How to delete the custom name", p: [
          "Go back to Settings → Accessibility → Vocal Shortcuts. Tap Edit, tap the red remove button next to the shortcut, and tap Delete. To pause the feature without deleting anything, turn Vocal Shortcuts off on the same screen.",
          "Apple notes that a microphone icon stays in the status bar while Vocal Shortcuts is listening. That’s expected, and it goes away when you turn the feature off."
        ] },
        { h: "Did you mean the name Siri calls you?", p: [
          "That’s a different setting, and it’s simpler. Say “Siri, call me” followed by the name you want. Siri also reads the name from your own contact card, so you can correct it there: go to Settings → Siri, open your information, and edit the card.",
          "If Siri says your name wrong, add a phonetic first name to that same card and spell it the way it sounds."
        ] },
        { h: "If it still isn’t working", p: [
          "Record the phrase again in the room where you use it most. Background noise during setup is a common cause of missed calls. Then restart the iPhone and try once more.",
          "If Siri hears you but its answers fail, the connection may be at fault. Check Wi-Fi first, and only then [reset the network settings](/guide/reset-network-iphone/), because that also removes saved Wi-Fi passwords. To show someone else the problem, you can [record your iPhone screen](/guide/screen-record-iphone/)."
        ] }
      ],
      tip: "You can keep using “Siri” or “Hey Siri” alongside the new name. Setting up a Vocal Shortcut doesn’t replace them.",
      faqs: [
        { q: "Can I rename Siri to Jarvis?", a: "Yes, as a wake phrase. Create a Vocal Shortcut with Siri as the action and Jarvis as the phrase. The assistant is still called Siri on screen." },
        { q: "Can I change Siri’s name without iOS 18?", a: "Not with this method. Vocal Shortcuts was added in iOS 18, and earlier versions have no setting for a custom name." },
        { q: "Does the new name work on HomePod or Apple Watch?", a: "No. The shortcut stays on the iPhone where you set it up. Keep using “Siri” or “Hey Siri” on your other devices." },
        { q: "Will other people be able to use the name?", a: "Don’t count on it. Your iPhone learns the phrase from your recordings, so it may not respond to another voice." },
        { q: "Does Vocal Shortcuts use the microphone all the time?", a: "It listens for your phrase while it’s on, and Apple shows a microphone icon in the status bar to say so. Turn Vocal Shortcuts off if you don’t want that." }
      ],
      related: ["schedule-text", "unhide-apps", "screen-record-iphone"],
      sources: [
        { label: "Apple · Use Vocal Shortcuts on iPhone", url: "https://support.apple.com/guide/iphone/use-vocal-shortcuts-iph7f242ea2c/ios" },
        { label: "MacRumors · Give Siri a new name with Vocal Shortcuts", url: "https://www.macrumors.com/2024/06/14/ios-18-rename-siri/" },
        { label: "iGeeksBlog · Change Siri’s name on iPhone", url: "https://www.igeeksblog.com/how-to-change-siri-name-on-iphone/" }
      ],
      alt: "Drawing of an iPhone with a colorful voice orb and a speech bubble that says Hey Jarvis"
    },
    {
      slug: "turn-off-encrypted-messages-iphone",
      keyword: "how to turn off encrypted messages on iphone",
      title: "How to Turn Off Encrypted Messages on iPhone",
      dek: "Switch off RCS encryption or iMessage in Settings, and see what you give up with each one.",
      category: "iphone-ipad", series: "apple-device-tips", minutes: 4, level: "Easy", date: "2026-12-24", tone: 5, mark: "Lock",
      answer: "To turn off encrypted RCS messages on iPhone, go to Settings → Apps → Messages → RCS Messaging and switch off End-to-End Encryption (Beta). You need iOS 26.5 or later to see it. iMessage encryption has no switch of its own. The only way to avoid it is to turn off iMessage, which sends your texts as RCS or SMS instead.",
      outcome: "New messages go out without the encryption you turned off, and the lock label disappears from those chats.",
      intro: "If you’ve just noticed the word “Encrypted” with a small lock at the top of a chat, nothing is wrong. Apple began adding end-to-end encryption to RCS texts with iOS 26.5 in May 2026, and it’s on by default where the carrier supports it. It means nobody between the two phones can read the messages. Most people should leave it on. If you have a reason to switch it off, the right setting depends on the color of the bubbles.",
      takeaways: [
        "Green bubbles with a lock: turn off End-to-End Encryption (Beta) under RCS Messaging.",
        "Blue bubbles: iMessage is always encrypted. You can only turn off iMessage itself.",
        "Turning encryption off won’t unlock old messages or fix a text that fails to send."
      ],
      steps: [
        { h: "Check which kind of message it is", p: "Open the conversation in Messages and look at the bubbles you sent. Blue means iMessage. Green means RCS or SMS. An encrypted RCS chat also shows “Encrypted” with a lock at the top.",
          more: ["Plain SMS and MMS texts are never end-to-end encrypted, so if the chat is green and has no lock, there’s nothing to turn off."],
          fig: { src: "imessage-encrypted-label", alt: "Drawing of a green-bubble text conversation with an Encrypted label and lock at the top", cap: "A green chat with the lock is encrypted RCS." } },
        { h: "Turn off RCS encryption", p: "Go to Settings → Apps → Messages → RCS Messaging, then switch off End-to-End Encryption (Beta).",
          more: ["RCS keeps working after this. You still get typing indicators, read receipts, and full-quality photos with Android users. If RCS Messaging isn’t in the list, your carrier may not support it on iPhone. If only the encryption switch is missing, check that you have iOS 26.5 or later."],
          fig: { src: "imessage-rcs-toggle", alt: "Drawing of the RCS Messaging settings with the End-to-End Encryption switch turned off", cap: "The encryption switch is separate from the RCS switch above it." } },
        { h: "Turn off iMessage only if you need to", p: "For blue-bubble chats, go to Settings → Apps → Messages and switch off iMessage. Your texts to other iPhones then go out as RCS or SMS, in green.",
          more: ["This affects every conversation, not only one. Apple says you lose editing, unsending, and read receipts when messages go as SMS, and a record of those texts may appear on your phone bill."] },
        { h: "Send a test message", p: "Send a short text to someone who can reply. Check that it arrives and that the lock has gone from the chat. If a message fails, turn the setting back on and wait a few minutes before trying again." }
      ],
      sections: [
        { h: "iMessage, RCS, and SMS compared", p: ["All three live in the same Messages app, which is why the settings are confusing. This is how they differ."],
          table: { head: ["", "Bubble", "End-to-end encrypted?", "Can you turn encryption off?"], rows: [
            ["iMessage", "Blue", "Always", "Only by turning off iMessage"],
            ["RCS", "Green", "When both carriers support it (iOS 26.5 or later)", "Yes, it has its own switch"],
            ["SMS/MMS", "Green", "Never", "Nothing to turn off"]
          ] } },
        { h: "Should you turn it off?", p: [
          "For everyday texting, no. Encryption doesn’t slow your phone down or cost anything, and it protects private messages from anyone who might read them on the way.",
          "There are a few fair reasons to try it. You might be testing a delivery problem with one contact, or you might have a work rule about how messages are archived. In both cases, change one setting, test it, and put it back if it makes no difference.",
          "Did someone you don’t know ask you to turn encryption off? Don’t. A real bank, carrier, or support agent has no need for you to do that."
        ] },
        { h: "What about iCloud backups and Advanced Data Protection?", p: [
          "That’s a separate kind of encryption. The settings above protect messages while they travel between phones. Advanced Data Protection covers what’s stored in iCloud, and you’ll find it in Settings → your name → iCloud.",
          "Turning off Advanced Data Protection doesn’t remove the lock from a chat. Some video tutorials suggest it for that, but it only changes how your iCloud data is protected. Leave it alone unless iCloud is what you meant to change."
        ] },
        { h: "If you’re trying to fix a message problem", p: [
          "Encryption is rarely the reason a text goes missing. Try the simple checks first: make sure you have a signal, restart the phone, and see whether other people get your messages.",
          "If texts fail with everyone, [reset the network settings](/guide/reset-network-iphone/). If a conversation has disappeared, look in Recently Deleted, as shown in [how to see deleted messages on iPhone](/guide/deleted-messages-iphone/). If only one person never answers, the cause may be a block, and there are [a few signs you can check](/guide/blocked-you/)."
        ] }
      ],
      tip: "Turning encryption off only affects messages you send from now on. To get it back, switch the same setting on again.",
      faqs: [
        { q: "Why does my text message say Encrypted?", a: "It’s an RCS chat where both carriers support end-to-end encryption. Apple added the label with iOS 26.5. It’s a good sign and doesn’t mean anything is wrong." },
        { q: "Can I turn off encryption for one contact?", a: "Apple’s settings apply to all your conversations. There’s no encryption switch inside a single chat." },
        { q: "Will the other person know I turned it off?", a: "Apple doesn’t describe an alert for this. They may notice that the lock and the word Encrypted are missing from the chat." },
        { q: "Can I turn off end-to-end encryption in iMessage but keep blue bubbles?", a: "No. iMessage is always end-to-end encrypted. If you turn iMessage off, your messages turn green." },
        { q: "Can someone read my texts if I turn encryption off?", a: "It becomes possible. Apple says that without it, messages aren’t protected from a third party reading them while they’re sent between devices." }
      ],
      related: ["deleted-messages-iphone", "schedule-text", "blocked-you"],
      sources: [
        { label: "Apple · Turn on RCS messaging on your iPhone", url: "https://support.apple.com/en-us/122195" },
        { label: "Apple · The difference between iMessage, RCS, and SMS/MMS", url: "https://support.apple.com/en-us/104972" },
        { label: "Apple · Manage safety settings in Messages", url: "https://support.apple.com/guide/personal-safety/manage-safety-settings-in-messages-ipsdccb7919d/web" }
      ],
      alt: "Drawing of a chat bubble with an open padlock beside an iPhone"
    }
  ];

  for (const guide of long) guide.stepsCount = guide.steps.length;
  guides.unshift(...long);

  // Older guides that should point readers to the new ones.
  const links = {
    "blocked-you": ["turn-off-mutual-friends-snapchat", "block-tiktok", "turn-off-encrypted-messages-iphone"],
    "block-tiktok": ["turn-off-mutual-friends-snapchat", "blocked-you", "delete-tiktok"],
    "share-location": ["turn-off-mutual-friends-snapchat", "find-my", "fix-gps"],
    "schedule-text": ["turn-off-encrypted-messages-iphone", "change-siri-name", "deleted-messages-iphone"],
    "deleted-messages-iphone": ["turn-off-encrypted-messages-iphone", "schedule-text", "blocked-you"],
    "unhide-apps": ["change-siri-name", "clear-cache-iphone", "find-my"]
  };
  for (const [slug, related] of Object.entries(links)) guides.find((g) => g.slug === slug).related = related;
})();

// Longer guides. Text fields accept [link text](/guide/slug/) links.
// Extra fields: answer, takeaways, step.more, step.fig { src, alt, cap, note }, sections, related, video { id, title, date, duration }. A section can have its own video, with an extra "about" line.
// fig.note replaces the default "your screen may look different" line; use "" for none.
(function () {
  const { guides } = window.SITE;

  const long = [
    {
      "slug": "repair-logitech-mx-anywhere-3-click-switch",
      "keyword": "Logitech MX Anywhere 3 click switch replacement",
      "title": "How to Repair Logitech MX Anywhere 3 Mouse Click Switch | Left/Right Click Fix",
      "dek": "Fix double-clicking or a dead left/right button on the Logitech MX Anywhere 3. Diagnose, replace the microswitch and test the repair.",
      "category": "windows-pc",
      "series": "tech-troubleshooting",
      "minutes": 45,
      "level": "Advanced",
      "date": "2026-12-28",
      "tone": 3,
      "mark": "Mouse",
      "answer": "First rule out connection and software problems. If the same physical button fails on another computer, a worn microswitch or damaged button mechanism may be responsible. A switch replacement requires opening the mouse, disconnecting its battery, identifying the correct switch, desoldering it, fitting a compatible replacement and testing the mouse. Only attempt soldering if you have the right tools and experience.",
      "outcome": "After a successful repair, a single press produces one click, a held button stays pressed, and the right button opens its context menu normally.",
      "intro": "A mouse can still track perfectly while its most important button stops behaving. One click opens a file twice. A drag drops halfway through. Or the right-click menu appears only when you press harder than usual. Before buying another Logitech MX Anywhere 3, work out whether the fault is in the switch, the plastic button above it, or the wireless connection. This guide covers the original MX Anywhere 3, not the MX Anywhere 3S or older Anywhere MX models. Internal assemblies and switches can vary, so compare the actual part before ordering.",
      "takeaways": [
        "Check the mouse on another computer before opening it.",
        "Do not solder while the rechargeable battery is connected. If it is swollen, leaking, hot or damaged, stop the repair.",
        "Match the old switch's footprint, pin layout, actuator height and electrical rating. Do not assume switches for the 3S fit.",
        "If the mouse is under warranty or you are unfamiliar with soldering, contact Logitech support or a repair technician first."
      ],
      "video": {
        "id": "aNzKPWLNXqQ",
        "title": "How to Repair Logitech MX Anywhere 3 Mouse Click Switch | Left/Right Click Fix",
        "date": "2026-04-07T23:49:27-07:00",
        "duration": "PT14M44S",
        "about": "UFIXTEK demonstrates opening an MX Anywhere 3, removing the faulty click switch and soldering in a replacement."
      },
      "steps": [
        {
          "h": "Confirm that the click problem is physical",
          "p": "Charge the mouse, clean around the buttons with a dry soft brush, and try it in several applications. Connect it to another computer over Bluetooth or the supported receiver. Test the suspect button by clicking slowly and dragging a file or selecting text.",
          "more": [
            "If only one application behaves incorrectly, look at its settings first. If the same physical button fails even after swapping primary and secondary buttons in system settings, the hardware becomes more likely.",
            "If both buttons and pointer movement stop at once, troubleshoot the wireless connection, receiver and battery before blaming a microswitch. If the issue started after a system update and only affects Windows, our [Windows Update troubleshooting guide](/guide/windows-update/) may help."
          ]
        },
        {
          "h": "Prepare the tools and switch off the mouse",
          "p": "Set up a well-lit, ventilated electronics work area with a small Phillips screwdriver, plastic opening pick, tweezers, replacement mouse feet if needed, a temperature-controlled soldering iron, flux, solder wick or a desoldering pump, and a compatible switch.",
          "more": [
            "Reduce the battery charge before opening the case, unplug the charging cable and turn the power switch off. Keep screws organized by location and take photos as you disassemble.",
            "Wear eye protection during soldering. Keep the iron in a stable stand, and never heat, puncture or bend the lithium-ion battery."
          ]
        },
        {
          "h": "Remove the feet and open the shell",
          "p": "Use gentle, brief warmth if necessary to loosen the adhesive under the mouse feet. Work a plastic pick underneath them and lift carefully. Remove the four case screws beneath the feet using a correctly fitting screwdriver.",
          "more": [
            "Lift the upper housing slowly rather than pulling it away. A ribbon cable connects the two halves. Release its locking tab and any securing adhesive with care, following the model-specific opening guide in Sources.",
            "Do not force a connector open or pull on a cable. Stop if the assembly differs from the guide or you feel unexpected resistance."
          ],
          "fig": {
            "src": "mx-anywhere-3-shell",
            "alt": "Simplified wireless mouse housing separated into upper and lower halves with a visible ribbon cable",
            "cap": "Keep the two halves close until the connecting cable is safely released.",
            "note": " Illustration of the principle, not an exact internal layout."
          }
        },
        {
          "h": "Disconnect the battery and identify the faulty switch",
          "p": "Locate the battery connector using the MX Anywhere 3 battery guide. Disconnect it at the plug, not by tugging its wires. Access the click board only as far as needed, recording the position of screws, cables and any small springs.",
          "more": [
            "The left or right button presses a switch actuator on the board. With the mouse unpowered, inspect the plastic contact piece for wear, dirt or damage. A switch can click mechanically but still have unreliable electrical contacts.",
            "Read the markings and compare the switch construction, terminals and height against the replacement. If you cannot confirm compatibility, do not order or install a part based on a similar-looking mouse."
          ]
        },
        {
          "h": "Remove the old microswitch",
          "p": "Support the disconnected board on a nonconductive work surface. Use flux and a suitable desoldering tool to remove solder from the switch terminals. Wait for each terminal to move freely before lifting the switch.",
          "more": [
            "Do not lever a switch out while a joint is still solid; a torn pad or lifted copper trace is harder to repair than a bad switch. Limit heating time and let the board cool between attempts.",
            "If the joint will not clear or the board looks damaged, stop and take the board to a technician. Practice on scrap electronics first if this is your first soldering job."
          ],
          "fig": {
            "src": "mx-anywhere-3-switch",
            "alt": "Illustration of a small microswitch above three example solder pads on a circuit board",
            "cap": "Remove solder completely before lifting the old switch, then compare the replacement to the original.",
            "note": " Diagram is generic; verify the actual board and terminal layout."
          }
        },
        {
          "h": "Fit the new switch and inspect the solder joints",
          "p": "Position the compatible replacement in the same orientation as the original. Make sure it is seated correctly against the circuit board and its actuator aligns with the plastic button. Solder each terminal with a clean iron and suitable solder.",
          "more": [
            "Inspect under good lighting for solder bridges, loose joints, lifted pads and leftover debris. No wire, cable or other component should be trapped underneath the board.",
            "Allow the board to cool. Reinstall it, reconnect the internal cables and battery, and ensure the scroll wheel and button mechanisms move without obstruction."
          ]
        },
        {
          "h": "Reassemble and test the mouse",
          "p": "Bring the housing together without pinching a ribbon cable. Replace screws in their original locations and attach sound feet or new ones. Switch the mouse on, reconnect it and test both click buttons.",
          "more": [
            "Make several deliberate single clicks, open the right-click context menu, and drag a file or highlight a paragraph without releasing the button. Then try normal double-clicks and the scroll wheel.",
            "If a single press still produces two events, or the button feels unusually stiff, power off before reopening. Check switch height, orientation, joints and the plastic contact mechanism rather than applying more pressure."
          ]
        }
      ],
      "sections": [
        {
          "h": "What the click symptoms can tell you",
          "p": [
            "A failing switch is one possibility, not a diagnosis by itself. Start with the simplest explanation and move toward disassembly only when the evidence points there."
          ],
          "table": {
            "head": [
              "Symptom",
              "Possible cause",
              "First check"
            ],
            "rows": [
              [
                "One press registers twice",
                "Worn contact or click setting",
                "Try a second computer and check button settings"
              ],
              [
                "Dragging stops early",
                "Intermittent switch contact",
                "Hold the same button while selecting text"
              ],
              [
                "Button clicks but nothing happens",
                "Switch, actuator or solder fault",
                "Compare the other button and applications"
              ],
              [
                "Both buttons and movement stop",
                "Connection, charging or power issue",
                "Charge and reconnect"
              ],
              [
                "Click works only with the shell removed",
                "Housing alignment or plastic actuator",
                "Inspect the button mechanism before replacing components"
              ]
            ]
          }
        },
        {
          "h": "When replacement is the better choice",
          "p": [
            "This is an electronics repair, not a software reset. It can take considerably longer than 45 minutes if you are unfamiliar with the mouse. A broken connector, swollen battery, torn circuit pad or uncertain replacement part is a reason to pause. If the mouse still qualifies for service, check warranty options first. Otherwise, a repair shop can inspect the switch and board without requiring you to buy equipment for a single repair."
          ]
        }
      ],
      "tip": "Keep the old switch until the mouse passes a sustained drag test. The part markings and physical dimensions are useful if the replacement does not behave correctly.",
      "faqs": [
        {
          "q": "Why does my Logitech MX Anywhere 3 double-click on a single press?",
          "a": "A worn switch contact is a possible cause, especially when it happens on multiple computers. However, click assignments and a damaged plastic button can also produce similar symptoms. Test those first."
        },
        {
          "q": "Can I fix the left or right click without soldering?",
          "a": "Sometimes cleaning around the button, adjusting settings or repairing the plastic button mechanism solves the issue. Replacing a soldered microswitch normally requires desoldering and soldering."
        },
        {
          "q": "Which switch fits the MX Anywhere 3?",
          "a": "Check the part markings on your own mouse. Match the footprint, electrical rating, terminal layout, actuator height and operating force. A switch advertised for another MX model is not automatically compatible."
        },
        {
          "q": "Is the MX Anywhere 3S the same as the MX Anywhere 3?",
          "a": "No. The 3S is a different model. Use model-specific disassembly instructions and compatible parts rather than assuming the original 3 guide applies unchanged."
        },
        {
          "q": "Can I test my mouse after replacing the switch?",
          "a": "Yes. Once the case is assembled safely, reconnect it to the computer and check single clicks, double-clicking, click-and-drag, context menus and scrolling. A successful repair should work without extra pressure."
        }
      ],
      "related": [
        "motherboard",
        "overheating",
        "windows-update"
      ],
      "sources": [
        {
          "label": "UFIXTEK · MX Anywhere 3 switch repair video (embedded above)",
          "url": "https://www.youtube.com/watch?v=aNzKPWLNXqQ"
        },
        {
          "label": "Logitech Support · Troubleshoot mouse button and key issues",
          "url": "https://support.logi.com/hc/en-us/articles/360023179214-Troubleshoot-mouse-button-and-key-issues"
        },
        {
          "label": "iFixit and Logitech · How to open an MX Anywhere 3",
          "url": "https://www.ifixit.com/Guide/How+to+Open+Your+Logitech+MX+Anywhere+3/145685"
        },
        {
          "label": "iFixit and Logitech · MX Anywhere 3 battery disconnection and replacement",
          "url": "https://www.ifixit.com/Guide/Logitech+MX+Anywhere+3+Battery+Replacement/145719"
        }
      ],
      "alt": "Illustration of a compact wireless mouse beside a microswitch, electronics screwdriver and soldering iron"
    },
    {
      slug: "delete-x-history",
      keyword: "how to delete x history",
      title: "How to Delete Your X History",
      dek: "Clear your searches, watched videos, bookmarks, and Grok chats on X, on a phone or computer.",
      category: "apps-accounts", series: null, minutes: 5, level: "Easy", date: "2026-12-25", tone: 3, mark: "Clock",
      answer: "To delete your X search history, tap the search bar, tap the small x next to Recent searches, and confirm with Clear. On a computer, click the search bar and choose Clear all. Watched videos are separate. On an iPhone, open History from the side menu, select Videos, touch and hold a video, and tap Remove from history.",
      outcome: "Your recent searches are empty, and the videos, bookmarks, and Grok chats you chose to remove are gone from your account.",
      intro: "X doesn’t have one button that clears everything. Your searches, the long videos you’ve watched, your bookmarks, and your chats with Grok are kept in different places, and each one is cleared in its own way. You can do only the part you care about. Most people want the search history, which takes a few seconds.",
      takeaways: [
        "Search history can differ between your phone and computer, so clear it on both.",
        "The iPhone app has a History page, added in May 2026, that lists long videos you’ve watched.",
        "Clearing history doesn’t delete your posts, likes, or followers."
      ],
      steps: [
        { h: "Clear your searches in the X app", p: "Open X and tap the search icon, then tap the search bar. Your recent searches appear in a list. Tap the small x next to Recent searches, then tap Clear if X asks you to confirm.",
          more: ["To remove only one search, touch and hold it, then tap Clear. In some versions, each search has its own x instead."],
          fig: { src: "x-clear-searches", alt: "Drawing of a phone search page with the small x next to Recent searches highlighted", cap: "The x beside the heading clears the whole list." } },
        { h: "Clear your searches on a computer", p: "Go to x.com and click the search bar. Choose Clear all above your recent searches. To remove one search, click the x beside it.",
          more: ["Do this even if you’ve already cleared your phone. Security.org tested both and found that the computer and the phone kept different lists."] },
        { h: "Remove videos you’ve watched", p: "On an iPhone, tap your profile picture and select History, then open the Videos tab. Touch and hold a video and tap Remove from history. On an iPad, tap the bookmark icon at the bottom to find the same tab.",
          more: ["The list only shows videos of 10 minutes or longer, according to iDownloadBlog. It’s also kept separately on each device, so check your iPad as well as your iPhone."],
          fig: { src: "x-history-videos", alt: "Drawing of a History page with the Videos tab open and a Remove from history option highlighted", cap: "Touch and hold a video to see the option." } },
        { h: "Remove your bookmarks", p: "Open History and choose the Bookmarks tab, or open Bookmarks from the menu if that’s what you see. Open a post and tap its bookmark icon to remove it. To remove them all, tap the more icon at the top of the list.",
          more: ["The remove-all option clears every saved post. If there’s one you want to keep, copy its link first."] },
        { h: "Delete your Grok chats", p: "Go to Settings and privacy → Privacy and safety → Data sharing and personalization, then select the Grok option. Choose Delete Conversation History and confirm.",
          more: ["This deletes all your Grok conversations on X at once. X says they’re removed from its systems within 30 days, unless it has to keep them for security or legal reasons."],
          fig: { src: "x-delete-grok-chats", alt: "Drawing of a Grok settings page with Delete Conversation History highlighted", cap: "This clears every Grok chat on X, not a single one." } }
      ],
      sections: [
        { h: "What you can clear on X, and where", p: ["Use this table to go straight to the part you want."],
          table: { head: ["History", "Where to find it", "Can you clear it all at once?"], rows: [
            ["Searches", "Search bar", "Yes, on each device"],
            ["Watched videos", "History → Videos, on iPhone and iPad", "No button that we could find. Remove them one at a time"],
            ["Articles you’ve read", "History → Articles, on iPhone and iPad", "X doesn’t document a way"],
            ["Bookmarks", "History or Bookmarks", "Yes, from the more icon"],
            ["Likes", "History, or the Likes tab on your profile", "No. Unlike each post"],
            ["Grok chats", "Privacy and safety settings", "Yes"]
          ] } },
        { h: "If you can’t find History in the menu", p: [
          "You’re probably using Android or a web browser. X announced the History page for the iPhone app in May 2026, and in late November iDownloadBlog still couldn’t find it on Android or the web. You’ll see Bookmarks there instead.",
          "There’s nothing to clean up in that case. The same report says that videos you watch on Android or in a browser aren’t added to the list. On an iPhone, update the X app from the App Store and look again."
        ] },
        { h: "What clearing your history doesn’t do", p: ["Clearing these lists tidies up what you and anyone using your device can see. It has limits."],
          list: [
            "Your posts, replies, likes, and followers stay as they are.",
            "X can still hold data about your account. Security.org points out that clearing searches doesn’t erase it from X’s servers.",
            "Your browser keeps its own history of the x.com pages you opened. Clear that in the browser’s settings.",
            "Chats on grok.com or in the separate Grok app may need to be deleted there."
          ] },
        { h: "How to clear the X app’s cache", p: [
          "The cache holds temporary files such as images. Clearing it frees up space, but it isn’t the same as clearing your history.",
          "On Android, open Settings → Apps → X → Storage & cache, then tap Clear cache. The names vary a little between phones. On an iPhone there’s no such button, so you’d have to delete the app and install it again. Make sure you know your password first. For other apps and Safari, see [how to clear the cache on iPhone](/guide/clear-cache-iphone/)."
        ] },
        { h: "If you want to leave less behind", p: [
          "To stop your Grok chats from being used for training, stay on the same settings page and turn off the option that allows your data to be used for training and fine-tuning.",
          "If you share your phone, signing out of X does more than clearing one list. You may also want to [turn off your active status on TikTok](/guide/turn-off-active-status-tiktok/), or close accounts you no longer use. We have steps to [delete a TikTok account](/guide/delete-tiktok/) and [delete an Instagram account](/guide/delete-instagram/)."
        ] }
      ],
      tip: "New searches start a new list right away. If you only need to look something up once, clear that single search when you’re done.",
      faqs: [
        { q: "Can other people see my X search history?", a: "Your recent searches show only when you’re signed in, so other users can’t look them up. Someone holding your unlocked phone can see them by tapping the search bar." },
        { q: "Does clearing my search history delete my posts?", a: "No. It only removes the words and accounts you’ve searched for. To remove a post, open its menu and choose Delete." },
        { q: "Why do my old X searches keep coming back?", a: "You may have cleared only one device. Clear the list in the app and on x.com. Suggestions that appear as you type come from X and aren’t your own history." },
        { q: "Can I delete my X watch history on Android?", a: "There’s nothing to delete if your menu says Bookmarks. As of late November 2026, the list of watched videos was only reported on iPhone and iPad." },
        { q: "Can I turn off watch history on X?", a: "We couldn’t find a documented switch for it. You can remove videos one at a time. Videos shorter than 10 minutes reportedly aren’t listed." }
      ],
      related: ["clear-cache-iphone", "turn-off-active-status-tiktok", "delete-tiktok"],
      sources: [
        { label: "X Help Center · About Bookmarks", url: "https://help.x.com/en/using-x/bookmarks" },
        { label: "X Help Center · About Grok", url: "https://help.x.com/en/using-x/about-grok" },
        { label: "iDownloadBlog · Video watch history on X", url: "https://www.idownloadblog.com/2026/11/27/video-watch-history-x/" },
        { label: "Security.org · Clear your X search history", url: "https://www.security.org/digital-safety/search-history/x/" }
      ],
      alt: "Drawing of a clock with an arrow pointing to a trash can"
    },
    {
      slug: "remove-open-to-work-linkedin",
      keyword: "how to remove open to work on linkedin",
      title: "How to Remove Open to Work on LinkedIn",
      dek: "Take the green #OpenToWork frame off your photo, or delete the whole feature, on a computer or phone.",
      category: "apps-accounts", series: null, minutes: 3, level: "Easy", date: "2026-12-24", tone: 2, mark: "Badge",
      answer: "To remove Open to Work on LinkedIn, open your profile and select the pencil icon on the Open to work box near the top. Scroll down, select Delete or Delete from profile, and confirm. This removes the green photo frame and stops recruiters from seeing your status. LinkedIn doesn’t keep your job preferences after you delete it.",
      outcome: "The green frame is gone from your photo and the Open to work box no longer appears on your profile.",
      intro: "You found a job, or you’d rather your boss didn’t see that green frame. LinkedIn lets you take it off at any time, but the button is easy to miss because it sits at the bottom of an edit window. You also have a choice to make first. You can delete the feature completely, or remove only the frame and stay visible to recruiters.",
      takeaways: [
        "Delete turns off the whole feature, including what recruiters see.",
        "Recruiters only removes the green frame and keeps you in recruiter searches.",
        "Deleting clears your saved job preferences, so note them down if you may need them again."
      ],
      steps: [
        { h: "Open your LinkedIn profile", p: "On a computer, click the Me icon at the top of the page, then click your profile card. In the phone app, tap your profile photo, then tap your profile card." },
        { h: "Edit the Open to work box", p: "Find the Open to work box near the top of your profile, just under your name and headline. Select the pencil icon on it.",
          more: ["Can’t find the box? Make sure you’re looking at your own profile and not a preview of it. On a computer you can also go to the Jobs tab, click Preferences, and click the arrow next to Open to work."],
          fig: { src: "linkedin-open-box", alt: "Drawing of a LinkedIn profile with the pencil icon on the Open to work box highlighted", cap: "The box sits below your name and headline." } },
        { h: "Select Delete and confirm", p: "Scroll to the bottom of the window and select Delete. Some versions call it Delete from profile. Confirm if LinkedIn asks.",
          more: ["If you only want to hide the frame, don’t delete anything. Use the option in the next section instead."],
          fig: { src: "linkedin-open-delete", alt: "Drawing of the job preferences window with the Delete from profile button highlighted at the bottom", cap: "Scroll past your job titles and locations to reach the button." } },
        { h: "Check your profile", p: "Refresh your profile page and look at your photo. If the green frame is still there, close the app or browser tab and open LinkedIn again. A change can take a few minutes to show everywhere." }
      ],
      sections: [
        { h: "How to remove only the green frame", p: ["LinkedIn adds the frame when your status is shared with all members. Change who can see it, and the frame goes away while recruiters can still find you."],
          list: [
            "Open the Open to work box on your profile and select the pencil icon.",
            "Find the setting for who can see that you’re open to work.",
            "Choose Recruiters only, then select Save."
          ] },
        { h: "Which option should you choose?", p: ["LinkedIn has three levels of visibility, plus deleting the feature. This is what each one means for you."],
          table: { head: ["Option", "Green frame", "Who can tell you’re looking"], rows: [
            ["All LinkedIn members", "Yes", "Everyone, including people at your company"],
            ["Recruiters only", "No", "People who use LinkedIn Recruiter"],
            ["Visible only to you", "No", "Nobody. LinkedIn uses it for your job suggestions"],
            ["Delete", "No", "Nobody, and your preferences are cleared"]
          ] } },
        { h: "Can your employer still see it?", p: [
          "With All LinkedIn members, yes. Anyone who opens your profile can see the frame, including your manager.",
          "With Recruiters only, LinkedIn says it takes steps to hide your status from recruiters at your current company, but can’t guarantee complete privacy. It works out who to hide it from using the company you’ve marked as your current job. If that part of your profile is out of date, the protection can miss the right people.",
          "If nobody at work can know, Visible only to you or Delete is the safer choice."
        ] },
        { h: "If Open to Work won’t go away", p: ["Most cases come down to one of these."],
          list: [
            "You removed the frame in the photo editor but left the status on. Go back to the Open to work box and check its visibility.",
            "You’re seeing an old copy of the page. Refresh it, or look at your profile in a private window.",
            "The app is out of date. Update LinkedIn, or make the change on a computer instead.",
            "The green words are part of your photo. Some people upload a picture with the frame already in it. Replace the photo."
          ] },
        { h: "After you’ve started a new job", p: [
          "Add the new position to your experience section, update your headline, and check that your old job has an end date. Recruiters look at those first, and an old headline can keep the messages coming even without the frame.",
          "If you sent an application or a reply by mistake while job hunting, here’s [how to recall an email in Outlook](/guide/recall-outlook/). And if you’re tidying up other accounts too, you may want to [turn off your active status on TikTok](/guide/turn-off-active-status-tiktok/) or see [how to delete your Instagram account](/guide/delete-instagram/)."
        ] }
      ],
      tip: "Take a screenshot of your job titles and locations before you delete. If you turn the feature on again later, you’ll have to enter them from scratch.",
      faqs: [
        { q: "Does LinkedIn tell people when I remove Open to Work?", a: "LinkedIn’s help page doesn’t mention any notification. People who look at your profile will simply no longer see the frame." },
        { q: "Can I turn Open to Work back on later?", a: "Yes, at any time. LinkedIn says your previous preferences won’t be saved, so you’ll need to fill them in again." },
        { q: "How do I hide Open to Work from my boss?", a: "Delete it or choose Visible only to you. Recruiters only hides the frame, but LinkedIn can’t guarantee that recruiters at your company won’t see it." },
        { q: "Why did Open to Work disappear by itself?", a: "If you stop replying to messages from recruiters, LinkedIn emails you to ask if you’re still looking. It removes the feature if you don’t confirm." },
        { q: "Can I remove Open to Work on my phone?", a: "Yes. Tap your profile photo, open your profile, tap the pencil on the Open to work box, and choose Delete from profile." }
      ],
      related: ["recall-outlook", "turn-off-active-status-tiktok", "delete-instagram"],
      sources: [
        { label: "LinkedIn Help · Let recruiters know you’re Open to Work", url: "https://www.linkedin.com/help/linkedin/answer/a507508" },
        { label: "LinkedIn Help · Change your profile photo frames", url: "https://www.linkedin.com/help/linkedin/answer/a566495/change-your-profile-photo-frames" },
        { label: "Resume Worded · How to turn off Open to Work", url: "https://resumeworded.com/open-to-work-linkedin-key-advice" }
      ],
      alt: "Drawing of a profile photo with a green frame next to the same photo without it"
    },
    {
      slug: "remove-yahoo-search-chrome",
      keyword: "how to remove yahoo search from chrome",
      title: "How to Remove Yahoo Search from Chrome",
      dek: "Set your own search engine again, delete Yahoo, and stop the extension or app that keeps bringing it back.",
      category: "internet-files", series: "tech-troubleshooting", minutes: 8, level: "Medium", date: "2026-12-24", tone: 3, mark: "Search",
      answer: "To remove Yahoo Search from Chrome, open Settings, select Search engine, and change it to Google or another engine. Then open Manage search engines and site search and delete Yahoo from the list. If Yahoo comes back, remove extensions you don’t recognize, check your installed apps, including McAfee WebAdvisor, and reset Chrome’s settings.",
      outcome: "Searches from the address bar open in the search engine you chose, and stay that way after you restart Chrome.",
      intro: "If Chrome suddenly searches with Yahoo and you never asked for it, something changed the setting. Yahoo itself is a normal search engine and isn’t a virus. The usual cause is a browser extension or a program that came along with another download. That’s why changing the search engine often works for a day and then stops working. The first two steps fix the setting, and the others remove whatever keeps changing it.",
      takeaways: [
        "Change the search engine first. If it sticks after a restart, you’re done.",
        "If Yahoo returns, look for an extension or app that is changing the setting.",
        "Resetting Chrome keeps your bookmarks and passwords but turns off your extensions."
      ],
      steps: [
        { h: "Choose another search engine", p: "In Chrome, click the three dots at the top right and select Settings. Select Search engine, click Change, and pick the one you want.",
          fig: { src: "chrome-search-engine", alt: "Drawing of Chrome settings with the Change button next to the search engine highlighted", cap: "Settings → Search engine → Change." } },
        { h: "Delete Yahoo from the list", p: "Still under Search engine, open Manage search engines and site search. Find Yahoo, click the three dots beside it, and select Delete.",
          more: ["If Delete isn’t available, Yahoo is probably still the default. Go back to step 1 and choose another engine first."] },
        { h: "Remove extensions you don’t recognize", p: "Click the three dots, then Extensions, then Manage extensions. Look at every item and remove anything you didn’t install on purpose.",
          more: ["The guilty extension rarely has Yahoo in its name. It’s more likely to be a coupon finder, a PDF tool, a “safe search” add-on, or a new tab page. If you’re unsure about one, turn it off, restart Chrome, and run a search."],
          fig: { src: "chrome-extensions", alt: "Drawing of the Chrome extensions page with an unknown search helper highlighted", cap: "Turn off or remove anything you can’t explain." } },
        { h: "Check the apps on your computer", p: "On Windows, open Settings → Apps → Installed apps. On a Mac, open Finder → Applications. Uninstall programs you don’t recognize, especially ones added around the day Yahoo appeared.",
          more: ["Search the web for a program’s name before you remove it if you aren’t sure. Some unfamiliar names belong to your printer, sound card, or graphics card."] },
        { h: "Reset Chrome’s settings", p: "If Yahoo still returns, open Chrome’s Settings, select Reset settings, and choose Restore settings to their original defaults. Confirm with Reset settings.",
          more: ["Google says your bookmarks and saved passwords aren’t deleted. The reset does clear cookies, unpin tabs, and turn off extensions, so you’ll have to sign in to some sites again. Afterward, turn on only the extensions you trust."] }
      ],
      sections: [
        { h: "Does McAfee change Chrome to Yahoo?", p: [
          "It can. McAfee WebAdvisor includes a feature called Secure Search, which uses Yahoo. Many new Windows computers come with McAfee installed, and it’s easy to accept the search change without noticing.",
          "Click the McAfee WebAdvisor icon in Chrome, open its options, and turn off Secure Search or choose to use any search engine. Then set your search engine again in Chrome. If you don’t use McAfee at all, you can uninstall it. Check first that another antivirus is on. On Windows, that’s usually Microsoft Defender, which you’ll find in the Windows Security app."
        ] },
        { h: "What’s bringing Yahoo back?", p: ["What you see in Chrome is a good clue to the cause."],
          table: { head: ["What you see", "Likely cause", "What to do"], rows: [
            ["Yahoo returns after every restart", "An app on your computer", "Steps 4 and 5"],
            ["Settings say Google, but searches open Yahoo", "An extension", "Step 3"],
            ["Yahoo opens only when Chrome starts", "A startup page", "Settings → On startup, then remove the Yahoo page"],
            ["“Managed by your organization” in Chrome’s menu", "A work or school rule, or a program that set one", "Ask your admin. On your own PC, check installed apps"],
            ["It returns on every computer you use", "An extension that syncs with your account", "Remove it on one computer while signed in"]
          ] } },
        { h: "How to remove Yahoo from Chrome on your phone", p: ["Phones are simpler, because the Chrome app doesn’t run the same extensions."],
          list: [
            "Open Chrome and tap the three dots.",
            "Tap Settings, then Search engine.",
            "Choose Google or another engine from the list."
          ] },
        { h: "Is it a virus?", p: [
          "Usually not a virus in the strict sense, but you should take it seriously. Google lists a search engine that keeps changing without your permission as a sign of unwanted software. The same program may also show ads or watch what you search for.",
          "Run a full scan with the antivirus you already have. On Windows, open Windows Security → Virus & threat protection → Scan options → Full scan. Don’t download a “Yahoo removal tool” from an ad or a pop-up. Some of them cause the very problem they promise to fix."
        ] },
        { h: "How to keep it from happening again", p: [
          "Most of these changes arrive with a free download. Get programs from the maker’s own site, choose Custom or Advanced during setup, and untick any offer to change your search engine or home page.",
          "While you’re cleaning up, you can also [remove the extra apps that come with Windows 11](/guide/debloat-windows/), or [block websites in Chrome](/guide/block-sites-chrome/) that keep sending you to bad downloads. If pages are slow to open even after this, the cause may be [a slow DNS lookup](/guide/slow-dns/) instead."
        ] }
      ],
      tip: "Restart Chrome after each step and run one search. When Yahoo stops coming back, you know which step fixed it, and you can skip the rest.",
      faqs: [
        { q: "Why does my Chrome keep switching to Yahoo?", a: "An extension or a program on your computer is probably changing the setting. Remove extensions you don’t recognize, then check your installed apps." },
        { q: "Will resetting Chrome delete my bookmarks?", a: "No. Google says saved bookmarks and passwords won’t be deleted or changed. Cookies are cleared and extensions are turned off." },
        { q: "Is Yahoo Search a virus?", a: "No. Yahoo is a real search engine. The problem is the software that switched you to it without a clear request." },
        { q: "Why can’t I delete Yahoo from the search engine list?", a: "Chrome doesn’t let you delete the engine that’s currently the default. Make another one the default, then delete Yahoo." },
        { q: "What if Chrome says it’s managed by your organization?", a: "On a work or school computer, your admin may have chosen the search engine. On your own computer, a program may have set that rule, so check your installed apps." }
      ],
      related: ["block-sites-chrome", "debloat-windows", "slow-dns"],
      sources: [
        { label: "Google Chrome Help · Set your default search engine", url: "https://support.google.com/chrome/answer/95426?hl=en&co=GENIE.Platform%3DDesktop" },
        { label: "Google Chrome Help · Remove unwanted ads, pop-ups and malware", url: "https://support.google.com/chrome/answer/2765944?hl=en&co=GENIE.Platform%3DDesktop" },
        { label: "Google Chrome Help · Reset Chrome settings to default", url: "https://support.google.com/chrome/answer/3296214?hl=en&co=GENIE.Platform%3DDesktop" },
        { label: "McAfee · WebAdvisor", url: "https://www.mcafee.com/en-us/safe-browser/mcafee-webadvisor.html" }
      ],
      alt: "Drawing of a browser window whose search engine is being switched, with an unwanted one crossed out"
    },
    {
      slug: "remove-liquid-glass-iphone",
      keyword: "how to remove liquid glass from iphone",
      title: "How to Remove Liquid Glass from iPhone",
      dek: "There’s no off switch, but three settings make iOS 27 and iOS 26 look flat, solid, and easier to read.",
      category: "iphone-ipad", series: "apple-device-tips", minutes: 3, level: "Easy", date: "2026-12-24", tone: 4, mark: "Glass",
      answer: "You can’t remove Liquid Glass from an iPhone completely, but you can hide most of it. Go to Settings → Accessibility → Display & Text Size and turn on Reduce Transparency. For a lighter change on iOS 27, go to Settings → Appearance → Liquid Glass and drag the slider to the right. On iOS 26, choose Tinted under Display & Brightness.",
      outcome: "Menus, notifications, and Control Center have solid or heavily tinted backgrounds, and text is easier to read.",
      intro: "Liquid Glass is the see-through design Apple introduced with iOS 26. Buttons and menus let the wallpaper show through, and some people find that tiring or hard to read. Apple doesn’t offer a way to switch it off and get the old look back. It does give you two different controls, and they work very differently, so it helps to know which one to use first.",
      takeaways: [
        "Reduce Transparency gives you the flattest look and takes about 20 seconds.",
        "The Liquid Glass slider in iOS 27 is for people who want less glass, not none.",
        "Use one or the other. Apple says the slider needs Reduce Transparency turned off."
      ],
      steps: [
        { h: "Try the Liquid Glass setting first", p: "On iOS 27, go to Settings → Appearance → Liquid Glass and drag the slider to the right. The preview changes as you drag, so stop when text looks clear to you.",
          more: ["On iOS 26.1 or later, go to Settings → Display & Brightness → Liquid Glass and choose Tinted. There’s no slider in that version, only Clear and Tinted.", "Happy with the result? You can stop here."],
          fig: { src: "liquid-glass-slider", alt: "Drawing of the Liquid Glass setting with the slider dragged to the tinted side", cap: "Right means more tint. Left means more see-through." } },
        { h: "Turn on Reduce Transparency for a flat look", p: "If the glass still bothers you, go to Settings → Accessibility → Display & Text Size and turn on Reduce Transparency. Backgrounds that were see-through become solid.",
          fig: { src: "liquid-glass-reduce", alt: "Drawing of the Display and Text Size screen with the Reduce Transparency switch turned on", cap: "This one switch makes the biggest difference." } },
        { h: "Add Increase Contrast if edges are hard to see", p: "On the same screen, turn on Increase Contrast. It draws clearer lines between buttons, text, and the background.",
          more: ["Try this for a day before you decide. Some people like the outlines, and others find them heavy."] },
        { h: "Calm the movement", p: "Go to Settings → Accessibility → Motion and turn on Reduce Motion. Screens fade instead of zooming, and icons stop shifting when you tilt the phone." }
      ],
      sections: [
        { h: "Which setting does what?", p: ["All of these can be undone at any time, and none of them deletes anything."],
          table: { head: ["Setting", "What changes", "Best for"], rows: [
            ["Liquid Glass slider (iOS 27)", "More or less tint across the system", "You like the design but want to read it"],
            ["Tinted (iOS 26.1 or later)", "One fixed step darker or more solid", "The same, on the older version"],
            ["Reduce Transparency", "Solid backgrounds almost everywhere", "You want the glass gone"],
            ["Increase Contrast", "Clearer edges and stronger colors", "Low vision, or using the phone in sunlight"],
            ["Reduce Motion", "Fewer moving effects", "Motion makes you dizzy"]
          ] } },
        { h: "Make the Home Screen and Lock Screen less glassy", p: ["These two have their own controls, and the settings above don’t cover everything on them."],
          list: [
            "App icons: touch and hold an empty spot on the Home Screen, tap Edit, then Customize. Choose Default or Dark instead of Clear.",
            "Lock Screen clock: touch and hold the Lock Screen, tap Customize, then tap the clock. Choose the Solid style if it’s there.",
            "Wallpaper: pick a plain or dark picture. Glass effects stand out most over a busy photo, so this helps more than you’d expect."
          ] },
        { h: "Why the Liquid Glass setting doesn’t respond", p: [
          "Check your accessibility settings. Apple says that if you’ve turned on Reduce Transparency or Increase Contrast, you need to turn them off before you can change the look of Liquid Glass. The two controls aren’t meant to be used together.",
          "If you don’t see a Liquid Glass option at all, check your version under Settings → General → About. The first version of iOS 26 came without it, and Apple added the choice in iOS 26.1."
        ] },
        { h: "Can you go back to iOS 18?", p: [
          "Not in a normal way. Apple only lets you install iOS versions it still approves, and it usually stops approving an old one soon after a new one comes out. Be careful with websites and tools that promise a downgrade. They can wipe your phone, and many of them don’t work.",
          "Staying on an old version isn’t a good answer either, because you miss security fixes. The settings on this page get you most of the way without that risk."
        ] },
        { h: "Will it save battery or make the phone faster?", p: [
          "Don’t expect much. These settings are made for comfort and reading, and Apple doesn’t promise a longer battery life from them. If your iPhone feels slow, [clearing the cache on your iPhone](/guide/clear-cache-iphone/) is a better place to start.",
          "If an app seems to have gone missing after you changed the look of your Home Screen, it may only be hidden. Here’s [how to unhide apps on iPhone](/guide/unhide-apps/). You can personalize other parts of the phone too, such as [the name Siri answers to](/guide/change-siri-name/)."
        ] }
      ],
      tip: "Want glass sometimes and solid at other times? Go to Settings → Accessibility → Accessibility Shortcut and choose Reduce Transparency. Then triple-click the side button to switch it on or off.",
      faqs: [
        { q: "Can I turn off Liquid Glass completely?", a: "No. Apple has no off switch for it. Reduce Transparency comes closest, because it replaces most see-through backgrounds with solid ones." },
        { q: "Where is the Liquid Glass slider in iOS 27?", a: "Go to Settings → Appearance → Liquid Glass. In iOS 26.1 and later, the choice is under Settings → Display & Brightness → Liquid Glass." },
        { q: "Does Reduce Transparency affect my apps or photos?", a: "It changes the backgrounds of menus, bars, and panels. Your photos and app data stay the same." },
        { q: "Does this work on an iPad or Mac?", a: "Yes, both have similar controls. On an iPad with iPadOS 27 they’re in the same place, and on a Mac you’ll find them in System Settings." },
        { q: "How do I get Liquid Glass back?", a: "Turn off Reduce Transparency and Increase Contrast, then move the Liquid Glass slider back to the middle, which is Apple’s default." }
      ],
      related: ["change-siri-name", "unhide-apps", "clear-cache-iphone"],
      sources: [
        { label: "Apple · Adjust iPhone display and text settings", url: "https://support.apple.com/guide/iphone/adjust-iphone-display-and-text-settings-iphd6804774e/ios" },
        { label: "Apple · Change display colors on iPhone", url: "https://support.apple.com/guide/iphone/iph3e2e1fb0/ios" },
        { label: "MacRumors · Tone down Liquid Glass in iOS 27", url: "https://www.macrumors.com/how-to/ios-27-tone-down-liquid-glass-transparency/" }
      ],
      alt: "Drawing of an iPhone with see-through panels next to one with solid panels"
    },
    {
      slug: "how-to-tie-a-tie",
      keyword: "how to tie a tie",
      title: "How to Tie a Tie (Easy Four-in-Hand Knot)",
      dek: "Learn the four-in-hand, the easiest tie knot, with two short videos, a picture for every step, and fixes for the usual mistakes.",
      category: "everyday-skills", series: "tying-and-folding", minutes: 5, level: "Easy", date: "2026-12-24", updated: "2026-12-31", tone: 2, mark: "Tie",
      answer: "To tie a tie, drape it around your neck with the wide end on your right, about 12 inches lower than the narrow end. Cross the wide end over the narrow end, wrap it behind, and bring it across the front again. Push it up through the neck loop, tuck it down through the loop at the front, and slide the knot up to your collar.",
      outcome: "You’ll have a neat four-in-hand knot with the tip of the tie at your belt buckle.",
      intro: "This is the ***four-in-hand knot***. It’s the one most guides suggest learning first, because it has only a few moves and works with an ordinary shirt and an ordinary tie. Stand in front of a mirror and leave your top button for the end if your collar feels tight. The pictures and video below work like a mirror too: when the wide end is on the right of the picture, it’s on your right. If you’d rather follow along looking down at your own shirt, there’s [a second video for that](/guide/how-to-tie-a-tie/#more-1).",
      takeaways: [
        "Start with the **wide end about 12 inches (30 cm) lower** than the narrow end.",
        "Only the wide end moves. The narrow end hangs still until you tighten.",
        "The order to remember is **over, behind, across, up, down, and tighten**.",
        "If the finished tie is too short or too long, change where you start, not how you tie."
      ],
      video: { id: "OskjMIj96f4", title: "How to Tie a Tie: Easy Four-in-Hand Knot, Step by Step", date: "2026-12-24T11:50:00+07:00", duration: "PT1M21S" },
      steps: [
        { h: "Drape the tie around your neck", p: "Turn up your collar and hang the tie around your neck with the seam against your shirt. Put the **wide end on your right**, with its tip about 12 inches lower than the tip of the narrow end.",
          more: ["That gap decides how long the tie will be when you finish. Twelve inches suits many people, and you’ll adjust it once you’ve seen the result."],
          fig: { src: "tie-step-1", alt: "Tie draped under a raised shirt collar, with the wide end hanging much lower on the right", cap: "The wide end starts on your right and hangs lower.", note: "" } },
        { h: "Cross the wide end over the narrow end", p: "Bring the wide end across the front of the narrow end, so it now hangs on your left. The two ends make an X just below your collar.",
          more: ["Pinch the X lightly with your other hand. You’ll build the knot around that spot."],
          fig: { src: "tie-step-2", alt: "Wide end of the tie crossed over the narrow end and hanging on the left", cap: "Over: the wide end crosses to your left.", note: "" } },
        { h: "Wrap it behind the narrow end", p: "Take the wide end around the back of the narrow end and bring it out on your right again.",
          fig: { src: "tie-step-3", alt: "Wide end of the tie passed behind the narrow end and coming out on the right", cap: "Behind: the wide end comes back out on your right.", note: "" } },
        { h: "Bring it across the front again", p: "Cross the wide end over the front one more time, from right to left. Keep the fabric flat, because this band becomes the front of your knot.",
          more: ["Leave the band a little loose. You need room to slide the tip through it in step 6."],
          fig: { src: "tie-step-4", alt: "Wide end of the tie crossing the front a second time to form a flat band", cap: "Across: this band is the part people will see.", note: "" } },
        { h: "Push the tip up through the neck loop", p: "Fold the tip behind the knot and push it up through the loop around your neck, from underneath. It comes out at the top, between your collar and the knot.",
          fig: { src: "tie-step-5", alt: "Tip of the tie coming up through the neck loop above the knot", cap: "Up: the tip comes out above the knot.", note: "" } },
        { h: "Tuck it down through the front loop", p: "Point the tip down and slide it behind the band you made in step 4. Pull the wide end all the way through until it lies flat.",
          more: ["Go **behind the front band only**. If the tip goes behind everything, the knot falls apart when you pull it."],
          fig: { src: "tie-step-6", alt: "Tip of the tie passing down through the band at the front of the knot", cap: "Down: the tip goes behind the front band only.", note: "" } },
        { h: "Tighten the knot and fold your collar down", p: "Hold the narrow end with one hand and slide the knot up with the other until it sits against your top button. Pinch the fabric just under the knot as it tightens to make a small dimple.",
          more: ["Button the collar, fold it down, and look in the mirror. The tip should reach about the **top of your belt buckle**."],
          fig: { src: "tie-step-7", alt: "Finished tie on a white shirt with the collar down and the tip at the belt buckle", cap: "The finished knot, with the tip at the belt buckle.", note: "" } }
      ],
      sections: [
        { h: "How to tie your own tie, looking down", p: [
          "A mirror helps, but it’s easy to lose track of which end is which. This video shows the same knot from where your eyes are, with a small mirror picture in the corner so you can compare the two.",
          "Two things look different from up here. Your belt is at the top of the view and your collar is at the bottom, so pushing the tip up through the neck loop means bringing it toward your chin. Left and right don’t change: the wide end starts on your right in both views."],
          video: { id: "Lv94z560WvE", title: "How to Tie Your Own Tie (First-Person View + Mirror)", date: "2026-12-24T17:34:00+07:00", duration: "PT1M15S", about: "Tie a four-in-hand knot on yourself, seen from your own eyes, with a small mirror view in the corner." } },
        { h: "How long should a tie be?", p: [
          "The tip should finish **around your belt buckle**. Guides differ by a small amount: The Art of Manliness says right above the buckle, while Paul Fredrick says it should never pass the middle of it. Anywhere in that range looks right.",
          "If it’s off, undo the knot and change your starting point by an inch or so."],
          table: { head: ["What you see", "What to change"], rows: [
            ["The tip stops above your belt", "Start with the wide end lower"],
            ["The tip hangs below the buckle", "Start with the wide end higher"],
            ["The narrow end is longer than the wide end", "Start with the wide end lower, then tuck the narrow end into the loop on the back"],
            ["It’s still too short with a very low start", "Use a longer tie. The four-in-hand already needs less length than a Windsor"]
          ] } },
        { h: "How to fix common tie mistakes", p: ["Most bad knots come from one of these. Each one takes less than a minute to put right."],
          list: [
            "The knot is lumpy: the wide end twisted as it went around. Undo it back to step 4 and smooth the band flat.",
            "The knot slips down: it isn’t tight enough. Hold the narrow end still and push the knot up, instead of pulling on the wide end.",
            "There’s a gap at the collar: the top button is open, or the knot stopped short. Button it, then slide the knot up again.",
            "The narrow end shows at the side: slip it through the small loop sewn on the back of the wide end.",
            "The knot leans a little: that’s normal. A four-in-hand is slightly uneven by design."
          ] },
        { h: "How to make a dimple in a tie", p: [
          "The *dimple* is the small fold in the middle of the tie, just below the knot. Make it while you tighten, because it’s hard to add afterward.",
          "Stop when the knot is nearly tight. Press a fingertip into the center of the wide end right under the knot, pinch the two sides around it, and slide the knot up. Take your finger away and the fold should stay."] },
        { h: "Four-in-hand, half Windsor, or Windsor?", p: ["Choose the knot by your collar. A knot should fill the space between the two collar points without pushing them apart. If you aren’t sure, use the four-in-hand."],
          table: { head: ["Knot", "Size and shape", "Good with", "Difficulty"], rows: [
            ["Four-in-hand", "Small, slightly uneven", "Point and button-down collars, thicker ties", "Easy"],
            ["Half Windsor", "Medium, even triangle", "Medium spread collars, lighter ties", "Medium"],
            ["Windsor", "Large, even triangle", "Wide spread collars, formal events", "Harder, and it uses the most length"]
          ] } },
        { h: "How to tie a half Windsor", p: ["Once the four-in-hand feels easy, the half Windsor adds one extra pass through the neck loop. That pass makes the knot wider and more even. Start the same way, with the wide end on your right."],
          list: [
            "Cross the wide end over the narrow end, then take it around behind.",
            "Bring it up in front and tuck it down through the neck loop.",
            "Take it across the front to make the band.",
            "Push it up through the neck loop from underneath.",
            "Tuck it down through the front band and tighten."
          ] },
        { h: "How to take a tie off", p: [
          "Loosen the knot by sliding it down the narrow end, then undo the steps in reverse. Yanking the narrow end out through the knot is quicker, but it strains the fabric and the stitching.",
          "Hang the tie or roll it loosely so the creases can drop out before you wear it again. If you’re dressing for a video interview, check how the knot looks on camera first. You can [take a screenshot on Windows](/guide/screenshot-windows/) or [on a Mac](/guide/screenshot-mac/) and fix it before the call. A [white screen](/whitescreen/) on a second monitor works as a soft light, and an [online ruler](/tools/online-ruler/) helps with the 12-inch start.","Wearing a coat over it? Our 3D guide shows [how to tie a scarf](/guide/how-to-tie-a-scarf/) in eight ways."] }
      ],
      tip: "Practice twice the evening before you need it. The second try is usually faster, and you’ll already know where the wide end should start.",
      faqs: [
        { q: "What is the easiest way to tie a tie?", a: "The four-in-hand knot. You cross the wide end over, wrap it behind, bring it across, push it up through the neck loop, and tuck it down through the front." },
        { q: "Which side should the wide end be on?", a: "This guide starts with it on your right. If you’re left-handed or it feels more natural, start on your left and mirror every step. The knot works the same way." },
        { q: "Why is my tie too short after I tie it?", a: "The wide end started too high. Undo the knot, lower the wide end by an inch or two, and tie it again." },
        { q: "What tie knot is best for a job interview?", a: "A four-in-hand or a half Windsor. Both look neat with an ordinary shirt collar, so choose the one you can tie well without rushing." },
        { q: "What tie knot is best for a wedding?", a: "With a wide spread collar, a Windsor or half Windsor fills the space well. With a normal point collar, a tidy four-in-hand looks fine." },
        { q: "How do I tie a tie on someone else?", a: "Tie it on yourself, loosen it, lift it over your head, and put it on them. Then slide the knot up and fold their collar down." }
      ],
      sources: [
        { label: "The Art of Manliness · How to Tie a Tie", url: "https://www.artofmanliness.com/style/ties/how-to-tie-a-tie/" },
        { label: "Paul Fredrick · How to Tie a Tie", url: "https://paulfredrick.com/pages/how-to-tie-a-tie" },
        { label: "The VOU · How to Tie a Tie in 4 Knots", url: "https://thevou.com/?p=199512" }
      ],
      alt: "Navy tie with red and white stripes tied in a four-in-hand knot on a white shirt"
    },
    {
      slug: "how-to-tie-a-scarf",
      keyword: "how to tie a scarf",
      title: "How to Tie a Scarf: 8 Ways, Step by Step in 3D",
      dek: "Learn eight ways to tie a scarf, with a picture for every step and a 3D model you can turn, slow down, and pause.",
      category: "everyday-skills", series: "tying-and-folding", minutes: 5, level: "Easy", date: "2026-12-31", tone: 1, mark: "Scarf",
      answer: "To tie a scarf, fold it in half so the two ends meet, and lay it behind your neck. Hold the fold open on one side, pull both loose ends through it, and slide the knot up toward your collar. This is the Parisian knot. It takes under a minute and works with most long scarves of about 60 to 70 inches (150 to 180 cm).",
      outcome: "You’ll have a snug Parisian knot that stays put under a coat, and seven more styles to try after it.",
      intro: "Start with the ***Parisian knot***. It’s easy, it stays in place, and it sits neatly inside a coat collar. The numbered steps below show it one move at a time, and the 3D model above plays the same moves. Turn the model to see what happens behind the neck, which is the part a photo can’t show. When the Parisian knot feels easy, go on to the other seven styles, including one for a **square silk scarf** and one for a **slim scarf**.",
      takeaways: [
        "For everyday wear, learn the **Parisian knot** or the **once around** first.",
        "A long scarf of **60 to 70 inches (150 to 180 cm)** works for most of these styles.",
        "Use a **square scarf** for the Nantucket knot and a **slim, slippery scarf** for the rosette.",
        "Keep every loop loose enough to fit two fingers between the scarf and your neck."
      ],
      steps: [
        { h: "Fold the scarf and drape it", p: "Fold the scarf in half so the two ends meet. Lay it behind your neck with the **fold on one side** and the two ends on the other.",
          more: ["Smooth the two layers so they lie flat on each other. A twist here makes the knot lumpy later."],
          fig: { src: "scarf-step-1", alt: "Folded green scarf behind the neck, with the fold on one side and both ends on the other", cap: "The fold hangs on one side and both ends on the other.", note: "" } },
        { h: "Open the loop", p: "Put your hand through the fold to hold it open. Gather both loose ends in your other hand.",
          fig: { src: "scarf-step-2", alt: "Fold of the green scarf held open as a loop beside both loose ends", cap: "The fold becomes a loop for the ends to pass through.", note: "" } },
        { h: "Pull both ends through", p: "Bring the two ends across your chest and pull them through the loop. Keep them together so they come out as one flat layer.",
          fig: { src: "scarf-step-3", alt: "Both ends of the green scarf passing through the loop", cap: "Both ends go through together.", note: "" } },
        { h: "Slide the knot up", p: "Hold the ends with one hand and slide the loop up toward your collar with the other. Stop while you can still fit two fingers between the scarf and your neck.",
          more: ["Tuck the ends inside your coat, or leave them out. Both are fine."],
          fig: { src: "scarf-step-4", alt: "Finished Parisian knot in a green scarf, sitting at the base of the neck", cap: "The finished Parisian knot.", note: "" } }
      ],
      sections: [
        { h: "How to wrap a scarf once around", p: ["The *once around* is the relaxed, everyday wrap. It’s warm, and it works open or closed under almost any coat."],
          list: [
            "**Drape it unevenly.** Hang the scarf behind your neck with one end much longer than the other.",
            "**Cross the long end.** Lift the longer end and bring it across the front of your neck.",
            "**Wrap it around.** Pass it behind your neck and bring it forward over the shoulder it started from.",
            "**Even out the ends.** Let both ends hang in front, then loosen the loop until it feels comfortable."
          ] },
        { h: "How to do a classic drape", p: ["The *classic drape* has no knot at all. Choose it for indoors, for mild days, or to show the whole pattern."],
          list: [
            "**Find the middle.** Hold the middle of the scarf behind your neck, with the ends out to the sides.",
            "**Bring the ends forward.** Lay the scarf over your shoulders and let both ends fall in front.",
            "**Line up the ends.** Slide the scarf until the ends match, then smooth the fabric flat."
          ] },
        { h: "How to do a shoulder toss", p: ["The *shoulder toss* covers the front of your neck with one quick move. A heavier scarf holds it best, because its weight keeps the end behind you."],
          list: [
            "**Start with a drape.** Put the scarf around your neck and leave one end a little longer.",
            "**Sweep it across.** Bring the longer end loosely across your chest to the opposite shoulder.",
            "**Let it fall back.** Drop the end behind your shoulder and shape the fold in front."
          ] },
        { h: "How to do a reverse drape", p: ["The *reverse drape* keeps your front clear, with both ends down your back. Turn the 3D model around to see how they hang."],
          list: [
            "**Center it in front.** Hold the middle against the front of your neck, with the same length on each side.",
            "**Take one end back.** Lift one end over the shoulder on the same side and let it fall behind you.",
            "**Repeat on the other side.** Take the second end over your other shoulder. Don’t cross the ends.",
            "**Shape the front.** Pull the middle down a little, then even out the lengths at the back."
          ] },
        { h: "How to tie an overhand knot", p: ["The *overhand knot* is a loose, flat knot at the chest. It looks good under an open jacket, and it needs a soft scarf that isn’t too thick."],
          list: [
            "**Start uneven.** Hang the scarf behind your neck with one end about a hand longer.",
            "**Make a cross.** Cross the longer end over the shorter end at your chest.",
            "**Tuck it under.** Take the long end behind the short end and up through the opening at your neck.",
            "**Spread the top layer.** Bring the long end down over the knot and flatten it with your fingers."
          ] },
        { h: "How to tie a square scarf (Nantucket knot)", p: ["Use the *Nantucket knot* for a square silk or cotton scarf. A square of about **36 inches (90 cm)** leaves enough length to tie. It covers the shoulders in a triangle and closes with a small knot in front."],
          list: [
            "**Fold a triangle.** Fold the square corner to corner. Drape it with the point down your back and the two ends even in front.",
            "**Cross and pull.** Cross the ends at the base of your neck. Bring one end up through the opening and pull the other one down.",
            "**Close the knot.** Bring the raised end down, cross the ends again, tuck one through the loop, and tighten gently."
          ] },
        { h: "How to tie a scarf into a rosette", p: ["The *rosette* turns a long, slim scarf into a flower at the side of your neck. Smooth fabric such as silk works best, because it slides as you coil it. Allow a few tries for this one."],
          list: [
            "**Even out the ends.** Drape the scarf around the back of your neck so both ends hang the same length.",
            "**Twist the ends together.** Start near your neck and twist the two ends into one rope. Leave the last few inches loose.",
            "**Coil the rope.** Lift the rope to one side of your neck and wind it around its own base. Leave the center open.",
            "**Thread the center.** Slip both ends under the neck band and out through the center of the coil. Pull it snug and fan out the tips like petals."
          ] },
        { h: "Which scarf knot should you choose?", p: ["Start from the scarf you have and the coat you’re wearing. If you aren’t sure, the Parisian knot is the safe choice."],
          table: { head: ["Style", "Best scarf", "Good for", "Difficulty"], rows: [
            ["Parisian knot", "Long, thin or medium", "Cold days, under a closed coat", "Easy"],
            ["Once around", "Long, any thickness", "Everyday wear, open or closed coat", "Easy"],
            ["Classic drape", "Long, any thickness", "Indoors, mild days, a blazer", "Easy"],
            ["Shoulder toss", "Long and heavier", "A quick cover for your neck", "Easy"],
            ["Reverse drape", "Long and soft", "A plain front, dresses and tops", "Easy"],
            ["Overhand knot", "Long, soft, not bulky", "An open jacket", "Medium"],
            ["Nantucket knot", "Square, about 36 in (90 cm)", "A shirt, a dress, or a plain sweater", "Medium"],
            ["Rosette", "Slim and smooth", "Evenings and special occasions", "Medium"]
          ] } },
        { h: "How long should a scarf be?", p: [
          "The Art of Manliness suggests **at least 60 inches (about 150 cm)** for a person of average height, and around **70 inches (about 180 cm)** for someone bigger. Wraps and folded knots use the most length, so a short scarf suits a drape better.",
          "No label on the scarf? Lay it flat and measure it with a tape measure, or mark it off against something you know the size of with our [online ruler](/tools/online-ruler/)."] },
        { h: "How to fix common scarf problems", p: ["Most scarves that look wrong need one small change."],
          list: [
            "The knot is too bulky: the scarf is thick or folded twice. Use a drape or the once around instead.",
            "The scarf feels tight: slide the loop down until two fingers fit under it.",
            "The ends come out uneven: undo the last step and pull the short end down before you tighten.",
            "The knot slips open: silk is smooth. Tie the last cross twice, or tuck the ends in.",
            "The scarf twists at the back: smooth it flat behind your neck before the first move."
          ] },
        { h: "More things to tie", p: ["Dressing up for work or a wedding? See [how to tie a tie](/guide/how-to-tie-a-tie/), with a picture and a video for each move of the four-in-hand knot. To check your look on a laptop, open the [mic and camera test](/tools/mic-camera-test/) and turn on the mirror.","Have a silk square? See [how to tie a silk scarf](/guide/how-to-tie-a-silk-scarf/) around your neck or on a purse handle. All ties, scarves, and rope knots are on the [Tying & Folding](/series/tying-and-folding/) page."] }
      ],
      tip: "The model shows someone facing you. For a mirror view, copy it as you see it. Left or right doesn’t matter in any of these styles, so start on the side that feels natural.",
      faqs: [
        { q: "What is the easiest way to tie a scarf?", a: "The classic drape is the easiest because it has no knot: hang the scarf around your neck and even out the ends. The easiest real knot is the Parisian knot, where you fold the scarf in half and pull both ends through the fold." },
        { q: "What is the warmest way to tie a scarf?", a: "The once around and the Parisian knot both close the gap at your collar. Wear either one with the ends tucked inside a closed coat." },
        { q: "How do you tie a square scarf around your neck?", a: "Fold it corner to corner into a triangle, drape it with the point down your back, and tie the two ends in front with a small double knot. A square of about 36 inches (90 cm) gives you enough length." },
        { q: "How do you tie a silk scarf so it doesn’t slip?", a: "Cross the ends twice before you tighten, keep the knot small, and tuck the ends in. Pull gently, because a hard pull can leave creases in silk." },
        { q: "How do you wear a scarf with a coat?", a: "With a closed coat, use the Parisian knot and tuck the ends inside. With an open coat, use the classic drape, the once around, or a loose overhand knot." },
        { q: "Is it safe to wear a scarf everywhere?", a: "Take it off or tuck it in near machines, on a bike, and around playground equipment, where a loose end can catch. Small children are better off with a neck warmer that has no loose ends." },
        { q: "Are the 3D models real scarves?", a: "No. They are a computer simulation of cloth, made to show the order of the moves. Your own scarf may fold a little differently, depending on its fabric and length." }
      ],
      sources: [
        { label: "The Art of Manliness · A Man’s Guide to the Scarf" },
        { label: "The VOU · 7 Ways to Tie a Scarf" },
        { label: "MR PORTER · Ways to Wear a Scarf" }
      ],
      alt: "Three scarves on dress forms: a blue Nantucket knot, a green Parisian knot, and an orange once around"
    },
    {
      slug: "add-highlights-tiktok",
      keyword: "how to add highlights on tiktok",
      title: "How to Add Highlights on TikTok",
      dek: "Save TikTok Stories to your profile as Highlights, then change the cover, name, or clips later.",
      category: "apps-accounts", series: null, minutes: 5, level: "Easy", date: "2026-12-24", tone: 1, mark: "Star",
      answer: "To add Highlights on TikTok, open your profile and tap Create Story Highlights. Select the Stories you want from your Story archive, tap Add, choose a cover image, type a name, and publish. The Highlight stays on your profile after the usual 24 hours. You need at least one Story, past or current, to make one.",
      outcome: "A named Highlight appears on your profile, and visitors can open it at any time.",
      intro: "A TikTok Story disappears after 24 hours. A Highlight keeps it on your profile for as long as you want, in a small collection with its own cover and name. If you’ve used Highlights on Instagram, the idea is the same. The part that confuses people is that Highlights are built from Stories, so your regular videos don’t show up when you go to pick clips.",
      takeaways: [
        "Highlights come from your Story archive, so post a Story first if you’ve never made one.",
        "You can start from your profile or from a Story that’s still live.",
        "A Highlight keeps the privacy setting of the original Story."
      ],
      steps: [
        { h: "Post a Story if you don’t have one", p: "Tap the Add post + button at the bottom of TikTok and choose Story. Take a photo, record a video, or tap Upload to use something from your phone. Then tap Your Story to post it.",
          more: ["Skip this step if you’ve posted Stories before. TikTok keeps them in your Story archive, and you can use them even though they’ve disappeared from your profile."] },
        { h: "Open your profile and tap Create Story Highlights", p: "Tap Profile at the bottom, then tap Create Story Highlights.",
          more: ["You can also start from a Story that’s still up. Open your profile, tap the Story, and tap Create Story Highlights at the bottom of the screen."],
          fig: { src: "tiktok-highlights-create", alt: "Drawing of a phone profile screen with the Create Story Highlights button highlighted", cap: "The button is on your own profile page." } },
        { h: "Choose the Stories", p: "Your Story archive opens. Select each Story you want in this Highlight, then tap Add at the bottom.",
          more: ["Keep each Highlight to one theme, such as a trip, a recipe, or answers to common questions. Someone who taps it wants to know what they’re about to watch."] },
        { h: "Pick a cover and a name, then publish", p: "Choose a cover image, enter a short name, and publish the Highlight to your profile. Open your profile and tap it once to check how it plays.",
          fig: { src: "tiktok-highlights-name", alt: "Drawing of a phone screen for choosing a cover image and typing a Highlight name", cap: "A plain cover and a short name are easier to read at this size." } }
      ],
      sections: [
        { h: "How to edit or delete a Highlight", p: ["Both options are in the same hidden menu. Go to your profile, then press and hold the Highlight."],
          list: [
            "To change it, tap Edit Highlight. You can update the cover image, the name, or the Stories inside. Tap Done when you finish.",
            "To remove it, tap Delete Highlight, then Delete to confirm."
          ] },
        { h: "Story, Highlight, or regular video?", p: ["TikTok now has three ways to put something on your profile. They suit different jobs."],
          table: { head: ["", "How long it stays", "Where it appears", "Good for"], rows: [
            ["Story", "24 hours", "Your profile, inboxes, and the For You and Following feeds", "Quick updates"],
            ["Highlight", "Until you delete it", "Your profile", "Stories worth keeping"],
            ["Regular video", "Until you delete it", "Your profile and feeds", "Reaching new people"]
          ] } },
        { h: "Why you can’t see Create Story Highlights", p: ["The feature reached accounts gradually during 2026, so the first two reasons below are worth checking before anything else."],
          list: [
            "Your app is old. Update TikTok from the App Store or Google Play, then close it and open it again.",
            "Your account doesn’t have it yet. There’s no switch that turns it on early.",
            "You have no Stories. Post one, then look at your profile again.",
            "You’re on someone else’s profile, or using TikTok in a browser. Use your own profile in the phone app."
          ] },
        { h: "Who can see your Highlights?", p: [
          "TikTok says a Highlight matches the visibility of the original Story. A Story you shared only with friends stays limited to friends inside a Highlight, even though the Highlight sits on your profile.",
          "This works in your favor if you’re careful about privacy, but it can surprise you if you want everyone to see it. In that case, post a new Story with the audience set to everyone and add that one.",
          "If you’re going through your privacy options anyway, you can also [turn off your active status on TikTok](/guide/turn-off-active-status-tiktok/) or [block someone](/guide/block-tiktok/)."
        ] },
        { h: "Ideas for your first Highlights", p: ["Think about what a new visitor would ask, and answer it with a Highlight."],
          list: [
            "Start here: who you are and what you post about.",
            "Questions: short answers to things people keep asking in the comments.",
            "Behind the scenes: the setup, the mistakes, and the parts that didn’t make the final video.",
            "Events: a trip, a launch, or clips from the last time you [went live on TikTok](/guide/tiktok-live/)."
          ] }
      ],
      tip: "Make the cover images in one color or style. They sit side by side on your profile, and a matching set looks tidier.",
      faqs: [
        { q: "Can I add Highlights on TikTok without posting a new Story?", a: "Yes, if you’ve posted Stories before. Create the Highlight from your profile and pick old Stories from your archive." },
        { q: "Can I add regular TikTok videos to a Highlight?", a: "TikTok’s help page describes Highlights as saved Stories and doesn’t mention regular videos. You can upload a clip from your phone as a Story first, then add that Story." },
        { q: "How long do TikTok Highlights last?", a: "They stay on your profile until you delete them. Stories on their own disappear after 24 hours." },
        { q: "How do I change a Highlight cover?", a: "Press and hold the Highlight on your profile, tap Edit Highlight, choose a new cover image, and tap Done." },
        { q: "Why is my Highlight not visible to other people?", a: "Check who could see the original Story. A Highlight uses the same visibility setting, so a Story for friends isn’t shown to everyone." }
      ],
      related: ["turn-off-active-status-tiktok", "tiktok-live", "block-tiktok"],
      sources: [
        { label: "TikTok Support · TikTok Stories and Highlights", url: "https://support.tiktok.com/en/using-tiktok/creating-videos/tiktok-stories" },
        { label: "PiunikaWeb · TikTok rolls out Story Highlights", url: "https://piunikaweb.com/2026/05/27/how-to-create-tiktok-story-highlights/" }
      ],
      alt: "Drawing of a phone profile with three round Highlight covers, one marked with a star"
    },
    {
      slug: "gifs-youtube-comments",
      keyword: "how to use gifs on youtube",
      title: "How to Use GIFs in YouTube Comments",
      dek: "Post a GIF from YouTube’s own picker on iPhone or Android, and find out why the button may be missing.",
      category: "apps-accounts", series: null, minutes: 3, level: "Easy", date: "2026-12-24", tone: 4, mark: "GIF",
      answer: "To use a GIF in a YouTube comment, open the YouTube app on your phone and sign in. Open a video, Short, or post, tap the comment box, and tap the GIF button on YouTube’s comment bar. Search for a GIF, select it, add text if you like, and post. The GIF button on your keyboard won’t work.",
      outcome: "Your comment appears with a moving GIF, with or without text.",
      intro: "YouTube announced GIF comments in September 2026 and began adding them to accounts in October. Google’s developer notes said support would reach all users in November, but people were still reporting a missing button in December. If you have the button, posting a GIF takes a few seconds. If you don’t, the second half of this guide explains what you can check and what you can only wait for.",
      takeaways: [
        "Use the GIF button inside YouTube’s comment bar, not the one on your keyboard.",
        "It works in the iPhone and Android apps. YouTube’s help page for computers doesn’t list it.",
        "Seeing other people’s GIFs doesn’t mean your account can post them yet."
      ],
      steps: [
        { h: "Open a video in the YouTube app", p: "Open YouTube on your iPhone, iPad, or Android phone and make sure you’re signed in. Pick a video, a Short, or a post that allows comments.",
          more: ["On a video, tap the Comments section below the player. On a Short, tap the speech bubble on the side."] },
        { h: "Tap the comment box, then GIF", p: "Tap Add a comment. Look along YouTube’s own comment bar for the GIF button and tap it.",
          more: ["This is where most people go wrong. Many phone keyboards have a GIF button too, and it sits very close. If you use that one, you may see a message such as “Can’t enter this content here”."],
          fig: { src: "youtube-gif-button", alt: "Drawing of a phone comment box with the GIF button on the comment bar highlighted above the keyboard", cap: "Use the button on the comment bar, above the keyboard." } },
        { h: "Search and select a GIF", p: "Type a word or a feeling, such as “applause” or “mind blown”, and tap the GIF you want. Short searches usually give you more to choose from.",
          fig: { src: "youtube-gif-picker", alt: "Drawing of a GIF picker with a search field and a grid of animated reactions, one selected", cap: "The picker searches YouTube’s library, not your photos." } },
        { h: "Add text if you like, then post", p: "You can post the GIF alone or write something with it. Check it once and tap the send button.",
          more: ["If you change your mind, you can delete it like any other comment. Find your comment, open its menu, and choose Delete."] }
      ],
      sections: [
        { h: "Why the GIF button is missing", p: ["Work through these in order. The first four you can fix yourself."],
          list: [
            "You’re not signed in. You can read comments while signed out, but you can’t post one.",
            "You’re in a browser. Open the same video in the YouTube app.",
            "The app is out of date. Update it, close it fully, and open it again.",
            "The creator has turned off comments or limited who can post. Try a second video.",
            "Your account doesn’t have the feature yet. No setting turns it on, and reinstalling the app won’t speed it up."
          ] },
        { h: "What works and what doesn’t", p: ["GIFs in comments have a few limits that aren’t obvious from the app."],
          table: { head: ["What you want to do", "Does it work?", "What to do instead"], rows: [
            ["Pick a GIF from YouTube’s library", "Yes, in the phone app", "–"],
            ["Insert a GIF from your keyboard", "No", "Use the GIF button on the comment bar"],
            ["Upload a GIF from your photos", "Not described by YouTube", "Search for something similar in the picker"],
            ["Paste a GIF link", "It stays a link", "Use the picker"],
            ["Post a GIF from a computer", "Not listed for computers", "Open the video on your phone"]
          ] } },
        { h: "How to comment with a GIF when you’re on a computer", p: [
          "YouTube’s instructions for computers cover text, replies, and formatting, with no mention of a GIF button. The easiest way around it is to move to your phone for a moment.",
          "On your computer, save the video to Watch Later. Then open the YouTube app on your phone with the same account, open Watch Later, and comment from there. Some browser extensions promise GIF comments on a computer. Be careful with those: an extension that changes YouTube can often read what’s on the page, and other viewers may see only a link."
        ] },
        { h: "A few manners worth keeping", p: [
          "GIFs take up more room than text, so one is enough. If you’re asking a real question, write it out, because the creator can’t search for a GIF or answer it later.",
          "Creators can remove comments and limit who posts on their videos. If your comment disappears on one channel only, the reason is more likely there than in your app. If a person seems to have vanished as well, here’s [how to tell if someone blocked you](/guide/blocked-you/)."
        ] },
        { h: "Want to save something from YouTube instead?", p: [
          "Posting a GIF doesn’t save anything to your phone. If you want to listen to a video later, see [how to save audio from YouTube legally](/guide/youtube-mp3/). If you want to keep a clip of something on your own screen, you can [record your iPhone screen](/guide/screen-record-iphone/), as long as you have the right to use what you record."
        ] }
      ],
      tip: "If the button isn’t there today, check again after the next app update. Trying a second video takes less time than reinstalling the app.",
      faqs: [
        { q: "Why can I see GIFs in YouTube comments but not post them?", a: "YouTube added the feature to accounts in stages. You can see other people’s GIFs before your own account gets the button." },
        { q: "Do I need YouTube Premium to post GIFs?", a: "YouTube’s help page doesn’t list Premium as a requirement, and reports from the rollout say people without Premium have the button too." },
        { q: "Can I post my own GIF in a YouTube comment?", a: "YouTube’s instructions only cover selecting or searching for a GIF in its picker. They don’t describe uploading a file." },
        { q: "Why does my keyboard say “Can’t enter this content here”?", a: "The comment box doesn’t accept GIFs from a keyboard. Close the keyboard’s GIF panel and use the GIF button on YouTube’s comment bar." },
        { q: "Can I use GIFs on YouTube Shorts?", a: "Yes. YouTube’s help page lists videos, posts, and Shorts. On a Short, tap the speech bubble to open the comments first." }
      ],
      related: ["youtube-mp3", "add-highlights-tiktok", "blocked-you"],
      sources: [
        { label: "YouTube Help · Post and interact with comments", url: "https://support.google.com/youtube/answer/6000964?hl=en&co=GENIE.Platform%3DAndroid" },
        { label: "YouTube Community · I can see GIF comments but can’t post them", url: "https://support.google.com/youtube/thread/478424359/i-can-see-gif-comments-on-youtube-but-i-cannot-post-gifs?hl=en" },
        { label: "TechRepublic · YouTube rolls out GIF comments", url: "https://www.techrepublic.com/article/news-youtube-gif-comments-rollout/" }
      ],
      alt: "Drawing of a video player with a comment below it that contains a GIF"
    },
    {
      slug: "turn-off-active-status-tiktok",
      keyword: "how to turn off active status on tiktok",
      title: "How to Turn Off Active Status on TikTok",
      dek: "Hide the green dot and your last active time in TikTok, and see what still shows when you’re online.",
      category: "apps-accounts", series: null, minutes: 3, level: "Easy", date: "2026-12-24", tone: 3, mark: "Dot",
      answer: "To turn off active status on TikTok, tap Profile, tap the Menu button, and choose Settings and privacy. Tap Direct messages, tap Activity status, and choose that no one can see when you’re active. In some versions, Activity status is under Privacy instead. You also stop seeing when your friends are active.",
      outcome: "The green dot and your last active time stop showing to other people.",
      intro: "TikTok calls this setting Activity status. When it’s on, people you follow who also follow you back can see a green dot while you’re using the app, and a note about when you were last active. TikTok says it’s off by default, so if people can see you, it was switched on at some point, perhaps from a prompt in your inbox. Turning it off again takes less than a minute.",
      takeaways: [
        "The setting is called Activity status. Look under Direct messages first, then Privacy.",
        "It works both ways: turn yours off and you can’t see anyone else’s.",
        "The green dot can stay for a while after you stop using the app."
      ],
      steps: [
        { h: "Open Settings and privacy", p: "In the TikTok app, tap Profile at the bottom. Tap the Menu button (three lines) at the top, then tap Settings and privacy.",
          fig: { src: "tiktok-active-menu", alt: "Drawing of a phone settings list with the Direct messages row highlighted", cap: "Direct messages may be further down the list, so scroll if you need to." } },
        { h: "Find Activity status", p: "Tap Direct messages, then tap Activity status. You may need to scroll to find Direct messages.",
          more: ["TikTok moves its settings around, and many tutorials show an older layout. If Activity status isn’t under Direct messages, go back and tap Privacy. It’s the same setting.", "Some versions also have a shortcut: tap Inbox, then tap the status dot or arrow near the top of the screen. TikTok’s help page doesn’t mention it, so use the settings menu if you don’t see it."] },
        { h: "Choose who can see when you’re active", p: "Select the option that lets no one see it. If your version has a simple switch instead, turn it off.",
          fig: { src: "tiktok-active-off", alt: "Drawing of the Activity status screen with the No one option selected", cap: "The wording varies by version. Pick the option that shows your status to no one." } },
        { h: "Check that it worked", p: "Ask a friend who follows you, and who you follow back, to look at your profile photo in their inbox. Give it some time first, because TikTok says the green dot may still be visible after you become inactive." }
      ],
      sections: [
        { h: "What people can see when activity status is on", p: ["Only mutual followers can see it, and only if they’ve turned on activity status as well. Strangers and people you don’t follow back never see it."],
          table: { head: ["What they see", "What it means", "Where it shows"], rows: [
            ["Green dot", "You’re active now, or you were very recently", "Inbox, message threads, your profile, and the list for tagging or sharing"],
            ["Last active time", "When you last used TikTok", "Inbox and message threads"],
            ["Nothing", "You were last active more than 2 days ago, or the setting is off", "–"]
          ] } },
        { h: "What turning it off doesn’t hide", p: ["Activity status is one setting among several. People can still work out that you’ve been on TikTok in other ways."],
          list: [
            "New posts, comments, and reposts still appear as usual, with their dates.",
            "Story views still count. TikTok shows people who viewed their Story, whatever your activity status is.",
            "Profile views have their own setting: Settings and privacy → Privacy → Profile views. Turning it off also hides who has viewed you."
          ] },
        { h: "Can you hide it from one person only?", p: [
          "TikTok describes a setting for who can see your status, with no option to exclude a single person. Since only mutual followers can see it, you could unfollow that person, but they may notice.",
          "If someone is watching when you’re online and it makes you uncomfortable, blocking is the clearer choice. Here’s [how to block someone on TikTok](/guide/block-tiktok/). It removes their access to your profile and your messages, not only the green dot."
        ] },
        { h: "Why you can’t find Activity status", p: ["There are two common reasons."],
          list: [
            "Your age. TikTok says you must be 18 or older to have this feature. If the birth date on your account makes you younger, you won’t see it, and nobody can see your status either.",
            "Your app version. Update TikTok, then look under both Direct messages and Privacy."
          ] },
        { h: "Turn off activity status in your other apps", p: [
          "People often want the same privacy everywhere. Snapchat has an Activity Indicator in its privacy settings, close to the option that lets you [turn off Mutual Friends on Snapchat](/guide/turn-off-mutual-friends-snapchat/).",
          "If you’d rather take a longer break, you don’t have to hide one app at a time. You can [delete your TikTok account](/guide/delete-tiktok/) instead, but read the steps first, because it affects your videos and messages too."
        ] }
      ],
      tip: "Before you turn it back on, remember that it’s mutual. The friends whose status you want to see will be able to see yours.",
      faqs: [
        { q: "Is TikTok activity status on by default?", a: "No. TikTok’s help page says the setting is off by default." },
        { q: "Can I see others if I turn my active status off?", a: "No. When you turn it off, you and your mutual followers can’t see each other’s status, even if theirs is on." },
        { q: "Why does TikTok still show a green dot after I closed the app?", a: "TikTok says the dot may stay visible for some time after someone becomes inactive. It isn’t a live signal." },
        { q: "Who can see when I’m active on TikTok?", a: "Only mutual followers who have activity status turned on too. If either of you has it off, neither of you sees it." },
        { q: "Does TikTok notify people when I turn it off?", a: "TikTok’s help page doesn’t mention a notification. A friend may still notice that your dot is gone." }
      ],
      related: ["block-tiktok", "add-highlights-tiktok", "turn-off-mutual-friends-snapchat"],
      sources: [
        { label: "TikTok Support · Activity status on TikTok", url: "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/activity-status-on-tiktok" },
        { label: "TikTok Support · Profile view history", url: "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/tiktok-profile-visit-history" }
      ],
      alt: "Drawing of a profile photo with its green activity dot switched to grey"
    },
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
      related: ["turn-off-active-status-tiktok", "blocked-you", "share-location"],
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
    "motherboard": ["repair-logitech-mx-anywhere-3-click-switch", "overheating", "windows-update"],
    "recall-outlook": ["remove-open-to-work-linkedin", "schedule-text", "delete-instagram"],
    "block-sites-chrome": ["remove-yahoo-search-chrome", "slow-dns", "magnet-links"],
    "debloat-windows": ["remove-yahoo-search-chrome", "windows-update", "overheating"],
    "clear-cache-iphone": ["remove-liquid-glass-iphone", "unhide-apps", "reset-network-iphone"],
    "blocked-you": ["turn-off-mutual-friends-snapchat", "block-tiktok", "turn-off-encrypted-messages-iphone"],
    "block-tiktok": ["turn-off-active-status-tiktok", "blocked-you", "delete-tiktok"],
    "delete-tiktok": ["turn-off-active-status-tiktok", "delete-x-history", "delete-instagram"],
    "delete-instagram": ["delete-x-history", "delete-tiktok", "remove-open-to-work-linkedin"],
    "tiktok-live": ["add-highlights-tiktok", "turn-off-active-status-tiktok", "block-tiktok"],
    "youtube-mp3": ["gifs-youtube-comments", "heic-jpg", "declutter-files"],
    "share-location": ["turn-off-mutual-friends-snapchat", "find-my", "fix-gps"],
    "schedule-text": ["turn-off-encrypted-messages-iphone", "change-siri-name", "deleted-messages-iphone"],
    "deleted-messages-iphone": ["turn-off-encrypted-messages-iphone", "schedule-text", "blocked-you"],
    "unhide-apps": ["change-siri-name", "clear-cache-iphone", "find-my"]
  };
  for (const [slug, related] of Object.entries(links)) guides.find((g) => g.slug === slug).related = related;
})();

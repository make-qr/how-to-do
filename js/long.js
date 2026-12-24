// Longer guides. Text fields accept [link text](/guide/slug/) links.
// Extra fields: answer, takeaways, step.more, step.fig { src, alt, cap, note }, sections, related, video { id, title, date, duration }.
// fig.note replaces the default "your screen may look different" line; use "" for none.
(function () {
  const { guides } = window.SITE;

  const long = [
    {
      slug: "how-to-tie-a-tie",
      keyword: "how to tie a tie",
      title: "How to Tie a Tie (Easy Four-in-Hand Knot)",
      dek: "Learn the four-in-hand, the easiest tie knot, with a short video, a picture for every step, and fixes for the usual mistakes.",
      category: "everyday-skills", series: null, minutes: 5, level: "Easy", date: "2026-12-24", tone: 2, mark: "Tie",
      answer: "To tie a tie, drape it around your neck with the wide end on your right, about 12 inches lower than the narrow end. Cross the wide end over the narrow end, wrap it behind, and bring it across the front again. Push it up through the neck loop, tuck it down through the loop at the front, and slide the knot up to your collar.",
      outcome: "You’ll have a neat four-in-hand knot with the tip of the tie at your belt buckle.",
      intro: "This is the four-in-hand knot. It’s the one most guides suggest learning first, because it has only a few moves and works with an ordinary shirt and an ordinary tie. Stand in front of a mirror and leave your top button for the end if your collar feels tight. The pictures and video below work like a mirror too: when the wide end is on the right of the picture, it’s on your right.",
      takeaways: [
        "Start with the wide end about 12 inches (30 cm) lower than the narrow end.",
        "Only the wide end moves. The narrow end hangs still until you tighten.",
        "The order to remember is over, behind, across, up, down, and tighten.",
        "If the finished tie is too short or too long, change where you start, not how you tie."
      ],
      video: { id: "OskjMIj96f4", title: "How to Tie a Tie: Easy Four-in-Hand Knot, Step by Step", date: "2026-12-24T11:50:00+07:00", duration: "PT1M21S" },
      steps: [
        { h: "Drape the tie around your neck", p: "Turn up your collar and hang the tie around your neck with the seam against your shirt. Put the wide end on your right, with its tip about 12 inches lower than the tip of the narrow end.",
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
          more: ["Go behind the front band only. If the tip goes behind everything, the knot falls apart when you pull it."],
          fig: { src: "tie-step-6", alt: "Tip of the tie passing down through the band at the front of the knot", cap: "Down: the tip goes behind the front band only.", note: "" } },
        { h: "Tighten the knot and fold your collar down", p: "Hold the narrow end with one hand and slide the knot up with the other until it sits against your top button. Pinch the fabric just under the knot as it tightens to make a small dimple.",
          more: ["Button the collar, fold it down, and look in the mirror. The tip should reach about the top of your belt buckle."],
          fig: { src: "tie-step-7", alt: "Finished tie on a white shirt with the collar down and the tip at the belt buckle", cap: "The finished knot, with the tip at the belt buckle.", note: "" } }
      ],
      sections: [
        { h: "How long should a tie be?", p: [
          "The tip should finish around your belt buckle. Guides differ by a small amount: The Art of Manliness says right above the buckle, while Paul Fredrick says it should never pass the middle of it. Anywhere in that range looks right.",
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
          "The dimple is the small fold in the middle of the tie, just below the knot. Make it while you tighten, because it’s hard to add afterward.",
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
          "Hang the tie or roll it loosely so the creases can drop out before you wear it again. If you’re dressing for a video interview, check how the knot looks on camera first. You can [take a screenshot on Windows](/guide/screenshot-windows/) or [on a Mac](/guide/screenshot-mac/) and fix it before the call."] }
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
    "blocked-you": ["turn-off-mutual-friends-snapchat", "block-tiktok", "turn-off-encrypted-messages-iphone"],
    "block-tiktok": ["turn-off-active-status-tiktok", "blocked-you", "delete-tiktok"],
    "delete-tiktok": ["turn-off-active-status-tiktok", "block-tiktok", "delete-instagram"],
    "tiktok-live": ["add-highlights-tiktok", "turn-off-active-status-tiktok", "block-tiktok"],
    "youtube-mp3": ["gifs-youtube-comments", "heic-jpg", "declutter-files"],
    "share-location": ["turn-off-mutual-friends-snapchat", "find-my", "fix-gps"],
    "schedule-text": ["turn-off-encrypted-messages-iphone", "change-siri-name", "deleted-messages-iphone"],
    "deleted-messages-iphone": ["turn-off-encrypted-messages-iphone", "schedule-text", "blocked-you"],
    "unhide-apps": ["change-siri-name", "clear-cache-iphone", "find-my"]
  };
  for (const [slug, related] of Object.entries(links)) guides.find((g) => g.slug === slug).related = related;
})();

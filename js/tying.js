// Guides in the Tying & Folding series. Sources are named without links.
(() => {
  const step = (src, h, p, alt, cap, more) => ({ h, p, ...(more && { more }), fig: { src, alt, cap, note: "" } });
  const base = { category: "everyday-skills", series: "tying-and-folding", date: "2026-12-31", minutes: 3, level: "Easy" };
  const model = (what) => ({ q: "Can I copy the 3D model with my own " + what + "?", a: `Yes. Step through it one move at a time, and turn it when a crossing is hard to see. It’s a computer model made to show the order of the moves, so your own ${what} may sit a little differently.` });
  const knots = { h: "More knots to learn", p: ["Each of these has a picture for every step and the same 3D player: [bowline](/guide/how-to-tie-a-bowline-knot/) for a loop, [square knot](/guide/how-to-tie-a-square-knot/) for a parcel, [clove hitch](/guide/how-to-tie-a-clove-hitch/) for a rail, [slip knot](/guide/how-to-tie-a-slip-knot/) for a quick release, and [Palomar knot](/guide/how-to-tie-a-palomar-knot/) for a fish hook. The [Tying & Folding](/series/tying-and-folding/) page has them all, plus ties and scarves."] };
  window.SITE.guides.push(
    {
      ...base, slug: "how-to-tie-a-bowline-knot", keyword: "how to tie a bowline knot", tone: 2, mark: "Bowline",
      title: "How to Tie a Bowline Knot: 6 Steps in Pictures and 3D",
      dek: "Tie a bowline step by step: a loop at the end of a rope that holds its size and is easy to untie. With pictures and a 3D rope you can turn.",
      answer: "To tie a bowline, make a small loop in the rope with the working end on top. Bring the end up through the small loop from underneath, take it around behind the main rope, and put it back down through the small loop. Hold the end against the big loop and pull the main rope to tighten.",
      outcome: "You’ll have a fixed loop that doesn’t close on what it holds and unties easily afterward.",
      intro: "The ***bowline*** (say “BOH-lin”) makes a **fixed loop at the end of a rope**. People use it to moor a boat, put a line around a tree, or hang something from a ring. The loop keeps its size when you pull, and the knot is easy to undo when the pull is gone. The rope in the pictures is short so you can see both ends. The **working end** is the short end you move. The **standing part** is the rest of the rope.",
      takeaways: ["The working end must lie **on top** when you make the small loop.", "The path is **up through, around behind, back down**.", "Leave a tail of at least **12 inches (30 cm)**, and more on thick rope.", "A slack bowline can shake loose. Add a stopper knot, or choose another knot for a line that keeps going slack."],
      steps: [
        step("bowline-step-1", "Make a small loop", "Leave enough rope for the big loop you need. Turn the rope into a small loop with the **working side lying on top** of the standing part.", "Rope with one small loop, the working side crossing over the standing part", "The working side is on top where the rope crosses."),
        step("bowline-step-2", "Form the big loop", "Swing the working end around until it points back at the small loop. This wide curve becomes the finished loop.", "Working end curving back toward the small loop", "The wide curve sets the size of the finished loop.", ["Going around a post or through a ring? Do that now, before the end goes into the small loop."]),
        step("bowline-step-3", "Come up through the small loop", "Pass the working end **up through the small loop from underneath**.", "Working end coming up through the small loop", "Up from underneath, not down from the top."),
        step("bowline-step-4", "Go around behind the rope", "Take the end **behind the standing part** and bring it out on the other side.", "Working end passed behind the standing part of the rope", "The end goes behind the standing part."),
        step("bowline-step-5", "Go back down through the small loop", "Put the end back down through the small loop, next to where it came up.", "Working end going back down through the small loop beside itself", "The end returns the way it came."),
        step("bowline-step-6", "Hold the tail and tighten", "Hold the tail against the side of the big loop and pull the standing part. The small loop closes around the tail.", "Finished bowline knot with a round fixed loop", "The finished bowline.", ["Check it: the tail should point into the big loop, with a tight U shape around the standing part."])
      ],
      sections: [
        { h: "The rabbit story, to remember the moves", p: ["Most people learn the bowline with a story. The small loop is a **rabbit hole**, the standing part is a **tree**, and the working end is the **rabbit**."], list: ["The rabbit comes up out of the hole.", "It runs around behind the tree.", "It goes back down the hole."] },
        { h: "What is a bowline used for?", p: ["Use it whenever you need a loop that won’t tighten on the thing inside it."], list: ["Mooring a small boat to a ring or a post.", "Tying a line around a tree or a pole.", "Hanging a swing, a tarp, or a hammock line from a fixed point.", "Making a handle for pulling or lifting an object."] },
        { h: "Common bowline mistakes", p: ["If the knot falls apart when you pull, one of these is usually the reason."], list: ["**The small loop is the wrong way around.** If the working end is under the standing part in step 1, there’s no knot to tighten. Start again with the end on top.", "**The end went down first.** It has to come up through the loop from underneath.", "**The tail is too short.** It slips out as the knot settles. Leave at least 12 inches (30 cm).", "**It was left loose.** Set the knot with a firm pull before you trust it."] },
        { h: "Is a bowline safe?", p: ["For everyday jobs, yes, as long as the rope stays under a steady pull. The weak point is a **slack rope that moves**, because the knot can work loose. A stopper knot in the tail helps.", "Don’t rely on this page for climbing, rescue, or anything that holds a person. Learn those knots from a trained instructor."] },
        knots
      ],
      tip: "Practice with a thick, soft rope about 3 feet (1 m) long. Thin string hides the crossings that matter.",
      faqs: [
        { q: "What is the easiest way to tie a bowline?", a: "Use the rabbit story. Make a small loop with the working end on top. The rabbit comes up through the hole, goes around behind the tree, and goes back down the hole. Then pull the main rope." },
        { q: "Does a bowline come loose?", a: "It holds well under a steady pull. It can loosen when the rope goes slack or is shaken. Leave a long tail and add a stopper knot." },
        { q: "How do you untie a bowline?", a: "Take the load off the rope. Bend the U-shaped part around the standing part back, away from the knot. That gives you slack and the knot opens." },
        { q: "How long should the tail be?", a: "At least 12 inches (30 cm) for ordinary rope. A common rule is 12 times the distance around the rope, so thicker rope needs a longer tail." },
        { q: "Can you tie a bowline around a tree?", a: "Yes. Make the small loop first, pass the working end around the tree, and then carry on from step 3." },
        model("rope")
      ],
      related: ["how-to-tie-a-clove-hitch", "how-to-tie-a-square-knot", "how-to-tie-a-slip-knot"],
      sources: [{ label: "Animated Knots · Bowline" }, { label: "Royal Museums Greenwich · How to tie a bowline knot" }, { label: "Discover Boating · How to Tie a Bowline Knot" }],
      alt: "Finished bowline knot in tan rope with a round fixed loop"
    },
    {
      ...base, slug: "how-to-tie-a-square-knot", keyword: "how to tie a square knot", tone: 3, mark: "Square knot",
      title: "How to Tie a Square Knot: Right Over Left, Then Left Over Right",
      dek: "Tie a square knot (reef knot) that lies flat, and tell it apart from a granny knot. Pictures for every step and a 3D rope you can turn.",
      answer: "To tie a square knot, put the right end over the left end and tuck it under. Then put the left end over the right end, tuck it under, and pull tight. When it’s right, the knot is flat and both short ends come out on the same side. If you repeat the same side twice, you get a granny knot, which slips.",
      outcome: "You’ll have a flat knot that ties a parcel, a bundle, or a bandage closed and comes undone easily.",
      intro: "The ***square knot***, also called the ***reef knot***, ties **two ends of the same thickness** together. On a parcel or a scarf, the quick way is *right over left, then left over right*. The pictures below use two colors and a slower route to the very same knot: **one rope makes a U, and the other rope threads through it**. This route shows you what a correct square knot looks like inside, which is the hard part to see when you tie it fast.",
      takeaways: ["Quick rule: **right over left, then left over right**.", "A correct knot is **two loops that hold each other**, with both short ends on the same side.", "Use it to tie things **closed**. Don’t use it to join two ropes that carry a load."],
      steps: [
        step("square-knot-step-1", "Fold one rope into a U", "Fold the end of the tan rope back on itself. You now have a U with a long side and a short side.", "Tan rope folded into a U beside the end of a blue rope", "The tan rope makes the U."),
        step("square-knot-step-2", "Bring the second rope up through the U", "Slide the blue end **under the curve of the U**, and bring it out on top of the tan rope’s near side.", "Blue rope coming up through the curve of the tan U", "Blue comes in from below."),
        step("square-knot-step-3", "Pass it behind both sides", "Take the blue end **underneath both sides** of the U and out at the far side.", "Blue rope passing under both sides of the tan U", "Blue goes behind the whole U."),
        step("square-knot-step-4", "Go back down through the U", "Fold the blue end over the far side and tuck it down through the U. It leaves on the **same side as its own long part**.", "Blue end going back down through the tan U, beside its own long part", "Both blue parts now leave through the curve of the U."),
        step("square-knot-step-5", "Pull all four parts", "Hold the two blue parts in one hand and the two tan parts in the other. Pull evenly until the knot is flat.", "Finished square knot, a blue loop and a tan loop holding each other", "Two loops, each holding the other.")
      ],
      sections: [
        { h: "The quick way: right over left, left over right", p: ["Use this when both ends are in your hands, for example on a parcel, a trash bag, or a scarf."], list: ["Hold one end in each hand.", "Put the **right** end over the left end, tuck it under, and pull. This is the first half, like the start of tying your shoes.", "The ends have changed sides. Now put the **left** end over the right end, tuck it under, and pull.", "Look at the knot. It should be flat, like two loops hooked together."] },
        { h: "Square knot or granny knot?", p: ["A *granny knot* is what you get when you repeat the same half twice. It looks close, but it slips and can jam."], table: { head: ["Check", "Square knot", "Granny knot"], rows: [["How you tie it", "Right over left, then left over right", "Right over left, twice"], ["Shape", "Flat and even", "Twisted and lumpy"], ["Short ends", "Lie along the long parts", "Stick out across the rope"], ["Under a pull", "Holds for light jobs", "Slips or jams"]] } },
        { h: "When not to use a square knot", p: ["This is a knot for **tying around something**. The parcel or bundle presses on it and keeps it in place. In the open, between two ropes, a hard pull on one end can flip it and it comes apart.", "Don’t use it for climbing, towing, lifting, or two ropes of different thickness. To make a strong loop, use a [bowline](/guide/how-to-tie-a-bowline-knot/)."] },
        { h: "What is a square knot good for?", p: ["It suits small, flat, everyday jobs."], list: ["Tying a parcel or a bundle of newspapers.", "Closing a bandage or a sling, because it lies flat on the skin.", "Tying a [silk scarf](/guide/how-to-tie-a-silk-scarf/) at the neck.", "Finishing a bracelet or a macrame cord."] },
        knots
      ],
      tip: "To undo a tight square knot, take one short end and pull it back over the knot, away from its long part. The knot straightens and slides off.",
      faqs: [
        { q: "Is a square knot the same as a reef knot?", a: "Yes. They are two names for one knot. Sailors used it to tie up part of a sail, which is called reefing." },
        { q: "How do I know if I tied it right?", a: "The knot is flat, and each short end lies next to its own long part. If the short ends stick out across the rope, you have a granny knot. Undo the second half and tie it the other way." },
        { q: "Can you tie a square knot with one rope?", a: "Yes. Wrap the rope around something and tie its two ends together. That’s the most common use." },
        { q: "Is a square knot strong?", a: "It’s fine for parcels, bags, and bandages. It isn’t safe for a heavy load, because it can slip or flip open." },
        { q: "Are shoelaces a square knot?", a: "A well-tied shoelace bow is a square knot with loops in place of the ends. If your bow turns to point along the shoe, you tied a granny. Start the bow the other way around." },
        model("rope")
      ],
      related: ["how-to-tie-a-bowline-knot", "how-to-tie-a-silk-scarf", "how-to-tie-a-slip-knot"],
      sources: [{ label: "Animated Knots · Square Knot (Reef Knot)" }, { label: "NetKnots · Square Knot" }, { label: "Wikipedia · Reef knot and Granny knot" }],
      alt: "Finished square knot made from a blue rope and a tan rope"
    },
    {
      ...base, slug: "how-to-tie-a-clove-hitch", keyword: "how to tie a clove hitch", tone: 4, mark: "Clove hitch",
      title: "How to Tie a Clove Hitch: 5 Steps in Pictures and 3D",
      dek: "Tie a rope to a rail, post, or pole with a clove hitch. Five pictures, a 3D rope you can turn, and how to stop it slipping.",
      answer: "To tie a clove hitch, wrap the rope once around the post and cross the end over the rope. Wrap it around a second time in the same direction, then tuck the end under the crossing you just made. Pull both ends to tighten. You should see two turns side by side with one diagonal across them.",
      outcome: "You’ll have a rope fixed to a rail or post with a knot you can adjust without untying.",
      intro: "The ***clove hitch*** is the quick way to fix a rope to a **rail, post, or pole**. It’s two turns around the post, with the end tucked under a diagonal. It’s also easy to adjust: loosen it, slide the rope along, and tighten it again. The price is that it can slip, so the section on *stopping it slipping* is worth a minute.",
      takeaways: ["Both turns go around the post in the **same direction**.", "The end is tucked **under the diagonal**.", "Add **two half hitches** when the knot has to stay put."],
      steps: [
        step("clove-hitch-step-1", "Go over and around the rail", "Lay the rope over the rail. Bring the end around the back and out underneath.", "Rope laid over a wooden rail with the end coming out underneath", "One turn around the rail."),
        step("clove-hitch-step-2", "Cross over the rope", "Take the end **up and across the front** of the long part, so it makes an X on the rail.", "End of the rope crossing over its long part on the rail", "This crossing becomes the diagonal."),
        step("clove-hitch-step-3", "Go around again", "Wrap the end around the rail a second time, in the same direction as before.", "Rope wrapped around the rail a second time next to the first turn", "The second turn sits beside the first."),
        step("clove-hitch-step-4", "Tuck it under the diagonal", "Pass the end **under the crossing** from step 2 and pull it through.", "End of the rope tucked under the diagonal crossing", "The end goes under the diagonal."),
        step("clove-hitch-step-5", "Pull both ends tight", "Push the two turns together, then pull the end and the long part in opposite directions.", "Finished clove hitch on a wooden rail", "The finished clove hitch.", ["Check it: two turns side by side, one diagonal over both, and the two ends coming out between the turns."])
      ],
      sections: [
        { h: "How to stop a clove hitch slipping", p: ["A clove hitch can creep when the pull changes direction, when the post turns, or when the rope is stiff or slippery."], list: ["Add **two half hitches** around the long part of the rope with the end.", "Leave a tail about a hand long, so there’s something to grip if it moves.", "Keep the pull steady and at a right angle to the post.", "For a rope that will be left alone, use a [bowline](/guide/how-to-tie-a-bowline-knot/) around the post."] },
        { h: "The quick way for an open post", p: ["If you can reach the top of the post, you can make the knot in your hands and drop it on."], list: ["Make a loop in the rope.", "Make a second loop next to it, turned the same way.", "Put the second loop **behind** the first.", "Drop both loops over the post and pull the two ends."] },
        { h: "What is a clove hitch used for?", p: ["It’s a good choice for jobs that are short or that you want to adjust."], list: ["Hanging boat fenders from a rail.", "Tying a tarp line to a pole.", "Starting and finishing a lashing between two poles.", "Holding tomato plants or netting to a garden stake."] },
        { h: "Clove hitch or bowline?", p: ["Both can hold a rope to a post, but they do different jobs."], table: { head: ["Question", "Clove hitch", "Bowline"], rows: [["How fast is it?", "Very fast", "A few more moves"], ["Can you adjust it?", "Yes, while it’s tied", "No, the loop is fixed"], ["Can it slip?", "Yes, on a smooth or turning post", "Not while the rope is under a steady pull"], ["Best for", "Short jobs, fenders, lashings", "Mooring lines and loops that stay"]] } },
        knots
      ],
      tip: "This hitch isn’t for climbing or for holding a person unless a trained instructor has shown you how to use it.",
      faqs: [
        { q: "What does a clove hitch look like?", a: "Two turns sit side by side around the post, with one diagonal strand across the front. The two ends come out next to each other under that diagonal." },
        { q: "Is a clove hitch strong?", a: "It holds a steady pull well. It can slip on a smooth post or when the pull keeps changing, so back it up with two half hitches." },
        { q: "How do you untie a clove hitch?", a: "Push the end and the long part toward the knot. The diagonal loosens and the end pulls out." },
        { q: "What is the difference between a clove hitch and two half hitches?", a: "The shape is the same. A clove hitch goes around a post. Two half hitches go around the rope itself, which makes a loop that slides." },
        { q: "Can you tie it on a vertical post?", a: "Yes. The moves are the same. Pull sideways, not up and down, or it can slide along the post." },
        model("rope")
      ],
      related: ["how-to-tie-a-bowline-knot", "how-to-tie-a-slip-knot", "how-to-tie-a-square-knot"],
      sources: [{ label: "Royal Museums Greenwich · Know your knots: Clove hitch" }, { label: "Bass Pro Shops · Rope Knot Library: Clove Hitch" }, { label: "Survival Sullivan · Clove Hitch Knot" }],
      alt: "Finished clove hitch in tan rope on a wooden rail"
    },
    {
      ...base, slug: "how-to-tie-a-slip-knot", keyword: "how to tie a slip knot", tone: 1, mark: "Slip knot",
      title: "How to Tie a Slip Knot: 4 Easy Steps, With Crochet Tips",
      dek: "Tie a slip knot in four steps for rope, yarn, or crochet. See each move in pictures and in 3D, and learn how it differs from a noose.",
      answer: "To tie a slip knot, make a loop by laying the short end over the long part. Fold the short end into a small bend, push that bend under the loop and up through it, and pull the bend and the long part to tighten. Pull the short end and the whole knot comes undone.",
      outcome: "You’ll have a knot with a small loop that holds for now and opens with one pull.",
      intro: "The ***slip knot*** is a knot you can **undo with one tug**. It’s the first loop on a **crochet hook** or a knitting needle, and it’s handy when a rope has to stay put for a minute. You make it like an ordinary overhand knot, but you pull a folded bend through the loop and leave the end outside.",
      takeaways: ["Pull a **folded bend** through the loop, not the end itself.", "The bend comes from the **short end**, so the short end opens the knot.", "Use it for light, short jobs only."],
      steps: [
        step("slip-knot-step-1", "Make a loop", "Lay the **short end over the long part** so the rope makes a loop.", "Rope with a loop, the short end lying over the long part", "The short end is on top."),
        step("slip-knot-step-2", "Fold the short end", "Pinch the short end a little way back from its tip to make a small bend. Push the bend **under the side of the loop**.", "Folded short end going under the side of the loop", "The bend goes in. The tip stays outside."),
        step("slip-knot-step-3", "Bring the bend up through the loop", "Pull the bend up through the middle of the loop. Keep hold of the tip so it doesn’t follow.", "Folded bend pulled up through the middle of the loop", "Only the bend comes through."),
        step("slip-knot-step-4", "Pull to tighten", "Pull the bend one way and the long part the other way. The knot closes under your new loop.", "Finished slip knot with a small loop and a short tail", "The finished slip knot.", ["To undo it, pull the short end."])
      ],
      sections: [
        { h: "How to make a slip knot for crochet", p: ["The moves are the same with yarn. Work close to the end, but leave a tail of about **6 inches (15 cm)** to weave in later."], list: ["Lay the yarn on a table and make a loop, as in step 1.", "Reach through the loop with your crochet hook and catch the yarn.", "Pull the yarn up through the loop, onto the hook.", "Hold the two strands below and pull gently until the loop fits the hook. It should still slide."] },
        { h: "Slip knot, noose, or running knot?", p: ["These knots have the same shape. The difference is **which side the bend comes from**, and that decides what happens when you pull."], table: { head: ["Knot", "The bend comes from", "What a pull does"], rows: [["Slip knot", "The short end", "Pulling the short end opens it"], ["Noose", "The long part", "Pulling the long part closes the loop"]] } },
        { h: "What is a slip knot used for?", p: ["Think of it as a knot with a switch."], list: ["The first loop in crochet and knitting.", "Holding a tarp or a bag closed while you work.", "A quick stopper in a string that you’ll take out again."] },
        { h: "Why does my slip knot fall apart?", p: ["Check these two things first."], list: ["**The tip came through too.** Then you have a plain overhand knot, or none at all. Hold the tip in step 3.", "**You pulled the short end to tighten it.** Pull the bend and the long part instead."] },
        knots
      ],
      tip: "A loop that tightens is dangerous around a neck, an arm, or a finger. Keep it for objects, and don’t let children play with it.",
      faqs: [
        { q: "What is the easiest way to tie a slip knot?", a: "Make a loop, reach through it, and pull a bend of the short end up through the middle. Then pull the bend and the long part to tighten." },
        { q: "How do you undo a slip knot?", a: "Pull the short end. The bend slides back through the loop and the knot is gone." },
        { q: "Is a slip knot the same as a noose?", a: "They have the same shape, but the bend comes from the other side. A slip knot opens when you pull the short end. A noose closes when you pull the long part." },
        { q: "Does a slip knot count as a stitch in crochet?", a: "No. The slip knot isn’t counted, and neither is the loop on your hook. Start counting with the first chain." },
        { q: "Will a slip knot hold weight?", a: "Don’t trust it with a load. It’s made to come undone. Use a bowline for a loop that has to hold." },
        model("rope")
      ],
      related: ["how-to-tie-a-bowline-knot", "how-to-tie-a-square-knot", "how-to-tie-a-clove-hitch"],
      sources: [{ label: "Animated Knots · Slip Knot" }, { label: "Wikipedia · Slip knot" }, { label: "Mary Maxim · How to Make a Slip Knot Crochet" }],
      alt: "Finished slip knot in tan rope with a small loop"
    },
    {
      ...base, slug: "how-to-tie-a-palomar-knot", keyword: "how to tie a palomar knot", tone: 2, mark: "Palomar",
      title: "How to Tie a Palomar Knot: 5 Steps in Pictures and 3D",
      dek: "Tie a hook or lure to your fishing line with a Palomar knot. Five pictures, a 3D model you can turn, and tips for braid and fluorocarbon.",
      answer: "To tie a Palomar knot, fold about 6 inches (15 cm) of line in half and push the fold through the eye of the hook. Tie a loose overhand knot with the doubled line. Pass the whole hook through the fold, wet the line, and pull both lines until the knot sits tight on the eye. Trim the short end.",
      outcome: "You’ll have a hook or lure tied on with a small, strong knot that works on most fishing lines.",
      intro: "The ***Palomar knot*** ties a **hook, lure, or swivel to fishing line**. It’s a good first fishing knot because there’s nothing to count: one simple overhand knot, and then the hook goes through the loop. In the pictures, **blue** is the line that goes to your rod, and **orange** is the short end. Both are the same line. The model is drawn thick so you can follow it.",
      takeaways: ["Keep the two strands **side by side**. Crossed strands make a weaker knot.", "The **whole hook** goes through the loop.", "**Wet the line** before you tighten it."],
      steps: [
        step("palomar-knot-step-1", "Fold the line and thread the eye", "Double about **6 inches (15 cm)** of line. Push the folded end through the eye of the hook.", "Doubled fishing line pushed through the eye of a hook", "The fold goes through the eye.", ["If the fold is too thick for the eye, pass the single end through, then back through the other way."]),
        step("palomar-knot-step-2", "Tie a loose overhand knot", "Bring the fold around the doubled line and through, as if you were starting to tie your shoes. **Leave it loose**, with the hook hanging below.", "Loose overhand knot in the doubled line above the hook", "A simple knot, tied with both strands."),
        step("palomar-knot-step-3", "Pass the hook through the fold", "Open the fold and take it **over the whole hook**, so the hook goes right through. Slide the fold up above the eye.", "Hook after passing through the folded loop of line", "The hook has gone through the loop."),
        step("palomar-knot-step-4", "Wet it and pull tight", "Wet the knot with water or saliva. Hold the hook and pull **both lines together**, slowly, until the knot sits on the eye.", "Palomar knot pulled tight against the eye of the hook", "Both lines tighten at once."),
        step("palomar-knot-step-5", "Trim the end", "Cut the short end close to the knot and leave a small stub, about **1/8 inch (3 mm)**.", "Finished Palomar knot with the short end trimmed", "The finished Palomar knot.", ["Give the line one firm pull before you cast. It’s better for a bad knot to fail in your hand."])
      ],
      sections: [
        { h: "Which lines does a Palomar knot work on?", p: ["It works on the three common kinds of line. The small differences are in how you tighten it."], table: { head: ["Line", "Good to know"], rows: [["Monofilament", "Forgiving and easy to practice with. Wet it well."], ["Fluorocarbon", "Heat from a fast pull weakens it. Tighten slowly."], ["Braid", "Slippery. Go around twice in the overhand knot (a double Palomar) for more grip."]] } },
        { h: "Common Palomar mistakes", p: ["When this knot breaks, look here first."], list: ["**The strands cross** inside the knot. Lay them side by side before you tighten.", "**The fold stops below the eye.** It has to slide up above the eye before you pull.", "**The line is dry.** Rubbing makes heat, and heat weakens the line.", "**The loop is too small.** Large lures and treble hooks need a longer fold, so start with 10 inches (25 cm)."] },
        { h: "When to use a different knot", p: ["The hook or lure has to pass through the loop. With a very large lure, or a long leader already tied to other tackle, that’s awkward. An improved clinch or a uni knot is easier there, because only the end of the line moves."] },
        { h: "Handling hooks safely", list: ["Tie on the hook before you add bait.", "Hold it by the bend with pliers when you tighten the knot, and keep the point away from your fingers.", "Take your cut line home. Loose line harms birds and other animals."], p: ["A hook under tension can jump when a knot slips."] },
        knots
      ],
      tip: "Practice at home with thick cord and a key ring. The moves are the same, and you can see every crossing.",
      faqs: [
        { q: "Is the Palomar knot strong?", a: "Yes. It’s known as one of the stronger knots for tying on a hook. A neat knot matters most: keep the strands side by side, wet the line, and tighten slowly." },
        { q: "Is a Palomar knot good for braid?", a: "Yes, it’s a common choice for braided line. For very thin or slick braid, go around twice in the overhand knot for more grip." },
        { q: "Can you use a Palomar knot on a lure?", a: "Yes, if the lure fits through the loop. Make the fold longer for big lures, or use an improved clinch knot." },
        { q: "Palomar or improved clinch: which is better?", a: "The Palomar has fewer moves and nothing to count. The improved clinch is easier with large lures, because the lure doesn’t have to pass through a loop." },
        { q: "Why does my Palomar knot break?", a: "Usually the strands crossed, or the line was dry when you tightened it. Cut it off, check the last few inches of line for damage, and tie it again." },
        { q: "Is the 3D line real?", a: "No. It’s a computer model with thick, colored line, made to show the order of the moves." }
      ],
      related: ["how-to-tie-a-slip-knot", "how-to-tie-a-bowline-knot", "how-to-tie-a-clove-hitch"],
      sources: [{ label: "Outdoor Life · How to Tie a Palomar Knot" }, { label: "Bass Pro Shops · Fishing Knot Library: Palomar Knot" }, { label: "Tackle Warehouse · How-To Tie a Palomar Fishing Knot" }],
      alt: "Finished Palomar knot holding a steel fish hook"
    },
    {
      ...base, slug: "how-to-tie-a-silk-scarf", keyword: "how to tie a silk scarf", tone: 3, mark: "Silk scarf", minutes: 5,
      title: "How to Tie a Silk Scarf: Around Your Neck and on a Purse",
      dek: "Three ways to tie a square or slim silk scarf: a neat neck knot, a rosette, and a wrapped purse handle with a bow. Pictures and 3D for each.",
      answer: "To tie a square silk scarf around your neck, fold it corner to corner into a triangle and lay it over your shoulders with the point down your back. Cross the two ends in front, tuck one through, and pull gently. Cross them once more the other way, tuck, and tighten into a small flat knot.",
      outcome: "You’ll have a silk scarf that sits flat at your neck and doesn’t slide open, plus two more ways to use it.",
      intro: "Silk is light and smooth, so it needs a **small double knot** and a gentle hand. Start with the ***classic neck knot*** for a square scarf, also called the *Nantucket knot*. After that, try the ***rosette*** for a slim scarf, or wrap a scarf around a **purse handle** and finish it with a bow. Press play to see any of them in 3D.",
      takeaways: ["For the neck, a square of about **36 inches (90 cm)** gives you enough length to tie.", "Tie the second half **the other way around**, so the knot lies flat and holds.", "For a purse, fold the square into a **long, narrow band** first.", "Pull gently. A hard pull leaves creases in silk."],
      steps: [
        step("silk-step-1", "Fold a triangle and drape it", "Fold the square corner to corner. Lay it over your shoulders with the **point down your back** and the two ends even in front.", "Blue square scarf folded in a triangle and draped over a dress form", "The point hangs down the back."),
        step("silk-step-2", "Cross the ends and tuck one through", "Cross the ends at the base of your neck. Bring one end **up through the opening** and pull the other one down.", "One end of the blue scarf pulled up through the opening at the neck", "This is the first half of the knot."),
        step("silk-step-3", "Close the knot the other way", "Bring the raised end down, cross the ends **the other way around**, tuck one through, and tighten gently.", "Blue silk scarf tied at the neck with a small flat knot", "The finished neck knot.", ["Turn the knot to the side for a softer look, or tuck the ends under the collar of a shirt."])
      ],
      sections: [
        { h: "How to tie a silk scarf into a rosette", p: ["The *rosette* makes a flower at the side of your neck. It needs a **long, slim scarf**. A square works too, if you fold it into a band first."], list: ["**Even out the ends.** Drape the scarf around the back of your neck so both ends hang the same length.", "**Twist the ends together.** Twist the two ends into one rope, starting near your neck. Leave the last few inches loose.", "**Coil the rope.** Wind the rope around its own base at one side of your neck. Leave the center open.", "**Thread the center.** Slip both ends under the neck band and out through the center of the coil. Pull it snug and spread the tips."] },
        { h: "How to tie a silk scarf on a purse handle", p: ["A wrapped handle adds color and keeps hand oils off the leather. Use a slim scarf made for bags, often called a *twilly*, or fold a square into a band as shown here."], list: ["**Fold a long band.** Lay the square flat with a corner at the top. Fold the top and bottom corners to the middle, then keep folding both long sides in until the band is about 2 inches (5 cm) wide.", "**Tie on at one end.** Knot the band around the base of the handle and leave a short tail.", "**Wrap the handle.** Wind the band around the handle. Let each turn cover the edge of the one before, and keep it snug.", "**Finish with a bow.** At the other end, knot the band around the base of the handle and tie the ends in a bow."] },
        { h: "What size silk scarf do you need?", p: ["A square folded into a band is as long as its diagonal. A 36 inch (90 cm) square gives you about **50 inches (127 cm)**. No label? Measure one side with a tape measure or our [online ruler](/tools/online-ruler/)."], table: { head: ["Scarf", "Good for", "Too small for"], rows: [["Small square, about 20 in (50 cm)", "A short neck knot, a ponytail, a small handle", "A triangle over the shoulders"], ["Large square, about 36 in (90 cm)", "The neck knot, a full-size handle", "Nothing on this page"], ["Slim scarf or twilly", "The purse handle, a short neck bow", "The neck knot with a triangle"], ["Long, slim scarf", "The rosette, a long bow", "Nothing on this page"]] } },
        { h: "How to stop a silk scarf slipping", list: ["Cross the ends twice, and go the other way around the second time. It’s the same rule as a [square knot](/guide/how-to-tie-a-square-knot/).", "Keep the knot small. A big, loose knot slides.", "On a handle, start with the band overlapping its own tail, so the first turn holds it.", "Avoid rough pins. They pull threads and leave holes in silk."], p: ["Smooth fabric needs a little more care than wool or cotton."] },
        { h: "More ways to tie a scarf", p: ["For wool and winter scarves, see [how to tie a scarf](/guide/how-to-tie-a-scarf/) with eight styles in 3D. For a shirt and jacket, see [how to tie a tie](/guide/how-to-tie-a-tie/). The [Tying & Folding](/series/tying-and-folding/) page has every guide in this series."] }
      ],
      tip: "Take off rings and bracelets before you start. A rough edge can catch a thread in the silk.",
      faqs: [
        { q: "How do you tie a silk scarf around your neck?", a: "Fold a square into a triangle, drape it with the point at the back, and tie the ends in front with a small double knot. Go the other way around for the second half so it lies flat." },
        { q: "How do you tie a silk scarf on a purse?", a: "Fold it into a long, narrow band. Knot it at the base of the handle, wrap the handle with each turn over the edge of the last, and finish with a knot or a bow at the other end." },
        { q: "How do you fold a silk scarf into a band?", a: "Lay it flat with a corner at the top. Fold the top and bottom corners to the middle, then fold the long sides in again until the band is as narrow as you want." },
        { q: "What size scarf do I need for a purse handle?", a: "A slim scarf works for a small bag. For a larger handle, use a 36 inch (90 cm) square, which gives a band of about 50 inches (127 cm)." },
        { q: "How do you keep a silk scarf from slipping?", a: "Use a small double knot, with the second half tied the other way around. Tighten it slowly." },
        { q: "Is it safe to wear a silk scarf everywhere?", a: "Take it off or tuck it in near machines, on a bike, and around playground equipment, where a loose end can catch. Small children shouldn’t wear anything tied around the neck." },
        { q: "Are the 3D models real scarves?", a: "No. They are computer models made to show the order of the moves. Real silk folds a little differently." }
      ],
      related: ["how-to-tie-a-scarf", "how-to-tie-a-tie", "how-to-tie-a-square-knot"],
      sources: [{ label: "Chico’s · 9 Artful Ways to Tie a Scarf" }, { label: "LoveToKnow · How to Tie a Scarf on a Purse" }, { label: "Hermès · Scarf 90 product sizes" }],
      alt: "Blue silk scarf tied at the neck of a dress form, beside a purse with a wine red scarf wrapped around the handle"
    }
  );
  for (const g of window.SITE.guides) if (g.series === "tying-and-folding") {
    g.stepsCount ||= g.steps.length;
    if (g.slug !== "how-to-tie-a-tie" && g.slug !== "how-to-tie-a-scarf") g.metaDescription ||= g.dek;
  }
})();

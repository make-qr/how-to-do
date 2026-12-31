// The Tying & Folding page: what to pick, under the list of guides.
export const tyingRoute = "/series/tying-and-folding/";
const rows = [
  ["Wear a tie with a shirt", "how-to-tie-a-tie", "Four-in-hand knot", "5 min"],
  ["Keep warm under a coat", "how-to-tie-a-scarf", "Parisian knot, and 7 more styles", "5 min"],
  ["Wear a silk square, or dress up a purse", "how-to-tie-a-silk-scarf", "Neck knot, rosette, wrapped handle", "5 min"],
  ["Make a loop that keeps its size", "how-to-tie-a-bowline-knot", "Bowline", "3 min"],
  ["Tie a parcel or a bundle closed", "how-to-tie-a-square-knot", "Square knot", "3 min"],
  ["Fix a rope to a rail or a post", "how-to-tie-a-clove-hitch", "Clove hitch", "3 min"],
  ["Start crochet, or undo a knot in one pull", "how-to-tie-a-slip-knot", "Slip knot", "3 min"],
  ["Tie a hook to a fishing line", "how-to-tie-a-palomar-knot", "Palomar knot", "3 min"]
];
const faqs = [
  ["What knot should I learn first?", "The square knot. It has two short halves, right over left and then left over right, and you’ll use it on parcels, bags, and scarves. Learn the bowline next, because it gives you a loop that keeps its size."],
  ["Which three knots are the most useful?", "For everyday jobs: a square knot to tie something closed, a bowline to make a loop, and a clove hitch to fix a rope to a post."],
  ["What is the difference between a knot, a hitch, and a bend?", "A hitch ties a rope to something, such as a post. A bend joins two ropes. Knot is the general word for all of them, and also for shapes tied in one rope, such as a loop."],
  ["Which rope is best for practice?", "A soft rope about as thick as your finger and 3 feet (1 m) long. Two ropes in different colors help with the square knot."],
  ["Do the 3D lessons work on a phone?", "Yes, in a current browser. Swipe sideways to turn the model and use the arrow buttons to go one step at a time. If 3D isn’t available, the page shows the same steps as pictures."],
  ["Are these knots safe for climbing?", "Use these pages for everyday jobs. For climbing, rescue, or anything that holds a person, learn from a trained instructor."]
];
export function tyingHub(guides) {
  for (const [, slug] of rows) if (!guides.some((g) => g.slug === slug && g.series === "tying-and-folding")) throw new Error("Not in Tying & Folding: " + slug);
  if (guides.filter((g) => g.series === "tying-and-folding").length !== rows.length) throw new Error("Add the new guide to the table in _build/tying.mjs");
  return `
      <section class="block prose more"><h2>Which knot do you need?</h2><p><strong>Pick by the job.</strong> Use a <strong>square knot</strong> to tie something closed, a <strong>bowline</strong> for a loop that keeps its size, and a <strong>clove hitch</strong> to fix a rope to a post. For clothes, start with the <strong>four-in-hand</strong> for a tie and the <strong>Parisian knot</strong> for a scarf.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Which knot do you need?"><table><thead><tr><th scope="col">You want to</th><th scope="col">Guide</th><th scope="col">Time to learn</th></tr></thead><tbody>${rows.map(([job, slug, name, time]) => `<tr><th scope="row">${job}</th><td><a href="/guide/${slug}/">${name}</a></td><td>${time}</td></tr>`).join("")}</tbody></table></div></section>
      <section class="block prose more"><h2>How to learn a knot faster</h2><ul><li><strong>Watch it once, then go step by step.</strong> The scarf and rope guides have a 3D model you can pause, slow down, and turn.</li><li><strong>Check the shape, not only the moves.</strong> Compare your knot with the last picture before you trust it.</li><li><strong>Tie it three times in a row,</strong> then once more the next day.</li></ul></section>
      <section class="block prose more"><h2>Frequently asked questions</h2>${faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("")}</section>`;
}

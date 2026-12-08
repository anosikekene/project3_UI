<main>
  <h2>How it works</h2>
  <div class="card"><p><b>Neighbours and local shops post food they can't use; anyone nearby can reserve it for free and pick it up.</b></p>
  <p><b>Automatic:</b> sorting by what expires soonest, holding your reservation for 10 minutes, releasing it if time runs out.<br><b>You control:</b> what to share, what to reserve, and when to cancel.</p>
  <p>This prototype uses sample data and no real accounts. Nothing is sent anywhere.</p></div>
  <h2>Why it matters</h2>
  <div class="card"><p>UNEP's Food Waste Index (2024) estimates 1.05 billion tonnes of food were wasted worldwide in 2022, about a fifth of the food available to consumers, and 631 million tonnes of that came from households. The same year about 783 million people faced hunger.</p>
  <p>In the U.S., USDA reports 13.7 percent of households (18.3 million) were food insecure at some point in 2024.</p>
  <p class="why" style="margin:0">Sources: UNEP Food Waste Index Report 2024; USDA ERS, Household Food Security in the United States in 2024.</p></div>
  <h2>Design principles used</h2>
  <details><summary>Affordance and signifiers</summary><ul><li>Actions are filled buttons; listings are flat cards, so only the Reserve button is tappable.</li><li>Every icon has a word. Time left, allergens and distance are written on each listing.</li></ul></details>
  <details><summary>Constraints</summary><ul><li>One reservation at a time; Reserve is disabled with the reason shown.</li><li>Posting needs a name and all three safety checks, and the form lists what's missing.</li><li>Pickers, steppers and chips replace free text; the use-by choices can't be in the past.</li><li>Cancelling a reservation asks first.</li></ul></details>
  <details><summary>Mapping and feedback</summary><ul><li>Filters sit directly above the list they change.</li><li>A countdown bar shows the hold; toasts confirm every action; an expired hold says so.</li></ul></details>
  <details><summary>Conceptual model</summary><ul><li>"Give what you can't use, find what you can." The Activity tab shows what happened to each item.</li></ul></details>
  <h2>How AI was used</h2>
  <div class="card"><p>Claude (Anthropic) drafted the concept, the interface and this code, and found the statistics above. <i>[Edit: describe your own work, testing and changes.]</i></p></div>
</main>

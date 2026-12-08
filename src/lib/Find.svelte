<script>
  import { app, claim, cancel, pickedUp, left, mmss, urgent, rescued, HOLD, ALLERGENS, ICON } from './store.svelte.js';
  let { ask } = $props();
  const mine = $derived(app.items.find((i) => i.id === app.claimId));
  const list = $derived(
    app.items
      .filter((i) => !i.mine && i.status === 'available' && i.dist <= app.maxDist && !i.allergens.some((a) => app.avoid.includes(a)))
      .sort((a, b) => a.useBy - b.useBy)
  );
  const tog = (a) => (app.avoid = app.avoid.includes(a) ? app.avoid.filter((x) => x !== a) : [...app.avoid, a]);
</script>

<main>
  <section class="hero">
    <span class="deco" aria-hidden="true">🥖🍎🥕</span>
    <p class="eyebrow">Good food, shared</p>
    <h2>Hungry? Someone nearby has extra.</h2>
    <p>Free food from neighbours and local shops. No sign-up, and no questions.</p>
    <div class="heroStat"><b>{rescued().toLocaleString()}</b> servings rescued near you (sample number)</div>
  </section>

  {#if mine}
    <section class="card hold" aria-live="polite" style="margin-top:14px">
      <b>Your reservation</b>
      <div class="lrow" style="margin-top:8px">
        <div class="tile" aria-hidden="true">{ICON[mine.cat]}</div>
        <div class="lbody"><h3>{mine.title}</h3><p class="meta">{mine.qty} servings · from {mine.giver}</p><p class="meta"><span aria-hidden="true">🕒</span> Pick up {mine.pickup}</p></div>
      </div>
      <p style="margin:10px 0 0"><b>Held for you: {mmss(mine.holdEnds - app.now)}</b></p>
      <div class="bar"><i style="width:{Math.max(0, ((mine.holdEnds - app.now) / HOLD) * 100)}%"></i></div>
      <button class="btn" onclick={pickedUp}>I picked it up</button>
      <button class="btn out" onclick={() => ask('Cancel reservation?', 'The food goes back on the list and someone else may reserve it.', cancel)}>Cancel reservation…</button>
    </section>
  {/if}

  <h2>What are you looking for?</h2>
  <div class="chips" role="group" aria-label="Distance">
    {#each [1, 3, 5] as d}<button class="chip" aria-pressed={app.maxDist === d} onclick={() => (app.maxDist = d)}>Within {d} mi</button>{/each}
  </div>
  <div class="chips" role="group" aria-label="Hide food containing">
    <span class="why" style="align-self:center;margin:0">Hide food with:</span>
    {#each ALLERGENS as a}<button class="chip" aria-pressed={app.avoid.includes(a)} onclick={() => tog(a)}>{a}</button>{/each}
  </div>

  <p class="why">{list.length} available now, soonest to expire first.{mine ? ' You can reserve more after you pick up or cancel.' : ''}</p>
  {#each list as i (i.id)}
    <article class="card listing">
      <div class="lrow">
        <div class="tile" aria-hidden="true">{ICON[i.cat]}</div>
        <div class="lbody">
          <h3>{i.title}</h3>
          <p class="meta">{i.qty} servings · from {i.giver}</p>
          <p class="meta"><span aria-hidden="true">📍</span> {i.dist} mi · <span aria-hidden="true">🕒</span> {i.pickup}</p>
        </div>
      </div>
      <div class="tags">
        <span class="tag" class:take={urgent(i)}>Use within {left(i)}</span>
        {#if i.allergens.length}<span class="tag wait">Contains {i.allergens.join(', ').toLowerCase()}</span>{/if}
      </div>
      <button class="btn" disabled={!!mine} onclick={() => claim(i.id)}>{mine ? 'Finish your reservation first' : 'Reserve this'}</button>
    </article>
  {:else}
    <div class="card" style="text-align:center"><p style="font-size:34px;margin:0" aria-hidden="true">🌱</p>Nothing matches right now. Try a wider distance or fewer hide filters, or check back soon.</div>
  {/each}
</main>

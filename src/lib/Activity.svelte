<script>
  import { app, simPickup, left } from './store.svelte.js';
  const got = $derived(app.items.filter((i) => i.byMe));
  const posts = $derived(app.items.filter((i) => i.mine));
  const sum = (l) => l.reduce((n, i) => n + i.qty, 0);
  const total = $derived(sum(got) + sum(posts.filter((i) => i.status === 'pickedup')));
  const label = { available: 'Waiting for a neighbour', reserved: 'Reserved', pickedup: 'Picked up' };
</script>

<main>
  <section class="hero"><span class="deco" aria-hidden="true">💚</span><p class="eyebrow">Your impact</p><h2>{total > 0 ? `You've helped keep ${total} servings out of the bin.` : 'Your story starts here.'}</h2><p>{total > 0 ? 'Thank you for looking out for your neighbours.' : 'Share or pick up food and it will show up here.'}</p></section>
  <div style="height:14px"></div>
  <div class="stats">
    <div class="card"><p class="big">{sum(got)}</p><small>servings you picked up</small></div>
    <div class="card"><p class="big">{sum(posts.filter((i) => i.status === 'pickedup'))}</p><small>servings you shared that were collected</small></div>
  </div>

  <h2>Food you shared</h2>
  {#each posts as i (i.id)}
    <div class="card listing">
      <h3>{i.title} · {i.qty} servings</h3>
      <span class="tag" class:take={i.status !== 'pickedup'}>{label[i.status]}</span>
      {#if i.status !== 'pickedup'}<p class="meta" style="margin-top:8px">Use within {left(i)} · pickup {i.pickup}</p>
        <button class="btn out" onclick={() => simPickup(i)}>Demo: pretend a neighbour collected it</button>{/if}
    </div>
  {:else}
    <div class="card">You haven't shared anything yet. Use the Give tab to post food.</div>
  {/each}

  <h2>Food you picked up</h2>
  <div class="card">
    {#each got as i (i.id)}<div class="row"><span>{i.title}<br><small class="gone">from {i.giver}</small></span><time>{i.qty} servings</time></div>
    {:else}Nothing yet. Reserve food on the Find tab.{/each}
  </div>
</main>

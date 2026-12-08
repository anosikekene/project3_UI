<script>
  import { app } from './lib/store.svelte.js';
  import Find from './lib/Find.svelte';
  import Give from './lib/Give.svelte';
  import Activity from './lib/Activity.svelte';
  import About from './lib/About.svelte';

  const TABS = [['find', 'Find', '🔍'], ['give', 'Give', '💚'], ['activity', 'Activity', '✨'], ['about', 'About', 'ℹ️']];
  let dlg = $state(), title = $state(''), body = $state(''), action = () => {};
  function ask(t, b, fn) { title = t; body = b; action = fn; dlg.showModal(); }
  function go(t) { app.tab = t; window.scrollTo(0, 0); }
</script>

<div class="top"><div class="brand"><span class="logo" aria-hidden="true">🍽️</span><div><h1 class="brand-name">Second Serve</h1><p class="sub">Free food, shared by neighbours</p></div></div><span class="pill"><span class="dot"></span>Demo data</span></div>

{#if app.tab === 'find'}<Find {ask} />{:else if app.tab === 'give'}<Give />{:else if app.tab === 'activity'}<Activity />{:else}<About />{/if}

<div id="toast" class:on={app.toastOn} role="status" aria-live="polite">{app.toastText}</div>
<nav aria-label="Main">
  {#each TABS as [k, l, ic]}<button aria-current={app.tab === k ? 'page' : undefined} onclick={() => go(k)}><span class="ni" aria-hidden="true">{ic}</span>{l}</button>{/each}
</nav>
<dialog bind:this={dlg}>
  <b>{title}</b><p style="margin-top:8px">{body}</p>
  <div class="btns"><button class="btn out" onclick={() => dlg.close()}>Keep it</button><button class="btn danger" onclick={() => { dlg.close(); action(); }}>Confirm</button></div>
</dialog>

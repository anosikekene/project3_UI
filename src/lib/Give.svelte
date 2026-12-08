<script>
  import { app, post, CATS, ALLERGENS, ICON } from './store.svelte.js';
  const USEBY = [['Within 3 hours', 3], ['Today', 8], ['Tomorrow', 30], ['In 2 days', 54]];
  const PICK = ['Next hour', 'Today 5–8 PM', 'Tomorrow 9–12'];
  const CHK = ['Kept at a safe temperature (cold stays cold, hot stays hot)', 'Covered or packaged, never opened or partly eaten', 'Not past its use-by time'];
  let title = $state(''), cat = $state(CATS[0]), qty = $state(4), hrs = $state(8), pickup = $state(PICK[0]);
  let allg = $state([]), checks = $state([false, false, false]);
  const missing = $derived([...(title.trim() ? [] : ['a name for the food']), ...(checks.every(Boolean) ? [] : ['all three safety checks'])]);
  const tog = (a) => (allg = allg.includes(a) ? allg.filter((x) => x !== a) : [...allg, a]);
  function submit() {
    post({ title: title.trim(), cat, qty, allergens: [...allg], useBy: Date.now() + hrs * 36e5, pickup });
    title = ''; qty = 4; allg = []; checks = [false, false, false]; app.tab = 'activity';
  }
</script>

<main>
  <section class="hero"><span class="deco" aria-hidden="true">🤲</span><p class="eyebrow">Share food</p><h2>Got extra? Someone nearby will be glad of it.</h2><p>Four quick steps. It takes about a minute.</p></section>
  <div style="height:14px"></div>
  <div class="card">
    <div class="field" style="margin-top:0"><label for="t">1. What is it?</label>
      <input id="t" type="text" bind:value={title} placeholder="e.g. Veggie lasagne" maxlength="40" autocomplete="off"></div>
    <div class="field"><b>What kind of food?</b><div class="chips">{#each CATS as c}<button class="chip" aria-pressed={cat === c} onclick={() => (cat = c)}>{ICON[c]} {c}</button>{/each}</div></div>
    <div class="field"><b>2. How many servings?</b>
      <div class="stepper">
        <button aria-label="Fewer servings" disabled={qty <= 1} onclick={() => qty--}>−</button>
        <output aria-live="polite">{qty}</output>
        <button aria-label="More servings" disabled={qty >= 50} onclick={() => qty++}>+</button>
      </div></div>
    <div class="field"><label for="u">3. Eat or use within</label><select id="u" bind:value={hrs}>{#each USEBY as [l, h]}<option value={h}>{l}</option>{/each}</select></div>
    <div class="field"><label for="p">Pickup window</label><select id="p" bind:value={pickup}>{#each PICK as p}<option>{p}</option>{/each}</select></div>
    <div class="field"><b>Contains (tap all that apply)</b>
      <div class="chips">{#each ALLERGENS as a}<button class="chip" aria-pressed={allg.includes(a)} onclick={() => tog(a)}>{a}</button>{/each}</div></div>
    <div class="field"><b>4. Safety check</b>
      {#each CHK as c, i}<label class="chk"><input type="checkbox" bind:checked={checks[i]}>{c}</label>{/each}</div>
    <button class="btn" disabled={missing.length > 0} onclick={submit}>Post food</button>
    {#if missing.length}<p class="why">Still needed: {missing.join(' and ')}.</p>{/if}
  </div>
</main>

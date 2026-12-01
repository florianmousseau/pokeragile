<script lang="ts">
  import { PUBLIC_API_URL } from '$app/env/public';
  import type { Extras } from '#lib/i18n.ts';
  import { cheminQr, estUneGrille } from '#lib/qr.ts';

  let { roomId, X }: { roomId: string; X: Extras } = $props();

  let open = $state(false);
  let rows = $state<string[] | null>(null);
  let rowsRoom = $state('');
  let failed = $state(false);
  // A component kept across two rooms must never show the first room's code.
  const shown = $derived(rowsRoom === roomId ? rows : null);

  // The server encodes, the page draws: no image from another origin.
  async function toggle() {
    open = !open;
    if (!open || shown) return;
    failed = false;
    const asked = roomId;
    try {
      const url = `${window.location.origin}/${asked}`;
      const res = await fetch(`${PUBLIC_API_URL}/qr?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error(String(res.status));
      const grid: unknown = (await res.json())?.rows;
      if (!estUneGrille(grid)) throw new Error('not a grid');
      if (asked !== roomId) return; // a late answer for the room left behind
      rows = grid;
      rowsRoom = asked;
    } catch {
      if (asked === roomId) failed = true;
    }
  }
</script>

<button class="btn btn-secondary btn-sm" onclick={toggle} aria-expanded={open} data-testid="qr-btn">{open ? X.qr.hide : X.qr.show}</button>
{#if open}
  <div class="qr-box" data-testid="qr">
    {#if shown}
      <svg viewBox="-4 -4 {shown.length + 8} {shown.length + 8}" width="200" height="200" role="img" aria-label={X.qr.alt}>
        <rect x="-4" y="-4" width={shown.length + 8} height={shown.length + 8} fill="#fff" />
        <path d={cheminQr(shown)} fill="#000" shape-rendering="crispEdges" />
      </svg>
    {:else if failed}
      <p role="alert">{X.qr.failed}</p>
    {/if}
  </div>
{/if}

<style>
  .btn-sm { padding: 0.25rem 0.75rem; font-size: 0.8rem; min-height: 0; }
  .qr-box { flex-basis: 100%; display: flex; justify-content: flex-end; }
  .qr-box svg { display: block; max-width: 100%; height: auto; }
  .qr-box p { font-size: 0.8125rem; color: var(--color-danger); }
</style>

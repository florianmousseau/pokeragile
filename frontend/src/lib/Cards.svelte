<script lang="ts">
  import type { Translation } from '#lib/i18n.ts';
  import type { Reference } from '#lib/useRoom.svelte.ts';

  let { cards, references = [], vote, revealed, T, onVote }: {
    cards: string[]; references?: Reference[]; vote: string; revealed: boolean; T: Translation; onVote: (card: string) => void;
  } = $props();

  /** The story the team delivered like this card, once ten stories are measured. */
  const titleOf = (card: string) => references.find((reference) => reference.card === card)?.title;
</script>

<ul class="cards-list" role="list" aria-label={T.cards.title} data-testid="cards-list">
  <!-- Keyed by position, never by label: rooms created before the
       home page deduplicated still carry repeated cards, and a
       duplicate key throws each_key_duplicate, which leaves every
       arriving player stuck on "Connecting...". -->
  {#each cards as card, i (i)}
    {@const title = titleOf(card)}
    <li>
      <button
        class="poker-card"
        class:selected={vote === card}
        onclick={() => onVote(card)}
        aria-pressed={vote === card}
        aria-label={T.cards.voteLabel(card)}
        aria-describedby={title ? `ref-${i}` : undefined}
        disabled={revealed}
      >
        {card}
      </button>
      {#if title}<p class="reference" id="ref-{i}" {title}>{title}</p>{/if}
    </li>
  {/each}
</ul>

<style>
  .cards-list { display: flex; flex-wrap: wrap; gap: 0.5rem; list-style: none; }
  li { display: flex; flex-direction: column; align-items: center; max-width: 100%; }
  /* A card label is whatever the host typed. A fixed box let a long one spill
     past the card and the screen edge; the card now grows to hold it and
     breaks it at any character once it reaches the width of the row. */
  .poker-card {
    min-width: 3.5rem; max-width: 100%; min-height: 5rem;
    padding: 4px 8px; overflow-wrap: anywhere; text-align: center;
    font-size: 1.25rem; font-weight: 700; font-family: inherit;
    background: var(--color-card-face); border: 2px solid var(--color-border);
    color: var(--color-text);
    border-radius: var(--radius); cursor: pointer;
    transition: border-color 0.15s, background 0.15s, transform 0.1s;
    display: flex; align-items: center; justify-content: center;
    box-shadow: var(--shadow);
  }
  .poker-card:hover:not(:disabled) { border-color: var(--color-primary); transform: translateY(-3px); }
  .poker-card.selected { background: var(--color-card-selected); border-color: var(--color-card-border-selected); color: var(--color-primary); transform: translateY(-5px); box-shadow: var(--shadow-md); }
  .poker-card:disabled { opacity: 0.65; cursor: default; transform: none; }
  .poker-card.selected:disabled { opacity: 1; }
  /* The team's own story under its card: two lines, the whole title on hover. */
  .reference {
    width: 6.5rem; margin: 0.35rem 0 0; font-size: 0.75rem; line-height: 1.25; text-align: center;
    color: var(--color-text-muted); overflow-wrap: anywhere;
    display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
</style>

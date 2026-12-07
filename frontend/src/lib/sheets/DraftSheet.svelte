<script lang="ts">
	import { onMount } from 'svelte';
	import { app } from '$lib/state.svelte';
	import type { DraftMessage } from '$lib/types';
	import Icon from '$lib/components/Icon.svelte';
	import Sheet from '$lib/components/Sheet.svelte';

	let { draft, tripName }: { draft: DraftMessage; tripName: string } = $props();

	let copied = $state(false);
	let canShare = $state(false);
	onMount(() => (canShare = typeof navigator !== 'undefined' && 'share' in navigator));

	let fullText = $derived((draft.subject ? `Subject: ${draft.subject}\n\n` : '') + draft.body);
	let mailto = $derived(
		`mailto:?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
	);

	async function copy() {
		try {
			await navigator.clipboard.writeText(fullText);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}

	async function share() {
		try {
			await navigator.share({ title: draft.subject || 'Message', text: fullText });
		} catch {
			/* the user closed the share sheet */
		}
	}
</script>

<Sheet title="Draft message" onclose={() => (app.sheet = null)}>
	<p class="muted small">{tripName}</p>
	<dl>
		<div><dt>To</dt><dd>{draft.recipient}</dd></div>
		<div><dt>Via</dt><dd>{draft.channel}</dd></div>
		{#if draft.subject}<div><dt>Subject</dt><dd>{draft.subject}</dd></div>{/if}
	</dl>
	<pre>{draft.body}</pre>
	{#if draft.translation}
		<details>
			<summary>Translation for you</summary>
			<pre>{draft.translation}</pre>
		</details>
	{/if}
	<p class="note">Check the details and fill in anything in [brackets] before sending.</p>

	{#snippet footer()}
		<div class="left">
			{#if canShare}
				<button class="icon-btn bordered" aria-label="Share" onclick={share}><Icon name="share" size={18} /></button>
			{/if}
			{#if draft.channel === 'email'}
				<a class="icon-btn bordered" aria-label="Open in Mail" href={mailto}><Icon name="mail" size={18} /></a>
			{/if}
		</div>
		<button class="btn-primary" onclick={copy}>
			<Icon name={copied ? 'check' : 'copy'} size={18} />
			{copied ? 'Copied' : 'Copy message'}
		</button>
	{/snippet}
</Sheet>

<style>
	dl {
		margin: 8px 0 16px;
		display: grid;
		gap: 6px;
	}
	dl div {
		display: grid;
		grid-template-columns: 70px 1fr;
		gap: 8px;
	}
	dt {
		color: var(--mute);
	}
	dd {
		margin: 0;
		font-weight: 600;
	}
	pre {
		white-space: pre-wrap;
		margin: 0;
		padding: 16px;
		border-radius: 12px;
		background: var(--soft);
		font: 15px/1.55 var(--font);
	}
	details {
		margin-top: 12px;
	}
	summary {
		font-weight: 600;
		cursor: pointer;
		margin-bottom: 8px;
	}
	.note {
		margin-top: 12px;
		font-size: 13px;
		color: var(--mute);
	}
	.left {
		display: flex;
		gap: 8px;
	}
	.bordered {
		border: 1px solid var(--line);
	}
</style>

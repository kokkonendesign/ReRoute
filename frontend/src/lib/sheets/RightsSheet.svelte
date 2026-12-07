<script lang="ts">
	import { app } from '$lib/state.svelte';
	import type { PassengerRight } from '$lib/types';
	import Icon from '$lib/components/Icon.svelte';
	import Sheet from '$lib/components/Sheet.svelte';

	let { rights }: { rights: PassengerRight[] } = $props();

	const safe = (u: string) => (u?.startsWith('https://') ? u : '');
	function host(u: string) {
		try {
			return new URL(u).hostname.replace(/^www\./, '');
		} catch {
			return u;
		}
	}
</script>

<Sheet title="What you're entitled to" onclose={() => (app.sheet = null)}>
	<div class="list">
		{#each rights as r, i (i)}
			<article>
				<span class="ic"><Icon name="shield" size={22} /></span>
				<div class="txt">
					<h3>{r.title}</h3>
					{#if r.amount}<span class="amount">{r.amount}</span>{/if}
					<p>{r.detail}</p>
					{#if safe(r.reference_url)}
						<a href={safe(r.reference_url)} target="_blank" rel="noopener noreferrer">
							Read the rule on {host(r.reference_url)} <Icon name="link" size={14} />
						</a>
					{/if}
				</div>
			</article>
		{/each}
	</div>
	<p class="note">Based on public passenger-rights rules. The carrier decides each claim; this is not legal advice.</p>
</Sheet>

<style>
	.list {
		display: grid;
	}
	article {
		display: grid;
		grid-template-columns: 40px 1fr;
		gap: 14px;
		padding: 16px 0;
		border-bottom: 1px solid var(--line);
	}
	article:first-child {
		padding-top: 0;
	}
	.ic {
		color: var(--ink);
		padding-top: 2px;
	}
	.txt {
		display: grid;
		gap: 6px;
		justify-items: start;
	}
	h3 {
		font-size: 17px;
		font-weight: 600;
	}
	.amount {
		padding: 3px 10px;
		border-radius: 999px;
		background: var(--alert-bg);
		color: var(--alert);
		font-weight: 700;
		font-size: 14px;
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		font-weight: 600;
		text-decoration: underline;
	}
	.note {
		margin-top: 16px;
		font-size: 13px;
		color: var(--mute);
	}
</style>

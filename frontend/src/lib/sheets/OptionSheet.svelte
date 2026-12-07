<script lang="ts">
	import { app, activeTrip } from '$lib/state.svelte';
	import { ask } from '$lib/chat';
	import type { RescueOption } from '$lib/types';
	import Sheet from '$lib/components/Sheet.svelte';

	let { option, why }: { option: RescueOption; why: string } = $props();

	const close = () => (app.sheet = null);

	function choose() {
		const trip = activeTrip();
		close();
		if (!trip) return;
		app.tab = 'chat';
		ask(trip.id, `I'll go with "${option.title}". What exactly should I do right now?`);
	}

	let facts = $derived(
		[
			['Leave', option.depart],
			['Arrives', option.arrive],
			['Takes', option.duration],
			['Extra cost', option.cost]
		].filter(([, v]) => v)
	);
</script>

<Sheet title="Option details" onclose={close}>
	{#if option.is_recommended}<span class="badge">Recommended</span>{/if}
	<h3>{option.title}</h3>

	{#if facts.length}
		<dl class="facts">
			{#each facts as [label, value] (label)}
				<div><dt>{label}</dt><dd>{value}</dd></div>
			{/each}
		</dl>
	{/if}

	{#if option.steps.length}
		<h4>What to do</h4>
		<ol class="steps">
			{#each option.steps as step, i (i)}
				<li><span class="n">{i + 1}</span><span>{step}</span></li>
			{/each}
		</ol>
	{/if}

	{#if option.reason}<p class="reason">{option.reason}</p>{/if}
	{#if why}
		<div class="why"><b>Why this one</b><p>{why}</p></div>
	{/if}

	{#snippet footer()}
		<button class="btn-outline" onclick={close}>Back</button>
		<button class="btn-primary" disabled={app.pending} onclick={choose}>Go with this</button>
	{/snippet}
</Sheet>

<style>
	.badge {
		display: inline-block;
		margin-bottom: 8px;
		padding: 3px 8px;
		border-radius: 6px;
		background: var(--brand);
		color: #fff;
		font-size: 12px;
		font-weight: 600;
	}
	h3 {
		font-size: 24px;
		font-weight: 700;
	}
	.facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		margin: 18px 0;
		border: 1px solid var(--line);
		border-radius: 12px;
		overflow: hidden;
		background: var(--line);
	}
	.facts div {
		padding: 10px 12px;
		background: var(--bg);
	}
	dt {
		font-size: 12px;
		font-weight: 600;
		text-transform: uppercase;
		color: var(--mute);
	}
	dd {
		margin: 0;
		font-weight: 600;
	}
	h4 {
		font-size: 18px;
		font-weight: 600;
		margin-bottom: 10px;
	}
	.steps {
		list-style: none;
		margin: 0 0 16px;
		padding: 0;
		display: grid;
		gap: 12px;
	}
	.steps li {
		display: grid;
		grid-template-columns: 28px 1fr;
		gap: 10px;
	}
	.n {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--soft);
		font-weight: 700;
		font-size: 14px;
	}
	.reason {
		color: var(--mute);
	}
	.why {
		margin-top: 14px;
		padding: 14px;
		border-radius: 12px;
		background: var(--soft);
		display: grid;
		gap: 4px;
	}
</style>

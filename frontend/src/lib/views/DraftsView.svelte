<script lang="ts">
	import { app, getTrip } from '$lib/state.svelte';
	import { clockTime } from '$lib/trips';
	import type { DraftMessage } from '$lib/types';
	import Icon from '$lib/components/Icon.svelte';

	interface Row {
		id: string;
		at: number;
		tripName: string;
		draft: DraftMessage;
	}

	// Every message the assistant has drafted, newest first, across all trips.
	let drafts = $derived.by(() => {
		const rows: Row[] = [];
		for (const [tripId, list] of Object.entries(app.chats)) {
			const trip = getTrip(tripId);
			if (!trip) continue;
			for (const m of list) {
				if (m.kind === 'plan' && m.plan) rows.push({ id: m.id, at: m.at, tripName: trip.name, draft: m.plan.draft_message });
			}
		}
		return rows.sort((a, b) => b.at - a.at);
	});

	const initial = (name: string) => (name.trim()[0] ?? '?').toUpperCase();
</script>

<div class="screen">
	<h1 class="screen-title">Drafts</h1>
	<p class="muted intro">Messages Trip Rescue wrote for you: late arrivals, claims, complaints. Review, then copy or share.</p>

	{#each drafts as row (row.id)}
		<button class="row" onclick={() => (app.sheet = { kind: 'draft', draft: row.draft, tripName: row.tripName })}>
			<span class="avatar-l">{initial(row.draft.recipient)}</span>
			<span class="txt">
				<span class="line1"><b>{row.draft.recipient}</b><span class="muted small">{clockTime(row.at)}</span></span>
				<span class="subject">{row.draft.subject || row.draft.body.split('\n')[0]}</span>
				<span class="muted small">{row.tripName} · {row.draft.channel}</span>
			</span>
		</button>
	{:else}
		<div class="empty">
			<span class="big-ic"><Icon name="mail" size={28} /></span>
			<h2>No drafts yet</h2>
			<p class="muted">When something goes wrong, ask the assistant. It drafts the message for the hotel or the carrier for you.</p>
			<button class="btn-primary" onclick={() => (app.tab = 'chat')}><Icon name="sparkle" size={18} /> Open the assistant</button>
		</div>
	{/each}
</div>

<style>
	.screen {
		height: 100%;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: calc(24px + var(--safe-top)) 20px 24px;
	}
	.intro {
		margin: 6px 0 18px;
	}
	.row {
		display: grid;
		grid-template-columns: 48px minmax(0, 1fr);
		gap: 14px;
		align-items: center;
		width: 100%;
		text-align: left;
		padding: 14px 0;
		border-bottom: 1px solid var(--line);
	}
	.avatar-l {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--soft);
		font-weight: 700;
		font-size: 18px;
	}
	.txt {
		display: grid;
		gap: 1px;
	}
	.line1 {
		display: flex;
		justify-content: space-between;
		gap: 10px;
	}
	.line1 b,
	.subject {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.line1 b {
		font-weight: 600;
	}
	.empty {
		display: grid;
		gap: 10px;
		justify-items: start;
		padding-top: 24px;
	}
	.big-ic {
		width: 56px;
		height: 56px;
		border-radius: 16px;
		display: grid;
		place-items: center;
		background: var(--soft);
	}
	.empty h2 {
		font-size: 22px;
	}
</style>

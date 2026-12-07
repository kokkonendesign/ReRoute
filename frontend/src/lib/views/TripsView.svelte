<script lang="ts">
	import { app, openTrip } from '$lib/state.svelte';
	import { tripDates } from '$lib/trips';
	import Icon from '$lib/components/Icon.svelte';
	import TripCover from '$lib/components/TripCover.svelte';

	const kinds = (kindsList: string[]) => [...new Set(kindsList)];
</script>

<div class="screen">
	<header class="top">
		<h1 class="brand"><img src="/logo.png" alt="ReRoute, your trip recovery assistant" width="624" height="156" /></h1>
		<div class="actions">
			<button class="icon-btn" aria-label="Settings" onclick={() => (app.sheet = { kind: 'settings' })}>
				<Icon name="settings" size={20} />
			</button>
			<button class="icon-btn add" aria-label="New trip" onclick={() => (app.sheet = { kind: 'bookings-input', mode: 'new' })}>
				<Icon name="plus" size={20} />
			</button>
		</div>
	</header>

	{#if app.loadError}
		<p class="error">{app.loadError}</p>
	{/if}

	<h2 class="section">Upcoming</h2>
	<div class="list">
		{#each app.trips as trip (trip.id)}
			{@const hit = Object.keys(trip.impacts).length}
			<button class="card" onclick={() => openTrip(trip.id)}>
				<div class="cover">
					<TripCover name={trip.name} />
					{#if hit}
						<span class="flag"><Icon name="alert" size={14} /> {hit} affected</span>
					{/if}
				</div>
				<div class="meta">
					<div>
						<h3>{trip.name}</h3>
						<p class="muted small">
							{tripDates(trip.bookings) || 'Dates to check'} · {trip.bookings.length} booking{trip.bookings.length === 1 ? '' : 's'}
						</p>
					</div>
					<span class="kinds">
						{#each kinds(trip.bookings.map((b) => b.kind)) as k (k)}<Icon name={k} size={18} stroke={1.8} />{/each}
					</span>
				</div>
			</button>
		{:else}
			{#if app.ready}
				<div class="empty">
					<h3>No trips yet</h3>
					<p class="muted">Paste your booking confirmations and ReRoute groups them into a trip.</p>
				</div>
			{:else}
				<div class="skeleton"></div>
			{/if}
		{/each}

		<button class="new" onclick={() => (app.sheet = { kind: 'bookings-input', mode: 'new' })}>
			<Icon name="plus" size={20} /> Add a trip from your confirmations
		</button>
	</div>
</div>

<style>
	.screen {
		height: 100%;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: calc(16px + var(--safe-top)) 20px 24px;
	}
	.brand {
		margin: 0;
		line-height: 0;
	}
	.brand img {
		display: block;
		height: 44px;
		width: auto;
	}
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 8px 0 18px;
	}
	.actions {
		display: flex;
		gap: 6px;
	}
	.actions .icon-btn {
		border: 1px solid var(--line);
	}
	.section {
		font-size: 20px;
		font-weight: 600;
		margin-bottom: 14px;
	}
	.list {
		display: grid;
		gap: 22px;
	}
	.card {
		display: grid;
		gap: 10px;
		text-align: left;
	}
	.cover {
		position: relative;
		aspect-ratio: 16 / 10;
		border-radius: var(--radius);
		overflow: hidden;
	}
	.flag {
		position: absolute;
		top: 12px;
		left: 12px;
		display: inline-flex;
		align-items: center;
		gap: 4px;
		padding: 5px 10px;
		border-radius: 999px;
		background: var(--bg);
		color: var(--alert);
		font-size: 13px;
		font-weight: 600;
		box-shadow: var(--shadow);
	}
	.meta {
		display: flex;
		justify-content: space-between;
		align-items: start;
		gap: 12px;
	}
	h3 {
		font-size: 17px;
		font-weight: 600;
	}
	.kinds {
		display: flex;
		gap: 6px;
		color: var(--mute);
		padding-top: 2px;
	}
	.new {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 64px;
		border: 1px dashed var(--line-strong);
		border-radius: var(--radius);
		font-weight: 600;
	}
	.empty {
		padding: 28px 4px;
		display: grid;
		gap: 6px;
	}
	.skeleton {
		aspect-ratio: 16 / 10;
		border-radius: var(--radius);
		background: var(--soft);
	}
	.error {
		margin-bottom: 16px;
		padding: 12px 14px;
		border-radius: 10px;
		background: var(--alert-bg);
		color: var(--alert);
		font-weight: 600;
	}
</style>

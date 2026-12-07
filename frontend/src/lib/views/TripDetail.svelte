<script lang="ts">
	import { fly } from 'svelte/transition';
	import { app, deleteTrip, getTrip, openChat } from '$lib/state.svelte';
	import { bookingTimes, itinerary, tripDates } from '$lib/trips';
	import Icon from '$lib/components/Icon.svelte';
	import TripCover from '$lib/components/TripCover.svelte';

	let { tripId }: { tripId: string } = $props();
	let trip = $derived(getTrip(tripId));
	let days = $derived(trip ? itinerary(trip.bookings) : []);
	let hits = $derived(trip ? Object.keys(trip.impacts).length : 0);

	// First tap asks, second tap deletes.
	let confirmDelete = $state(false);
	function remove() {
		if (!confirmDelete) {
			confirmDelete = true;
			return;
		}
		deleteTrip(tripId);
	}
</script>

{#if trip}
	<div class="screen" in:fly={{ x: 60, duration: 220 }}>
		<div class="cover">
			<TripCover name={trip.name} />
			<button class="icon-btn float left" aria-label="Back to trips" onclick={() => (app.openTripId = '')}>
				<Icon name="back" size={20} />
			</button>
			<button class="icon-btn float right" aria-label="Ask the assistant" onclick={() => openChat(tripId)}>
				<Icon name="sparkle" size={18} />
			</button>
		</div>

		<div class="content">
			<h1>{trip.name}</h1>
			<p class="muted">{tripDates(trip.bookings) || 'Dates to check'} · {trip.bookings.length} bookings</p>

			{#if hits}
				<button class="alert" onclick={() => openChat(tripId)}>
					<Icon name="alert" size={20} />
					<span><b>{hits} booking{hits === 1 ? '' : 's'} affected.</b> See the plan in the assistant.</span>
					<Icon name="right" size={18} />
				</button>
			{/if}

			<button class="btn-primary wide" onclick={() => openChat(tripId)}>
				<Icon name="sparkle" size={18} /> Something went wrong? Get help
			</button>

			<h2>Itinerary</h2>
			{#each days as day, i (i)}
				<section class="day">
					<h3>{day.label}</h3>
					{#each day.items as b (b.id)}
						{@const impact = trip.impacts[b.id] ?? ''}
						<button class="item" class:hit={!!impact} onclick={() => (app.sheet = { kind: 'booking', booking: b, impact })}>
							<span class="ic"><Icon name={b.kind} size={20} /></span>
							<span class="txt">
								<b>{b.title}</b>
								<span class="muted small">{bookingTimes(b.when)}</span>
								{#if impact}<span class="impact small">{impact}</span>{/if}
							</span>
							<span class="ref small muted">{b.ref}</span>
						</button>
					{/each}
				</section>
			{/each}

			<button class="btn-outline wide" onclick={() => (app.sheet = { kind: 'bookings-input', mode: 'add', tripId })}>
				<Icon name="plus" size={18} /> Add bookings to this trip
			</button>

			<button class="delete" class:armed={confirmDelete} onclick={remove} onblur={() => (confirmDelete = false)}>
				<Icon name="trash" size={18} />
				{confirmDelete ? 'Tap again to delete this trip and its chat' : 'Delete trip'}
			</button>
		</div>
	</div>
{/if}

<style>
	.screen {
		height: 100%;
		overflow-y: auto;
		overscroll-behavior: contain;
	}
	.cover {
		position: relative;
		height: 230px;
	}
	.float {
		position: absolute;
		top: calc(14px + var(--safe-top));
		background: var(--bg);
		box-shadow: var(--shadow);
	}
	.left {
		left: 16px;
	}
	.right {
		right: 16px;
		color: var(--brand-ink);
	}
	.content {
		position: relative;
		margin-top: -18px;
		padding: 24px 20px 28px;
		background: var(--bg);
		border-radius: 20px 20px 0 0;
		display: grid;
		gap: 14px;
	}
	h1 {
		font-size: 26px;
		font-weight: 700;
		letter-spacing: -0.01em;
	}
	.content > .muted {
		margin-top: -8px;
	}
	.wide {
		width: 100%;
	}
	.alert {
		display: grid;
		grid-template-columns: auto 1fr auto;
		gap: 10px;
		align-items: center;
		text-align: left;
		padding: 12px 14px;
		border-radius: 12px;
		background: var(--alert-bg);
		color: var(--alert);
		font-size: 15px;
	}
	h2 {
		font-size: 20px;
		font-weight: 600;
		margin-top: 10px;
	}
	.day {
		display: grid;
		gap: 2px;
	}
	h3 {
		font-size: 14px;
		font-weight: 600;
		color: var(--mute);
		text-transform: none;
		margin: 6px 0 4px;
	}
	.item {
		display: grid;
		grid-template-columns: 44px 1fr auto;
		gap: 12px;
		align-items: center;
		text-align: left;
		padding: 12px 0;
		border-bottom: 1px solid var(--line);
	}
	.ic {
		width: 44px;
		height: 44px;
		border-radius: 12px;
		display: grid;
		place-items: center;
		background: var(--soft);
	}
	.hit .ic {
		background: var(--alert-bg);
		color: var(--alert);
	}
	.txt {
		display: grid;
	}
	.txt b {
		font-weight: 600;
	}
	.impact {
		color: var(--alert);
		font-weight: 600;
	}
	.ref {
		white-space: nowrap;
	}
	.delete {
		justify-self: center;
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		padding: 0 14px;
		border-radius: 999px;
		font-weight: 600;
		color: var(--alert);
	}
	.delete.armed {
		background: var(--alert-bg);
	}
</style>

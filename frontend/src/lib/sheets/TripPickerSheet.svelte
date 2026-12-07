<script lang="ts">
	import { activeTrip, app } from '$lib/state.svelte';
	import { tripDates } from '$lib/trips';
	import Icon from '$lib/components/Icon.svelte';
	import Sheet from '$lib/components/Sheet.svelte';
	import TripCover from '$lib/components/TripCover.svelte';

	let currentId = $derived(activeTrip()?.id ?? '');

	function pick(id: string) {
		app.activeTripId = id;
		app.sheet = null;
	}
</script>

<Sheet title="Which trip?" onclose={() => (app.sheet = null)}>
	<div class="list">
		{#each app.trips as trip (trip.id)}
			<button class="row" onclick={() => pick(trip.id)} aria-pressed={trip.id === currentId}>
				<span class="thumb"><TripCover name={trip.name} /></span>
				<span class="txt">
					<b>{trip.name}</b>
					<span class="muted small">{tripDates(trip.bookings) || 'Dates to check'} · {trip.bookings.length} bookings</span>
				</span>
				{#if trip.id === currentId}<Icon name="check" size={20} />{/if}
			</button>
		{/each}
	</div>

	{#snippet footer()}
		<span></span>
		<button class="btn-outline" onclick={() => (app.sheet = { kind: 'bookings-input', mode: 'new' })}>
			<Icon name="plus" size={18} /> New trip
		</button>
	{/snippet}
</Sheet>

<style>
	.list {
		display: grid;
	}
	.row {
		display: grid;
		grid-template-columns: 56px minmax(0, 1fr) auto;
		gap: 14px;
		align-items: center;
		padding: 12px 0;
		border-bottom: 1px solid var(--line);
		text-align: left;
	}
	.thumb {
		width: 56px;
		height: 56px;
		border-radius: 12px;
		overflow: hidden;
	}
	.txt {
		display: grid;
	}
	.txt b {
		font-weight: 600;
	}
</style>

<script lang="ts">
	// App shell: one phone-sized screen with a bottom tab bar.
	import { onMount } from 'svelte';
	import { api } from '$lib/api';
	import { SAMPLE_BOOKINGS, SAMPLE_TEXT } from '$lib/sample';
	import { app, createTrip, loadSaved, localNow, persist } from '$lib/state.svelte';
	import TabBar from '$lib/components/TabBar.svelte';
	import SheetHost from '$lib/sheets/SheetHost.svelte';
	import TripsView from '$lib/views/TripsView.svelte';
	import TripDetail from '$lib/views/TripDetail.svelte';
	import ChatView from '$lib/views/ChatView.svelte';
	import DraftsView from '$lib/views/DraftsView.svelte';

	onMount(async () => {
		const restored = loadSaved();
		app.context.now = localNow();
		if (!restored) {
			const trip = createTrip(SAMPLE_BOOKINGS, SAMPLE_TEXT);
			app.activeTripId = trip.id;
		}
		app.ready = true;
		try {
			const health = await api.health();
			app.provider = 'gemini';
			app.model = health.model;
		} catch (e) {
			app.loadError = e instanceof Error ? e.message : String(e);
		}
	});

	// Save trips and chats whenever they change.
	$effect(() => {
		if (!app.ready) return;
		JSON.stringify([app.trips, app.chats, app.activeTripId, app.language]);
		persist();
	});
</script>

<div class="app">
	<main>
		{#if app.tab === 'trips'}
			{#if app.openTripId}
				{#key app.openTripId}
					<TripDetail tripId={app.openTripId} />
				{/key}
			{:else}
				<TripsView />
			{/if}
		{:else if app.tab === 'chat'}
			<ChatView />
		{:else}
			<DraftsView />
		{/if}
	</main>
	<TabBar />
	<SheetHost />
</div>

<style>
	.app {
		position: relative;
		display: grid;
		grid-template-rows: minmax(0, 1fr) auto;
		width: 100%;
		max-width: 440px;
		height: 100dvh;
		margin: 0 auto;
		background: var(--bg);
		overflow: hidden;
	}
	main {
		min-height: 0;
		overflow: hidden;
	}
	/* On a laptop, show the app in a phone-sized frame. */
	@media (min-width: 600px) {
		.app {
			height: min(calc(100dvh - 40px), 920px);
			margin: 20px auto;
			border-radius: 34px;
			border: 1px solid var(--line);
			box-shadow: 0 30px 80px rgba(11, 37, 69, 0.2);
		}
	}
</style>

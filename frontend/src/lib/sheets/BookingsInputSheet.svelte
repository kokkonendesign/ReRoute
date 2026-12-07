<script lang="ts">
	// Paste confirmations → they become one trip (mode "new") or are added to an
	// existing trip (mode "add"). The text is read in the browser for display; the
	// back end gets the raw text when the first question is sent.
	import { parseBookings } from '$lib/parse';
	import { addBookings, app, createTrip, getTrip, openTrip } from '$lib/state.svelte';
	import Sheet from '$lib/components/Sheet.svelte';

	let { mode, tripId = '' }: { mode: 'new' | 'add'; tripId?: string } = $props();

	let name = $state('');
	let text = $state('');
	let busy = $state(false);
	let error = $state('');

	let title = $derived(mode === 'new' ? 'New trip' : `Add to ${getTrip(tripId)?.name ?? 'trip'}`);

	async function submit() {
		if (!text.trim()) {
			error = 'Paste at least one confirmation.';
			return;
		}
		busy = true;
		error = '';
		try {
			const res = { bookings: parseBookings(text) };
			if (mode === 'new') {
				const trip = createTrip(res.bookings, text, name);
				app.sheet = null;
				openTrip(trip.id);
			} else {
				addBookings(tripId, res.bookings, text);
				app.sheet = null;
			}
		} catch (e) {
			error = e instanceof Error ? e.message : String(e);
		} finally {
			busy = false;
		}
	}
</script>

<Sheet {title} onclose={() => (app.sheet = null)}>
	<div class="form">
		{#if mode === 'new'}
			<label>
				<span>Trip name <span class="muted">(optional)</span></span>
				<input bind:value={name} placeholder="e.g. Tampere work trip" />
			</label>
		{/if}
		<label>
			<span>Booking confirmations</span>
			<textarea
				bind:value={text}
				rows="9"
				placeholder={'Paste the text of your train, hotel and flight confirmations.\n\nTimes, dates and booking references are enough.'}
			></textarea>
		</label>
		<p class="muted small">
			Everything you paste here becomes {mode === 'new' ? 'one trip' : 'part of this trip'}. The assistant reads the bookings
			and keeps them together.
		</p>
		{#if error}<p class="error">{error}</p>{/if}
	</div>

	{#snippet footer()}
		<button class="btn-outline" onclick={() => (app.sheet = null)}>Cancel</button>
		<button class="btn-primary" disabled={busy} onclick={submit}>{busy ? 'Reading…' : 'Read bookings'}</button>
	{/snippet}
</Sheet>

<style>
	.form {
		display: grid;
		gap: 16px;
	}
	label {
		display: grid;
		gap: 6px;
		font-weight: 600;
	}
	label .muted {
		font-weight: 400;
	}
	textarea {
		font: 14px/1.5 ui-monospace, Menlo, monospace;
	}
	.error {
		padding: 10px 12px;
		border-radius: 10px;
		background: var(--alert-bg);
		color: var(--alert);
		font-weight: 600;
	}
</style>

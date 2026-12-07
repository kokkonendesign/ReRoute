<script lang="ts">
	// Shows whichever bottom sheet app.sheet asks for (one at a time).
	import { app } from '$lib/state.svelte';
	import BookingSheet from './BookingSheet.svelte';
	import BookingsInputSheet from './BookingsInputSheet.svelte';
	import ContextSheet from './ContextSheet.svelte';
	import DraftSheet from './DraftSheet.svelte';
	import OptionSheet from './OptionSheet.svelte';
	import RightsSheet from './RightsSheet.svelte';
	import SettingsSheet from './SettingsSheet.svelte';
	import TripPickerSheet from './TripPickerSheet.svelte';

	let s = $derived(app.sheet);
</script>

{#if s?.kind === 'option'}
	<OptionSheet option={s.option} why={s.why} />
{:else if s?.kind === 'rights'}
	<RightsSheet rights={s.rights} />
{:else if s?.kind === 'draft'}
	<DraftSheet draft={s.draft} tripName={s.tripName} />
{:else if s?.kind === 'booking'}
	<BookingSheet booking={s.booking} impact={s.impact} />
{:else if s?.kind === 'bookings-input'}
	<BookingsInputSheet mode={s.mode} tripId={s.tripId} />
{:else if s?.kind === 'context'}
	<ContextSheet />
{:else if s?.kind === 'settings'}
	<SettingsSheet />
{:else if s?.kind === 'trip-picker'}
	<TripPickerSheet />
{/if}

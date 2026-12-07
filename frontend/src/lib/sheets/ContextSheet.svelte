<script lang="ts">
	// Where the traveller is and what time it is. The scenario chips fill these in;
	// for a real trip, "Use current time" is the usual choice.
	import { app, localNow } from '$lib/state.svelte';
	import Sheet from '$lib/components/Sheet.svelte';
</script>

<Sheet title="Where and when" onclose={() => (app.sheet = null)}>
	<div class="form">
		<label>
			<span>Where you are</span>
			<input bind:value={app.context.location} placeholder="e.g. Helsinki Central Station" />
		</label>
		<label>
			<span>Time</span>
			<input type="datetime-local" bind:value={app.context.now} />
		</label>
		<button class="chip" onclick={() => (app.context.now = localNow())}>Use current time</button>
		<p class="muted small">The assistant uses this to tell which connections you can still catch.</p>
	</div>

	{#snippet footer()}
		<span></span>
		<button class="btn-primary" onclick={() => (app.sheet = null)}>Done</button>
	{/snippet}
</Sheet>

<style>
	.form {
		display: grid;
		gap: 16px;
		justify-items: start;
	}
	label {
		display: grid;
		gap: 6px;
		width: 100%;
		font-weight: 600;
	}
</style>

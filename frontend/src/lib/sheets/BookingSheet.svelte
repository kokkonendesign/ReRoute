<script lang="ts">
	import { app } from '$lib/state.svelte';
	import type { Booking } from '$lib/types';
	import Icon from '$lib/components/Icon.svelte';
	import Sheet from '$lib/components/Sheet.svelte';

	let { booking, impact }: { booking: Booking; impact: string } = $props();
	let copied = $state(false);

	async function copyRef() {
		try {
			await navigator.clipboard.writeText(booking.ref);
			copied = true;
			setTimeout(() => (copied = false), 1500);
		} catch {
			/* clipboard blocked */
		}
	}
</script>

<Sheet title="Booking" onclose={() => (app.sheet = null)}>
	<div class="head">
		<span class="ic"><Icon name={booking.kind} size={26} /></span>
		<div>
			<h3>{booking.title}</h3>
			<p class="muted">{booking.when}</p>
		</div>
	</div>

	{#if impact}
		<div class="alert"><Icon name="alert" size={18} /> <span>{impact}</span></div>
	{/if}

	<dl>
		<div><dt>Details</dt><dd>{booking.details || '—'}</dd></div>
		<div>
			<dt>Reference</dt>
			<dd class="ref">
				<span>{booking.ref || '—'}</span>
				{#if booking.ref}
					<button class="chip" onclick={copyRef}><Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? 'Copied' : 'Copy'}</button>
				{/if}
			</dd>
		</div>
		<div><dt>Type</dt><dd class="cap">{booking.kind}</dd></div>
	</dl>
</Sheet>

<style>
	.head {
		display: grid;
		grid-template-columns: 52px 1fr;
		gap: 14px;
		align-items: center;
	}
	.ic {
		width: 52px;
		height: 52px;
		border-radius: 14px;
		display: grid;
		place-items: center;
		background: var(--soft);
	}
	h3 {
		font-size: 22px;
		font-weight: 700;
	}
	.alert {
		display: flex;
		gap: 8px;
		align-items: start;
		margin-top: 16px;
		padding: 12px 14px;
		border-radius: 12px;
		background: var(--alert-bg);
		color: var(--alert);
		font-weight: 600;
	}
	dl {
		margin: 18px 0 0;
		display: grid;
	}
	dl div {
		padding: 14px 0;
		border-bottom: 1px solid var(--line);
	}
	dt {
		font-size: 14px;
		color: var(--mute);
	}
	dd {
		margin: 2px 0 0;
	}
	.ref {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 10px;
		font-weight: 600;
	}
	.cap {
		text-transform: capitalize;
	}
</style>

<script lang="ts">
	import { tick } from 'svelte';
	import { app, activeTrip, messagesFor } from '$lib/state.svelte';
	import { ask, retry } from '$lib/chat';
	import { clockTime, contextTime, tripDates } from '$lib/trips';
	import type { Scenario } from '$lib/types';
	import Icon from '$lib/components/Icon.svelte';
	import TripCover from '$lib/components/TripCover.svelte';
	import PlanMessage from '$lib/components/PlanMessage.svelte';
	import Composer from '$lib/components/Composer.svelte';

	const FOLLOW_UPS = ['Is there a cheaper option?', 'What if this fails too?', 'Write the message in Finnish'];

	let trip = $derived(activeTrip());
	let msgs = $derived(trip ? messagesFor(trip.id) : []);
	let lastIsPlan = $derived(msgs.length > 0 && msgs[msgs.length - 1].kind === 'plan');
	let log = $state<HTMLElement>();

	// Keep the newest message in view.
	$effect(() => {
		void msgs.length;
		void app.pending;
		tick().then(() => log?.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }));
	});

	function runScenario(s: Scenario) {
		if (!trip) return;
		app.context = { now: s.now, location: s.location };
		ask(trip.id, s.problem);
	}

	function followUp(text: string) {
		if (trip) ask(trip.id, text);
	}
</script>

<div class="chat">
	<header class="bar">
		{#if trip}
			<button class="trip" onclick={() => (app.sheet = { kind: 'trip-picker' })} aria-label="Change trip">
				<span class="thumb"><TripCover name={trip.name} /></span>
				<span class="t">
					<b>{trip.name}</b>
					<span class="muted small">{tripDates(trip.bookings) || 'Dates to check'} · {trip.bookings.length} bookings</span>
				</span>
				<Icon name="down" size={18} />
			</button>
		{:else}
			<h1 class="screen-title">Assistant</h1>
		{/if}
		<button class="icon-btn" aria-label="Settings" onclick={() => (app.sheet = { kind: 'settings' })}>
			<Icon name="settings" size={20} />
		</button>
	</header>

	<div class="log" bind:this={log}>
		{#if !trip}
			<div class="empty">
				<h2>No trip to watch yet</h2>
				<p class="muted">Add your bookings in Trips, then come back here when something goes wrong.</p>
				<button class="btn-primary" onclick={() => (app.tab = 'trips')}>Go to Trips</button>
			</div>
		{:else}
			<div class="ai-row">
				<span class="avatar"><Icon name="sparkle" size={16} /></span>
				<div class="hello">
					<p>
						Hi! I'm keeping an eye on <b>{trip.name}</b>: {trip.bookings.length} bookings{tripDates(trip.bookings)
							? `, ${tripDates(trip.bookings)}`
							: ''}.
					</p>
					<p>If something goes wrong, tell me in your own words, in any language. I'll work out your options, your rights and the message to send.</p>
				</div>
			</div>

			{#each msgs as m (m.id)}
				{#if m.role === 'user'}
					<div class="me">
						<p>{m.text}</p>
						<span class="msg-time">{clockTime(m.at)}</span>
					</div>
				{:else if m.kind === 'plan' && m.plan}
					<PlanMessage plan={m.plan} {trip} at={m.at} />
				{:else}
					<div class="ai-row">
						<span class="avatar err"><Icon name="alert" size={16} /></span>
						<div class="error">
							<p>{m.text}</p>
							<button class="chip" disabled={app.pending} onclick={() => trip && retry(trip.id, m.id)}>Try again</button>
						</div>
					</div>
				{/if}
			{/each}

			{#if app.pending}
				<div class="ai-row" aria-live="polite">
					<span class="avatar"><Icon name="sparkle" size={16} /></span>
					<div class="waiting">
						<p class="calm">I'll help you. Take it easy — I'm checking your bookings now.</p>
						<div class="typing" aria-label="Trip Rescue is working out your options"><i></i><i></i><i></i></div>
					</div>
				</div>
			{/if}
		{/if}
	</div>

	{#if trip}
		<div class="dock">
			{#if !app.pending && msgs.length === 0 && app.scenarios.length}
				<div class="scroll-x chips">
					{#each app.scenarios as s (s.id)}
						<button class="chip" onclick={() => runScenario(s)}>{s.label}</button>
					{/each}
				</div>
			{:else if !app.pending && lastIsPlan}
				<div class="scroll-x chips">
					{#each FOLLOW_UPS as f (f)}
						<button class="chip" onclick={() => followUp(f)}>{f}</button>
					{/each}
				</div>
			{/if}

			<button class="context" onclick={() => (app.sheet = { kind: 'context' })}>
				<Icon name="pin" size={14} />
				<span class="loc">{app.context.location || 'Add where you are'}</span>
				<Icon name="clock" size={14} />
				<span>{contextTime(app.context.now)}</span>
				<span class="edit">Edit</span>
			</button>

			<Composer tripId={trip.id} />
		</div>
	{/if}
</div>

<style>
	.chat {
		height: 100%;
		display: grid;
		grid-template-rows: auto minmax(0, 1fr) auto;
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding: calc(10px + var(--safe-top)) 14px 10px 16px;
		border-bottom: 1px solid var(--line);
	}
	.trip {
		display: grid;
		grid-template-columns: 40px minmax(0, 1fr) auto;
		gap: 10px;
		align-items: center;
		text-align: left;
		flex: 1;
	}
	.thumb {
		width: 40px;
		height: 40px;
		border-radius: 10px;
		overflow: hidden;
	}
	.t {
		display: grid;
	}
	.t b {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.log {
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 18px 16px 12px;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.hello {
		display: grid;
		gap: 8px;
		padding-top: 4px;
	}
	.me {
		align-self: flex-end;
		max-width: 82%;
		text-align: right;
	}
	.me p {
		display: inline-block;
		text-align: left;
		padding: 10px 14px;
		border-radius: 18px 18px 4px 18px;
		background: var(--ink);
		color: var(--bg);
	}
	.error {
		display: grid;
		gap: 10px;
		justify-items: start;
		padding: 12px 14px;
		border-radius: 4px 18px 18px 18px;
		background: var(--alert-bg);
		color: var(--alert);
	}
	.waiting {
		display: grid;
		gap: 8px;
		justify-items: start;
	}
	.calm {
		font-size: 15px;
		line-height: 1.4;
	}
	.typing {
		display: flex;
		gap: 5px;
		padding: 14px 16px;
		border-radius: 4px 18px 18px 18px;
		background: var(--soft);
		justify-self: start;
	}
	.typing i {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--mute);
		animation: bounce 1.2s infinite;
	}
	.typing i:nth-child(2) {
		animation-delay: 0.15s;
	}
	.typing i:nth-child(3) {
		animation-delay: 0.3s;
	}
	@keyframes bounce {
		30% {
			transform: translateY(-5px);
			opacity: 0.5;
		}
	}
	.empty {
		margin: auto 0;
		display: grid;
		gap: 10px;
		justify-items: start;
		padding: 0 6px;
	}
	.empty h2 {
		font-size: 22px;
	}
	.dock {
		display: grid;
		gap: 8px;
		padding: 8px 12px 10px;
		border-top: 1px solid var(--line);
		background: var(--bg);
	}
	.chips {
		margin: 0 -12px;
		padding: 2px 12px;
	}
	.chips .chip {
		scroll-snap-align: start;
	}
	.context {
		display: flex;
		align-items: center;
		gap: 5px;
		font-size: 13px;
		color: var(--mute);
		padding: 2px 4px;
		text-align: left;
	}
	.context .loc {
		max-width: 45%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		margin-right: 6px;
	}
	.context .edit {
		margin-left: auto;
		font-weight: 600;
		color: var(--ink);
		text-decoration: underline;
	}
</style>

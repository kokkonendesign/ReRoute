<script lang="ts">
	// One answer from the assistant: headline, affected bookings, option cards,
	// and buttons that open the rights and the draft message in bottom sheets.
	import { app, type TripGroup } from '$lib/state.svelte';
	import { clockTime } from '$lib/trips';
	import { LANGUAGES, canSpeak, speak, speechLang, stopSpeaking } from '$lib/speech';
	import type { RescuePlan } from '$lib/types';
	import Icon from './Icon.svelte';

	let { plan, trip, at }: { plan: RescuePlan; trip: TripGroup; at: number } = $props();

	let speaking = $state(false);
	const speechOk = canSpeak();

	let affected = $derived(
		plan.affected_bookings.map((a) => ({
			impact: a.impact,
			ref: a.ref ?? '',
			booking: trip.bookings.find((b) => b.id === a.booking_id)
		}))
	);

	function listen() {
		if (speaking) {
			stopSpeaking();
			speaking = false;
			return;
		}
		const lang = app.language !== 'auto' ? app.language : plan.language in LANGUAGES ? plan.language : 'auto';
		speaking = true;
		speak(plan.spoken_summary || plan.headline, speechLang(lang), () => (speaking = false));
	}
</script>

<div class="ai-row">
	<span class="avatar"><Icon name="sparkle" size={16} /></span>
	<div class="ai">
		{#if plan.reassurance}
			<p class="calm">{plan.reassurance}</p>
		{/if}
		{#if plan.deadline}
			<span class="deadline" class:calmer={plan.urgency === 'LOW' || plan.urgency === 'MEDIUM'}><Icon name="clock" size={14} /> {plan.deadline}</span>
		{/if}
		<p class="headline">{plan.headline}</p>

		{#if affected.length}
			<div class="affected">
				{#each affected as x, i (i)}
					{#if x.booking}
						{@const booking = x.booking}
						<button class="aff" onclick={() => (app.sheet = { kind: 'booking', booking, impact: x.impact })}>
							<Icon name={booking.kind} size={16} />
							<span><b>{booking.title}</b> · {x.impact}</span>
						</button>
					{:else}
						<div class="aff">
							<Icon name="alert" size={16} />
							<span><b>{x.ref || 'Booking'}</b> · {x.impact}</span>
						</div>
					{/if}
				{/each}
			</div>
		{/if}

		<div class="scroll-x options">
			{#each plan.options as o, i (i)}
				<button
					class="opt"
					class:rec={o.is_recommended}
					onclick={() => (app.sheet = { kind: 'option', option: o, why: o.is_recommended ? plan.recommendation_reason : '' })}
				>
					<span class="badge" class:alt={!o.is_recommended}>{o.is_recommended ? 'Recommended' : `Option ${i + 1}`}</span>
					<h4>{o.title}</h4>
					{#if o.depart || o.arrive}
						<p class="times">{o.depart || '—'} <Icon name="right" size={14} /> {o.arrive || '—'}</p>
					{/if}
					{#if o.duration}<p class="muted small">{o.duration}</p>{/if}
					{#if o.cost}<p class="cost">{o.cost}</p>{/if}
					<span class="more small">Details <Icon name="right" size={14} /></span>
				</button>
			{/each}
		</div>

		{#if plan.recommendation_reason}
			<p class="why small">{plan.recommendation_reason}</p>
		{/if}

		<div class="actions">
			{#if plan.passenger_rights.length}
				<button class="chip" onclick={() => (app.sheet = { kind: 'rights', rights: plan.passenger_rights })}>
					<Icon name="shield" size={16} /> Your rights · {plan.passenger_rights.length}
				</button>
			{/if}
			<button class="chip" onclick={() => (app.sheet = { kind: 'draft', draft: plan.draft_message, tripName: trip.name })}>
				<Icon name="mail" size={16} /> Draft message
			</button>
			{#if speechOk}
				<button class="chip" onclick={listen} aria-pressed={speaking}>
					<Icon name={speaking ? 'stop' : 'speaker'} size={16} />
					{speaking ? 'Stop' : 'Listen'}
				</button>
			{/if}
		</div>
		<span class="msg-time">{clockTime(at)}</span>
	</div>
</div>

<style>
	.ai {
		display: grid;
		gap: 10px;
		padding-top: 4px;
	}
	.deadline {
		justify-self: start;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 5px 10px;
		border-radius: 8px;
		background: var(--alert-bg);
		color: var(--alert);
		font-size: 13px;
		font-weight: 600;
	}
	.deadline.calmer {
		background: var(--soft);
		color: var(--ink);
	}
	.calm {
		font-size: 15px;
		color: var(--mute);
		line-height: 1.4;
	}
	.headline {
		font-size: 17px;
		font-weight: 600;
		line-height: 1.35;
	}
	.affected {
		display: grid;
		gap: 6px;
	}
	.aff {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 8px;
		align-items: start;
		text-align: left;
		padding: 8px 10px;
		border-radius: 10px;
		border: 1px solid var(--line);
		font-size: 14px;
		color: var(--alert);
	}
	.aff b {
		color: var(--ink);
		font-weight: 600;
	}
	.options {
		margin-right: -16px;
		padding: 2px 16px 6px 0;
		gap: 10px;
	}
	.opt {
		flex: 0 0 78%;
		scroll-snap-align: start;
		display: grid;
		gap: 4px;
		align-content: start;
		text-align: left;
		padding: 14px;
		border-radius: var(--radius);
		border: 1px solid var(--line);
		background: var(--bg);
		box-shadow: 0 2px 8px rgba(11, 37, 69, 0.05);
	}
	.opt.rec {
		border: 2px solid var(--ink);
	}
	.badge {
		justify-self: start;
		margin-bottom: 4px;
		padding: 3px 8px;
		border-radius: 6px;
		background: var(--brand);
		color: #fff;
		font-size: 12px;
		font-weight: 600;
	}
	.badge.alt {
		background: var(--soft);
		color: var(--mute);
	}
	h4 {
		font-size: 16px;
		font-weight: 600;
	}
	.times {
		font-family: var(--font-head);
		display: flex;
		align-items: center;
		gap: 4px;
		font-size: 20px;
		font-weight: 700;
		letter-spacing: -0.01em;
	}
	.cost {
		font-weight: 600;
	}
	.more {
		display: inline-flex;
		align-items: center;
		gap: 2px;
		margin-top: 4px;
		font-weight: 600;
		text-decoration: underline;
	}
	.why {
		color: var(--mute);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
</style>

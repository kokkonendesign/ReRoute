<script lang="ts">
	import { app, type Tab } from '$lib/state.svelte';
	import Icon from './Icon.svelte';

	const tabs: { id: Tab; label: string; icon: string }[] = [
		{ id: 'trips', label: 'Trips', icon: 'trips' },
		{ id: 'chat', label: 'Assistant', icon: 'sparkle' },
		{ id: 'drafts', label: 'Drafts', icon: 'drafts' }
	];

	let draftCount = $derived(
		Object.values(app.chats).reduce((n, list) => n + list.filter((m) => m.kind === 'plan').length, 0)
	);

	function go(id: Tab) {
		// Tapping Trips again returns to the list, like a native tab bar.
		if (id === 'trips' && app.tab === 'trips') app.openTripId = '';
		app.tab = id;
	}
</script>

<nav aria-label="Main">
	{#each tabs as t (t.id)}
		<button class:active={app.tab === t.id} aria-current={app.tab === t.id ? 'page' : undefined} onclick={() => go(t.id)}>
			<span class="ic">
				<Icon name={t.icon} size={24} stroke={app.tab === t.id ? 2.2 : 1.8} />
				{#if t.id === 'drafts' && draftCount}<i class="badge">{draftCount}</i>{/if}
				{#if t.id === 'chat' && app.pending}<i class="dot"></i>{/if}
			</span>
			<span class="label">{t.label}</span>
		</button>
	{/each}
</nav>

<style>
	nav {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-top: 1px solid var(--line);
		background: var(--bg);
		padding: 6px 8px calc(6px + var(--safe-bottom));
	}
	button {
		display: grid;
		justify-items: center;
		gap: 2px;
		padding: 6px 0;
		color: var(--mute);
	}
	button.active {
		color: var(--brand-ink);
	}
	.ic {
		position: relative;
		display: grid;
	}
	.label {
		font-size: 11px;
		font-weight: 500;
	}
	.active .label {
		font-weight: 600;
	}
	.badge {
		position: absolute;
		top: -4px;
		right: -10px;
		min-width: 18px;
		height: 18px;
		padding: 0 5px;
		border-radius: 9px;
		background: var(--brand);
		color: #fff;
		font: 600 11px/18px var(--font);
		text-align: center;
	}
	.dot {
		position: absolute;
		top: -2px;
		right: -4px;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--brand);
		border: 2px solid var(--bg);
		animation: blink 1s infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0.3;
		}
	}
</style>

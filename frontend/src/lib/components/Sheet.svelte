<script lang="ts">
	// A bottom sheet: slides up over the current screen, drag the handle down or tap outside to close.
	import type { Snippet } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import Icon from './Icon.svelte';

	let {
		title = '',
		onclose,
		children,
		footer
	}: { title?: string; onclose: () => void; children: Snippet; footer?: Snippet } = $props();

	let dragY = $state(0);
	let startY: number | null = null;

	function down(e: PointerEvent) {
		startY = e.clientY;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}
	function move(e: PointerEvent) {
		if (startY !== null) dragY = Math.max(0, e.clientY - startY);
	}
	function up() {
		if (startY === null) return;
		startY = null;
		if (dragY > 90) onclose();
		dragY = 0;
	}
	function key(e: KeyboardEvent) {
		if (e.key === 'Escape') onclose();
	}
</script>

<svelte:window onkeydown={key} />

<button class="backdrop" aria-label="Close" tabindex="-1" onclick={onclose} transition:fade|global={{ duration: 180 }}></button>

<div
	class="sheet"
	role="dialog"
	aria-modal="true"
	aria-label={title}
	style:transform={dragY ? `translateY(${dragY}px)` : undefined}
	transition:fly|global={{ y: 420, duration: 260, opacity: 1 }}
>
	<div class="grab" role="presentation" onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}>
		<span></span>
	</div>
	<header>
		<button class="icon-btn" onclick={onclose} aria-label="Close"><Icon name="close" size={18} /></button>
		<h2>{title}</h2>
		<span class="spacer"></span>
	</header>
	<div class="body">
		{@render children()}
	</div>
	{#if footer}
		<footer>{@render footer()}</footer>
	{/if}
</div>

<style>
	.backdrop {
		position: absolute;
		inset: 0;
		z-index: 40;
		background: rgba(11, 37, 69, 0.45);
		cursor: default;
	}
	.sheet {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 41;
		max-height: 90%;
		display: grid;
		grid-template-rows: auto auto minmax(0, 1fr) auto;
		background: var(--bg);
		border-radius: 20px 20px 0 0;
		box-shadow: 0 -8px 30px rgba(11, 37, 69, 0.18);
		padding-bottom: var(--safe-bottom);
	}
	.grab {
		display: grid;
		place-items: center;
		height: 22px;
		cursor: grab;
		touch-action: none;
	}
	.grab span {
		width: 40px;
		height: 5px;
		border-radius: 3px;
		background: var(--line);
	}
	header {
		display: grid;
		grid-template-columns: 40px 1fr 40px;
		align-items: center;
		padding: 0 12px 10px;
		border-bottom: 1px solid var(--line);
	}
	h2 {
		text-align: center;
		font-size: 16px;
		font-weight: 600;
	}
	.body {
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 20px 24px 24px;
	}
	footer {
		display: flex;
		gap: 10px;
		align-items: center;
		justify-content: space-between;
		padding: 14px 24px;
		border-top: 1px solid var(--line);
	}
</style>

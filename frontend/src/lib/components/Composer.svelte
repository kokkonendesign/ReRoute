<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { app } from '$lib/state.svelte';
	import { ask } from '$lib/chat';
	import { canDictate, createDictation, speechLang, type Dictation } from '$lib/speech';
	import Icon from './Icon.svelte';

	let { tripId }: { tripId: string } = $props();

	let field = $state<HTMLTextAreaElement>();
	let micOk = $state(false);
	let listening = $state(false);
	let micNote = $state('');
	let dictation: Dictation | null = null;
	let before = '';

	onMount(() => (micOk = canDictate()));
	onDestroy(() => dictation?.stop());

	// Grow with the text, up to about five lines.
	$effect(() => {
		void app.composer;
		if (!field) return;
		field.style.height = 'auto';
		field.style.height = `${Math.min(field.scrollHeight, 140)}px`;
	});

	function send() {
		const text = app.composer.trim();
		if (!text || app.pending) return;
		dictation?.stop();
		app.composer = '';
		ask(tripId, text);
	}

	function keydown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
			e.preventDefault();
			send();
		}
	}

	function toggleMic() {
		if (listening) {
			dictation?.stop();
			return;
		}
		micNote = '';
		before = app.composer.trim();
		dictation = createDictation(
			speechLang(app.language),
			(finalText, interim) => (app.composer = [before, finalText, interim].filter(Boolean).join(' ')),
			(on) => (listening = on),
			(message) => (micNote = message)
		);
		dictation?.start();
	}
</script>

{#if micNote}<p class="note">{micNote}</p>{/if}
<div class="composer" class:live={listening}>
	<textarea
		bind:this={field}
		bind:value={app.composer}
		rows="1"
		placeholder={listening ? 'Listening…' : 'Describe what went wrong…'}
		aria-label="Message to ReRoute"
		onkeydown={keydown}
	></textarea>
	{#if micOk}
		<button
			class="icon-btn mic"
			class:on={listening}
			aria-label={listening ? 'Stop voice input' : 'Speak instead of typing'}
			aria-pressed={listening}
			onclick={toggleMic}
		>
			<Icon name="mic" size={20} />
		</button>
	{/if}
	<button class="send" aria-label="Send" disabled={!app.composer.trim() || app.pending} onclick={send}>
		<Icon name="send" size={18} stroke={2.4} />
	</button>
</div>

<style>
	.composer {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto auto;
		align-items: end;
		gap: 4px;
		padding: 5px 5px 5px 16px;
		border: 1px solid var(--line-strong);
		border-radius: 26px;
		background: var(--bg);
	}
	.composer:focus-within {
		border-color: var(--ink);
		box-shadow: 0 0 0 1px var(--ink);
	}
	.composer.live {
		border-color: var(--brand);
	}
	textarea {
		border: 0;
		outline: 0;
		padding: 9px 0;
		min-height: 40px;
		max-height: 140px;
		background: transparent;
		line-height: 1.4;
	}
	.mic {
		color: var(--mute);
	}
	.mic.on {
		background: var(--brand);
		color: #fff;
		animation: pulse 1.2s infinite;
	}
	@keyframes pulse {
		50% {
			box-shadow: 0 0 0 6px color-mix(in srgb, var(--brand) 25%, transparent);
		}
	}
	.send {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: var(--orange);
		color: #fff;
	}
	.send:disabled {
		/* Still reads as orange while there is nothing to send. */
		background: var(--alert-bg);
		color: color-mix(in srgb, var(--orange) 55%, #fff);
		opacity: 1;
	}
	.note {
		font-size: 13px;
		color: var(--alert);
		padding: 0 6px;
	}
</style>

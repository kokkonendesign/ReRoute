<script lang="ts">
	import { app, resetSaved } from '$lib/state.svelte';
	import { LANGUAGES } from '$lib/speech';
	import Icon from '$lib/components/Icon.svelte';
	import Sheet from '$lib/components/Sheet.svelte';

	let confirmReset = $state(false);

	function reset() {
		if (!confirmReset) {
			confirmReset = true;
			return;
		}
		resetSaved();
		window.location.reload();
	}
</script>

<Sheet title="Settings" onclose={() => (app.sheet = null)}>
	<h3>Assistant answers in</h3>
	<div class="options" role="radiogroup" aria-label="Answer language">
		{#each Object.keys(LANGUAGES) as lang (lang)}
			<button role="radio" aria-checked={app.language === lang} class:on={app.language === lang} onclick={() => (app.language = lang)}>
				<span>{lang === 'auto' ? 'Same language as I write' : lang}</span>
				<span class="radio"></span>
			</button>
		{/each}
	</div>

	<h3>AI</h3>
	<div class="status">
		<Icon name="sparkle" size={18} />
		{#if app.provider}
			<span><b>Gemini</b> · {app.model}</span>
		{:else}
			<span>Not connected to the back end. Start it with GEMINI_API_KEY set.</span>
		{/if}
	</div>

	<h3>Demo data</h3>
	<button class="reset" onclick={reset}>
		{confirmReset ? 'Tap again to clear trips and chats on this device' : 'Reset trips and chats'}
	</button>
</Sheet>

<style>
	h3 {
		font-size: 18px;
		font-weight: 600;
		margin: 4px 0 8px;
	}
	h3:not(:first-child) {
		margin-top: 24px;
	}
	.options {
		display: grid;
	}
	.options button {
		display: flex;
		justify-content: space-between;
		align-items: center;
		min-height: 52px;
		border-bottom: 1px solid var(--line);
		text-align: left;
	}
	.radio {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		border: 1px solid var(--line-strong);
	}
	.on .radio {
		border: 7px solid var(--ink);
	}
	.status {
		display: flex;
		gap: 10px;
		align-items: start;
		padding: 12px 14px;
		border-radius: 12px;
		background: var(--soft);
	}
	.reset {
		font-weight: 600;
		text-decoration: underline;
		color: var(--alert);
		min-height: 44px;
	}
</style>

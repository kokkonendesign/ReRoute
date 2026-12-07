<script lang="ts">
	// Cover picture for a trip. Every trip uses the same illustration (static/cover.jpg),
	// cropped so the traveller stays in view at any size.
	let { name = '' }: { name?: string } = $props();
</script>

<img src="/cover.jpg" alt={name ? `${name} cover` : ''} loading="lazy" decoding="async" />

<style>
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 71% 30%;
		background: #fff;
	}
</style>

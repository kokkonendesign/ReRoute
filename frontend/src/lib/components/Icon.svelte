<script lang="ts">
	let { name, size = 24, stroke = 2 }: { name: string; size?: number; stroke?: number } = $props();

	// 24×24 stroke icons. Add new ones here.
	const PATHS: Record<string, string> = {
		trips: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM9 7v13M15 7v13',
		chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
		sparkle: 'M12 3l1.8 4.9L19 9.7l-5.2 1.8L12 16.5l-1.8-5L5 9.7l5.2-1.8z',
		drafts: 'M3 6h18v12H3zM3 7l9 6 9-6',
		train: 'M7 3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM4 10h16M8 21l2-4M16 21l-2-4M8.5 13.5h.01M15.5 13.5h.01',
		flight: 'M10.5 21l1.5-1.5 1.5 1.5v-4.5l7 2v-2l-7-4.5V5a1.5 1.5 0 0 0-3 0v8l-7 4.5v2l7-2V21z',
		hotel: 'M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 9.5a2 2 0 1 0 0 .01',
		bus: 'M6 3h12a2 2 0 0 1 2 2v11H4V5a2 2 0 0 1 2-2zM4 11h16M7 16v3M17 16v3M7.5 13.5h.01M16.5 13.5h.01',
		other: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
		pin: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
		back: 'M15 18l-6-6 6-6',
		right: 'M9 18l6-6-6-6',
		down: 'M6 9l6 6 6-6',
		plus: 'M12 5v14M5 12h14',
		close: 'M6 6l12 12M18 6L6 18',
		mic: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
		send: 'M12 19V5M5 12l7-7 7 7',
		settings: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4',
		clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
		speaker: 'M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
		stop: 'M7 7h10v10H7z',
		copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
		share: 'M12 3v13M7 8l5-5 5 5M5 14v6h14v-6',
		alert: 'M12 3l9.5 17h-19L12 3zM12 10v4M12 17.5h.01',
		shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4',
		link: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
		check: 'M5 12l5 5 9-10',
		mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
		trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3'
	};
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill={name === 'sparkle' ? 'currentColor' : 'none'}
	stroke="currentColor"
	stroke-width={stroke}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d={PATHS[name] ?? PATHS.other} />
</svg>

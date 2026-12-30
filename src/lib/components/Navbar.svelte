<script lang="ts">
	let open = $state(false);

	const links = [
		{ href: '#policies', label: 'Policies' },
		{ href: '#gallery', label: 'Gallery' },
		{ href: '#services', label: 'Services' },
		{ href: '#booking', label: 'Book Now' }
	];
</script>

<header class="bg-stone-100 px-6 pt-10 pb-6 text-center">
	<a href="#top" class="inline-block">
		<span class="font-display-italic text-lg text-stone-900">Miloz</span>
		<span class="text-lg font-semibold tracking-[0.25em] text-stone-900">CHROMA</span>
	</a>

	<nav class="mt-5 hidden justify-center gap-8 text-xs tracking-[0.2em] text-stone-600 uppercase sm:flex">
		{#each links as link (link.href)}
			<a href={link.href} class="transition hover:text-stone-950">{link.label}</a>
		{/each}
	</nav>

	<button class="mt-4 text-xs tracking-[0.2em] text-stone-600 uppercase sm:hidden" onclick={() => (open = !open)}>
		{open ? 'Close' : 'Menu'}
	</button>

	{#if open}
		<nav class="mt-4 flex flex-col items-center gap-4 text-xs tracking-[0.2em] text-stone-600 uppercase sm:hidden">
			{#each links as link (link.href)}
				<a href={link.href} onclick={() => (open = false)}>{link.label}</a>
			{/each}
		</nav>
	{/if}
</header>

<script lang="ts">
	let open = $state(false);

	const links = [
		{ href: '#services', label: 'Services' },
		{ href: '#gallery', label: 'Gallery' },
		{ href: '#testimonials', label: 'Reviews' },
		{ href: '#booking', label: 'Book Now' }
	];
</script>

<header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md">
	<nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
		<a href="#top" class="text-xl font-semibold tracking-tight text-white">
			Miloz<span class="bg-gradient-to-r from-fuchsia-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">Chroma</span>
		</a>

		<ul class="hidden items-center gap-8 text-sm text-neutral-300 md:flex">
			{#each links as link (link.href)}
				<li>
					<a href={link.href} class="transition hover:text-white">{link.label}</a>
				</li>
			{/each}
		</ul>

		<a
			href="#booking"
			class="hidden rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-5 py-2 text-sm font-medium text-neutral-950 transition hover:opacity-90 md:inline-block"
		>
			Book a Chair
		</a>

		<button
			class="text-white md:hidden"
			aria-label="Toggle menu"
			onclick={() => (open = !open)}
		>
			<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				{#if open}
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				{:else}
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
				{/if}
			</svg>
		</button>
	</nav>

	{#if open}
		<div class="border-t border-white/10 bg-neutral-950 px-6 py-4 md:hidden">
			<ul class="flex flex-col gap-4 text-neutral-300">
				{#each links as link (link.href)}
					<li>
						<a href={link.href} class="block" onclick={() => (open = false)}>{link.label}</a>
					</li>
				{/each}
				<li>
					<a
						href="#booking"
						class="mt-2 inline-block rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-5 py-2 text-sm font-medium text-neutral-950"
						onclick={() => (open = false)}
					>
						Book a Chair
					</a>
				</li>
			</ul>
		</div>
	{/if}
</header>

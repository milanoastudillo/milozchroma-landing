<script lang="ts">
	const looks = [
		{ title: 'Copper Balayage', gradient: 'from-orange-400 via-amber-300 to-rose-400' },
		{ title: 'Platinum Ice', gradient: 'from-slate-200 via-sky-200 to-indigo-200' },
		{ title: 'Rose Gold Melt', gradient: 'from-rose-300 via-pink-300 to-fuchsia-300' },
		{ title: 'Midnight Violet', gradient: 'from-violet-600 via-purple-500 to-fuchsia-500' },
		{ title: 'Sunset Vivids', gradient: 'from-amber-400 via-orange-500 to-rose-500' },
		{ title: 'Ocean Teal', gradient: 'from-cyan-400 via-sky-400 to-blue-500' }
	];
</script>

<section id="gallery" class="bg-neutral-900 px-6 py-24">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-2xl">
			<span class="text-sm font-medium tracking-wide text-sky-400 uppercase">Gallery</span>
			<h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Color, in motion</h2>
			<p class="mt-4 text-neutral-400">A look inside recent transformations at the studio.</p>
		</div>

		<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each looks as look (look.title)}
				<div class="group relative aspect-square overflow-hidden rounded-2xl">
					<div class={`absolute inset-0 bg-gradient-to-br ${look.gradient} transition duration-500 group-hover:scale-110`}></div>
					<div class="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/0 to-neutral-950/0"></div>
					<p class="absolute bottom-4 left-4 font-semibold text-white">{look.title}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import longLayers from '#lib/assets/photos/IMG_9147.jpg';
</script>

<section class="bg-stone-100 px-6 py-16">
	<div class="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
		<div>
			<h2 class="text-sm font-semibold tracking-[0.25em] text-stone-900 uppercase">Miloz Chroma</h2>

			<p class="mt-4 max-w-sm text-sm leading-relaxed text-stone-600">
				Hi beautiful, I'm Miloz — a professional colorist and stylist specializing in balayage,
				vivids, color correction, and precision cuts. I'm here to make sure you leave every
				appointment looking and feeling your absolute best. Your hair goals are my priority —
				scroll down and book your seat today.
			</p>

			<p class="mt-16 font-script text-3xl text-stone-900">Chroma</p>
			<h3 class="-mt-2 text-6xl font-bold tracking-tight text-stone-950 sm:text-7xl">ABOUT</h3>
		</div>

		<PhotoBlock
			tone="charcoal"
			src={longLayers}
			alt="Long layered hair, finished style"
			class="aspect-[3/4] w-full rounded-sm md:mt-16"
		/>
	</div>
</section>

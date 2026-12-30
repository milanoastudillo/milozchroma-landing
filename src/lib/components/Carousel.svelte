<script lang="ts">
	import { onMount } from 'svelte';
	import greenColor from '#lib/assets/photos/IMG_6765.jpg';
	import honeyBalayage from '#lib/assets/photos/IMG_8959.jpg';
	import greenMelt from '#lib/assets/photos/IMG_6785.jpg';
	import redMelt from '#lib/assets/photos/IMG_9335.jpg';
	import longLayers from '#lib/assets/photos/IMG_9147.jpg';

	const slides = [
		{ src: greenColor, alt: 'Vivid green balayage color work' },
		{ src: honeyBalayage, alt: 'Honey blonde balayage color work' },
		{ src: greenMelt, alt: 'Emerald color melt' },
		{ src: redMelt, alt: 'Deep red color work' },
		{ src: longLayers, alt: 'Long layered hair, finished style' }
	];

	let active = $state(0);

	function go(i: number) {
		active = (i + slides.length) % slides.length;
	}

	onMount(() => {
		const id = setInterval(() => go(active + 1), 4500);
		return () => clearInterval(id);
	});
</script>

<section id="top" class="bg-stone-100 px-4 pt-4 pb-4">
	<div class="relative mx-auto aspect-[4/3] max-w-5xl overflow-hidden sm:aspect-[21/9]">
		{#each slides as slide, i (i)}
			<img
				src={slide.src}
				alt={slide.alt}
				class={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
					i === active ? 'opacity-100' : 'opacity-0'
				}`}
				loading={i === 0 ? 'eager' : 'lazy'}
			/>
		{/each}

		<button
			class="absolute top-1/2 left-3 -translate-y-1/2 px-2 py-1 text-2xl text-stone-50 mix-blend-difference"
			onclick={() => go(active - 1)}
			aria-label="Previous photo"
		>
			‹
		</button>
		<button
			class="absolute top-1/2 right-3 -translate-y-1/2 px-2 py-1 text-2xl text-stone-50 mix-blend-difference"
			onclick={() => go(active + 1)}
			aria-label="Next photo"
		>
			›
		</button>

		<div class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
			{#each slides as _, i (i)}
				<button
					class={`h-1.5 w-1.5 ${i === active ? 'bg-stone-50' : 'bg-stone-50/40'}`}
					onclick={() => go(i)}
					aria-label={`Go to photo ${i + 1}`}
				></button>
			{/each}
		</div>
	</div>
</section>

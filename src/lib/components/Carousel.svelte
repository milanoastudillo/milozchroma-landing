<script lang="ts">
	import { onMount } from 'svelte';
	import greenColor from '#lib/assets/photos/IMG_6765.jpg';
	import honeyBalayage from '#lib/assets/photos/IMG_8959.jpg';
	import greenMelt from '#lib/assets/photos/IMG_6785.jpg';
	import redMelt from '#lib/assets/photos/IMG_9335.jpg';
	import longLayers from '#lib/assets/photos/IMG_9147.jpg';
	import caramelBalayage from '#lib/assets/photos/IMG_4415.jpg';
	import vividBob from '#lib/assets/photos/IMG_4460.jpg';
	import vividPixie from '#lib/assets/photos/IMG_4462.jpg';
	import denimMelt from '#lib/assets/photos/IMG_6128.jpg';
	import mensCutSide from '#lib/assets/photos/IMG_6506.jpg';
	import mensCutTop from '#lib/assets/photos/IMG_6507.jpg';

	const slides = [
		{ src: greenColor, alt: 'Vivid green balayage color work' },
		{ src: honeyBalayage, alt: 'Honey blonde balayage color work' },
		{ src: vividPixie, alt: 'Styled vivid pixie cut' },
		{ src: greenMelt, alt: 'Emerald color melt' },
		{ src: caramelBalayage, alt: 'Golden balayage color work' },
		{ src: redMelt, alt: 'Deep red color work' },
		{ src: mensCutSide, alt: 'Precision short haircut' },
		{ src: longLayers, alt: 'Long layered hair, finished style' },
		{ src: denimMelt, alt: 'Denim blue color melt' },
		{ src: vividBob, alt: 'Vivid blue-black bob' },
		{ src: mensCutTop, alt: 'Textured crop, top view' }
	];

	let active = $state(0);
	let lightboxOpen = $state(false);

	function go(i: number) {
		active = (i + slides.length) % slides.length;
	}

	function openLightbox() {
		lightboxOpen = true;
	}

	function closeLightbox() {
		lightboxOpen = false;
	}

	function onKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') closeLightbox();
	}

	onMount(() => {
		const id = setInterval(() => {
			if (!lightboxOpen) go(active + 1);
		}, 4500);
		return () => clearInterval(id);
	});
</script>

<svelte:window onkeydown={onKeydown} />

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
			class="absolute inset-0 cursor-zoom-in"
			onclick={openLightbox}
			aria-label={`View ${slides[active].alt} full size`}
		></button>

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

{#if lightboxOpen}
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/90 p-4">
		<button
			type="button"
			class="absolute inset-0 h-full w-full"
			onclick={closeLightbox}
			aria-label="Close full size photo"
		></button>

		<button
			type="button"
			class="absolute top-4 right-4 text-3xl text-stone-50"
			onclick={closeLightbox}
			aria-label="Close"
		>
			×
		</button>

		<img
			src={slides[active].src}
			alt={slides[active].alt}
			class="relative max-h-[90vh] max-w-[90vw] object-contain"
		/>
	</div>
{/if}

<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import caramelBalayage from '#lib/assets/photos/IMG_4415.jpg';
	import mensCut from '#lib/assets/photos/IMG_6506.jpg';
	import denimMelt from '#lib/assets/photos/IMG_6128.jpg';
	import vividPixie from '#lib/assets/photos/IMG_4462.jpg';

	const services: {
		n: string;
		name: string;
		tone: 'sand' | 'clay' | 'stone' | 'charcoal' | 'blush';
		src: string;
		alt: string;
	}[] = [
		{ n: '01', name: 'Custom Color', tone: 'clay', src: caramelBalayage, alt: 'Golden balayage color work' },
		{ n: '02', name: 'Cut & Style', tone: 'sand', src: mensCut, alt: 'Precision short haircut' },
		{ n: '03', name: 'Treatments', tone: 'stone', src: denimMelt, alt: 'Denim blue color melt' },
		{ n: '04', name: 'Bridal & Events', tone: 'blush', src: vividPixie, alt: 'Styled vivid pixie cut' }
	];
</script>

<section id="services" class="bg-stone-100 px-6 py-16">
	<h2 class="text-center text-3xl font-bold tracking-[0.5em] text-stone-950 sm:text-4xl">SERVICES</h2>

	<div class="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-4">
		{#each services as service (service.n)}
			<div>
				<p class="text-xs text-stone-500">{service.n}.</p>
				<PhotoBlock
					tone={service.tone}
					src={service.src}
					alt={service.alt}
					class="mt-2 aspect-square"
				/>
				<p class="mt-3 text-xs font-semibold tracking-[0.15em] text-stone-900 uppercase">{service.name}</p>
			</div>
		{/each}
	</div>
</section>

<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import longLayers from '#lib/assets/photos/IMG_9147.jpg';
</script>

<section class="bg-stone-100 px-6 py-10">
	<div class="mx-auto max-w-5xl space-y-6">
		<div class="grid items-center gap-6 md:grid-cols-2">
			<PhotoBlock
				tone="charcoal"
				src={longLayers}
				alt="Long layered hair, finished style"
				imgClass="object-top"
				class="aspect-[4/5] w-full"
			/>

			<div>
				<h2 class="text-sm font-semibold tracking-[0.25em] text-stone-900 uppercase">Studio Milano</h2>

				<p class="mt-4 max-w-md text-sm leading-relaxed text-stone-600">
					Hi beautiful, I'm Milo — a professional colorist and stylist specializing in balayage,
					vivids, color correction, and precision cuts. I'm here to make sure you leave every
					appointment looking and feeling your absolute best.
				</p>
			</div>
		</div>

		<div class="grid items-center gap-6 md:grid-cols-2">
			<div class="md:order-2">
				<PhotoBlock
					tone="clay"
					src={longLayers}
					alt="Long layered hair, color detail"
					imgClass="object-bottom"
					class="aspect-[4/5] w-full"
				/>
			</div>

			<div class="md:order-1">
				<p class="font-script text-3xl text-stone-900">Milo</p>
				<h3 class="-mt-2 text-6xl font-bold tracking-tight text-stone-950 sm:text-7xl">ABOUT</h3>

				<p class="mt-4 max-w-md text-sm leading-relaxed text-stone-600">
					Your hair goals are my priority — scroll down and book your seat today.
				</p>
			</div>
		</div>
	</div>
</section>

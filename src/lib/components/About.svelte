<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import longLayers from '#lib/assets/photos/IMG_9147.jpg';
	import vividBob from '#lib/assets/photos/IMG_4460.jpg';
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
				<p class="font-script text-3xl text-stone-900">Milo</p>
				<h3 class="-mt-2 text-6xl font-bold tracking-tight text-stone-950 sm:text-7xl">ABOUT</h3>

				<p class="mt-4 max-w-md text-sm leading-relaxed text-stone-600">
					Take a look through the work below, then book your seat.
				</p>
			</div>
		</div>

		<div class="grid items-center gap-6 md:grid-cols-2">
			<div class="md:order-2">
				<PhotoBlock
					tone="clay"
					src={vividBob}
					alt="Vivid blue-black bob"
					class="aspect-[4/5] w-full"
				/>
			</div>

			<div class="md:order-1">
				<h2 class="text-sm font-semibold tracking-[0.25em] text-stone-900 uppercase">Studio Milano</h2>

				<p class="mt-4 max-w-md text-sm leading-relaxed text-stone-600">
					I'm Milo, a colorist and stylist specializing in balayage, vivids, color correction, and
					precision cuts. Every appointment is built around what actually works for your hair —
					color that grows out well and a cut that holds its shape.
				</p>
			</div>
		</div>
	</div>
</section>

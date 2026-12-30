<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
</script>

<section class="bg-stone-100 px-6 py-16">
	<div class="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
		<div class="relative w-3/4 sm:w-2/3">
			<PhotoBlock tone="clay" class="aspect-[4/5] w-full rounded-sm" />
			<PhotoBlock
				tone="charcoal"
				class="absolute -right-10 -bottom-8 aspect-[4/5] w-2/5 rounded-sm border-4 border-stone-100"
			/>
		</div>

		<div class="mt-10 text-center md:mt-0 md:text-left">
			<h2 class="text-4xl font-bold tracking-tight text-stone-950 sm:text-5xl">TAG US</h2>
			<p class="mt-2 font-script text-4xl text-stone-900">In Your Selfies</p>
		</div>
	</div>
</section>

<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import greenColor from '#lib/assets/photos/IMG_6765.jpg';
	import honeyBalayage from '#lib/assets/photos/IMG_8959.jpg';
</script>

<section id="top" class="bg-stone-100 px-4 pb-4">
	<div class="mx-auto grid max-w-5xl grid-cols-5 gap-3">
		<PhotoBlock
			tone="clay"
			src={greenColor}
			alt="Vivid green balayage color work"
			class="col-span-3 aspect-[4/3] sm:aspect-[16/10]"
		/>
		<PhotoBlock
			tone="stone"
			src={honeyBalayage}
			alt="Honey blonde balayage color work"
			class="col-span-2 aspect-[4/3] sm:aspect-[16/10]"
		/>
	</div>
</section>

<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import greenMelt from '#lib/assets/photos/IMG_6785.jpg';
	import redMelt from '#lib/assets/photos/IMG_9335.jpg';
</script>

<section id="gallery" class="bg-stone-100 px-4 py-4">
	<div class="mx-auto grid max-w-5xl grid-cols-3 gap-3">
		<PhotoBlock tone="clay" src={greenMelt} alt="Emerald color melt" class="aspect-[3/4]" />
		<PhotoBlock tone="sand" class="aspect-[3/4]" />
		<PhotoBlock tone="blush" src={redMelt} alt="Deep red color work" class="aspect-[3/4]" />
	</div>
</section>

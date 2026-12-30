<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
</script>

<section id="gallery" class="bg-stone-100 px-4 py-4">
	<div class="mx-auto grid max-w-5xl grid-cols-3 gap-3">
		<PhotoBlock tone="clay" class="aspect-[3/4]" />
		<PhotoBlock tone="sand" class="aspect-[3/4]" />
		<PhotoBlock tone="blush" class="aspect-[3/4]" />
	</div>
</section>

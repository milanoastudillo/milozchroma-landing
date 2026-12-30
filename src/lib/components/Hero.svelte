<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
</script>

<section id="top" class="bg-stone-100 px-4 pb-4">
	<div class="mx-auto grid max-w-5xl grid-cols-5 gap-3">
		<PhotoBlock tone="clay" class="col-span-3 aspect-[4/3] sm:aspect-[16/10]" />
		<PhotoBlock tone="stone" class="col-span-2 aspect-[4/3] sm:aspect-[16/10]" />
	</div>
</section>

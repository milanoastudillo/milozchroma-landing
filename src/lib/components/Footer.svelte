<script lang="ts">
	import PhotoBlock from './PhotoBlock.svelte';
	import portrait from '#lib/assets/photos/IMG_5996.jpg';

	const year = new Date().getFullYear();

	const socials = [
		{ label: 'IG', href: '#' },
		{ label: 'FB', href: '#' },
		{ label: 'TT', href: '#' },
		{ label: 'PT', href: '#' }
	];
</script>

<footer class="bg-stone-100 px-6 pt-12 pb-10 text-center">
	<div class="mx-auto flex max-w-sm flex-col items-center gap-6">
		<PhotoBlock tone="stone" src={portrait} alt="Milano Astudillo" class="aspect-[3/4] w-28" />

		<h2 class="text-2xl leading-tight font-bold tracking-tight text-stone-950">
			LETS<br />STAY<br />CONNECTED
		</h2>

		<div class="flex gap-4">
			{#each socials as social (social.label)}
				<a
					href={social.href}
					class="flex h-9 w-9 items-center justify-center rounded-full border border-stone-400 text-[10px] font-semibold tracking-wide text-stone-700 transition hover:border-stone-900 hover:text-stone-900"
				>
					{social.label}
				</a>
			{/each}
		</div>

		<p class="text-xs tracking-[0.2em] text-stone-500 uppercase">@studiomilano</p>
		<p class="text-xs text-stone-400">© {year} StudioMILANO</p>
	</div>
</footer>

<script lang="ts">
	let {
		class: className = '',
		tone = 'sand',
		src = '',
		alt = ''
	}: {
		class?: string;
		tone?: 'sand' | 'clay' | 'stone' | 'charcoal' | 'blush';
		src?: string;
		alt?: string;
	} = $props();

	const tones: Record<string, string> = {
		sand: 'from-[#ddd2c1] to-[#b7a68c]',
		clay: 'from-[#cbab8d] to-[#8d6a52]',
		stone: 'from-[#d2ccc0] to-[#a29a8a]',
		charcoal: 'from-[#514b43] to-[#211e1a]',
		blush: 'from-[#e5d2c4] to-[#c3a28e]'
	};
</script>

<div class={`rounded-[5px] bg-gradient-to-br ${tones[tone]} ${className}`}>
	{#if src}
		<div class="h-full w-full p-[12px]">
			<img {src} {alt} class="h-full w-full rounded-[5px] object-cover" loading="lazy" />
		</div>
	{/if}
</div>

<script lang="ts">
	const contact = [
		{ label: 'Name', value: 'Milano Astudillo' },
		{ label: 'Phone', value: '(703) 615-9956', href: 'tel:+17036159956' },
		{ label: 'Email', value: 'milanoastu@gmail.com', href: 'mailto:milanoastu@gmail.com' },
		{ label: 'Location', value: 'Northern Virginia / Travel' },
		{
			label: 'Instagram',
			value: '@studiomilano_salon',
			href: 'https://instagram.com/studiomilano_salon'
		}
	];
</script>

<section id="booking" class="bg-stone-100 px-6 py-16">
	<h2 class="text-center text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">Contact Us</h2>
	<p class="mx-auto mt-3 max-w-md text-center text-sm text-stone-600">
		Reach out directly to book your seat or ask a question.
	</p>

	<div class="mx-auto mt-10 max-w-sm space-y-6">
		{#each contact as item (item.label)}
			<div class="text-center">
				<h3 class="text-xs font-semibold tracking-[0.2em] text-stone-900 uppercase">{item.label}</h3>
				{#if item.href}
					<a href={item.href} class="mt-1 block text-sm text-stone-600 transition hover:text-stone-950">
						{item.value}
					</a>
				{:else}
					<p class="mt-1 text-sm text-stone-600">{item.value}</p>
				{/if}
			</div>
		{/each}
	</div>
</section>

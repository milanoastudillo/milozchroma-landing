<script lang="ts">
	const prep = [
		{
			title: 'Come As You Are',
			body: 'Arrive with clean, product-free hair so your stylist can see your natural texture and color.'
		},
		{
			title: 'Bring Inspiration',
			body: 'Save a few photos of looks you love — it helps us tailor the color and cut to you.'
		},
		{
			title: 'Plan Your Time',
			body: 'Color services can take 2–4 hours. Clear your schedule so you can relax and enjoy it.'
		}
	];
</script>

<section class="bg-stone-100 px-6 py-16">
	<h2 class="text-center text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
		Before Your Appointment
	</h2>

	<div class="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-3">
		{#each prep as item (item.title)}
			<div class="text-center sm:text-left">
				<h3 class="text-xs font-semibold tracking-[0.2em] text-stone-900 uppercase">{item.title}</h3>
				<p class="mt-3 text-sm leading-relaxed text-stone-600">{item.body}</p>
			</div>
		{/each}
	</div>
</section>

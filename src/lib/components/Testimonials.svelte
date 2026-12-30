<script lang="ts">
	const reviews = [
		{
			quote:
				"I've chased the perfect copper balayage for years. MilozChroma nailed it on the first visit — and it's held up beautifully.",
			name: 'Dana R.',
			detail: 'Client since 2023'
		},
		{
			quote:
				'The consultation alone was worth it. They talked me out of a color that would have damaged my hair and found a better option.',
			name: 'Priya K.',
			detail: 'Color correction client'
		},
		{
			quote: 'Did my hair and makeup trial for my wedding. Showed up day-of and everything held through 10 hours of dancing.',
			name: 'Sofia M.',
			detail: 'Bridal client'
		}
	];
</script>

<section id="testimonials" class="bg-neutral-950 px-6 py-24">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-2xl">
			<span class="text-sm font-medium tracking-wide text-amber-300 uppercase">Reviews</span>
			<h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Loved by our clients</h2>
		</div>

		<div class="mt-12 grid gap-6 lg:grid-cols-3">
			{#each reviews as review (review.name)}
				<figure class="rounded-2xl border border-white/10 bg-neutral-900 p-6">
					<div class="flex gap-1 text-amber-300" aria-hidden="true">
						{#each { length: 5 } as _, i (i)}
							<svg class="h-4 w-4 fill-current" viewBox="0 0 20 20">
								<path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L10 14.9 4.4 18l1.4-6.2L1 7.5l6.4-.6L10 1z" />
							</svg>
						{/each}
					</div>
					<blockquote class="mt-4 text-neutral-300">"{review.quote}"</blockquote>
					<figcaption class="mt-5 text-sm">
						<span class="font-semibold text-white">{review.name}</span>
						<span class="text-neutral-500"> · {review.detail}</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

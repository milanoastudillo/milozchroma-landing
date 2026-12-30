<script lang="ts">
	const policies = [
		{
			title: 'Cancellations',
			body: '24 hours notice is required to cancel or reschedule without forfeiting your deposit.'
		},
		{
			title: 'Deposit',
			body: 'A non-refundable deposit secures your appointment, this goes towards your final balance; the remaining balance is due at the end of your appointment.'
		},
		{
			title: 'Appointments',
			body: 'Preferably, appointments should be booked in advance; this leaves me time to gather the required materials. However, we can work around your schedule: feel free to inquiry for special accomodations.'
		},
		{
			title: 'Late Policy',
			body: 'A 15 minute grace period is allowed, after which your deposit might be forfeit.'
		}
	];
</script>

<section id="policies" class="bg-stone-100 px-6 py-16">
	<h2 class="text-center text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">Booking Policies</h2>

	<div class="mx-auto mt-12 grid max-w-3xl gap-10 sm:grid-cols-2">
		{#each policies as policy (policy.title)}
			<div>
				<h3 class="text-xs font-semibold tracking-[0.2em] text-stone-900 uppercase">{policy.title}</h3>
				<p class="mt-3 text-sm leading-relaxed text-stone-600">{policy.body}</p>
			</div>
		{/each}
	</div>
</section>

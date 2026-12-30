<script lang="ts">
	const policies = [
		{
			title: 'Cancellations',
			body: '48 hours notice is required to cancel or reschedule without forfeiting your deposit.'
		},
		{
			title: 'Payment',
			body: 'A non-refundable deposit secures your appointment; the remaining balance is due at checkout.'
		},
		{
			title: 'Rescheduling',
			body: 'One complimentary reschedule is included per booking with at least 48 hours notice.'
		},
		{
			title: 'Appointment',
			body: 'Appointments are by booking only — walk-ins are not accepted, so plan ahead.'
		},
		{
			title: 'Late Policy',
			body: 'A 15 minute grace period is allowed. After that, your appointment may be cancelled and the deposit forfeited.'
		},
		{
			title: 'Prep',
			body: 'Arrive with your hair freshly washed and blown out unless otherwise discussed with your stylist.'
		}
	];
</script>

<section id="policies" class="bg-stone-100 px-6 py-16">
	<h2 class="text-center text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">Booking Policies</h2>

	<div class="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
		{#each policies as policy (policy.title)}
			<div>
				<h3 class="text-xs font-semibold tracking-[0.2em] text-stone-900 uppercase">{policy.title}</h3>
				<p class="mt-3 text-sm leading-relaxed text-stone-600">{policy.body}</p>
			</div>
		{/each}
	</div>
</section>

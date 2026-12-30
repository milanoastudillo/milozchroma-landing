<script lang="ts">
	let name = $state('');
	let phone = $state('');
	let service = $state('Custom Color');
	let preferredDate = $state('');
	let submitted = $state(false);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		submitted = true;
	}
</script>

<section id="booking" class="bg-stone-100 px-6 py-16">
	<h2 class="text-center text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">Book Now</h2>
	<p class="mx-auto mt-3 max-w-md text-center text-sm text-stone-600">
		Tell us a bit about what you're after and we'll follow up within one business day to confirm
		your slot.
	</p>

	<div class="mx-auto mt-10 max-w-md">
		{#if submitted}
			<div class="flex flex-col items-center border border-stone-300 px-8 py-12 text-center">
				<h3 class="text-xl font-semibold text-stone-950">Request received!</h3>
				<p class="mt-2 text-sm text-stone-600">
					Thanks, {name}. We'll text or call you at {phone} to confirm your {service.toLowerCase()} appointment.
				</p>
			</div>
		{:else}
			<form class="space-y-5" onsubmit={handleSubmit}>
				<div>
					<label for="name" class="text-xs font-semibold tracking-[0.15em] text-stone-700 uppercase">Name</label>
					<input
						id="name"
						type="text"
						required
						bind:value={name}
						class="mt-2 w-full border border-stone-300 bg-stone-100 px-4 py-2.5 text-stone-900 placeholder-stone-400 outline-none focus:border-stone-900"
						placeholder="Your full name"
					/>
				</div>

				<div>
					<label for="phone" class="text-xs font-semibold tracking-[0.15em] text-stone-700 uppercase">Phone</label>
					<input
						id="phone"
						type="tel"
						required
						bind:value={phone}
						class="mt-2 w-full border border-stone-300 bg-stone-100 px-4 py-2.5 text-stone-900 placeholder-stone-400 outline-none focus:border-stone-900"
						placeholder="(555) 012-3456"
					/>
				</div>

				<div>
					<label for="service" class="text-xs font-semibold tracking-[0.15em] text-stone-700 uppercase">Service</label>
					<select
						id="service"
						bind:value={service}
						class="mt-2 w-full border border-stone-300 bg-stone-100 px-4 py-2.5 text-stone-900 outline-none focus:border-stone-900"
					>
						<option>Custom Color</option>
						<option>Cut &amp; Style</option>
						<option>Treatments</option>
						<option>Bridal &amp; Events</option>
					</select>
				</div>

				<div>
					<label for="date" class="text-xs font-semibold tracking-[0.15em] text-stone-700 uppercase">Preferred date</label>
					<input
						id="date"
						type="date"
						bind:value={preferredDate}
						class="mt-2 w-full border border-stone-300 bg-stone-100 px-4 py-2.5 text-stone-900 outline-none focus:border-stone-900"
					/>
				</div>

				<button
					type="submit"
					class="w-full bg-stone-950 px-6 py-3 text-xs font-semibold tracking-[0.2em] text-stone-100 uppercase transition hover:bg-stone-800"
				>
					Request Appointment
				</button>
			</form>
		{/if}
	</div>
</section>

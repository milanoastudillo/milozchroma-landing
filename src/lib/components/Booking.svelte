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

<section id="booking" class="bg-neutral-900 px-6 py-24">
	<div class="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
		<div>
			<span class="text-sm font-medium tracking-wide text-fuchsia-400 uppercase">Book Now</span>
			<h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Ready for a new look?</h2>
			<p class="mt-4 max-w-md text-neutral-400">
				Tell us a bit about what you're after and we'll follow up within one business day to
				confirm your slot.
			</p>

			<div class="mt-10 space-y-4 text-sm text-neutral-400">
				<p class="flex items-center gap-3">
					<span class="text-fuchsia-400">●</span>
					123 Palette Ave, Suite 4, Springfield
				</p>
				<p class="flex items-center gap-3">
					<span class="text-amber-300">●</span>
					(555) 012-3456
				</p>
				<p class="flex items-center gap-3">
					<span class="text-sky-400">●</span>
					Tue–Sat, 9:00 AM – 6:00 PM
				</p>
			</div>
		</div>

		<div class="rounded-2xl border border-white/10 bg-neutral-950 p-8">
			{#if submitted}
				<div class="flex h-full flex-col items-center justify-center py-12 text-center">
					<div class="h-12 w-12 rounded-full bg-gradient-to-br from-fuchsia-400 to-amber-300"></div>
					<h3 class="mt-5 text-xl font-semibold text-white">Request received!</h3>
					<p class="mt-2 text-sm text-neutral-400">
						Thanks, {name}. We'll text or call you at {phone} to confirm your {service.toLowerCase()} appointment.
					</p>
				</div>
			{:else}
				<form class="space-y-5" onsubmit={handleSubmit}>
					<div>
						<label for="name" class="text-sm font-medium text-neutral-300">Name</label>
						<input
							id="name"
							type="text"
							required
							bind:value={name}
							class="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 outline-none focus:border-fuchsia-400"
							placeholder="Your full name"
						/>
					</div>

					<div>
						<label for="phone" class="text-sm font-medium text-neutral-300">Phone</label>
						<input
							id="phone"
							type="tel"
							required
							bind:value={phone}
							class="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900 px-4 py-2.5 text-white placeholder-neutral-500 outline-none focus:border-fuchsia-400"
							placeholder="(555) 012-3456"
						/>
					</div>

					<div>
						<label for="service" class="text-sm font-medium text-neutral-300">Service</label>
						<select
							id="service"
							bind:value={service}
							class="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900 px-4 py-2.5 text-white outline-none focus:border-fuchsia-400"
						>
							<option>Custom Color</option>
							<option>Cut &amp; Style</option>
							<option>Treatments</option>
							<option>Bridal &amp; Events</option>
						</select>
					</div>

					<div>
						<label for="date" class="text-sm font-medium text-neutral-300">Preferred date</label>
						<input
							id="date"
							type="date"
							bind:value={preferredDate}
							class="mt-2 w-full rounded-lg border border-white/10 bg-neutral-900 px-4 py-2.5 text-white outline-none focus:border-fuchsia-400"
						/>
					</div>

					<button
						type="submit"
						class="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-400 px-6 py-3 font-medium text-neutral-950 transition hover:opacity-90"
					>
						Request Appointment
					</button>
				</form>
			{/if}
		</div>
	</div>
</section>

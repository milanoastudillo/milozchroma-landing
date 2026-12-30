<script lang="ts">
	const services = [
		{
			name: 'Custom Color',
			price: 'from $120',
			description: 'Balayage, vivids, color correction, and seamless blends tailored to your skin tone.',
			gradient: 'from-fuchsia-500 to-pink-400'
		},
		{
			name: 'Cut & Style',
			price: 'from $65',
			description: 'Precision cuts and finishing styles for every texture, from pixie to long layers.',
			gradient: 'from-amber-400 to-orange-400'
		},
		{
			name: 'Treatments',
			price: 'from $45',
			description: 'Deep conditioning, keratin smoothing, and scalp therapy to restore shine and health.',
			gradient: 'from-sky-400 to-cyan-300'
		},
		{
			name: 'Bridal & Events',
			price: 'from $150',
			description: "Trial runs and day-of styling so you look flawless for your biggest moments.",
			gradient: 'from-violet-400 to-fuchsia-400'
		}
	];
</script>

<section id="services" class="bg-neutral-950 px-6 py-24">
	<div class="mx-auto max-w-6xl">
		<div class="max-w-2xl">
			<span class="text-sm font-medium tracking-wide text-fuchsia-400 uppercase">Services</span>
			<h2 class="mt-3 text-3xl font-bold text-white sm:text-4xl">Crafted for your color story</h2>
			<p class="mt-4 text-neutral-400">
				Every service starts with a consultation — so the plan, and the price, fits your hair and
				your vision.
			</p>
		</div>

		<div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each services as service (service.name)}
				<div class="group rounded-2xl border border-white/10 bg-neutral-900 p-6 transition hover:border-white/20">
					<div class={`h-10 w-10 rounded-full bg-gradient-to-br ${service.gradient}`}></div>
					<h3 class="mt-5 text-lg font-semibold text-white">{service.name}</h3>
					<p class="mt-2 text-sm text-neutral-400">{service.description}</p>
					<p class="mt-4 text-sm font-medium text-neutral-300">{service.price}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

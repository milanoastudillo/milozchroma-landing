<script lang="ts">
	const year = new Date().getFullYear();
</script>

<footer class="border-t border-white/10 bg-neutral-950 px-6 py-12">
	<div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
		<div>
			<p class="text-lg font-semibold text-white">
				Miloz<span class="bg-gradient-to-r from-fuchsia-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">Chroma</span>
			</p>
			<p class="mt-1 text-sm text-neutral-500">© {year} MilozChroma Hair Studio. All rights reserved.</p>
		</div>

		<div class="flex gap-6 text-sm text-neutral-400">
			<a href="#services" class="hover:text-white">Services</a>
			<a href="#gallery" class="hover:text-white">Gallery</a>
			<a href="#testimonials" class="hover:text-white">Reviews</a>
			<a href="#booking" class="hover:text-white">Book Now</a>
		</div>
	</div>
</footer>

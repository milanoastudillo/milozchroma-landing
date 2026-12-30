<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Services from '#lib/components/Services.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import Testimonials from '#lib/components/Testimonials.svelte';
	import Booking from '#lib/components/Booking.svelte';
	import Footer from '#lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>MilozChroma Hair Studio — Color & Style</title>
	<meta
		name="description"
		content="MilozChroma is a hair color and styling studio specializing in custom balayage, vivids, cuts, and bridal styling."
	/>
</svelte:head>

<Navbar />
<main>
	<Hero />
	<Services />
	<Gallery />
	<Testimonials />
	<Booking />
</main>
<Footer />

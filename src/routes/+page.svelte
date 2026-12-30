<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import About from '#lib/components/About.svelte';
	import BookingPolicies from '#lib/components/BookingPolicies.svelte';
	import BeforeAppointment from '#lib/components/BeforeAppointment.svelte';
	import Gallery from '#lib/components/Gallery.svelte';
	import Services from '#lib/components/Services.svelte';
	import Booking from '#lib/components/Booking.svelte';
	import TagUs from '#lib/components/TagUs.svelte';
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
	<About />
	<BookingPolicies />
	<BeforeAppointment />
	<Gallery />
	<Services />
	<Booking />
	<TagUs />
</main>
<Footer />

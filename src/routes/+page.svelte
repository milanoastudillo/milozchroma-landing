<script lang="ts">
	import Navbar from '#lib/components/Navbar.svelte';
	import Carousel from '#lib/components/Carousel.svelte';
	import About from '#lib/components/About.svelte';
	import BookingPolicies from '#lib/components/BookingPolicies.svelte';
	import BeforeAppointment from '#lib/components/BeforeAppointment.svelte';
	import Services from '#lib/components/Services.svelte';
	import Booking from '#lib/components/Booking.svelte';
	import Footer from '#lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>StudioMILANO — Color & Style</title>
	<meta
		name="description"
		content="StudioMILANO is a hair color and styling studio specializing in custom balayage, vivids, cuts, and bridal styling."
	/>
</svelte:head>

<Navbar />
<main>
	<Carousel />
	<About />
	<Services />
	<BeforeAppointment />
	<BookingPolicies />
	<Booking />
</main>
<Footer />

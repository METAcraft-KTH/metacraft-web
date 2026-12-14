<script lang="ts">
	import Seo from '$lib/Seo.svelte';
	import logo from '$lib/images/logo_mono.svg';
	import frame from '$lib/images/items/advancement_frame.png';
	import tnt from '$lib/images/items/tnt.png';
	import feather from '$lib/images/items/feather.png';
	import diamondShovel from '$lib/images/items/diamond_shovel.png';
	import enderPearl from '$lib/images/items/ender_pearl.png';
	import target from '$lib/images/items/target.png';
	import craftingTable from '$lib/images/items/crafting_table.png';
	import ironAxe from '$lib/images/items/iron_axe.png';
	import bow from '$lib/images/items/bow.png';
	import diamondSword from '$lib/images/items/diamond_sword.png';

	let { data } = $props();

	const PERIOD = 40; // seconds per full turn

	// Sync to wall clock so all three TVs (separate browsers) stay aligned.
	let delay = $state(0);
	$effect(() => {
		delay = -(Date.now() % (PERIOD * 1000)) / 1000;
	});

	const BATTLE = new Date('2026-12-19T19:00:00+01:00').getTime();
	let now = $state(Date.now());
	$effect(() => {
		now = Date.now();
		const id = setInterval(() => (now = Date.now()), 250);
		return () => clearInterval(id);
	});
	const countdown = $derived.by(() => {
		const s = Math.max(0, Math.floor((BATTLE - now) / 1000));
		return [
			[Math.floor(s / 86400), 'DAYS'],
			[Math.floor(s / 3600) % 24, 'HOURS'],
			[Math.floor(s / 60) % 60, 'MINUTES'],
			[s % 60, 'SECONDS']
		] as const;
	});

	const GAMES = [
		[tnt, 'TNT Tag 2.0'],
		[feather, 'TGTTOS'],
		[diamondShovel, 'Everything Spleef'],
		[enderPearl, 'Exactly As Told'],
		[target, 'Bingo Done Quick'],
		[craftingTable, 'First We Craft, Then We Mine'],
		[ironAxe, 'Mandatory Mingle'],
		[bow, 'One In The Quiver'],
		[diamondSword, 'Campus Survival Games']
	];
</script>

<Seo noindex />

<div
	class="relative bg-[#06353b] w-screen h-screen overflow-hidden"
	style:--period="{PERIOD}s"
	style:--delay="{delay}s"
>
	<!-- 400vw square centred on the hub, big enough to cover a neighbouring screen's far corner -->
	<div
		class="spin absolute w-[400vw] h-[400vw]"
		style:left="calc({50 - data.offset * 100}vw - 200vw)"
		style:top="calc(50vh - 200vw)"
	>
		{#if data.offset === 0}
			<svg
				viewBox="-1.2 -1.2 2.4 2.4"
				class="top-1/2 left-1/2 absolute w-[60vh] h-[60vh] -translate-1/2"
			>
				<polygon
					points="1,0 0.5,0.866 -0.5,0.866 -1,0 -0.5,-0.866 0.5,-0.866"
					fill="#06353b"
					stroke="#11add6"
					stroke-width="0.14"
					stroke-linejoin="miter"
				/>
			</svg>
		{/if}
	</div>

	{#if data.offset === 0}
		<div
			class="shadowed absolute inset-0 flex flex-col justify-between items-center py-[6vh] text-white text-center"
		>
			<p class="flex items-end gap-[2vh] font-ten text-[7vh]">
				<!-- svg fill is currentColor, which an <img> renders black: invert to white, then shadow -->
				<img src={logo} alt="METAcraft" class="logo h-[12vh]" />
				PRESENTS
			</p>
			<h1 class="title flex flex-col items-center font-five leading-none">
				<span class="text-[20vh] translate-x-[-15vh]">SUPER</span>
				<span class="text-[15vh] translate-x-[10vh]">HEXATHLON</span>
			</h1>
			<p class="font-ten text-[6vh]">Sweden's largest Minecraft minigame tournament</p>
		</div>
	{:else if data.offset === -1}
		<div
			class="shadowed absolute inset-0 place-content-center gap-x-[3vh] gap-y-[4vh] grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] px-[6vh] text-white text-center leading-none"
		>
			<p class="col-span-full mb-[14vh] font-ten text-[12vh]">Competition begins in</p>
			{#each countdown as [value], i}
				{#if i}<span class="title font-ten text-[14vh]">:</span>{/if}
				<span class="title font-ten text-[14vh]">{value}</span>
			{/each}
			{#each countdown as [, label], i}
				{#if i}<span></span>{/if}
				<p class="font-ten text-[5vh]">{label}</p>
			{/each}
			<p class="col-span-full mt-[14vh] font-ten text-[10vh]">@ DESCmas 2026</p>
		</div>
	{:else}
		<!-- 12 + 59 + 10 = 81vh, the same total as screen 1, so the labels land in the same spots -->
		<div
			class="shadowed absolute inset-0 flex flex-col justify-center items-center text-white text-center leading-none"
		>
			<p class="flex justify-center items-end h-[12vh] font-ten text-[10vh]">Face off in 6 FFA minigames:</p>
			<div class="fade my-[3vh] w-full h-[53vh] overflow-hidden">
				<!-- the list is doubled and slides up by one copy, so the loop is seamless -->
				<ul class="scroll flex flex-col items-start mx-auto w-fit">
					{#each [...GAMES, ...GAMES] as [icon, name]}
						<li class="flex items-center pb-[3vh]">
							<span class="z-10 relative place-items-center grid w-[11vh] h-[11vh]">
								<img src={frame} alt="" class="absolute inset-0 size-full" />
								<img src={icon} alt="" class="relative size-[6.8vh]" />
							</span>
							<span class="bar">{name}</span>
						</li>
					{/each}
				</ul>
			</div>
			<p class="font-ten text-[10vh]">May the best player win!</p>
		</div>
	{/if}
</div>

<style>
	.shadowed > * {
		text-shadow: 0.125em 0.125em 0px color-mix(in srgb, currentColor 25%, black);
	}
	.shadowed > .title {
		/* dark teal, hue-rotated in step with the background (white text is unaffected by hue-rotate) */
		text-shadow: 1.5vh 1.5vh 0 #021c20;
		animation: hue var(--period) linear var(--delay) infinite;
	}
	/* advancement title bar, from the in-game hover tooltip (1 px = 0.4vh) */
	.bar {
		margin-left: -5.5vh;
		padding: 0 2.5vh 0 8vh;
		height: 8.4vh;
		display: flex;
		align-items: center;
		white-space: nowrap;
		font-family: var(--font-mc);
		font-size: 4.8vh;
		text-shadow: 0.4vh 0.4vh 0 #3f3f3f;
		background: #036a96;
		border: 0.4vh solid #000;
		box-shadow:
			inset 0.4vh 0.4vh #0486bd,
			inset -0.4vh -0.4vh #012e40;
	}
	img {
		image-rendering: pixelated;
	}
	.fade {
		mask-image: linear-gradient(transparent, #000 25%, #000 75%, transparent);
	}
	.scroll {
		animation: scroll 30s linear infinite;
	}
	@keyframes scroll {
		from {
			transform: translateY(-50%);
		}
	}
	.logo {
		filter: invert(1) drop-shadow(0.625vh 0.625vh 0 #404040);
	}
	.spin {
		/* slice edges at 30°, 90°… line up with the flat-top hexagon's vertices */
		background: repeating-conic-gradient(from 30deg, #0a505a 0deg 60deg, #06353b 60deg 120deg);
		animation:
			spin var(--period) linear var(--delay) infinite,
			hue var(--period) linear var(--delay) infinite;
	}
	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
	@keyframes hue {
		to {
			filter: hue-rotate(360deg);
		}
	}
</style>

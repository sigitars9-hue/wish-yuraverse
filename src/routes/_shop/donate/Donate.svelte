<script>
	import { fade } from 'svelte/transition';
	import { assets } from '$lib/store/app-stores';
	import { TRAKTEER_URL } from '$lib/helpers/donation';

	import ShopGroup from '../_shop-group.svelte';
	import ShopGroupItem from '../_shop-group-item.svelte';
</script>

<!-- Donasi Yuraverse: Trakteer saja -->
<div class="container">
	<ShopGroup>
		<ShopGroupItem>
			<a
				class="content trakteer"
				href={TRAKTEER_URL}
				target="_blank"
				rel="noopener noreferrer"
				in:fade={{ duration: 300 }}
			>
				<div
					style="display: flex;justify-content: center; align-items: center; width: 100%; height: 100%"
				>
					<div class="donate-icon">
						<img
							style="height: 2.2rem;"
							src={$assets[`donate-trakteer.png`]}
							alt="Trakteer"
						/>
						<img src={$assets[`donate-card.png`]} alt="Trakteer" />
					</div>
				</div>
				<span> Support Yuraverse on Trakteer </span>
			</a>
		</ShopGroupItem>
	</ShopGroup>
</div>

<style>
	.content {
		background-color: rgba(255, 255, 255, 0.8);
		height: 100%;
		width: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		border-radius: 1rem;
		padding: 1rem;
		text-align: center;
		transition: transform 0.1s;
	}

	.content:active {
		transform: scale(0.95);
	}

	.donate-icon {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
	}
	img {
		height: 1.5rem;
		margin: 0.2rem 0.5rem;
	}
	span {
		padding: 0.5rem;
	}

	.container {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: calc(100vh - 130px);
	}
	:global(.mobile) .container {
		height: calc(100vh - 60px);
	}

</style>

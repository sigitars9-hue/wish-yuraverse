<script>
	import { TRAKTEER_URL } from '$lib/helpers/donation';
	export let label = 'Donasi via Trakteer';
</script>

<a class="donate" href={TRAKTEER_URL} target="_blank" rel="noopener noreferrer">{label}</a>

<style>
	.donate {
		display: inline-block;
		padding: 0.4rem 1rem;
		border-radius: 50px;
		background: #e0ddd4;
		color: rgba(0, 0, 0, 0.8);
		text-decoration: none;
		font-size: 90%;
		transition: all 0.2s;
	}
	.donate:hover {
		box-shadow: rgb(160 175 190 / 60%) 0 0 7px 5px;
	}
</style>

<script lang="ts">
	import { mode, t } from "../../../stores";
	import { modeData, Stats } from "../../../utils";

	import Stat from "./Stat.svelte";
	export let data: Stats;

	let stats: [string, string | number][];
	$: {
		stats = [
			[$t("stats.played"), data.played],
			[$t("stats.winPct"), Math.round(((data.played - data.guesses.fail) / data.played) * 100) || 0],
			[
				$t("stats.averageGuesses"),
				(
					Object.entries(data.guesses).reduce((a, b) => {
						if (!isNaN(+b[0])) {
							return a + +b[0] * b[1];
						}
						return a;
					}, 0) / data.played || 0
				).toFixed(1),
			],
		];
		if (data.guesses.fail > 0) {
			stats.push([$t("stats.lost"), data.guesses.fail]);
		}
		if (data.hasStreak) {
			stats.push([$t("stats.currentStreak"), data.streak]);
			stats.push([$t("stats.maxStreak"), data.maxStreak]);
		}
	}
</script>

<h3>{$t("stats.title")} ({$t(`modes.${modeData.modes[$mode].name.toLowerCase()}`)})</h3>
<div>
	{#each stats as stat}
		<Stat name={stat[0]} stat={stat[1]} />
	{/each}
</div>

<style>
	div {
		display: flex;
		justify-content: center;
		gap: 8px;
	}
</style>

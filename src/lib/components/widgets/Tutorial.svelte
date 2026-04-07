<script lang="ts">
	import { COLS, ROWS } from "../../utils";
	import { t } from "../../stores";

	import { Tile } from "../board";
	export let visible: boolean;
</script>

<h3>{$t("tutorial.title")}</h3>
<div>{$t("tutorial.line1", { tries: ROWS })}</div>
<div>{$t("tutorial.line2", { letters: COLS })}</div>
<div>
	{$t("tutorial.line3")}
</div>
<div class:complete={visible} class="examples">
	<div><strong>{$t("tutorial.examples")}</strong></div>
	<div class="row">
		<Tile value="w" state="🟩" />
		<Tile value="e" state="🔳" />
		<Tile value="a" state="🔳" />
		<Tile value="r" state="🔳" />
		<Tile value="y" state="🔳" />
	</div>
	<div>{$t("tutorial.correct")}</div>
	<div class="row">
		<Tile value="p" state="🔳" />
		<Tile value="i" state="🟨" />
		<Tile value="l" state="🔳" />
		<Tile value="l" state="🔳" />
		<Tile value="s" state="🔳" />
	</div>
	<div>{$t("tutorial.present")}</div>
	<div class="row">
		<Tile value="v" state="🔳" />
		<Tile value="a" state="🔳" />
		<Tile value="g" state="🔳" />
		<Tile value="u" state="⬛" />
		<Tile value="e" state="🔳" />
	</div>
	<div>{$t("tutorial.absent")}</div>
</div>
<div>
	<!-- This part remains in English as it's attribution/technical, or could be semi-localized -->
	This is a recreation of the original <a
		href="https://www.nytimes.com/games/wordle/"
		target="_blank"
		rel="noreferrer">Wordle</a
	>
	by Josh Wardle with additional modes and features.
	<br /><br />
	Written with Svelte, in Typescript by
	<a href="https://github.com/MikhaD" target="_blank" rel="noreferrer">MikhaD</a>.
</div>

<style lang="scss">
	div {
		margin: 14px 0;
	}
	.examples {
		border-top: 1px solid var(--border-primary);
		border-bottom: 1px solid var(--border-primary);
		:global(.row > *) {
			height: 100%;
			aspect-ratio: 1;
		}
		&:not(.complete) :global(.row .back) {
			transition-delay: 0.3s;
		}
	}
	.row {
		height: 40px;
		display: flex;
		gap: 4px;
	}
</style>

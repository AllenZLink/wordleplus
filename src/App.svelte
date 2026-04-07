<script lang="ts">
	import {
		modeData,
		seededRandomInt,
		Stats,
		GameState,
		Settings,
		LetterStates,
		getWordNumber,
		words,
	} from "./lib/utils";
	import Game from "./lib/components/Game.svelte";
	import { letterStates, settings, mode, locale } from "./lib/stores";
	import { GameMode } from "./lib/enums";
	import { Toaster } from "./lib/components/widgets";
	import { setContext } from "svelte";

	export let version: string;
	setContext("version", version);
	localStorage.setItem("version", version);
	let stats: Stats;
	let word: string;
	let state: GameState;
	let toaster: Toaster;

	document.title = "Wordle+ | An infinite word guessing game";

	settings.set(new Settings(localStorage.getItem("settings")));
	settings.subscribe((s) => localStorage.setItem("settings", JSON.stringify(s)));

	const hash = window.location.hash.slice(1).split("/");
	const modeVal: GameMode = !isNaN(GameMode[hash[0]])
		? GameMode[hash[0]]
		: +localStorage.getItem("mode") || modeData.default;
	mode.set(modeVal);
	// If this is a link to a specific word make sure that that is the word
	if (!isNaN(+hash[1]) && +hash[1] < getWordNumber(modeVal)) {
		modeData.modes[modeVal].seed =
			(+hash[1] - 1) * modeData.modes[modeVal].unit + modeData.modes[modeVal].start;
		modeData.modes[modeVal].historical = true;
	}

	$: {
		const m = $mode;
		const l = $locale;
		localStorage.setItem("mode", `${m}`);
		window.location.hash = GameMode[m];
		stats = new Stats(localStorage.getItem(`stats-${l}-${m}`) || m);
		word = words.words[seededRandomInt(0, words.words.length, modeData.modes[m].seed)];
		if (modeData.modes[m].historical) {
			state = new GameState(m, localStorage.getItem(`state-${l}-${m}-h`));
		} else {
			state = new GameState(m, localStorage.getItem(`state-${l}-${m}`));
		}
		// Set the letter states when data for a new game mode is loaded so the keyboard is correct
		letterStates.set(new LetterStates(state.board));
	}

	$: saveState(state, $mode, $locale);
	function saveState(state: GameState, m: GameMode, l: string) {
		if (state) {
			if (modeData.modes[m].historical) {
				localStorage.setItem(`state-${l}-${m}-h`, state.toString());
			} else {
				localStorage.setItem(`state-${l}-${m}`, state.toString());
			}
		}
	}
</script>

<Toaster bind:this={toaster} />
{#if toaster && state}
	<Game {stats} bind:word {toaster} bind:game={state} />
{/if}

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		height: 100vh;
		width: 100vw;
		overflow: hidden;
		background-color: var(--bg-primary);
		color: var(--fg-primary);
		font-family: var(--font-primary);
	}
</style>

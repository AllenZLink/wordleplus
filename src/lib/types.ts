import type { GameMode } from "./enums";

/** A list of words of the same length */
export type Words = WordData & {
	contains: (word: string) => boolean;
};

export type WordData = {
	/** A list of possible words to guess */
	words: string[];
	/** A list of words that are valid when input by the user but will never get chosen as the word to guess */
	valid: string[];
};

export type RowData = {
	length: number;
	guess: number;
};

export type LetterState = "🔳" | "⬛" | "🟨" | "🟩";

export type GameBoard = {
	words: string[],
	state: LetterState[][],
};

export type SettingType = "switch" | "dropdown" | "custom";

export type DictionaryEntry = {
	word: string;
	phonetic: string;
	phonetics: Phonetic[];
	origin: string;
	meanings: Meaning[];
};

export type Meaning = {
	partOfSpeech: string;
	definitions: Definition[];
};

export type Definition = {
	definition: string;
	synonyms: string[];
	antonyms: any[];
	example?: string;
};

export type Phonetic = {
	text: string;
	audio: string;
};

export type Guesses = {
	"1": number;
	"2": number;
	"3": number;
	"4": number;
	"5": number;
	"6": number;
	"fail": number;
};

export type ModeData = {
	default: GameMode,
	modes: Mode[],
};

export type Mode = {
	name: string,
	unit: number,
	start: number,
	seed: number,
	historical: boolean,
	icon?: string,
	streak?: boolean,
	useTimeZone?: boolean,
};

export type HardModeData = {
	pos: number,
	char: string,
	type: "🟩" | "🟨" | "⬛",
};

export type Subscriber<T> = [(val: T) => void, (val?: T) => void];

export type Direction = "top" | "right" | "bottom" | "left";

export type Swipe = CustomEvent<{ direction: Direction; }>;
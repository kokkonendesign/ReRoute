// Voice in and out with the browser's built-in Web Speech API.
// Dictation works in Chrome, Edge and Safari; Firefox has no speech recognition,
// so the mic button hides itself there.

export const LANGUAGES: Record<string, string> = {
	auto: '',
	English: 'en-GB',
	Suomi: 'fi-FI',
	Svenska: 'sv-SE',
	Deutsch: 'de-DE',
	Español: 'es-ES',
	Français: 'fr-FR',
	한국어: 'ko-KR',
	日本語: 'ja-JP'
};

export function speechLang(language: string): string {
	return LANGUAGES[language] || (typeof navigator !== 'undefined' ? navigator.language : 'en-GB');
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecognition = any;

function recognitionCtor(): (new () => AnyRecognition) | null {
	if (typeof window === 'undefined') return null;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const w = window as any;
	return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const canDictate = () => recognitionCtor() !== null;
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export interface Dictation {
	start(): void;
	stop(): void;
}

export function createDictation(
	lang: string,
	onText: (finalText: string, interim: string) => void,
	onListening: (listening: boolean) => void,
	onError: (message: string) => void
): Dictation | null {
	const Ctor = recognitionCtor();
	if (!Ctor) return null;
	const rec = new Ctor();
	rec.lang = lang;
	rec.continuous = true;
	rec.interimResults = true;
	let finalText = '';

	rec.onresult = (event: AnyRecognition) => {
		let interim = '';
		for (let i = event.resultIndex; i < event.results.length; i++) {
			const result = event.results[i];
			if (result.isFinal) finalText += result[0].transcript;
			else interim += result[0].transcript;
		}
		onText(finalText.trim(), interim.trim());
	};
	rec.onstart = () => onListening(true);
	rec.onend = () => onListening(false);
	rec.onerror = (event: AnyRecognition) =>
		onError(event.error === 'not-allowed' ? 'Microphone permission was denied.' : `Voice input stopped (${event.error}).`);

	return {
		start() {
			finalText = '';
			rec.start();
		},
		stop() {
			rec.stop();
		}
	};
}

export function speak(text: string, lang: string, onEnd: () => void): void {
	if (!canSpeak()) return onEnd();
	window.speechSynthesis.cancel();
	const utterance = new SpeechSynthesisUtterance(text);
	if (lang) utterance.lang = lang;
	utterance.onend = onEnd;
	utterance.onerror = onEnd;
	window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
	if (canSpeak()) window.speechSynthesis.cancel();
}

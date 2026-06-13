window.AudioContext = window.AudioContext || window.webkitAudioContext;

// ==========================================
// Global Synthesizer State (Alpine.js Data Model)
// ==========================================
let datas = {
	'loading': true,
	init() {
		setTimeout(() => {
			this.loading = false;
		}, 800);
	},
	'master_gain': 0.25,
	'vintage_amount': 0,
	'lfo_type': 'sine',
	'lfo_speed': 8,
	'lfo_depth': 10,
	'lfo_targets': {
		'pitch': true,
		'hpf': false,
		'lpf': false,
		'pwm': false
	},
	'poly_mod': {
		'env_to_pitch': 0
	},
	'active_oscillators': [
		{ id: 1, type: 'sawtooth', level: 1.0, detune: 0, width: 0 }
	],
	'osc_counter': 1,
	'env': {
		attack: 0.05,
		hold: 0.0,
		decay: 0.2,
		sustain: 0.7,
		release: 0.3
	},
	'filter_env': {
		attack: 0.05,
		hold: 0.0,
		decay: 0.2,
		sustain: 0.0,
		release: 0.3
	},
	'delay': {
		'time': 0.15,
		'dry': 1,
		'wet': 1,
		'feedback': 0.5
	},
	'comp': {
		'threshold': -50,
		'knee': 40,
		'ratio': 12,
		'attack': 0,
		'release': 0.25
	},
	'distortion': 0,
	'hpf': {
		'frequency': 20,
		'env_amount': 0,
		'Q': 1
	},
	'lpf': {
		'frequency': 20000,
		'env_amount': 0,
		'Q': 1,
		'key_tracking': 0.5
	},
	'selected_preset': 0,
	'presets': [
		{
			name: 'Basic Sawtooth',
			lfo_type: 'sine', lfo_speed: 8, lfo_depth: 10,
			lfo_targets: { pitch: true, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0,
			active_oscillators: [
				{ id: 1, type: 'sawtooth', level: 1.0, detune: 0, width: 0 }
			],
			env: { attack: 0.05, hold: 0.0, decay: 0.2, sustain: 0.7, release: 0.3 },
			filter_env: { attack: 0.05, hold: 0.0, decay: 0.3, sustain: 0.0, release: 0.3 },
			delay: { time: 0.15, dry: 1, wet: 1, feedback: 0.5 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 20000, env_amount: 0, Q: 6.0 },
			distortion: 0
		},
		{
			name: 'Fat Brass',
			lfo_type: 'sine', lfo_speed: 4, lfo_depth: 15,
			lfo_targets: { pitch: true, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 800 }, vintage_amount: 0.3,
			active_oscillators: [
				{ id: 1, type: 'sawtooth', level: 0.7, detune: -10, width: 0 },
				{ id: 2, type: 'sawtooth', level: 0.7, detune: 10, width: 0 },
				{ id: 3, type: 'sawtooth', level: 0.5, detune: -1200, width: 0 }
			],
			env: { attack: 0.08, hold: 0.0, decay: 0.5, sustain: 0.6, release: 0.4 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.4, sustain: 0.2, release: 0.3 },
			delay: { time: 0.3, dry: 1, wet: 0.4, feedback: 0.3 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 800, env_amount: 4000, Q: 6.0 },
			distortion: 0
		},
		{
			name: 'Pluck Synth',
			lfo_type: 'sine', lfo_speed: 5, lfo_depth: 0,
			lfo_targets: { pitch: false, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0,
			active_oscillators: [
				{ id: 1, type: 'square', level: 0.8, detune: 0, width: 0 },
				{ id: 2, type: 'triangle', level: 1.0, detune: 700, width: 0 }
			],
			env: { attack: 0.0, hold: 0.0, decay: 0.2, sustain: 0.0, release: 0.1 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.15, sustain: 0.0, release: 0.1 },
			delay: { time: 0.4, dry: 1, wet: 0.6, feedback: 0.6 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 400, env_amount: 3000, Q: 8.0 },
			distortion: 0.1
		},
		{
			name: 'Distorted Lead',
			lfo_type: 'sine', lfo_speed: 6, lfo_depth: 20,
			lfo_targets: { pitch: true, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.1,
			active_oscillators: [
				{ id: 1, type: 'sawtooth', level: 0.8, detune: 0, width: 0 },
				{ id: 2, type: 'square', level: 0.6, detune: 5, width: 0.3 }
			],
			env: { attack: 0.05, hold: 0.0, decay: 0.3, sustain: 0.8, release: 0.2 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.2, sustain: 0.3, release: 0.2 },
			delay: { time: 0.2, dry: 1, wet: 0.5, feedback: 0.4 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 1500, env_amount: 3000, Q: 6.0 },
			distortion: 0.8
		},
		{
			name: 'Piano',
			lfo_type: 'sine', lfo_speed: 0, lfo_depth: 0,
			lfo_targets: { pitch: false, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.08,
			active_oscillators: [
				{ id: 1, type: 'sine', level: 1.0, detune: 0, width: 0 },      // 基音
				{ id: 2, type: 'sine', level: 0.55, detune: 1200, width: 0 },   // 第2倍音（1oct上）
				{ id: 3, type: 'sine', level: 0.28, detune: 1902, width: 0 },   // 第3倍音（1oct+5度）
				{ id: 4, type: 'sine', level: 0.14, detune: 2400, width: 0 },   // 第4倍音（2oct上）
				{ id: 5, type: 'sine', level: 0.07, detune: 2786, width: 0 },   // 第5倍音
				{ id: 6, type: 'noise', level: 0.06, detune: 0, width: 0 }      // ハンマーの打撃音
			],
			env: { attack: 0.005, hold: 0.0, decay: 2.5, sustain: 0.0, release: 0.8 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.8, sustain: 0.0, release: 0.4 },
			delay: { time: 0.0, dry: 1, wet: 0, feedback: 0 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 800, env_amount: 5000, Q: 5.0, key_tracking: 0.7 },
			distortion: 0
		},
		{
			name: 'PWM Strings',
			lfo_type: 'sine', lfo_speed: 1.5, lfo_depth: 200,
			lfo_targets: { pitch: false, hpf: false, lpf: false, pwm: true },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.4,
			active_oscillators: [
				{ id: 1, type: 'square', level: 0.6, detune: -10, width: 0.1 },
				{ id: 2, type: 'square', level: 0.6, detune: 0, width: -0.1 },
				{ id: 3, type: 'square', level: 0.6, detune: 10, width: 0.2 }
			],
			env: { attack: 0.5, hold: 0.0, decay: 0.5, sustain: 0.8, release: 0.8 },
			filter_env: { attack: 0.3, hold: 0.0, decay: 0.5, sustain: 0.5, release: 0.5 },
			delay: { time: 0.35, dry: 1, wet: 0.3, feedback: 0.4 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 3000, env_amount: 2000, Q: 5.5 },
			distortion: 0
		},
		{
			name: 'Moog Style',
			lfo_type: 'sine', lfo_speed: 5, lfo_depth: 5,
			lfo_targets: { pitch: true, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.2,
			active_oscillators: [
				{ id: 1, type: 'sawtooth', level: 1.0, detune: 0, width: 0 },
				{ id: 2, type: 'sawtooth', level: 0.9, detune: 7, width: 0 },
				{ id: 3, type: 'square', level: 0.3, detune: -5, width: 0 }
			],
			env: { attack: 0.005, hold: 0.0, decay: 0.18, sustain: 0.35, release: 0.25 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.25, sustain: 0.1, release: 0.2 },
			delay: { time: 0.0, dry: 1, wet: 0, feedback: 0 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 300, env_amount: 3000, Q: 7.0 },
			distortion: 0.3
		},
		{
			name: 'Rock Organ',
			lfo_type: 'sine', lfo_speed: 0, lfo_depth: 0,
			lfo_targets: { pitch: false, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0,
			active_oscillators: [
				{ id: 1, type: 'sine', level: 1.0, detune: 0, width: 0 },
				{ id: 2, type: 'sine', level: 0.9, detune: 0, width: 0 },
				{ id: 3, type: 'sine', level: 0.8, detune: 0, width: 0 },
				{ id: 4, type: 'sine', level: 0.6, detune: 0, width: 0 },
				{ id: 5, type: 'sine', level: 0.5, detune: 0, width: 0 },
				{ id: 6, type: 'sine', level: 0.3, detune: 0, width: 0 },
				{ id: 7, type: 'sine', level: 0.2, detune: 0, width: 0 }
			],
			env: { attack: 0.005, hold: 0.0, decay: 0.0, sustain: 1.0, release: 0.05 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.0, sustain: 1.0, release: 0.05 },
			delay: { time: 0.0, dry: 1, wet: 0, feedback: 0 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 20000, env_amount: 0, Q: 5.0 },
			distortion: 0.35
		},
		{
			name: 'Rhodes Piano',
			lfo_type: 'sine', lfo_speed: 3.5, lfo_depth: 6,
			lfo_targets: { pitch: true, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.1,
			active_oscillators: [
				{ id: 1, type: 'triangle', level: 1.0, detune: 0, width: 0 },
				{ id: 2, type: 'sine', level: 0.8, detune: 2, width: 0 },
				{ id: 3, type: 'sine', level: 0.4, detune: 1200, width: 0 },
				{ id: 4, type: 'noise', level: 0.08, detune: 0, width: 0 }
			],
			env: { attack: 0.01, hold: 0.0, decay: 2.0, sustain: 0.0, release: 0.5 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 1.5, sustain: 0.0, release: 0.3 },
			delay: { time: 0.3, dry: 1, wet: 0.15, feedback: 0.2 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 1500, env_amount: 2500, Q: 5.5 },
			distortion: 0.05
		},
		{
			name: 'Marimba',
			lfo_type: 'sine', lfo_speed: 0, lfo_depth: 0,
			lfo_targets: { pitch: false, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0,
			active_oscillators: [
				{ id: 1, type: 'triangle', level: 1.0, detune: 0, width: 0 },
				{ id: 2, type: 'sine', level: 0.6, detune: 2400, width: 0 },
				{ id: 3, type: 'noise', level: 0.12, detune: 0, width: 0 }
			],
			env: { attack: 0.005, hold: 0.0, decay: 0.25, sustain: 0.0, release: 0.2 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.2, sustain: 0.0, release: 0.15 },
			delay: { time: 0.15, dry: 1, wet: 0.15, feedback: 0.1 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 2000, env_amount: 4000, Q: 5.0 },
			distortion: 0
		},
		{
			name: 'Mellotron Flute',
			lfo_type: 'sine', lfo_speed: 4.2, lfo_depth: 12,
			lfo_targets: { pitch: true, hpf: false, lpf: false, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.7,
			active_oscillators: [
				{ id: 1, type: 'sine', level: 1.0, detune: 0, width: 0 },       // フルートの純音に近い基音
				{ id: 2, type: 'triangle', level: 0.15, detune: 3, width: 0 },   // わずかな倍音と微妙なうなり
				{ id: 3, type: 'sine', level: 0.08, detune: 1200, width: 0 },    // 1オクターブ上の弱い倍音（息の明るさ）
				{ id: 4, type: 'noise', level: 0.03, detune: 0, width: 0 }       // テープヒス＋息のノイズ
			],
			env: { attack: 0.12, hold: 0.0, decay: 0.0, sustain: 1.0, release: 0.35 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.0, sustain: 1.0, release: 0.3 },
			delay: { time: 0.3, dry: 1, wet: 0.15, feedback: 0.2 },
			hpf: { frequency: 20, env_amount: 0, Q: 0.7 },     // テープ再生の低域カット（フルートに低音は無い）
			lpf: { frequency: 2800, env_amount: 0, Q: 5.0 },     // テープ再生の高域カット（ローファイ感）
			distortion: 0.05                                       // テープの磁気飽和感
		},
		{
			name: 'Filter Wah',
			lfo_type: 'triangle', lfo_speed: 3, lfo_depth: 400,
			lfo_targets: { pitch: false, hpf: false, lpf: true, pwm: false },
			poly_mod: { env_to_pitch: 0 }, vintage_amount: 0.15,
			active_oscillators: [
				{ id: 1, type: 'sawtooth', level: 0.8, detune: 0, width: 0 },
				{ id: 2, type: 'square', level: 0.5, detune: -7, width: 0.2 }
			],
			env: { attack: 0.05, hold: 0.0, decay: 0.3, sustain: 0.9, release: 0.3 },
			filter_env: { attack: 0.0, hold: 0.0, decay: 0.0, sustain: 1.0, release: 0.2 },
			delay: { time: 0.0, dry: 1, wet: 0, feedback: 0 },
			hpf: { frequency: 20, env_amount: 0, Q: 1 },
			lpf: { frequency: 600, env_amount: 0, Q: 8.0 },
			distortion: 0.15
		}
	]
};

let playnote = {};

// ==========================================
// Web Audio Context & Node Routing Setup
// ==========================================
const ctx = new AudioContext();

const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
const noiseOutput = noiseBuffer.getChannelData(0);
for (let i = 0; i < noiseOutput.length; i++) {
	noiseOutput[i] = Math.random() * 2 - 1;
}

// Analyser for oscilloscope visualization
const analyser = ctx.createAnalyser();
analyser.fftSize = 512;
const canvas1 = document.querySelector('#waveform1');
const canvasContext = canvas1.getContext('2d');
const padElement = document.getElementById('xy-pad');
const noteElement = document.getElementById('xy-note');
const pitchElement = document.getElementById('xy-pitch');
const filterElement = document.getElementById('xy-filter');

const gainNode = ctx.createGain();
gainNode.gain.value = datas.master_gain;

// LFO setup
const lfo = ctx.createOscillator();
lfo.start();

const lfoPitchDepth = ctx.createGain();
lfoPitchDepth.gain.value = datas.lfo_depth;

const lfoFilterDepth = ctx.createGain();
lfoFilterDepth.gain.value = datas.lfo_depth * 50;

const lfoPwmDepth = ctx.createGain();
lfoPwmDepth.gain.value = datas.lfo_depth * 0.002;

lfo.connect(lfoPitchDepth);
lfo.connect(lfoFilterDepth);
lfo.connect(lfoPwmDepth);

const pwmCurve = new Float32Array(4096);
for (let i = 0; i < 4096; i++) {
	pwmCurve[i] = (i < 2048) ? -1 : 1;
}

// Delay effect nodes
const delay = ctx.createDelay(5.0);
const dry = ctx.createGain();
const wet = ctx.createGain();
const feedback = ctx.createGain();

delay.delayTime.value = datas.delay.time;
dry.gain.value = datas.delay.dry;
wet.gain.value = datas.delay.wet;
feedback.gain.value = datas.delay.feedback;

// Distortion node
const distortion = ctx.createWaveShaper();
distortion.curve = makeDistortionCurve(datas.distortion);
distortion.oversample = '4x';

// Master Compressor node
const compressor = ctx.createDynamicsCompressor();
compressor.threshold.setValueAtTime(-50, ctx.currentTime);
compressor.knee.setValueAtTime(40, ctx.currentTime);
compressor.ratio.setValueAtTime(12, ctx.currentTime);
compressor.attack.setValueAtTime(0, ctx.currentTime);
compressor.release.setValueAtTime(0.25, ctx.currentTime);

// Routing setup
distortion.connect(gainNode);
dry.connect(gainNode);
delay.connect(wet);
wet.connect(gainNode);
delay.connect(feedback);
feedback.connect(delay);
gainNode.connect(compressor);
gainNode.connect(analyser);
compressor.connect(ctx.destination);

// ==========================================
// Synthesizer Audio Engine Functions
// ==========================================
function resumeAudioContext() {
	if (ctx && ctx.state === 'suspended') {
		ctx.resume();
	}
}

function keyPlay(id, key) {
	if (playnote[id] && playnote[id].isPlaying) {
		return;
	}

	playnote[id] = {
		'isPlaying': true,
		'nodes': []
	};

	lfo.type = datas.lfo_type;
	lfo.frequency.value = datas.lfo_speed;

	let vintage = datas.vintage_amount || 0;
	let now = ctx.currentTime;
	
	// Create voice filters
	let voiceHPF = ctx.createBiquadFilter();
	voiceHPF.type = 'highpass';
	voiceHPF.Q.setValueAtTime(datas.hpf.Q, now);

	let voiceLPF = ctx.createBiquadFilter();
	voiceLPF.type = 'lowpass';
	voiceLPF.Q.setValueAtTime(datas.lpf.Q, now);

	function applyEnv(filterNode, conf, vintageFreqOffset) {
		let baseFreq = conf.frequency + vintageFreqOffset;
		baseFreq = Math.max(0, Math.min(24000, baseFreq));
		let envAmount = conf.env_amount;
		let peakFreq = baseFreq + envAmount;
		peakFreq = Math.max(0, Math.min(24000, peakFreq));

		filterNode.frequency.setValueAtTime(baseFreq, now);
		filterNode.frequency.linearRampToValueAtTime(peakFreq, now + datas.filter_env.attack);
		filterNode.frequency.setValueAtTime(peakFreq, now + datas.filter_env.attack + datas.filter_env.hold);
		let sustainFreq = baseFreq + (envAmount * datas.filter_env.sustain);
		sustainFreq = Math.max(0, Math.min(24000, sustainFreq));
		filterNode.frequency.linearRampToValueAtTime(sustainFreq, now + datas.filter_env.attack + datas.filter_env.hold + datas.filter_env.decay);
	}

	let hpfVintageShift = (Math.random() * 2 - 1) * 200 * vintage;
	let lpfVintageShift = (Math.random() * 2 - 1) * 200 * vintage;
	let lpfTrackingOffset = (key - 261.6) * (datas.lpf.key_tracking || 0);

	applyEnv(voiceHPF, datas.hpf, hpfVintageShift);
	applyEnv(voiceLPF, datas.lpf, lpfVintageShift + lpfTrackingOffset);

	if (datas.lfo_targets.hpf) {
		lfoFilterDepth.connect(voiceHPF.frequency);
	}
	if (datas.lfo_targets.lpf) {
		lfoFilterDepth.connect(voiceLPF.frequency);
	}

	voiceHPF.connect(voiceLPF);
	voiceLPF.connect(distortion);
	voiceLPF.connect(dry);
	voiceLPF.connect(delay);

	playnote[id].hpf = voiceHPF;
	playnote[id].hpfBaseFreq = datas.hpf.frequency + hpfVintageShift;
	playnote[id].lpf = voiceLPF;
	playnote[id].lpfBaseFreq = datas.lpf.frequency + lpfVintageShift;

	// Instantiate Oscillators
	datas.active_oscillators.forEach(oscConfig => {
		let ocr;
		let lvl = ctx.createGain();
		let pwmOffset = null;

		if (oscConfig.type === 'noise') {
			ocr = ctx.createBufferSource();
			ocr.buffer = noiseBuffer;
			ocr.loop = true;
			if (ocr.detune) {
				ocr.detune.value = oscConfig.detune;
			}
			ocr.connect(lvl);
		} else if (oscConfig.type === 'square') {
			ocr = ctx.createOscillator();
			ocr.type = 'sawtooth';
			ocr.frequency.value = key;
			ocr.detune.value = oscConfig.detune;

			let pwmShaper = ctx.createWaveShaper();
			pwmShaper.curve = pwmCurve;
			pwmShaper.oversample = '4x';

			pwmOffset = ctx.createConstantSource();
			pwmOffset.offset.value = oscConfig.width || 0;
			pwmOffset.start(now);

			ocr.connect(pwmShaper);
			pwmOffset.connect(pwmShaper);
			pwmShaper.connect(lvl);

			if (datas.lfo_targets.pwm) {
				lfoPwmDepth.connect(pwmOffset.offset);
			}
		} else {
			ocr = ctx.createOscillator();
			ocr.type = oscConfig.type;
			ocr.frequency.value = key;
			ocr.detune.value = oscConfig.detune;
			ocr.connect(lvl);
		}

		lvl.gain.setValueAtTime(0, now);
		// Attack
		lvl.gain.linearRampToValueAtTime(oscConfig.level, now + datas.env.attack);
		// Hold
		lvl.gain.setValueAtTime(oscConfig.level, now + datas.env.attack + datas.env.hold);
		// Decay
		let sustainGain = oscConfig.level * datas.env.sustain;
		lvl.gain.linearRampToValueAtTime(sustainGain, now + datas.env.attack + datas.env.hold + datas.env.decay);

		// Pitch Poly Mod / Vintage Detuning
		let oscVintageDetune = (Math.random() * 2 - 1) * 30 * vintage;
		let baseDetune = oscConfig.detune + oscVintageDetune;
		if (ocr.detune) {
			let polyModAmount = datas.poly_mod.env_to_pitch;
			let peakDetune = baseDetune + polyModAmount;
			ocr.detune.setValueAtTime(baseDetune, now);
			ocr.detune.linearRampToValueAtTime(peakDetune, now + datas.filter_env.attack);
			ocr.detune.setValueAtTime(peakDetune, now + datas.filter_env.attack + datas.filter_env.hold);
			let sustainDetune = baseDetune + (polyModAmount * datas.filter_env.sustain);
			ocr.detune.linearRampToValueAtTime(sustainDetune, now + datas.filter_env.attack + datas.filter_env.hold + datas.filter_env.decay);
		}

		lvl.connect(voiceHPF);

		if (datas.lfo_targets.pitch && ocr.frequency) {
			lfoPitchDepth.connect(ocr.frequency);
		}

		ocr.start(0);
		playnote[id]['nodes'].push({ ocr: ocr, lvl: lvl, pwmOffset: pwmOffset, baseDetune: baseDetune });
	});


}

function keyStop(id) {
	if (playnote[id] && playnote[id]['nodes']) {
		let now = ctx.currentTime;
		let releaseTime = Math.max(0.01, datas.env.release);
		let filterReleaseTime = Math.max(0.01, datas.filter_env.release);

		let voiceHPF = playnote[id].hpf;
		if (voiceHPF) {
			voiceHPF.frequency.cancelScheduledValues(now);
			voiceHPF.frequency.setValueAtTime(voiceHPF.frequency.value, now);
			voiceHPF.frequency.linearRampToValueAtTime(playnote[id].hpfBaseFreq || datas.hpf.frequency, now + filterReleaseTime);
		}
		let voiceLPF = playnote[id].lpf;
		if (voiceLPF) {
			voiceLPF.frequency.cancelScheduledValues(now);
			voiceLPF.frequency.setValueAtTime(voiceLPF.frequency.value, now);
			voiceLPF.frequency.linearRampToValueAtTime(playnote[id].lpfBaseFreq || datas.lpf.frequency, now + filterReleaseTime);
		}

		playnote[id]['nodes'].forEach(node => {
			node.lvl.gain.cancelScheduledValues(now);
			node.lvl.gain.setValueAtTime(node.lvl.gain.value, now);
			node.lvl.gain.linearRampToValueAtTime(0, now + releaseTime);

			if (node.ocr.detune) {
				node.ocr.detune.cancelScheduledValues(now);
				node.ocr.detune.setValueAtTime(node.ocr.detune.value, now);
				node.ocr.detune.linearRampToValueAtTime(node.baseDetune, now + filterReleaseTime);
			}

			node.ocr.stop(now + releaseTime);
			if (node.pwmOffset) {
				node.pwmOffset.stop(now + releaseTime);
			}
		});

		// Async cleanup to prevent audio leaks
		let maxRelease = Math.max(releaseTime, filterReleaseTime);
		let nodesToDisconnect = [...playnote[id]['nodes']];
		let hpfToDisconnect = voiceHPF;
		let lpfToDisconnect = voiceLPF;

		setTimeout(() => {
			if (hpfToDisconnect) {
				try {
					lfoFilterDepth.disconnect(hpfToDisconnect.frequency);
				} catch (e) { }
				try {
					hpfToDisconnect.disconnect();
				} catch (e) { }
			}
			if (lpfToDisconnect) {
				try {
					lfoFilterDepth.disconnect(lpfToDisconnect.frequency);
				} catch (e) { }
				try {
					lpfToDisconnect.disconnect();
				} catch (e) { }
			}
			nodesToDisconnect.forEach(node => {
				try {
					if (node.ocr) {
						if (node.ocr.frequency) {
							lfoPitchDepth.disconnect(node.ocr.frequency);
						}
						node.ocr.disconnect();
					}
				} catch (e) { }
				try {
					if (node.lvl) {
						node.lvl.disconnect();
					}
				} catch (e) { }
				try {
					if (node.pwmOffset) {
						lfoPwmDepth.disconnect(node.pwmOffset.offset);
						node.pwmOffset.disconnect();
					}
				} catch (e) { }
			});
		}, maxRelease * 1000 + 100);

		playnote[id]['isPlaying'] = false;
	}
}

function keyStopAll() {
	Object.keys(playnote).forEach(function (key) {
		keyStop(key);
	});
	playnote = {};
}

// ==========================================
// Preset Load & State Sync Listeners
// ==========================================
function changeLfoType() {
	lfo.type = datas.lfo_type;
}

function changeLfoSpeed() {
	lfo.frequency.value = datas.lfo_speed;
}

// Resync LFO depth configurations
function changeLfoDepth() {
	lfoPitchDepth.gain.value = datas.lfo_depth;
	lfoFilterDepth.gain.value = datas.lfo_depth * 50;
	lfoPwmDepth.gain.value = datas.lfo_depth * 0.002;
}

function changeDelayTime() {
	delay.delayTime.value = datas.delay.time;
}

function changeDelayDry() {
	dry.gain.value = datas.delay.dry;
}

function changeDelayWet() {
	wet.gain.value = datas.delay.wet;
}

function changeDelayFeedback() {
	feedback.gain.value = datas.delay.feedback;
}

function changeFilterQ() {
	Object.values(playnote).forEach(note => {
		if (note.hpf) note.hpf.Q.value = datas.hpf.Q;
		if (note.lpf) note.lpf.Q.value = datas.lpf.Q;
	});
}

function changeDistortion() {
	distortion.curve = makeDistortionCurve(datas.distortion);
}

function loadPreset(state) {
	if (!state) state = datas;
	let p = state.presets[state.selected_preset];
	state.lfo_type = p.lfo_type;
	state.lfo_speed = p.lfo_speed;
	state.lfo_depth = p.lfo_depth;
	if (p.lfo_targets) {
		state.lfo_targets = JSON.parse(JSON.stringify(p.lfo_targets));
		if (state.lfo_targets.pwm === undefined) state.lfo_targets.pwm = false;
	} else {
		state.lfo_targets = { pitch: true, hpf: false, lpf: false, pwm: false };
	}

	if (p.poly_mod) {
		state.poly_mod = JSON.parse(JSON.stringify(p.poly_mod));
	} else {
		state.poly_mod = { env_to_pitch: 0 };
	}

	if (p.vintage_amount !== undefined) {
		state.vintage_amount = p.vintage_amount;
	} else {
		state.vintage_amount = 0;
	}

	state.active_oscillators = JSON.parse(JSON.stringify(p.active_oscillators));
	let maxId = 0;
	state.active_oscillators.forEach(o => {
		if (o.id > maxId) maxId = o.id;
		if (o.width === undefined) o.width = 0;
	});
	state.osc_counter = maxId;

	state.env = JSON.parse(JSON.stringify(p.env));
	if (p.filter_env) {
		state.filter_env = JSON.parse(JSON.stringify(p.filter_env));
	} else {
		state.filter_env = { attack: 0.05, hold: 0.0, decay: 0.2, sustain: 0.0, release: 0.3 };
	}
	state.delay = JSON.parse(JSON.stringify(p.delay));

	if (p.filter) {
		state.lpf = { frequency: p.filter.frequency, Q: p.filter.Q, env_amount: p.filter.env_amount || 0, key_tracking: 0.5 };
		state.hpf = { frequency: 20, Q: 1, env_amount: 0 };
	} else if (p.lpf && p.hpf) {
		state.lpf = JSON.parse(JSON.stringify(p.lpf));
		if (state.lpf.key_tracking === undefined) state.lpf.key_tracking = 0.5;
		state.hpf = JSON.parse(JSON.stringify(p.hpf));
	}

	state.distortion = p.distortion;

	// Resync all nodes
	changeLfoType();
	changeLfoSpeed();
	changeLfoDepth();
	changeDelayTime();
	changeDelayDry();
	changeDelayWet();
	changeDelayFeedback();
	changeFilterQ();
	changeDistortion();
}

function makeDistortionCurve(amount) {
	if ((amount > 0) && (amount < 1)) {
		const curves = new Float32Array(4096);
		const k = (2 * amount) / (1 - amount);
		for (let i = 0; i < 4096; i++) {
			const x = (((i - 0) * (2) / (4096)) + (-1));
			curves[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
		}
		return curves;
	} else {
		return null;  // Clean bypass
	}
}

// ==========================================
// Canvas Oscilloscope Drawing Code
// ==========================================
function resizeCanvases() {
	if (!padElement) return;
	const rect = padElement.getBoundingClientRect();
	canvas1.width = rect.width;
	canvas1.height = rect.height;
	canvasContext.strokeStyle = "rgba(0, 255, 0, 0.4)";
	canvasContext.lineWidth = 2;
}
resizeCanvases();

function draw() {
	// Sound Wave (Time Domain) as Pad Background
	const times = new Uint8Array(analyser.fftSize);
	analyser.getByteTimeDomainData(times);
	
	canvasContext.clearRect(0, 0, canvas1.width, canvas1.height);
	
	canvasContext.beginPath();
	for (let i = 0, len = times.length; i < len; i++) {
		const x = (i / len) * canvas1.width;
		const y = (1 - (times[i] / 255)) * canvas1.height;
		if (i === 0) {
			canvasContext.moveTo(x, y);
		} else {
			canvasContext.lineTo(x, y);
		}
	}
	canvasContext.stroke();

	requestAnimationFrame(draw);
}

// Start visualizer loop
requestAnimationFrame(draw);
window.addEventListener('resize', resizeCanvases);



// ==========================================
// XY Pad Controller Handlers & Event Bindings
// ==========================================
const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
function getNoteName(frequency) {
	if (frequency <= 0) return "-";
	const midiNote = Math.round(12 * Math.log2(frequency / 440) + 69);
	const name = NOTE_NAMES[((midiNote % 12) + 12) % 12];
	const octave = Math.floor(midiNote / 12) - 1;
	return `${name}${octave}`;
}

function updatePadVoice(id, pitchFreq, filterFreq) {
	const voice = playnote[id];
	if (voice && voice.isPlaying) {
		const now = ctx.currentTime;
		voice.nodes.forEach(node => {
			if (node.ocr && node.ocr.frequency) {
				node.ocr.frequency.cancelScheduledValues(now);
				node.ocr.frequency.setValueAtTime(pitchFreq, now);
			}
		});
		if (voice.lpf) {
			voice.lpf.frequency.cancelScheduledValues(now);
			voice.lpf.frequency.setValueAtTime(filterFreq, now);
		}
	}
}


// Store active pointers: { pointerId: { cursorEl, voiceId } }
const activePointers = {};

function handlePointerDown(e) {
	resumeAudioContext();
	// Prevent scrolling gestures on touch screens
	if (e.cancelable) e.preventDefault();
	
	// Capture pointer events on the pad element even if dragging outside
	padElement.setPointerCapture(e.pointerId);

	const pointerId = e.pointerId;
	const voiceId = 'pad-voice-' + pointerId;

	// Create dynamic cursor element
	const cursorEl = document.createElement('div');
	cursorEl.className = 'pad-cursor';
	padElement.appendChild(cursorEl);
	
	// Fast activation for fade-in transition
	requestAnimationFrame(() => {
		cursorEl.classList.add('active');
	});

	activePointers[pointerId] = {
		cursorEl: cursorEl,
		voiceId: voiceId
	};

	handlePointerUpdate(e);
}

function handlePointerMove(e) {
	const pointer = activePointers[e.pointerId];
	if (!pointer) return;
	if (e.cancelable) e.preventDefault();

	handlePointerUpdate(e);
}

function handlePointerUpdate(e) {
	const pointer = activePointers[e.pointerId];
	if (!pointer) return;

	const rect = padElement.getBoundingClientRect();
	let rx = (e.clientX - rect.left) / rect.width;
	let ry = 1 - (e.clientY - rect.top) / rect.height;

	rx = Math.max(0, Math.min(1, rx));
	ry = Math.max(0, Math.min(1, ry));

	// Logarithmic mapping: Pitch (60 Hz to 2000 Hz)
	const minPitch = 60;
	const maxPitch = 2000;
	const pitchFreq = minPitch * Math.pow(maxPitch / minPitch, ry);

	// Logarithmic mapping: Cutoff (80 Hz to 15000 Hz)
	const minFilter = 80;
	const maxFilter = 15000;
	const filterFreq = minFilter * Math.pow(maxFilter / minFilter, rx);

	// Position the pointer cursor
	pointer.cursorEl.style.left = `${rx * 100}%`;
	pointer.cursorEl.style.top = `${(1 - ry) * 100}%`;

	// Update text info outputs for the most recent pointer update
	noteElement.textContent = getNoteName(pitchFreq);
	pitchElement.textContent = `${Math.round(pitchFreq)} Hz`;
	filterElement.textContent = `${Math.round(filterFreq)} Hz`;

	const voice = playnote[pointer.voiceId];
	if (!voice || !voice.isPlaying) {
		keyPlay(pointer.voiceId, pitchFreq);
	}
	
	updatePadVoice(pointer.voiceId, pitchFreq, filterFreq);
}

function handlePointerUp(e) {
	const pointer = activePointers[e.pointerId];
	if (!pointer) return;

	try {
		padElement.releasePointerCapture(e.pointerId);
	} catch (err) {}

	// Stop playnote voice
	keyStop(pointer.voiceId);

	// Animate cursor dot fade out and remove from DOM
	const elToRemove = pointer.cursorEl;
	elToRemove.classList.remove('active');
	setTimeout(() => {
		elToRemove.remove();
	}, 150);

	delete activePointers[e.pointerId];

	// If no fingers are left touching the pad, clear displays
	if (Object.keys(activePointers).length === 0) {
		noteElement.textContent = "-";
		pitchElement.textContent = "- Hz";
		filterElement.textContent = "- Hz";
	}
}

if (padElement) {
	// Set touch-action in JS to be safe
	padElement.style.touchAction = 'none';

	// Bind Pointer Events
	padElement.addEventListener('pointerdown', handlePointerDown);
	padElement.addEventListener('pointermove', handlePointerMove);
	padElement.addEventListener('pointerup', handlePointerUp);
	padElement.addEventListener('pointercancel', handlePointerUp);
}

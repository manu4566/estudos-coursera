// Feedback sonoro sintetizado com a Web Audio API (sem arquivos de áudio).
// A ideia é que cada ação tenha "peso": uma batida grave curta somada a um
// estalo seco, como tocar em madeira ou papel grosso. Os volumes são baixos.

const Som = (() => {
  let ctx = null;
  let mestre = null;
  let ruidoBuffer = null;
  let ligado = true;
  let ultimoHover = 0;
  let houveGesto = false;

  try {
    ligado = localStorage.getItem('atlas-som') !== 'off';
  } catch (e) {
    /* armazenamento indisponível: segue ligado */
  }

  // O navegador só libera áudio depois de um gesto do usuário (clique,
  // toque ou tecla). Antes disso nenhum som é tocado e o contexto de áudio
  // nem é criado, o que evita avisos no console.
  for (const tipo of ['pointerdown', 'keydown', 'touchstart']) {
    window.addEventListener(tipo, () => { houveGesto = true; }, { capture: true, passive: true });
  }

  function contexto() {
    if (!ligado || !houveGesto) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.ratio.value = 4;

      mestre = ctx.createGain();
      mestre.gain.value = 0.6;
      mestre.connect(compressor);
      compressor.connect(ctx.destination);

      // 1 segundo de ruído branco, reaproveitado em todos os estalos
      ruidoBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const dados = ruidoBuffer.getChannelData(0);
      for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // Envelope: sobe rápido até "pico" e decai exponencialmente em "dur".
  function envelope(ganho, t, pico, dur, ataque = 0.003) {
    ganho.gain.setValueAtTime(0.0001, t);
    ganho.gain.exponentialRampToValueAtTime(pico, t + ataque);
    ganho.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }

  // Batida de corpo: seno que cai de frequência (o "peso" do toque).
  function batida(t, de, para, dur, pico, tipo = 'sine') {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(de, t);
    osc.frequency.exponentialRampToValueAtTime(para, t + dur * 0.8);
    envelope(g, t, pico, dur);
    osc.connect(g);
    g.connect(mestre);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  // Estalo de ruído filtrado (a "unha" no material).
  function estalo(t, freq, q, dur, pico) {
    const fonte = ctx.createBufferSource();
    fonte.buffer = ruidoBuffer;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.value = freq;
    filtro.Q.value = q;
    const g = ctx.createGain();
    envelope(g, t, pico, dur, 0.001);
    fonte.connect(filtro);
    filtro.connect(g);
    g.connect(mestre);
    fonte.start(t, Math.random() * 0.8, dur + 0.02);
  }

  // Desliza um ruído filtrado (papel passando).
  function deslize(t, de, para, dur, pico) {
    const fonte = ctx.createBufferSource();
    fonte.buffer = ruidoBuffer;
    const filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass';
    filtro.frequency.setValueAtTime(de, t);
    filtro.frequency.exponentialRampToValueAtTime(para, t + dur);
    const g = ctx.createGain();
    envelope(g, t, pico, dur, dur * 0.3);
    fonte.connect(filtro);
    filtro.connect(g);
    g.connect(mestre);
    fonte.start(t, Math.random() * 0.5, dur + 0.02);
  }

  return {
    ligado: () => ligado,

    alternar() {
      ligado = !ligado;
      try {
        localStorage.setItem('atlas-som', ligado ? 'on' : 'off');
      } catch (e) {
        /* ignora */
      }
      if (ligado && contexto()) this.selecionar();
      return ligado;
    },

    // Passar o mouse por uma estrutura: um toque quase imperceptível.
    hover() {
      const agora = performance.now();
      if (agora - ultimoHover < 70) return;
      ultimoHover = agora;
      if (!contexto()) return;
      const t = ctx.currentTime;
      estalo(t, 2600 + Math.random() * 500, 1.2, 0.012, 0.05);
    },

    // Clique que seleciona: batida grave com estalo.
    selecionar() {
      if (!contexto()) return;
      const t = ctx.currentTime;
      batida(t, 170, 56, 0.2, 0.5);
      batida(t, 360, 130, 0.09, 0.12, 'triangle');
      estalo(t, 1500, 1, 0.014, 0.16);
    },

    // Voltar ao estado sem seleção: batida mais grave e suave.
    limpar() {
      if (!contexto()) return;
      const t = ctx.currentTime;
      batida(t, 120, 46, 0.18, 0.3);
      estalo(t, 900, 1, 0.01, 0.07);
    },

    // Trocar de aba: tique seco de madeira; o tom varia com a aba.
    aba(indice = 0) {
      if (!contexto()) return;
      const t = ctx.currentTime;
      const base = 1500 + indice * 220;
      estalo(t, base, 5, 0.022, 0.26);
      batida(t, 560 + indice * 40, 380, 0.04, 0.1, 'triangle');
    },

    // Filtro por sistema: clique curto e firme.
    filtro() {
      if (!contexto()) return;
      const t = ctx.currentTime;
      estalo(t, 2100, 3, 0.016, 0.18);
      batida(t, 300, 170, 0.05, 0.1);
    },

    // Trocar entre corpo e encéfalo: papel deslizando e uma batida surda.
    vista() {
      if (!contexto()) return;
      const t = ctx.currentTime;
      deslize(t, 2200, 400, 0.26, 0.14);
      batida(t + 0.12, 110, 52, 0.18, 0.28);
    },
  };
})();

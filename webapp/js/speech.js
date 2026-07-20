(function () {
  // Web Speech API はオフラインで動作し、ネットワーク接続や外部APIキーは不要
  function speak(text, { onStart, onEnd } = {}) {
    if (!("speechSynthesis" in window)) {
      alert("この端末では読み上げに対応していません");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.onstart = () => onStart && onStart();
    utterance.onend = () => onEnd && onEnd();
    utterance.onerror = () => onEnd && onEnd();
    window.speechSynthesis.speak(utterance);
  }

  function stop() {
    window.speechSynthesis.cancel();
  }

  window.PB = window.PB || {};
  window.PB.speech = { speak, stop };
})();

// Bộ phát âm tiếng Thái: Hỗ trợ giọng Thái Online chuẩn + fallback Web Speech API (th-TH)
window.ThaiSpeech = (() => {
  let rate = 0.9;
  let source = "online"; // "online" | "system"
  let voices = [];
  let currentAudio = null;

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = window.speechSynthesis.getVoices();
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function setRate(newRate) {
    rate = Number(newRate) || 0.9;
  }

  function setSource(newSource) {
    source = newSource === "system" ? "system" : "online";
  }

  function getThaiVoice() {
    if (!voices.length && "speechSynthesis" in window) {
      voices = window.speechSynthesis.getVoices();
    }
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("th"));
  }

  function hasSystemThaiVoice() {
    return Boolean(getThaiVoice());
  }

  function stopCurrent() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakSystem(cleanText, onToast) {
    if (!("speechSynthesis" in window)) {
      if (onToast) onToast("Trình duyệt không hỗ trợ đọc giọng nói hệ thống.");
      return;
    }

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "th-TH";
    utter.rate = rate;

    const thaiVoice = getThaiVoice();
    if (thaiVoice) {
      utter.voice = thaiVoice;
    } else if (onToast) {
      onToast("Máy chưa có gói giọng Thái, đang đọc bằng giọng mặc định. Hãy chọn '🌐 Thái chuẩn'.");
    }

    window.speechSynthesis.speak(utter);
  }

  function speakOnline(cleanText, onToast) {
    const encoded = encodeURIComponent(cleanText);
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=th&q=${encoded}`;
    const audio = new Audio(url);
    audio.playbackRate = rate < 0.8 ? 0.72 : 1.0;
    currentAudio = audio;

    audio.play().catch(() => {
      // Fallback sang Web Speech API nếu mạng chặn hoặc offline
      speakSystem(cleanText, onToast);
    });
  }

  function speak(text, onToast) {
    if (!text) return;
    stopCurrent();
    const cleanText = text.split("/")[0].replace(/\.\.\./g, "").trim();

    if (source === "online") {
      speakOnline(cleanText, onToast);
    } else {
      speakSystem(cleanText, onToast);
    }
  }

  return { speak, setRate, setSource, hasSystemThaiVoice };
})();

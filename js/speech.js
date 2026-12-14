// Bộ phát âm tiếng Thái sử dụng Web Speech API (th-TH)
window.ThaiSpeech = (() => {
  let rate = 0.9;
  let voices = [];
  let warnedNoVoice = false;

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

  function getThaiVoice() {
    if (!voices.length && "speechSynthesis" in window) {
      voices = window.speechSynthesis.getVoices();
    }
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("th"));
  }

  function speak(text, onToast) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      if (onToast) onToast("Trình duyệt không hỗ trợ đọc giọng nói (Web Speech API).");
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.split("/")[0].replace(/\.\.\./g, "").trim();
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "th-TH";
    utter.rate = rate;

    const thaiVoice = getThaiVoice();
    if (thaiVoice) {
      utter.voice = thaiVoice;
    } else if (!warnedNoVoice && onToast) {
      warnedNoVoice = true;
      onToast("Đang dùng giọng đọc mặc định (cài gói giọng Thái trên Windows/Chrome để nghe chuẩn nhất).");
    }

    window.speechSynthesis.speak(utter);
  }

  return { speak, setRate };
})();

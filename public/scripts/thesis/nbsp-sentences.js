(() => {
  const sentenceStarts = /(^|[.!?]\s+)([a-zA-Z]{1,3})\s+([a-zA-Z]+)/g;

  function preventShortSentenceStartBreaks(element) {
    element.innerHTML = element.innerHTML.replace(sentenceStarts, (match, p1, p2, p3) => {
      return `${p1}<span class="keep-together">${p2} ${p3}</span>`;
    });
  }

  function run() {
    document
      .querySelectorAll('.thesis-layout p:not(.code), .about-text p:not(.code)')
      .forEach(preventShortSentenceStartBreaks);
  }

  window.preventShortSentenceStartBreaks = preventShortSentenceStartBreaks;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();

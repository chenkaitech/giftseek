const languageButtons = document.querySelectorAll('[data-select-language]');

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    const language = button.dataset.selectLanguage;
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    for (const option of languageButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
  });
}

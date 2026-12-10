// Language switch: English / Thai, remembered in this browser.
{
  const root = document.documentElement
  const mark = () => {
    for (const b of document.querySelectorAll('[data-set-lang]')) b.setAttribute('aria-pressed', String(b.dataset.setLang === root.dataset.lang))
  }
  for (const b of document.querySelectorAll('[data-set-lang]')) {
    b.addEventListener('click', () => {
      root.dataset.lang = b.dataset.setLang
      root.lang = b.dataset.setLang
      try { localStorage.setItem('gogo7-docs-lang', b.dataset.setLang) } catch (e) {}
      mark()
    })
  }
  mark()
}

(() => {
  const word = document.querySelector('#bw')
  const toggle = document.querySelector('#tg')
  const buttons = [...toggle.querySelectorAll('button')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let active = 0

  function fit() {
    const selected = buttons[active]
    const pill = toggle.querySelector('i')
    pill.style.width = selected.offsetWidth + 'px'
    pill.style.transform = 'translateX(' + (selected.offsetLeft - 5) + 'px)'

    // Measure both labels with the same font so switching keeps a stable scale.
    const probe = document.createElement('span')
    probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px'
    word.append(probe)
    const widths = buttons.map(button => {
      probe.textContent = button.textContent
      return probe.getBoundingClientRect().width
    })
    probe.remove()
    const size = Math.min(innerWidth * 97 / Math.max(...widths), innerHeight * .33)
    word.style.fontSize = size + 'px'
    word.style.top = (innerWidth <= 900 && innerHeight > 490 ? '33%' : '16%')
  }

  function switchWord(index) {
    active = index
    document.querySelector('#home').classList.toggle('alt', index === 1)
    buttons.forEach((button, i) => {
      button.classList.toggle('on', i === index)
      button.setAttribute('aria-pressed', i === index)
    })
    const old = word.querySelector('.ln:not(.gone)')
    if (old) {
      old.classList.add('gone')
      if (reduced.matches) old.remove()
      else setTimeout(() => old.remove(), 1400)
    }
    const line = document.createElement('div')
    line.className = 'ln wait'
    Array.from(buttons[index].textContent.trim()).forEach((letter, i) => {
      const glyph = document.createElement('i')
      glyph.textContent = letter
      glyph.style.setProperty('--d', i * .04 + 's')
      line.appendChild(document.createElement('span')).append(glyph)
    })
    word.append(line)
    fit()
    requestAnimationFrame(() => requestAnimationFrame(() => line.classList.remove('wait')))
  }

  buttons.forEach((button, i) => button.onclick = () => {
    if (active !== i) switchWord(i)
    document.querySelector('.tgh').hidden = true
  })
  switchWord(0)
  document.fonts.ready.then(fit)
  addEventListener('resize', fit)
})()

const nav = document.querySelector('#nav')
const menu = document.querySelector('.mb')
const links = [...nav.querySelectorAll('a')]
const pill = nav.querySelector('.pill')
const progress = document.querySelector('#sbar')

function setMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.textContent = open ? 'Close' : 'Menu'
}
menu.onclick = () => setMenu(!nav.classList.contains('open'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})

const projects = [...document.querySelectorAll('.deck article')]
const controls = projects.map((project, i) => {
  const button = document.createElement('button')
  button.textContent = project.querySelector('h3').textContent
  button.setAttribute('aria-controls', project.id)
  button.onclick = () => {
    if (location.protocol !== 'file:') history.replaceState(null, '', '#' + project.id)
    selectProject(i)
  }
  document.querySelector('.picker').append(button)
  return button
})

function selectProject(index) {
  projects.forEach((project, i) => {
    project.hidden = index !== i
    controls[i].setAttribute('aria-pressed', index === i)
  })
}
function followProject() {
  const index = projects.findIndex(p => '#' + p.id === location.hash)
  if (index < 0) return
  selectProject(index)
  document.querySelector('#work').scrollIntoView()
}
selectProject(0)
followProject()
addEventListener('hashchange', followProject)
document.querySelectorAll('footer a[href^="#"]').forEach(link => {
  link.onclick = () => {
    if (link.hash === location.hash) followProject()
  }
})

const clock = document.querySelector('#clk')
function tick() {
  clock.textContent = new Date().toLocaleTimeString('en-IN', {
    timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit'
  })
}
tick()
setInterval(tick, 30000)

const footer = document.querySelector('.fbig')
const letters = [...'BHAVANI'].map(char => {
  const span = document.createElement('span')
  span.textContent = char
  footer.append(span)
  return span
})
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function update() {
  const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .35).pop() || links[0]
  links.forEach(a => a.classList.toggle('on', a === active))
  pill.style.width = active.offsetWidth + 'px'
  pill.style.transform = 'translateX(' + (active.offsetLeft - 4) + 'px)'
  progress.style.transform = 'scaleX(' + scrollY / (document.documentElement.scrollHeight - innerHeight) + ')'
  const ratio = Math.min(1, Math.max(0, (innerHeight - footer.getBoundingClientRect().top) / footer.offsetHeight))
  letters.forEach((letter, i) => {
    const stretch = Math.sin(ratio * Math.PI) * [.4,.2,.6,.3][i % 4]
    letter.style.transform = motion.matches ? '' : 'scaleY(' + (1 + stretch) + ')'
  })
}
document.fonts.ready.then(update)
addEventListener('resize', update)
addEventListener('scroll', update, {passive:true})

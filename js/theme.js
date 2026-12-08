const radios = document.querySelectorAll('[name="theme"]')
const saved = localStorage.getItem('theme')
const radio = saved && document.getElementById(saved)

if (radio) radio.checked = true

radios.forEach((radio) => {
  radio.addEventListener('change', () => {
    localStorage.setItem('theme', radio.id)
  })
})
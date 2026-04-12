import './style.css'

document.querySelector('#app').innerHTML = `
  <div>
    <h1>Hello Vanilla JS!</h1>
    <div class="card">
      <button id="counter" type="button">count is 0</button>
    </div>
    <p class="read-the-docs">
      A simple vanilla JS app bundled with Vite.
    </p>
  </div>
`

let count = 0
const counterBtn = document.querySelector('#counter')
counterBtn.addEventListener('click', () => {
  count++
  counterBtn.innerHTML = `count is ${count}`
})

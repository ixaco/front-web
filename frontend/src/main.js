import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="login-box">
    <h2>Login</h2>
    <form id="loginForm">
      <div class="input-box">
        <input type="email" id="email" placeholder="Email" required />
      </div>
      <div class="input-box">
        <input type="password" id="password" placeholder="Password" required />
      </div>
      <button type="submit">Login</button>
    </form>
    <p id="message" style="color:white; margin-top:10px;"></p>
  </div>
`

document.querySelector('#loginForm').addEventListener('submit', async e => {
	e.preventDefault()

	const email = document.querySelector('#email').value
	const password = document.querySelector('#password').value

	try {
		const res = await fetch('http://localhost:4000/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email, password }),
		})

		const data = await res.json()
		console.log('Server javobi:', data)
		document.querySelector('#message').innerText = data.message
	} catch (err) {
		console.error('Xatolik:', err)
		document.querySelector('#message').innerText = 'Serverga ulanib bo‘lmadi'
	}
})

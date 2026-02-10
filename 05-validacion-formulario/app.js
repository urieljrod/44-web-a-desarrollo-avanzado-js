
const form = document.getElementById('myForm')

form.addEventListener("submit", (event) => {
    event.preventDefault()
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorEmail = document.getElementById('errorEmail');
    const checkbox = document.querySelector('input[type="checkbox"]');
    const errorPassword = document.getElementById('errorPassword');
    const selectColors = document.getElementByName('colores');

    if (!email.includes('@')) {
        errorEmail.textContent = 'El email no es válido';
        errorEmail.style.color = 'yellow';
        return;
    }
    if (password.length < 5) {
        errorPassword.textContent = 'La contraseña debe tener al menos 5 caracteres';
        errorPassword.style.color = 'red';
        return;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errorPassword.textContent = 'La contraseña debe tener al menos un carácter especial';
        errorPassword.style.color = 'red';
        return;
    }

    const userData = {
        name,
        email,
        password,
    };
    errorEmail.textContent = '';

    fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error('Error:', error));

        form.reset()
    console.log(userData);
});
const validatePassword = (password, minDigits) => {
    if(password.length >= minDigits) {
        return true
    }
    return false
}

const cadPopup = () => {
    let newWindow = window.open('', 'cadastro', "width=400, height=400, top=350, left=750, scrollbars=no");
    newWindow.document.write(`
        <form id='form' method='GET' action='/submitCadastro'>
            <h1>Cadastro</h1>
            <br>
            <label for='name'>Nome:</label>
            <br>
            <input type='text' id='name' name='name'>
            <br><br>
            <label for='email'>E-mail:</label>
            <br>
            <input type='email' id='email' name='email'>
            <br><br>
            <label for='password'>Senha:</label>
            <br>
            <input type='password' id='password' name='password'>
            <br><br>
            <button type='submit'>Enviar</button>
        </form>
        <script>
            const form = document.querySelector("#form");
            const nameInput = document.querySelector("#name");
            const emailInput = document.querySelector("#email");
            const passwordInput = document.querySelector("#password");
            const validatePassword = ${validatePassword.toString()};
            form.addEventListener("submit", (event) => {
                event.preventDefault();
                if(nameInput.value === "") {
                    alert("Por favor, preencha o seu nome");
                } else if(emailInput.value === "") {
                    alert("Por favor, preencha o seu email");
                } else if(!validatePassword(passwordInput.value, 8)) {
                    alert("A senha precisa ter no minimo 8 digitos");
                } else {
                    form.submit();
                }
            });
        </script>
    `);
}

const logPopup = () => {
    let newWindow = window.open('', 'login', "width=400, height=400, top=350, left=750, scrollbars=no");
    newWindow.document.write(`
        <form id='form' method='GET' action='/submitLogin'>
            <h1>Login</h1>
            <br><br>
            <label for='email'>E-mail:</label>
            <br>
            <input type='email' id='email' name='email'>
            <br><br>
            <label for='password'>Senha:</label>
            <br>
            <input type='password' id='password' name='password'>
            <br><br>
            <button type='submit'>Enviar</button>
        </form>
        <script>
            const form = document.querySelector("#form");
            const emailInput = document.querySelector("#email");
            const passwordInput = document.querySelector("#password");
            const validatePassword = ${validatePassword.toString()};
            form.addEventListener("submit", (event) => {
                event.preventDefault();
                if(emailInput.value === "") {
                    alert("Por favor, preencha o seu email");
                } else if(!validatePassword(passwordInput.value, 8)) {
                    alert("A senha precisa ter no minimo 8 digitos");
                } else {
                    form.submit();
                }
            });
        </script>
    `);
}

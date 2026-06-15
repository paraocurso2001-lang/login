 function login() {
            let emailInput = document.getElementById("email");
            let userInput = document.getElementById("user");
            let passwordInput = document.getElementById("password");

            let email = emailInput.value.trim();
            let user = userInput.value.trim();
            let password = passwordInput.value;

            
            if (email === "" || user === "" || password === "") {
                alert("Preenche tudo ai 67 resenha");
                return;
            }

            
            alert("Registrado com sucesso! Bem-vindo, " + user);
            
           
            emailInput.value = "";
            userInput.value = "";
            passwordInput.value = "";
        }
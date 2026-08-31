function realizarLogin(usuario) {
    const user = {
        nome: usuario.nome,
        email: usuario.email
    }

    localStorage.setItem("user", JSON.stringify(user))
    window.location.href = "../index.html"
}

function formLogin() {
    const form = document.querySelector("form")

    form.addEventListener("submit", (event) => {
        event.preventDefault()

        const email = document.querySelector("#email").value.trim().toLowerCase()
        const senha = document.querySelector("#senha").value

        if (!email || !senha) {
            montarModal("Preencha e-mail e senha")
            return
        }

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

        const usuario = usuarios.find((item) => {
            return item.email == email && item.senha == senha
        })

        if (!usuario) {
            montarModal("E-mail ou senha incorretos")
            return
        }

        realizarLogin(usuario)
    })
}

function montarModal(mensagem) {
    const modalAberto = document.querySelector(".wrapper")

    if (modalAberto) {
        modalAberto.remove()
    }

    document.body.insertAdjacentHTML("beforeend", `
        <div class="wrapper" role="dialog" aria-modal="true" aria-labelledby="tituloModal">
            <div class="modal">
                <div class="modal-icone">!</div>
                <h2 id="tituloModal">Algo deu errado</h2>
                <p>${mensagem}</p>
                <button id="close" type="button">Tentar novamente</button>
            </div>
        </div>
    `)

    const wrapper = document.querySelector(".wrapper")
    const btnClose = document.querySelector("#close")

    function fecharModal() {
        wrapper.remove()
        document.removeEventListener("keydown", fecharComEsc)
    }

    function fecharComEsc(event) {
        if (event.key == "Escape") {
            fecharModal()
        }
    }

    btnClose.addEventListener("click", fecharModal)

    wrapper.addEventListener("click", (event) => {
        if (event.target == wrapper) {
            fecharModal()
        }
    })

    document.addEventListener("keydown", fecharComEsc)
    btnClose.focus()
}

function showSenha() {
    const btnShow = document.querySelector("#show")
    const inputSenha = document.querySelector("#senha")

    btnShow.addEventListener("click", () => {
        if (inputSenha.type == "password") {
            inputSenha.type = "text"
            btnShow.innerText = "Ocultar"
        } else {
            inputSenha.type = "password"
            btnShow.innerText = "Ver"
        }
    })
}

function irParaCadastro() {
    const btnCadastro = document.querySelector("#botaoCadastro")

    btnCadastro.addEventListener("click", () => {
        window.location.href = "../register/index.html"
    })
}

formLogin()
showSenha()
irParaCadastro()

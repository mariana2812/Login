function formCadastro() {
    const form = document.querySelector("form")

    form.addEventListener("submit", (event) => {
        event.preventDefault()

        const nome = document.querySelector("#nome").value.trim()
        const email = document.querySelector("#email").value.trim().toLowerCase()
        const senha = document.querySelector("#senha").value

        if (!nome || !email || !senha) {
            montarModal("Preencha nome, e-mail e senha")
            return
        }

        if (senha.length < 4) {
            montarModal("A senha deve ter pelo menos 4 caracteres")
            return
        }

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

        const usuarioExiste = usuarios.find((usuario) => {
            return usuario.email == email
        })

        if (usuarioExiste) {
            montarModal("Este e-mail ja esta cadastrado")
            return
        }

        const novoUsuario = {
            nome: nome,
            email: email,
            senha: senha
        }

        usuarios.push(novoUsuario)
        localStorage.setItem("usuarios", JSON.stringify(usuarios))

        toast("Cadastro realizado com sucesso!")

        setTimeout(() => {
            window.location.href = "../login/index.html"
        }, 1500)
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

function toast(mensagem) {
    document.body.insertAdjacentHTML("beforeend", `
        <div class="toast">
            <p>${mensagem}</p>
        </div>
    `)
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

function irParaLogin() {
    const btnEntrar = document.querySelector("#botaoEntrar")

    btnEntrar.addEventListener("click", () => {
        window.location.href = "../login/index.html"
    })
}

formCadastro()
showSenha()
irParaLogin()

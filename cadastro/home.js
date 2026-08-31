function verificaLogin() {
    const userJson = localStorage.getItem("user")

    if (!userJson) {
        window.location.href = "../login/index.html"
        return
    }

    const user = JSON.parse(userJson)

    document.querySelector("#boasVindas").innerText = `Bem-vindo, ${user.nome}!`
    document.querySelector("#nomeUsuario").innerText = user.nome
    document.querySelector("#emailUsuario").innerText = user.email
}

document.querySelector("#botaoSair").addEventListener("click", () => {
    localStorage.removeItem("user")
    window.location.href = "../login/index.html"
})

verificaLogin()

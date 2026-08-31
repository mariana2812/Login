function verificaLogin() {
    const userJson = localStorage.getItem("user")

    if (!userJson) {
        window.location.replace("./login/index.html")
        return
    }

    let user

    try {
        user = JSON.parse(userJson)
    } catch (erro) {
        localStorage.removeItem("user")
        window.location.replace("./login/index.html")
        return
    }

    document.querySelector("#nomeUsuario").innerText = user.nome
    document.querySelector("#emailUsuario").innerText = user.email
}

document.querySelector("#botaoSair").addEventListener("click", () => {
    localStorage.removeItem("user")
    window.location.href = "./login/index.html"
})

verificaLogin()

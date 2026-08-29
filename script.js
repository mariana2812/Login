console.log("O SCRIPT CARREGOU COM SUCESSO!");

let funcionarios = [];

function cadastrarFuncionario(nome, cargo, email, senha) {
    const novoFuncionario = {
        id: funcionarios.length + 1,
        nome: nome,
        cargo: cargo,
        email: email,
        senha: senha
    };
    funcionarios.push(novoFuncionario);
    
    console.log(`Funcionario ${nome} cadastrado com sucesso!`);
    console.dir(novoFuncionario);
}

const form = document.querySelector('form');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nomeDigitado = document.getElementById('nome').value;
    const cargoDigitado = document.getElementById('cargo').value;
    const emailDigitado = document.getElementById('email').value;
    const senhaDigitada = document.getElementById('senha').value;

    cadastrarFuncionario(nomeDigitado, cargoDigitado, emailDigitado, senhaDigitada);
    
    form.reset();
});



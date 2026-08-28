let funcionarios=[];

function cadastrarFuncionario (nome, cargo, email, senha) {
    const novoFuncionario = {
        id: funcionarios.length + 1,
        nome: nome,
        cargo: cargo,
        email: email,
        senha: senha
    }
    funcionarios.push(novoFuncionario);
    console.log(`Funcionario ${nome} cadastrado com sucesso!`);
}

    function listarFuncioarios() {
        console.log('Lista de Funcionarios')
        if(funcionarios.length ==0) {
            console.log ('Nenhum Funcionario Cadastrados');
            return;
        }
        funcionarios.forEach(func => {
             console.log(`ID: ${func.id} | Nome: ${func.nome} | Cargo: ${func.cargo}`);
        })
    }

    const form = document.getElementById('formCadastro')
    form.addEventListener('submit', function(event){
        event.preventDefault ();

        const nomeDigitado = document.getElementById('nome').value;
        const cargoDigitado = document.getElementById('cargo').value;
        const emailDigitado = document.getElementById('email').value;
        const senhaDigitada = document.getElementById('senha').value;
    })


cadastrarFuncionario("Ana Silva", "Desenvolvedora", "ana@email.com", "123456");
listarFuncioarios();
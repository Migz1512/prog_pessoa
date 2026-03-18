const Pessoa = require('./models/Pessoa')

fetch('https://dummyjson.com/users')
.then(resposta => resposta.json())

.then(dados =>{
    console.log(dados.users[1].lastName)
    let nome = dados.users[1].firstName
    let sobrenome = dados.users[1].lastName
    let altura = Number(dados.users[1].height) / 100
    let idade = dados.users[1].age
    let peso = Number(dados.users[1].weight)

    console.log(nome, sobrenome, altura, idade, peso)

    const pessoa = new Pessoa(nome, sobrenome, altura, idade, peso)

    let imc = pessoa.calcularImc()

    console.log(`O IMC do(a) ${pessoa.nome} é ${imc.toFixed(3)}`)
})
.catch(error =>{
    console.log('código de erro:', error)
})
class Pessoa{
    constructor(nome, sobrenome, idade, altura, peso){
    this.nome = nome
    this.sobrenome = sobrenome
    this.idade = idade
    this.altura = altura
    this.peso = peso
    }

    calcularImc(){
        return this.peso / this.altura * this.altura
    }
}
module.exports = Pessoa
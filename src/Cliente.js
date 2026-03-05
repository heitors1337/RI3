class Cliente {
    #cpf
    constructor (nome, cpf, numero, endereco) {
        this.nome = nome
        this.#cpf = cpf;
        this.numero = numero;
        this.endereco = endereco;
        this.telefones = new Set();
    }
    get cpf () {
        return this.#cpf;
    }
    get enderecoMaiusculo(){
        return this.endereco.toUpperCase();
    }
    get enderecoMinusculo(){
        return this.endereco.toLowerCase();
    }
}


module.exports = Cliente;
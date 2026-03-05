class Empresa {
    #cnpj
    constructor (razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set()
        this.telefones = new Set()
    }
    get cnpj () {
        return this.#cnpj;
    }
     get razaoSocialMaiusculo(){
        return this.razaoSocial.toUpperCase();
    }
    get razaoSocialMinusculo(){
        return this.razaoSocial.toLowerCase();
    }
     get nomeFantasiaMaiusculo(){
        return this.nomeFantasia.toUpperCase();
    }
    get nomeFantasiaMinusculo(){
        return this.nomeFantasia.toLowerCase();
    }
     get enderecoMaiusculo(){
        return this.endereco.toUpperCase();
    }
    get enderecoMinusculo(){
        return this.endereco.toLowerCase();
    }

}

module.exports = Empresa;
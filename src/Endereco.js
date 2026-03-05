class Endereco {
    constructor(estado, cidade, bairro, rua , numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.bairro = bairro;
        this.rua = rua;
        this.numero = numero;
    }
     get estadoMaiusculo(){
            return this.estado.toUpperCase();
    }
     get estadoMinusculo(){
        return this.estado.toLowerCase();
    }
     get cidadeMaiusculo(){
        return this.cidade.toUpperCase();
    }
     get cidadeMinusculo(){
        return this.cidade.toLowerCase();
    }
     get bairroMaiusculo(){
        return this.bairro.toUpperCase();
    }
     get bairroMinusculo(){
        return this.bairro.toLowerCase();
    }
     get ruaMaiusculo(){
        return this.rua.toUpperCase();
    }
     get ruaMinusculo(){
        return this.rua.toLowerCase();
    }
}

module.exports = Endereco;
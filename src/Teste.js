const Empresa = require('./Empresa');
const Cliente = require('./Cliente');
const Endereco = require('./Endereco');
const Telefone = require('./Telefone');
// Empresa
const CinquentaeTresLTDA = new Empresa ("53488 LTDA", "53488", "133713371337", new Endereco ("São Paulo", "São José dos Campos", "Bosque dos Eucaliptos", "Rua dos Bobos", "0"))
const EmpresaTelefone1 = new Telefone(53, 8843588435); 
const EmpresaTelefone2 = new Telefone(35, 5348853488);
CinquentaeTresLTDA.telefones.add(EmpresaTelefone1);
CinquentaeTresLTDA.telefones.add(EmpresaTelefone2);

// Clientes 
const Renato = new Cliente ("Renato", 212121212121, 1, new Endereco("São Paulo", "São José dos Campos", "Bosque dos Eucaliptos", "Av. Andrômeda", "1"))
const João = new Cliente ("João", 343434343434, 2, new Endereco("São Paulo", "São José dos Campos", "Bosque dos Eucaliptos", "Av. Andrômeda", "2"))
const Link = new Cliente ("Link", 67676767676767, 3, new Endereco("Hyrule", "Floresta Kokiri", "Sul da Floresta", "Casa do Link", "1998"))
const Mario = new Cliente ("Mario", 646464646464, 4, new Endereco("Reino Cogumelo", "Capital do Reino Cogumelo", "Overworld", "n/a", "1-1"))
const Luigi = new Cliente ("Luigi", 989898989898989, 4, new Endereco("Reino Cogumelo", "Capital do Reino Cogumelo", "Overworld", "n/a", "1-1"))

// Telefones Clientes 
const RenatoTelefone1 = new Telefone(53, 8843588435); 
const RenatoTelefone2 = new Telefone(53, 8843588435);
const JoãoTelefone1 = new Telefone(35, 5348853488);
const JoãoTelefone2 = new Telefone(35, 5348853488);
const LinkTelefone1 = new Telefone(53, 8843588435); 
const LinkTelefone2 = new Telefone(53, 8843588435); 
const MarioTelefone1 = new Telefone(35, 5348853488);
const MarioTelefone2 = new Telefone(35, 5348853488);
const LuigiTelefone1 = new Telefone(53, 8843588435); 
const LuigiTelefone2 = new Telefone(35, 5348853488);

// Adição Telefones Clientes
Renato.telefones.add(RenatoTelefone1)
Renato.telefones.add(RenatoTelefone2)
João.telefones.add(JoãoTelefone1)
João.telefones.add(JoãoTelefone2)
Link.telefones.add(LinkTelefone1)
Link.telefones.add(LinkTelefone2)
Mario.telefones.add(MarioTelefone1)
Mario.telefones.add(MarioTelefone2)
Luigi.telefones.add(LuigiTelefone1)
Luigi.telefones.add(LuigiTelefone2)

// Adição Clientes Empresa 
CinquentaeTresLTDA.clientes.add(Renato)
CinquentaeTresLTDA.clientes.add(João)
CinquentaeTresLTDA.clientes.add(Link)
CinquentaeTresLTDA.clientes.add(Mario)
CinquentaeTresLTDA.clientes.add(Luigi)

console.log ("==============Empresa=============");
console.log ("Razão Social: " + CinquentaeTresLTDA.razaoSocial);
console.log ("Nome Fantasia: " + CinquentaeTresLTDA.nomeFantasia + "\n");
console.log ("-----------------------------------\n");
console.log ("==============Clientes=============");

CinquentaeTresLTDA.clientes.forEach(cliente => {
    console.log ("Nome: " + cliente.nome);
    console.log ("Estado: " + cliente.endereco.estado + ", Cidade: " + cliente.endereco.cidade + ", Rua: " + cliente.endereco.rua + ", Número: " + cliente.endereco.numero);
    console.log ("Telefones:");
    cliente.telefones.forEach(telefone => {
        console.log ("  DDD: " + telefone.ddd + ", Número: " + telefone.numero);
    });
    console.log ("-----------------------------");
});
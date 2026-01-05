// Abstração: Classe base Veiculo
class Veiculo {
    constructor(marca, modelo) {
        if (this.constructor === Veiculo) {
            throw new Error("A classe 'Veiculo' é abstrata e não pode ser instanciada diretamente.");
        }
        this.marca = marca;
        this.modelo = modelo;
    }

    // Método abstrato (simulado)
    acelerar() {
        throw new Error("O método 'acelerar()' deve ser implementado nas classes filhas.");
    }

    exibirDados() {
        console.log(`Veículo: ${this.marca} ${this.modelo}`);
    }
}

// Herança: Classe Carro herda de Veiculo
class Carro extends Veiculo {
    constructor(marca, modelo, portas) {
        super(marca, modelo);
        this.portas = portas;
    }

    acelerar() {
        console.log(`O carro ${this.marca} ${this.modelo} está acelerando... Vroom!`);
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Tipo: Carro, Portas: ${this.portas}`);
    }
}

// Herança: Classe Moto herda de Veiculo
class Moto extends Veiculo {
    constructor(marca, modelo, cilindradas) {
        super(marca, modelo);
        this.cilindradas = cilindradas;
    }

    acelerar() {
        console.log(`A moto ${this.marca} ${this.modelo} de ${this.cilindradas}cc está acelerando... Randan!`);
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Tipo: Moto, Cilindradas: ${this.cilindradas}`);
    }
}

// Criando instâncias (3 instâncias de objetos)
const carro1 = new Carro("Toyota", "Corolla", 4);
const carro2 = new Carro("Volkswagen", "Golf", 2);
const moto1 = new Moto("Honda", "CB 500", 500);

function executarExercicio() {
    console.log("--- Instância 1 ---");
    carro1.exibirDados();
    carro1.acelerar();

    console.log("\n--- Instância 2 ---");
    carro2.exibirDados();
    carro2.acelerar();

    console.log("\n--- Instância 3 ---");
    moto1.exibirDados();
    moto1.acelerar();
}

// Executa automaticamente
executarExercicio();

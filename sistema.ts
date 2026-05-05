class Reserva {
    public numeroQuarto: number;
    public nomeHospede: string;
    public dataEntrada: Date;
    public dataSaida: Date;

    constructor(numeroQuarto: number, nomeHospede: string, dataEntrada: Date, dataSaida: Date) {
        this.numeroQuarto = numeroQuarto;
        this.nomeHospede = nomeHospede;
        this.dataEntrada = dataEntrada;
        this.dataSaida = dataSaida;
    }
}

class Hotel {
    private reservas: Reserva[];

    constructor() {
        this.reservas = [];
    }

    public registrarReserva(reserva: Reserva): void {
        // Verifica se o quarto já está reservado para evitar reservas duplicadas no mesmo quarto
        const reservaExistente = this.reservas.find(r => r.numeroQuarto === reserva.numeroQuarto);
        if (reservaExistente) {
            console.log(`Erro: O quarto ${reserva.numeroQuarto} já está reservado para ${reservaExistente.nomeHospede}.`);
            return;
        }
        
        this.reservas.push(reserva);
        console.log(`Reserva registrada com sucesso: Quarto ${reserva.numeroQuarto} para o hóspede ${reserva.nomeHospede}.`);
    }

    public cancelarReserva(numeroQuarto: number): void {
        const index = this.reservas.findIndex(r => r.numeroQuarto === numeroQuarto);
        
        if (index !== -1) {
            const reservaCancelada = this.reservas[index];
            this.reservas.splice(index, 1);
            console.log(`Reserva do quarto ${numeroQuarto} (Hóspede: ${reservaCancelada.nomeHospede}) foi cancelada com sucesso.`);
        } else {
            // Trata o erro de tentativa de cancelar uma reserva que não existe
            console.log(`Erro ao cancelar: Nenhuma reserva ativa encontrada para o quarto ${numeroQuarto}.`);
        }
    }

    public consultarStatusQuarto(numeroQuarto: number): string {
        const reservaExistente = this.reservas.find(r => r.numeroQuarto === numeroQuarto);
        
        if (reservaExistente) {
            return "Reservado";
        } else {
            return "Disponível";
        }
    }
}

// --- Funções para testar o sistema ---

function executarTestes(): void {
    const hotel = new Hotel();

    console.log("=== SISTEMA DE RESERVAS DE HOTEL ===\n");

    console.log("1. Registrando novas reservas...");
    const reserva1 = new Reserva(101, "Carlos Almeida", new Date("2026-06-01"), new Date("2026-06-05"));
    const reserva2 = new Reserva(102, "Ana Beatriz", new Date("2026-06-10"), new Date("2026-06-15"));
    
    hotel.registrarReserva(reserva1);
    hotel.registrarReserva(reserva2);
    
    // Teste de erro: tentando registrar no mesmo quarto
    const reserva3 = new Reserva(101, "Pedro Santos", new Date("2026-07-01"), new Date("2026-07-05"));
    hotel.registrarReserva(reserva3);

    console.log("\n2. Consultando o status dos quartos...");
    console.log(`Status do quarto 101: ${hotel.consultarStatusQuarto(101)}`);
    console.log(`Status do quarto 102: ${hotel.consultarStatusQuarto(102)}`);
    console.log(`Status do quarto 205 (sem reserva): ${hotel.consultarStatusQuarto(205)}`);

    console.log("\n3. Cancelando reserva...");
    hotel.cancelarReserva(101);
    
    // Teste de erro: tentando cancelar uma reserva inexistente
    hotel.cancelarReserva(999);

    console.log("\n4. Consultando o status após o cancelamento...");
    console.log(`Status do quarto 101: ${hotel.consultarStatusQuarto(101)}`);
}

// Executando as funções de teste
executarTestes();

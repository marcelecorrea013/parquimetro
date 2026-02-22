class Parquimetro {
    constructor() {
        this.config = [
            { min: 3.00, tempo: 120, label: "2 horas" },
            { min: 1.75, tempo: 60, label: "1 hora" },
            { min: 1.00, tempo: 30, label: "30 min" }
        ];
    }

    processarPagamento(valor) {
        if (isNaN(valor) || valor < 1.00) {
            throw new Error("⚠️ Valor insuficiente. Mínimo R$ 1,00");
        }

        const faixa = this.config.find(f => valor >= f.min);
        
        return {
            tempo: faixa.label,
            minutos: faixa.tempo,
            troco: (valor - faixa.min).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
            data: new Date().toLocaleTimeString()
        };
    }
}

class App {
    constructor() {
        this.parquimetro = new Parquimetro();
        this.input = document.getElementById('valorInput');
        this.display = document.getElementById('resultado');
        this.btn = document.getElementById('btnConfirmar');

        this.initEvents();
    }

    initEvents() {
        // Clique no botão
        this.btn.addEventListener('click', () => this.executar());

        // Atalho Tecla Enter
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.executar();
        });

        // Limpa erro ao digitar
        this.input.addEventListener('input', () => {
            this.display.classList.add('hidden');
        });
    }

    executar() {
        const valor = parseFloat(this.input.value);

        try {
            const ticket = this.parquimetro.processarPagamento(valor);
            this.renderSucesso(ticket);
        } catch (erro) {
            this.renderErro(erro.message);
        }
    }

    renderSucesso(ticket) {
        this.display.className = "resultado sucesso";
        this.display.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <h3>Pagamento Confirmado!</h3>
            <p><strong>Tempo:</strong> ${ticket.tempo}</p>
            <p><strong>Troco:</strong> ${ticket.troco}</p>
            <small>Emitido às ${ticket.data}</small>
        `;
    }

    renderErro(msg) {
        this.display.className = "resultado erro";
        this.display.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${msg}`;
    }
}

// Inicializa
const app = new App();
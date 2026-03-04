const MOCK_DATA = {
    fincas: [
        { id: 1, name: "El Paraíso", location: "Antioquia", area: 50 },
        { id: 2, name: "Buenavista", location: "Caldas", area: 30 }
    ],
    lotes: [
        { id: 1, fincaId: 1, name: "Lote Norte", variety: "Castillo", area: 20, status: "Saludable" },
        { id: 2, fincaId: 1, name: "Lote Sur", variety: "Caturra", area: 30, status: "Alerta Media" }
    ],
    produccion: [
        { id: 1, loteId: 1, date: "2023-08-01", amountKgs: 450 },
        { id: 2, loteId: 1, date: "2023-09-01", amountKgs: 500 },
        { id: 3, loteId: 2, date: "2023-10-01", amountKgs: 550 }
    ],
    alertas: [
        { id: 1, loteId: 2, type: "Broca", severity: "Alta", date: "2023-10-15" }
    ],
    variedades: [
        { id: 1, name: "Castillo", description: "Resistente a la roya" },
        { id: 2, name: "Caturra", description: "Alta productividad" }
    ],
    usuarios: [
        { id: 1, name: "Carlos Pérez", role: "Administrador de Finca" },
        { id: 2, name: "Ana Gómez", role: "Técnico de Campo" }
    ]
};

export class Store {
    constructor() {
        if (!localStorage.getItem('cafeData')) {
            localStorage.setItem('cafeData', JSON.stringify(MOCK_DATA));
        }
    }

    getData() {
        return JSON.parse(localStorage.getItem('cafeData')) || MOCK_DATA;
    }

    saveData(data) {
        localStorage.setItem('cafeData', JSON.stringify(data));
    }

    getFincas() { return this.getData().fincas; }
    getLotes() { return this.getData().lotes; }
    getProduccion() { return this.getData().produccion; }
    getAlertas() { return this.getData().alertas; }
    getVariedades() { return this.getData().variedades; }
    getUsuarios() { return this.getData().usuarios; }

    addFinca(finca) {
        const data = this.getData();
        data.fincas.push(finca);
        this.saveData(data);
    }
}

export const store = new Store();

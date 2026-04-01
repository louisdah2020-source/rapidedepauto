/**
 * rad_demandes — localStorage persistence layer
 *
 * All admin pages import from here so there is a single source of truth.
 */

export type Statut = "nouvelle" | "en_cours" | "terminee" | "annulee";

export interface Demande {
    id: string;
    client: string;
    tel: string;
    email: string;
    ville: string;
    type: string;
    vehicule: string;
    statut: Statut;
    date: string; // "DD/MM/YYYY"
    assurance: string;
    notes: string;
}

const KEY = "rad_demandes";

const SEED: Demande[] = [
    { id: "RAD-1247", client: "Konan Yao", tel: "0701-234567", email: "konan@email.com", ville: "Abidjan", type: "Pare-brise", vehicule: "Dacia Logan 2022", statut: "en_cours", date: "26/03/2026", assurance: "CICA", notes: "Fissure importante côté conducteur" },
    { id: "RAD-1246", client: "Ama Assiya", tel: "0702-345678", email: "ama@email.com", ville: "Yamoussoukro", type: "Vitre latérale", vehicule: "Renault Clio 2021", statut: "terminee", date: "26/03/2026", assurance: "CIM", notes: "Remplacement effectué" },
    { id: "RAD-1245", client: "Ousmane Diallo", tel: "0703-456789", email: "ousmane@email.com", ville: "Bouaké", type: "Pare-brise", vehicule: "Peugeot 208 2023", statut: "en_cours", date: "25/03/2026", assurance: "Axa Côte d'Ivoire", notes: "En attente pièce" },
    { id: "RAD-1244", client: "Aïssatou Traoré", tel: "0704-567890", email: "aissatou@email.com", ville: "San-Pédro", type: "Lunette arrière", vehicule: "Hyundai i20 2020", statut: "terminee", date: "25/03/2026", assurance: "ALLIANZ", notes: "Intervention mobile terminée" },
    { id: "RAD-1243", client: "Ibrahim Bah", tel: "0705-678901", email: "ibrahim@email.com", ville: "Abidjan", type: "Pare-brise", vehicule: "VW Golf 2022", statut: "nouvelle", date: "25/03/2026", assurance: "WACEM", notes: "Demande reçue par WhatsApp" },
    { id: "RAD-1242", client: "Fanta Coulibaly", tel: "0706-789012", email: "fanta@email.com", ville: "Daloa", type: "Vitre latérale", vehicule: "Toyota Yaris 2021", statut: "terminee", date: "24/03/2026", assurance: "Sunu", notes: "" },
    { id: "RAD-1241", client: "Mamadou Kone", tel: "0707-890123", email: "mamadou@email.com", ville: "Gagnoa", type: "Toit ouvrant", vehicule: "BMW X1 2023", statut: "en_cours", date: "24/03/2026", assurance: "APRIL", notes: "Pièce commandée" },
    { id: "RAD-1240", client: "Yolande Adjoua", tel: "0708-901234", email: "yolande@email.com", ville: "Abidjan", type: "Pare-brise", vehicule: "Mercedes C200 2022", statut: "annulee", date: "23/03/2026", assurance: "CICA", notes: "Client a annulé" },
    { id: "RAD-1239", client: "Modibo Keita", tel: "0709-012345", email: "modibo@email.com", ville: "Yamoussoukro", type: "Vitre latérale", vehicule: "Fiat Tipo 2020", statut: "terminee", date: "23/03/2026", assurance: "CIM", notes: "" },
    { id: "RAD-1238", client: "Mariam Sow", tel: "0710-123456", email: "mariam@email.com", ville: "Bouaké", type: "Pare-brise", vehicule: "Citroen C3 2021", statut: "nouvelle", date: "23/03/2026", assurance: "Axa Côte d'Ivoire", notes: "Rappeler le client" },
];

function seedOnce() {
    if (localStorage.getItem(KEY)) return;
    localStorage.setItem(KEY, JSON.stringify(SEED));
}

export function getDemandes(): Demande[] {
    seedOnce();
    try {
        return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
        return [];
    }
}

export function saveDemandes(demandes: Demande[]) {
    localStorage.setItem(KEY, JSON.stringify(demandes));
}

/** Generate the next RAD-XXXX id */
export function nextId(demandes: Demande[]): string {
    const nums = demandes
        .map((d) => parseInt(d.id.replace("RAD-", ""), 10))
        .filter((n) => !isNaN(n));
    const max = nums.length ? Math.max(...nums) : 1237;
    return `RAD-${max + 1}`;
}

/** Today as DD/MM/YYYY */
export function todayStr(): string {
    const d = new Date();
    return [
        String(d.getDate()).padStart(2, "0"),
        String(d.getMonth() + 1).padStart(2, "0"),
        d.getFullYear(),
    ].join("/");
}
// Mock data for MG Retail Odoo demo

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  cost: number;
  stockOnHand: number;
  forecasted: number;
  reorderPoint: number;
  reorderMax: number;
  leadTime: number;
  barcode: string;
  warehouse: string;
}

export interface Vendor {
  id: number;
  name: string;
  email: string;
  phone: string;
  city: string;
  country: string;
}

export interface RFQ {
  id: number;
  name: string;
  vendor: string;
  orderDate: string;
  plannedDate: string;
  total: number;
  status: 'draft' | 'sent' | 'to_approve' | 'purchase' | 'done' | 'cancel';
  lines: { product: string; qty: number; price: number }[];
}

export interface SalesOrder {
  id: number;
  name: string;
  customer: string;
  date: string;
  total: number;
  status: 'quotation' | 'sent' | 'sale' | 'done' | 'cancel';
  lines: { product: string; qty: number; price: number }[];
}

export interface StockMove {
  id: number;
  reference: string;
  type: 'receipt' | 'delivery' | 'internal';
  from: string;
  to: string;
  date: string;
  status: 'draft' | 'waiting' | 'ready' | 'done';
  lines: { product: string; qty: number }[];
}

export interface CopilotRecommendation {
  id: number;
  product: string;
  warehouse: string;
  problem: 'rupture' | 'surstock' | 'seuil' | 'saisonnier';
  recommendation: 'commander' | 'promotion' | 'transfert' | 'ajuster_seuil';
  quantity: number;
  impact: string;
<<<<<<< HEAD
  status: 'draft' | 'to_validate' | 'approved' | 'executed' | 'rejected';
=======
  status: 'draft' | 'to_validate' | 'approved' | 'executed';
>>>>>>> 282c3eb5e9f09ab6b4313788b71d5f8d16fa7fcd
  role: string;
  details: string;
}

export interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  actions?: { label: string; type: string }[];
}

export interface WorkflowStep {
  id: number;
  name: string;
  status: 'done' | 'running' | 'pending' | 'error';
  timestamp: string;
  duration: string;
}

export const products: Product[] = [
  { id: 1, name: "Semoule Fine 1kg", category: "Alimentaire", price: 2.50, cost: 1.80, stockOnHand: 450, forecasted: 320, reorderPoint: 200, reorderMax: 800, leadTime: 3, barcode: "6191234000001", warehouse: "Centrale" },
  { id: 2, name: "Dattes Deglet Nour 500g", category: "Alimentaire", price: 4.80, cost: 3.20, stockOnHand: 180, forecasted: 90, reorderPoint: 150, reorderMax: 600, leadTime: 5, barcode: "6191234000002", warehouse: "Centrale" },
  { id: 3, name: "Huile Végétale 5L", category: "Alimentaire", price: 8.90, cost: 6.50, stockOnHand: 25, forecasted: -15, reorderPoint: 100, reorderMax: 400, leadTime: 4, barcode: "6191234000003", warehouse: "Magasin A" },
  { id: 4, name: "Lait UHT 1L", category: "Alimentaire", price: 1.20, cost: 0.85, stockOnHand: 800, forecasted: 650, reorderPoint: 300, reorderMax: 1000, leadTime: 2, barcode: "6191234000004", warehouse: "Centrale" },
  { id: 5, name: "Sucre Blanc 1kg", category: "Alimentaire", price: 1.50, cost: 1.10, stockOnHand: 35, forecasted: 10, reorderPoint: 150, reorderMax: 500, leadTime: 3, barcode: "6191234000005", warehouse: "Magasin A" },
  { id: 6, name: "Parfum Prestige X 100ml", category: "Cosmétique", price: 45.00, cost: 22.00, stockOnHand: 320, forecasted: 310, reorderPoint: 20, reorderMax: 50, leadTime: 14, barcode: "6191234000006", warehouse: "Centrale" },
  { id: 7, name: "Chocolat Ramadan Box", category: "Saisonnier", price: 12.00, cost: 7.50, stockOnHand: 0, forecasted: -200, reorderPoint: 100, reorderMax: 500, leadTime: 7, barcode: "6191234000007", warehouse: "Magasin B" },
  { id: 8, name: "Thé Vert 250g", category: "Alimentaire", price: 3.20, cost: 2.10, stockOnHand: 150, forecasted: 120, reorderPoint: 80, reorderMax: 300, leadTime: 5, barcode: "6191234000008", warehouse: "Centrale" },
  { id: 9, name: "Café Moulu 500g", category: "Alimentaire", price: 6.50, cost: 4.80, stockOnHand: 90, forecasted: 45, reorderPoint: 60, reorderMax: 200, leadTime: 6, barcode: "6191234000009", warehouse: "Magasin A" },
  { id: 10, name: "Eau Minérale Pack 6x1.5L", category: "Boisson", price: 3.00, cost: 1.90, stockOnHand: 500, forecasted: 400, reorderPoint: 200, reorderMax: 800, leadTime: 2, barcode: "6191234000010", warehouse: "Magasin B" },
];

export const vendors: Vendor[] = [
  { id: 1, name: "Fournisseur A - Agro Distribution", email: "contact@agrodist.mg", phone: "+261 34 00 001", city: "Antananarivo", country: "Madagascar" },
  { id: 2, name: "Fournisseur B - Import Plus", email: "info@importplus.mg", phone: "+261 34 00 002", city: "Toamasina", country: "Madagascar" },
  { id: 3, name: "Fournisseur C - Cosmétiques MG", email: "vente@cosmg.mg", phone: "+261 34 00 003", city: "Antananarivo", country: "Madagascar" },
];

export const rfqs: RFQ[] = [
  { id: 1, name: "P00001", vendor: "Fournisseur A - Agro Distribution", orderDate: "2025-02-20", plannedDate: "2025-02-25", total: 3200, status: "draft", lines: [{ product: "Semoule Fine 1kg", qty: 500, price: 1.80 }, { product: "Sucre Blanc 1kg", qty: 400, price: 1.10 }, { product: "Huile Végétale 5L", qty: 200, price: 6.50 }] },
  { id: 2, name: "P00002", vendor: "Fournisseur B - Import Plus", orderDate: "2025-02-18", plannedDate: "2025-02-28", total: 5600, status: "sent", lines: [{ product: "Dattes Deglet Nour 500g", qty: 300, price: 3.20 }, { product: "Chocolat Ramadan Box", qty: 500, price: 7.50 }] },
  { id: 3, name: "P00003", vendor: "Fournisseur A - Agro Distribution", orderDate: "2025-02-15", plannedDate: "2025-02-22", total: 1900, status: "purchase", lines: [{ product: "Lait UHT 1L", qty: 1000, price: 0.85 }, { product: "Thé Vert 250g", qty: 200, price: 2.10 }] },
  { id: 4, name: "P00004", vendor: "Fournisseur C - Cosmétiques MG", orderDate: "2025-02-10", plannedDate: "2025-02-20", total: 4400, status: "done", lines: [{ product: "Parfum Prestige X 100ml", qty: 200, price: 22.00 }] },
  { id: 5, name: "P00005", vendor: "Fournisseur B - Import Plus", orderDate: "2025-02-22", plannedDate: "2025-03-05", total: 2850, status: "to_approve", lines: [{ product: "Café Moulu 500g", qty: 300, price: 4.80 }, { product: "Eau Minérale Pack 6x1.5L", qty: 500, price: 1.90 }] },
];

export const salesOrders: SalesOrder[] = [
  { id: 1, name: "S00001", customer: "Boutique Centre Ville", date: "2025-02-20", total: 1250, status: "sale", lines: [{ product: "Semoule Fine 1kg", qty: 200, price: 2.50 }, { product: "Sucre Blanc 1kg", qty: 300, price: 1.50 }] },
  { id: 2, name: "S00002", customer: "Supermarché Express", date: "2025-02-19", total: 3600, status: "quotation", lines: [{ product: "Huile Végétale 5L", qty: 100, price: 8.90 }, { product: "Lait UHT 1L", qty: 500, price: 1.20 }, { product: "Dattes Deglet Nour 500g", qty: 200, price: 4.80 }] },
  { id: 3, name: "S00003", customer: "Épicerie du Quartier", date: "2025-02-18", total: 890, status: "done", lines: [{ product: "Thé Vert 250g", qty: 50, price: 3.20 }, { product: "Café Moulu 500g", qty: 80, price: 6.50 }] },
  { id: 4, name: "S00004", customer: "Hôtel Prestige", date: "2025-02-22", total: 6750, status: "sale", lines: [{ product: "Parfum Prestige X 100ml", qty: 150, price: 45.00 }] },
];

export const stockMoves: StockMove[] = [
  { id: 1, reference: "WH/IN/00001", type: "receipt", from: "Fournisseur A", to: "Centrale", date: "2025-02-20", status: "done", lines: [{ product: "Semoule Fine 1kg", qty: 500 }, { product: "Lait UHT 1L", qty: 1000 }] },
  { id: 2, reference: "WH/IN/00002", type: "receipt", from: "Fournisseur B", to: "Centrale", date: "2025-02-22", status: "ready", lines: [{ product: "Dattes Deglet Nour 500g", qty: 300 }] },
  { id: 3, reference: "WH/OUT/00001", type: "delivery", from: "Centrale", to: "Boutique Centre Ville", date: "2025-02-21", status: "done", lines: [{ product: "Semoule Fine 1kg", qty: 200 }, { product: "Sucre Blanc 1kg", qty: 300 }] },
  { id: 4, reference: "WH/INT/00001", type: "internal", from: "Magasin B", to: "Magasin A", date: "2025-02-23", status: "waiting", lines: [{ product: "Huile Végétale 5L", qty: 50 }, { product: "Sucre Blanc 1kg", qty: 100 }] },
  { id: 5, reference: "WH/OUT/00002", type: "delivery", from: "Magasin A", to: "Épicerie du Quartier", date: "2025-02-22", status: "ready", lines: [{ product: "Thé Vert 250g", qty: 50 }] },
];

export const copilotRecommendations: CopilotRecommendation[] = [
  { id: 1, product: "Huile Végétale 5L", warehouse: "Magasin A", problem: "rupture", recommendation: "commander", quantity: 200, impact: "Évite 3 jours de rupture, CA protégé : 1 780 €", status: "to_validate", role: "Achats", details: "Stock actuel : 25 unités. Consommation moyenne : 40/jour. Lead time fournisseur : 4 jours. Commande urgente recommandée." },
  { id: 2, product: "Sucre Blanc 1kg", warehouse: "Magasin A", problem: "rupture", recommendation: "transfert", quantity: 100, impact: "Couverture +5 jours via transfert interne", status: "to_validate", role: "CEFCI", details: "Magasin B dispose de 280 unités en surplus. Transfert interne plus rapide qu'une commande fournisseur (1 jour vs 3 jours)." },
  { id: 3, product: "Chocolat Ramadan Box", warehouse: "Magasin B", problem: "saisonnier", recommendation: "commander", quantity: 500, impact: "Préparation Ramadan, hausse prévue +30%", status: "draft", role: "Achats", details: "Historique : ventes x2.3 pendant Ramadan. Stock actuel : 0. Début Ramadan dans 15 jours. Commande urgente nécessaire." },
  { id: 4, product: "Parfum Prestige X 100ml", warehouse: "Centrale", problem: "surstock", recommendation: "promotion", quantity: 0, impact: "Libère 14 000 € de stock dormant", status: "to_validate", role: "Contrôleur magasin", details: "320 unités en stock, rotation < 2/mois. Proposition : promo -20% pour écouler 150 unités en 30 jours." },
  { id: 5, product: "Dattes Deglet Nour 500g", warehouse: "Centrale", problem: "saisonnier", recommendation: "ajuster_seuil", quantity: 0, impact: "Évite rupture pré-Ramadan, ajustement temporaire", status: "approved", role: "CEFCI", details: "Seuil actuel : 150. Seuil recommandé temporaire : 400 (période Ramadan). Retour automatique après 45 jours." },
  { id: 6, product: "Semoule Fine 1kg", warehouse: "Centrale", problem: "saisonnier", recommendation: "commander", quantity: 800, impact: "Préparation Ramadan, couverture 20 jours", status: "executed", role: "Achats", details: "Commande P00001 créée automatiquement et confirmée. Livraison prévue le 25/02." },
];

export const workflowSteps: WorkflowStep[] = [
  { id: 1, name: "Extraction données (ventes, stock, fournisseurs)", status: "done", timestamp: "2025-02-23 02:00", duration: "45s" },
  { id: 2, name: "Nettoyage & normalisation", status: "done", timestamp: "2025-02-23 02:01", duration: "12s" },
  { id: 3, name: "Prévision demande (ML Prophet + règles)", status: "done", timestamp: "2025-02-23 02:02", duration: "3m 20s" },
  { id: 4, name: "Génération recommandations", status: "done", timestamp: "2025-02-23 02:05", duration: "28s" },
  { id: 5, name: "Validation humaine (en attente)", status: "running", timestamp: "2025-02-23 02:06", duration: "—" },
  { id: 6, name: "Exécution actions Odoo", status: "pending", timestamp: "—", duration: "—" },
];

export const defaultChatMessages: ChatMessage[] = [
  { id: 1, role: "user", content: "Pourquoi y a-t-il une rupture sur Huile Végétale au Magasin A ?", timestamp: "10:32" },
  { id: 2, role: "assistant", content: "**Analyse de la rupture — Huile Végétale 5L (Magasin A)**\n\n📊 **Données analysées :**\n- Stock actuel : **25 unités** (sous le seuil de réapprovisionnement de 100)\n- Consommation moyenne : **40 unités/jour** (en hausse de +15% cette semaine)\n- Stock prévisionnel J+3 : **-95 unités**\n- Lead time fournisseur A : **4 jours**\n\n🔍 **Cause identifiée :**\nLa hausse de consommation est liée à la **préparation Ramadan** (historique : +30% sur ce produit). Le dernier réapprovisionnement date du 12/02, avec un délai de renouvellement trop long.\n\n💡 **Recommandation :**\nCommande urgente de **200 unités** auprès du Fournisseur A, avec livraison express demandée.\n\n*Basé sur : historique ventes 12 mois, stock temps réel, lead time fournisseur.*", timestamp: "10:32", actions: [{ label: "Générer RFQ", type: "create_rfq" }, { label: "Voir prévisions", type: "view_forecast" }] },
  { id: 3, role: "user", content: "Propose-moi les commandes pour la préparation Ramadan", timestamp: "10:35" },
  { id: 4, role: "assistant", content: "**Plan de commandes Ramadan 2025** 🌙\n\nSur la base de l'historique Ramadan 2024 et des tendances actuelles, voici les commandes recommandées :\n\n| Produit | Qté actuelle | Qté recommandée | Fournisseur | Urgence |\n|---------|-------------|-----------------|-------------|----------|\n| Semoule Fine 1kg | 450 | +800 | Fournisseur A | ⚠️ Moyenne |\n| Dattes Deglet Nour | 180 | +600 | Fournisseur B | 🔴 Haute |\n| Huile Végétale 5L | 25 | +200 | Fournisseur A | 🔴 Critique |\n| Chocolat Ramadan Box | 0 | +500 | Fournisseur B | 🔴 Critique |\n| Sucre Blanc 1kg | 35 | +400 | Fournisseur A | 🔴 Haute |\n| Thé Vert 250g | 150 | +200 | Fournisseur A | ⚠️ Moyenne |\n\n**Montant total estimé : 8 350 €**\n\n*Basé sur : ventes Ramadan 2024 (+30% moyen), stock actuel, lead times.*", timestamp: "10:35", actions: [{ label: "Générer toutes les RFQ", type: "create_rfq" }, { label: "Envoyer pour validation", type: "send_validation" }] },
];

export const forecastData = [
  { period: "S-3", actual: 380, forecast: null },
  { period: "S-2", actual: 420, forecast: null },
  { period: "S-1", actual: 460, forecast: null },
  { period: "S0", actual: 490, forecast: 475 },
  { period: "S+1", actual: null, forecast: 520 },
  { period: "S+2", actual: null, forecast: 610 },
  { period: "S+3", actual: null, forecast: 680 },
  { period: "S+4", actual: null, forecast: 720 },
];

export const dashboardKPIs = {
  ruptureRate: 8.5,
  surstockRate: 12.3,
  coverageDays: 14.2,
  pendingOrders: 3,
  topSales: [
    { product: "Semoule Fine 1kg", amount: 12500 },
    { product: "Lait UHT 1L", amount: 9800 },
    { product: "Huile Végétale 5L", amount: 8900 },
    { product: "Sucre Blanc 1kg", amount: 7200 },
    { product: "Eau Minérale Pack", amount: 6100 },
  ],
};

export const roles = [
  { name: "CEFCI", description: "Centre gestion stock + contrôle interne", permissions: ["Valider transferts inter-entrepôts", "Approuver ajustements seuils", "Consulter tous les rapports", "Valider recommandations Copilot niveau 1"] },
  { name: "Contrôleur de magasin", description: "Supervise les opérations d'un magasin", permissions: ["Valider réceptions", "Approuver promotions locales", "Consulter stock magasin", "Valider recommandations Copilot niveau 2"] },
  { name: "Responsable de magasin", description: "Gère les opérations quotidiennes", permissions: ["Créer demandes de réapprovisionnement", "Consulter prévisions", "Exécuter transferts validés", "Utiliser Copilot Chat"] },
  { name: "Service Achats & Approvisionnement", description: "Gère les achats et relations fournisseurs", permissions: ["Créer/confirmer RFQ et PO", "Négocier prix fournisseurs", "Valider commandes recommandées", "Approuver plans saisonniers"] },
];

export const warehouses = [
  { name: "Centrale", type: "Entrepôt principal", location: "Antananarivo" },
  { name: "Magasin A", type: "Point de vente", location: "Antsirabe" },
  { name: "Magasin B", type: "Point de vente", location: "Fianarantsoa" },
];

export const statusLabels: Record<string, string> = {
  draft: "Brouillon",
  sent: "Envoyé",
  to_approve: "À approuver",
  purchase: "Bon de commande",
  done: "Fait",
  cancel: "Annulé",
  quotation: "Devis",
  sale: "Bon de commande",
  waiting: "En attente",
  ready: "Prêt",
  to_validate: "À valider",
  approved: "Approuvé",
  executed: "Exécuté",
<<<<<<< HEAD
  rejected: "Rejeté",
=======
>>>>>>> 282c3eb5e9f09ab6b4313788b71d5f8d16fa7fcd
  running: "En cours",
  pending: "En attente",
  error: "Erreur",
};

export const statusColors: Record<string, string> = {
  draft: "muted",
  sent: "info",
  to_approve: "warning",
  purchase: "success",
  done: "success",
  cancel: "danger",
  quotation: "muted",
  sale: "success",
  waiting: "warning",
  ready: "info",
  to_validate: "warning",
  approved: "success",
  executed: "success",
<<<<<<< HEAD
  rejected: "danger",
=======
>>>>>>> 282c3eb5e9f09ab6b4313788b71d5f8d16fa7fcd
  running: "info",
  pending: "muted",
  error: "danger",
};

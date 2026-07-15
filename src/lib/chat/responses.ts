export const suggestedQuestions = [
  "Elencami i dipendenti",
  "Qual è il costo complessivo del personale?",
  "Qual è il saldo ferie medio?",
  "Confronta il costo del personale per area",
] as const;

export const employeeListResponse = `Ho trovato un elenco sintetico dei dipendenti fittizi presenti nel prototipo.

| Dipendente | Area | Ruolo | Stato |
| --- | --- | --- | --- |
| Anna Verdi | Amministrazione | Payroll specialist | Attivo |
| Marco Bianchi | Produzione | Responsabile turno | Attivo |
| Giulia Rossi | Commerciale | Account manager | Attivo |
| Paolo Neri | Operations | HR analyst | Attivo |
| Elena Costa | Direzione | Office manager | Attivo |

**Nota:** questi nominativi sono dimostrativi e non rappresentano persone reali.`;

export const totalCostResponse = `Per il periodo simulato gennaio–giugno, il costo complessivo del personale è pari a **€ 286.450,00**.

Ripartizione indicativa:

- Retribuzioni lorde: **€ 198.700,00**
- Contributi aziendali: **€ 63.920,00**
- Ratei, ferie e TFR: **€ 23.830,00**

| Voce | Importo | Incidenza |
| --- | ---: | ---: |
| Retribuzioni | € 198.700,00 | 69,4% |
| Contributi | € 63.920,00 | 22,3% |
| Ratei e accantonamenti | € 23.830,00 | 8,3% |
| **Totale** | **€ 286.450,00** | **100%** |

Il dato è generato dal mock locale e serve solo a validare l’esperienza utente.`;

export const vacationBalanceResponse = `Il saldo ferie medio simulato è di **8,6 giorni** per dipendente.

Osservazioni principali:

- 2 dipendenti hanno un saldo superiore a 10 giorni;
- 1 dipendente ha un saldo inferiore a 4 giorni;
- il valore medio è coerente con una pianificazione ferie regolare.

| Fascia saldo ferie | Dipendenti | Azione suggerita |
| --- | ---: | --- |
| 0–4 giorni | 1 | Monitoraggio leggero |
| 5–10 giorni | 2 | Nessuna criticità |
| Oltre 10 giorni | 2 | Pianificare smaltimento |

Potrei anche preparare un riepilogo per area o per responsabile.`;

export const areaCostResponse = `Ecco un confronto simulato del costo del personale per area.

| Area | Costo semestrale | Dipendenti | Costo medio |
| --- | ---: | ---: | ---: |
| Produzione | € 92.300,00 | 2 | € 46.150,00 |
| Amministrazione | € 58.750,00 | 1 | € 58.750,00 |
| Commerciale | € 67.900,00 | 1 | € 67.900,00 |
| Operations | € 42.600,00 | 1 | € 42.600,00 |
| Direzione | € 24.900,00 | 1 | € 24.900,00 |

**Sintesi:** Produzione ha il costo assoluto più alto, mentre Commerciale mostra il costo medio individuale maggiore nel campione fittizio.`;

export const fallbackResponse = `Posso aiutarti a consultare informazioni HR simulate su personale, costi, ferie e confronti per area.

Prova una di queste richieste:

- "Elencami i dipendenti"
- "Mostrami il costo complessivo del personale"
- "Calcola il saldo ferie medio"
- "Confronta il costo del personale per area"

Al momento sto usando solo dati mock locali, senza collegamenti a OpenAI, database o server MCP.`;

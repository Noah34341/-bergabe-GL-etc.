// script.js
let timer;
let seconds = 0;
let running = false;

function updateDisplay() {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  document.getElementById('display').textContent = `${hrs}:${mins}:${secs}`;
}

function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      seconds++;
      updateDisplay();
    }, 1000);
  }
}

function stopTimer() {
  running = false;
  clearInterval(timer);
}

function resetTimer() {
  stopTimer();
  seconds = 0;
  updateDisplay();
}

document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('start');
  const stopBtn = document.getElementById('stop');
  const resetBtn = document.getElementById('reset');

  if (startBtn && stopBtn && resetBtn) {
    startBtn.addEventListener('click', startTimer);
    stopBtn.addEventListener('click', stopTimer);
    resetBtn.addEventListener('click', resetTimer);
  }
});


const parkordnung = {
  "ELW-C 1": "Tor 1",
  "HLF20 1": "Tor 2",
  "DLK23 1": "Tor 3",
  "TLF5000 1": "Tor 4",
  "TLF4000 1": "Tor 19",
  "RTW 1": "Tor 5",
  "RTW 2": "Tor 6",
  "NKTW 1": "Tor 7",
  "NKTW 2": "Tor 8",
  "NEF 1": "Tor 9",
  "NEF 2": "Tor 10",
  "WERKSTATT": "Tor 11",
  "BELADUNG": "Tor 12",
  "HLF20 2": "Tor 20",
  "HLF10 1": "Tor 20",
  "RW-L": "Tor 21",
  "FREIWILLIGE FEUERWEHR": "Tor 21/22",
  "KLAF 1": "Tor 22",
  "RTW 3": "Tor 23",
  "RTW 4": "Tor 23",
  "RTW 5": "Tor 24",
  "RTW 6": "Tor 24",
  "NAW 1": "Tor 25",
  "NAW 2": "Tor 25",
  "ITW 1": "Tor 25",
  "NKTW 3": "Tor 26",
  "NKTW 4": "Tor 26",
  "NKTW 5": "Tor 27",
  "NKTW 6": "Tor 27",
  "NEF 3": "Tor 28",
  "NEF 4": "Tor 28",
  "NEF 5": "Tor 28",
  "NEF 6": "Tor 28",
  "WLF 1": "Tor 29",
  "MTW": "Tor 29",
  "MZF": "Tor 29",
  "0KDOW 1": "Tor 30",
  "0KDOW 2": "Tor 30",
  "First Responder 1": "Tor 30",
  "Ehrenamt": "Tor 31",
  "AUSWEICHTOR": "Tor 31",
  "Christoph": "Fußballfeld/Lufrettungswache",
};

function searchVehicle() {
  const input = document.getElementById("vehicle").value.trim();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = ""; // vorherige Ergebnisse löschen

  const matches = Object.keys(parkordnung).filter(key => key.toLowerCase().includes(input.toLowerCase()));

  if (matches.length === 0) {
    resultDiv.textContent = "Kein Eintrag gefunden.";
  } else {
    matches.forEach(key => {
      const div = document.createElement("div");
      div.textContent = `${key} → ${parkordnung[key]}`;
      resultDiv.appendChild(div);
    });
  }
}

































// Dienstanweisungen – Beispielinhalte
const dienstanweisungen = [
  {
    titel: "Dienstanweisung Nr. 01/FW/2025 – C-Dienst",
    inhalt: `Indienststellung des ELW C und Wahrnehmung der C-Dienst Aufgaben
Mit dem heutigen Datum, dem 06. April 2025, wird durch die Branddirektion sowie die Direktion der Berufsfeuerwehr die folgende Dienstanweisung für die Indienststellung des ELW C und die Wahrnehmung des C-Dienstes geregelt.

Indienststellung des ELW C 
Zum Zeitpunkt der Indienststellung des Führungsfahrzeuges sind die folgenden Voraussetzungen zwingend zu erfüllen:

Ein vollständiger Zug muss aus folgendem bestehen:
	- 1x HLF oder LF (mit ausgebildeten D-Dienst besetzt)
	- 1x TLF
	- 1x Sonderfahrzeug
oder aus:
	- 2x HLF oder LF (jeweils mit ausgebildeten D-Dienst besetzt)
	- 1x TLF
oder aus:
	- 1x HLF oder LF (mit ausgebildeten D-Dienst besetzt)
	- 1x RW 
	- 1x WLF (mit AB-Rüst)


Es müssen zum Zeitpunkt folgende Rettungsmittel im Dienst sein:
	- 1x N-KTW
	- 1x RTW
oder:
	- 2x RTW






Besetzung des ELW C & neu Zuteilung
Sobald oben genannte Voraussetzungen erfüllt sind, kann die Leitstelle auf Indikation eines ELW C, diesen in Dienst stellen. Die Leitstelle ist jederzeit befugt, das Fahrzeug weiterhin Zugeteilt zu lassen, solange Sie ihn als notwendig empfindet. Sollte die Leitstelle keine Indikation mehr für den ELW C sehen, kann Sie ihn jederzeit ohne Widerrede auflösen und neu zuteilen.

Zuteilen lassen auf Wunsch
Die Leitstelle ist die Instanz, welche einen ELW C in den Dienst rufen darf, deswegen ist das Bitten und Betteln für eine Zuteilung auf einen ELW C nicht akzeptabel und wird nicht toleriert. 

Definition eines Sonderfahrzeuges
Als Sonderfahrzeug, werden in dieser Dienstanweisung folgende Fahrzeuge Definiert: DLK, WLF, GW-L, RW und SW2000

Meldung von Verstößen
Verstöße gegen diese Dienstanweisung können von der Leitstelle, der Branddirektion, mitgeteilt werden per Ticket.

Ausnahmefall
Der ELW C kann auf Ausnahme der Branddirektion und der Direktion der Berufsfeuerwehr besetzt werden.

Gültigkeitsrahmen
Diese Dienstanweisung tritt mit der Wirkung vom 06. April 2025 in Kraft und bleibt verbindlich, bis sie durch eine Veränderung oder neu Anordnung abgelöst wird.


Gültigkeitsrahmen
Diese Dienstanweisung tritt mit Wirkung vom 06. April 2025 in Kraft und bleibt verbindlich, bis sie durch eine Veränderung oder Neu-Anordnung abgelöst wird.`
  },
  {
    titel: "Dienstanweisung Nr. 02/FW/2025 – B-Dienst",
    inhalt: `Indienststellung des ELW B und Wahrnehmung der B-Dienst Aufgaben

    Indienststellung des ELW B 
Zum Zeitpunkt der Indienststellung des Führungsfahrzeuges sind die folgenden Voraussetzungen zwingend zu erfüllen:
Es müssen 2 Züge im Dienst sein, die aus folgenden Kontingenten bestehen:
1x ELW C
1x HLF oder LF (mit ausgebildeten D-Dienst besetzt)
1x TLF
1x Sonderfahrzeug
	oder aus:
		- 1x ELW C
		- 2x HLF oder LF (jeweils mit ausgebildeten D-Dienst besetzt)
		- 1x TLF
	oder aus:
1x ELW C
1x HLF oder LF (mit ausgebildeten D-Dienst besetzt)
1x RW
1x WLF (mit AB-Rüst)


Es müssen zum Zeitpunkt folgende Rettungsmittel im Dienst sein:
	- 1x N-KTW
	- 1x RTW
oder:
	- 2x RTW




Besetzung des ELW B & neu Zuteilung
Sobald oben genannte Voraussetzungen erfüllt sind, kann die Leitstelle auf Indikation eines ELW B, diesen in Dienst stellen. Die Leitstelle ist jederzeit befugt, das Fahrzeug weiterhin Zugeteilt zu lassen, solange Sie ihn als notwendig empfindet. Sollte die Leitstelle keine Indikation mehr für den ELW B sehen, kann Sie ihn jederzeit ohne Widerrede auflösen und neu zuteilen.

Zuteilen lassen auf Wunsch
Die Leitstelle ist die Instanz, welche einen ELW B in den Dienst rufen darf, deswegen ist das Bitten und Betteln für eine Zuteilung auf einen ELW B nicht akzeptabel und wird nicht toleriert. 

Definition eines Sonderfahrzeuges
Als Sonderfahrzeug, werden in dieser Dienstanweisung folgende Fahrzeuge Definiert: DLK, WLF, GW-L und RW

Meldung von Verstößen
Verstöße gegen diese Dienstanweisung können von der Leitstelle, der Branddirektion, mitgeteilt werden per Ticket.

Ausnahmefall
Der ELW B kann auf Ausnahme der Branddirektion und der Direktion der Berufsfeuerwehr besetzt werden.

Gültigkeitsrahmen
Diese Dienstanweisung tritt mit der Wirkung vom 06. April 2025 in Kraft und bleibt verbindlich, bis sie durch eine Veränderung oder neu Anordnung abgelöst wird.

      
Gültigkeitsrahmen
Diese Dienstanweisung tritt mit Wirkung vom 06. April 2025 in Kraft und bleibt verbindlich, bis sie durch eine Veränderung oder Neu-Anordnung abgelöst wird.`
  },

  

  {
    titel: "Dienstanweisung Nr. 02/RD/2025 – Fahrzeugbesatzung Rettungsdienst",
    inhalt: `Diese Anweisung dient der klaren Fahrzeugbesatzung. Sie soll helfen, die Grundbesatzung der Rettungsdienstfahrzeuge zu gewährleisten.

1. Notarzteinsatzfahrzeug (NEF)
• Voraussetzung: 2 vollbesetzte Transportmittel (RTW, KTW, NKTW)
• Ausnahmen: sind durch die Ärztliche Leitung Rettungsdienst zu tätigen.

2. First Responder Fahrzeug (FRS)
• Voraussetzung: 2 vollbesetzte Transportmittel
• Qualifikation: Rettungssanitäter

3. Rettungstransport Helikopter (Christoph)
● Voraussetzung:
○ 2 Vollbesetzte Transportmittel (RTW; KTW; N-KTW)
○ 1 Vollbesetztes Notarzteinsatzfahrzeug
○ Qualifikation Pilot, TC Hems, Notarzt

4. Krankentransportwagen (KTW)
● mindeste Besetzung:
○ 1 Rettungshelfer
● beste Besetzung:
○ 1 Rettungshelfer
○ 1 Rettungssanitäter (oder höher)

5. Notfallkrankentransportwagen (NKTW)
● mindeste Besetzung:
○ 1 Rettungssanitäter
● beste Besetzung:
○ 1 Rettungssanitäter
○ 1 Rettungshelfer (oder höher)

6. Rettungswagen (RTW)
● mindeste Besetzung:
○ 2 Rettungssanitäter
● beste Besetzung:
○ 1 Rettungssanitäter
○ 1 Notfallsanitäter
`
  },
  {
    titel: "Dienstanweisung Nr. 03/RD/2025 – Feststellung des Todes",
    inhalt: `Feststellung des Todes bei ballistischen Traumata und Avulsionen

1. Zweck und Anwendungsbereich
Die Dienstanweisung dient als Richtlinie für den Umgang mit ballistischen Traumata und Avulsionen.
Sie definiert die Kriterien zur Feststellung des Todes, um medizinisch nicht logische Rettungsversuche
zu vermeiden und eine einheitliche, operativ sinnvolle Handhabung bei ballistischen Traumata
sicherzustellen.


2. Definitionen

● 2.1 Ballistisches Trauma
Verletzungen durch Schusswaen oder vergleichbare Hochgeschwindigkeits-Projektile, die zu
tiefen Gewebeschäden führen.


● 2.2 Avulsion
Avulsion bezeichnet den vollständigen oder teilweisen Abriss von Gewebe, Sehnen oder
Gliedmaßen infolge starker mechanischer Krafteinwirkung.

● 2.3 Mittleres Trauma
Verletzungen mit Schäden an Organen oder Geweben, die eine beträchtliche
Funktionseinschränkung zur Folge haben.

● 2.4 Mehrfachverletzung
Das gleichzeitige Vorliegen von ballistischen oder avulsiven Verletzungen an mehreren
Körperregionen, die eine erweiterte chirurgische Behandlung erforderlich machen.


3. Kriterien zur Todesfeststellung
Der Patient wird als tot betrachtet, wenn einer der folgenden Kriterien erfüllt ist:
● Kopfbereich:
○ Jede Form eines ballistischen Traumas oder einer Avulsion, unabhängig von Lokalisation
oder Größe.
○ Vollständige oder partielle Zerstörung des Hirngewebes.
● Thoraxbereich:
○ Ballistisches Trauma ab mittlerer Intensität (mehrere Projektile oder Treer
lebenswichtiger Organe).
○ Avulsion ab mittlerer Ausprägung, insbesondere bei Zerstörung vitaler Organe oder
Gefäße.
● Mehrfachverletzungen und kumulative Schädigung:
○ Vorliegen von ballistischen Traumata und/oder Avulsionen in mindestens drei
anatomischen Regionen, die jeweils eine chirurgische Versorgung erforderlich machen
würden.
○ Bei mindestens vier bis fünf Projektiltreern, die eine umfassende Unfallchirurgie
voraussetzen.


4. Maßnahmen am Einsatzort
Um ein situationsgerechtes Handeln sicherzustellen, gelten folgende verbindliche Maßnahmen:
● Keine Erstversorgung bei tödlichen Verletzungen:
Patienten, die den oben genannten Kriterien entsprechen, werden vor Ort nicht weiter
medizinisch behandelt und von einem Notarzt als tot erklärt. Ein provisorisches Verschließen
der Wunde mittels Tackern oder Klammern ist nicht zulässig.
● Verantwortlichkeit zur Feststellung des Todes:
Die endgültige Feststellung des Todes erfolgt ausschließlich durch den Notarzt oder durch von
der Leitstelle befugte Einsatzkräfte.

`
  }
];

// HTML-Container
const liste = document.getElementById('dienstListe');
const form = document.getElementById('addForm');

// Funktion zum Anzeigen der Dienstanweisungen
function renderListe() {
  liste.innerHTML = '';
  dienstanweisungen.forEach((da, index) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h2>${da.titel}</h2>
      <small>Klicken zum Anzeigen</small>
      <div class="content">${da.inhalt}</div>
    `;
    card.addEventListener('click', () => {
      card.classList.toggle('active');
    });
    liste.appendChild(card);
  });
}

renderListe();

// Formular zum Hinzufügen
// form.addEventListener('submit', e => {
//   e.preventDefault();
//   const titel = document.getElementById('titel').value.trim();
//   const inhalt = document.getElementById('inhalt').value.trim();

//   if (titel && inhalt) {
//     dienstanweisungen.push({ titel, inhalt });
//     renderListe();
//     form.reset();
//   }
// });

// 
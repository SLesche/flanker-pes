"use strict";

const practiceSeconds = (CONFIG.practiceResponseWindowMs / 1000).toLocaleString("de-DE");

timeline.push(screen(`
  <h1>Die Pfeil-Aufgabe</h1>
  <p>Gleich siehst du immer fünf Pfeile nebeneinander. Deine Aufgabe: Entscheide, wohin der <strong>mittlere Pfeil</strong> zeigt. Ignoriere die vier Pfeile außen.</p>
  <p>Wenn der mittlere Pfeil nach links zeigt: <strong>Taste D</strong> drücken<br>
  Wenn der mittlere Pfeil nach rechts zeigt: <strong>Taste L</strong> drücken</p>
  <p>Lege den linken Zeigefinger auf D und den rechten Zeigefinger auf L. Antworte so <strong>schnell und genau</strong> wie möglich.</p>`, "instructions"));

timeline.push(screen(`
  <h1>So funktioniert’s</h1>
  <p class="example">${arrowMarkup("←←←←←")}</p>
  <p>Hier zeigt der mittlere Pfeil nach links: Drücke <strong>D</strong>.</p>
  <p class="example">${arrowMarkup("←←→←←")}</p>
  <p>Hier zeigt der mittlere Pfeil nach rechts: Drücke <strong>L</strong>.</p>
  <p>${CONFIG.fixationMs > 0 ? "Schau zuerst auf das Kreuz in der Mitte." : "Schau auf die Mitte des Bildschirms."} In der ersten Übungsrunde bleiben die Pfeile sichtbar, bis du antwortest oder die Zeit abläuft. Du hast ab dem Erscheinen der Pfeile ${practiceSeconds} Sekunden Zeit.</p>`, "examples"));

timeline.push(screen(`
  <h1>Erst einmal üben</h1>
  <p>Es gibt zwei Übungsrunden mit jeweils ${RUN.practiceTrials} Durchgängen. Nach jedem Durchgang bekommst du eine Rückmeldung.</p>
  <p>Wenn du in einer Runde mindestens ${CONFIG.practiceMinAccuracy * 100} % richtig beantwortest, geht es weiter. Sonst wiederholst du diese Runde. Nicht beantwortete Durchgänge zählen als Fehler.</p>
  <p>Danach folgen ${CONFIG.blocks} Blöcke mit jeweils ${RUN.trialsPerBlock} Durchgängen. Zwischen den Blöcken kannst du eine Pause machen. Im Hauptteil gibt es keine Rückmeldung zu einzelnen Antworten.</p>
  <p>Bereit? Achte immer auf den mittleren Pfeil!</p>`, "practice_intro"));

const fastPracticeIntro = screen(`
  <h1>Jetzt geht’s schneller!</h1>
  <p>In der zweiten Übungsrunde blitzen die Pfeile nur ganz kurz auf. Schau deshalb in die Mitte des Bildschirms und pass gut auf den <strong>mittleren Pfeil</strong> auf.</p>
  <p>Du hast wieder ${practiceSeconds} Sekunden Zeit, sobald die Pfeile erscheinen. Du kannst auch noch antworten, wenn sie schon weg sind.</p>
  <p>Wie eben gilt: <strong>D für links, L für rechts.</strong></p>`, "practice_fast_intro");

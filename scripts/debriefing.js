"use strict";

function flankerResultRows() {
  return jsPsych.data.get().filter({ event: "response", phase: "main" }).values().map(row => ({
    trial: row.trial_in_block,
    block: row.block,
    subject: StudySession.metadata().vp_id,
    rt: row.rt,
    acc: row.accuracy,
    congruency: row.congruent ? "congruent" : "incongruent",
    response: row.response
  }));
}

function exportFlankerResults() {
  const rows = flankerResultRows();
  StudySession.submit(rows, CONFIG, () => {
    const columns = ["trial", "block", "rt", "acc", "congruency", "response"]; // Removed "subject" because not needed
    const cell = value => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const csv = "\uFEFF" + [columns.map(cell).join(","), ...rows.map(row => columns.map(key => cell(row[key])).join(","))].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = dataFilename; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

if (!globalThis.StudySession?.vpMode) timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: () => {
    const trials = jsPsych.data.get().filter({ event: "response", phase: "main" });
    const correct = trials.filter({ correct: true });
    const percent = Math.round(100 * correct.count() / trials.count());
    const meanRt = correct.select("rt").mean();
    return `<main class="instruction"><h1>Geschafft – vielen Dank!</h1>
      <p>Du hast alle ${CONFIG.blocks} Blöcke abgeschlossen. ${percent} % deiner Antworten waren richtig.</p>
      ${correct.count() ? `<p>Bei richtigen Antworten hast du im Durchschnitt ${Math.round(meanRt)} Millisekunden gebraucht.</p>` : ""}
      <p>Bei dieser Aufgabe geht es darum, ablenkende Informationen auszublenden. Wenn die äußeren Pfeile in die andere Richtung zeigen, kann die Entscheidung schwerer fallen. Einzelne Fehler sind ganz normal.</p>
      <p>Drücke die Leertaste, um die Aufgabe abzuschließen.</p></main>`;
  },
  choices: [" "],
  trial_duration: CONFIG.debriefingScreenMs,
  data: { event: "debriefing" }
});
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<main class="instruction"><h1>Vielen Dank fürs Mitmachen!</h1></main>',
  choices: "NO_KEYS",
  data: { event: "finished" },
  on_load: () => {
    StudySession.finish(document.querySelector(".instruction"), exportFlankerResults, CONFIG);
  }
});
jsPsych.run(timeline);

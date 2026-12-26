/**
 * Shared offline-capable Build Brief export. The canonical DNA is not edited.
 * Both specialised and generic builders use the same envelope and safeguards.
 */
export const BUILD_BRIEF_VERSION = '0.1';

export function nonEmptyText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function stringList(value) {
  return Array.isArray(value) && value.length > 0 && value.every(nonEmptyText);
}

export function assertCanonical(dna, expectedId) {
  if (!dna || dna.format !== 'how-to-web-build-dna' || dna.version !== '0.1' ||
      dna.id !== expectedId || !nonEmptyText(dna.title) || !nonEmptyText(dna.status) ||
      !nonEmptyText(dna.purpose) || !stringList(dna.reconstruction_priority) ||
      !stringList(dna.constraints) || !stringList(dna.adaptation_contract?.must_preserve) ||
      !stringList(dna.adaptation_contract?.may_change) || !stringList(dna.acceptance) ||
      !dna.agent_contract || typeof dna.agent_contract !== 'object' || Array.isArray(dna.agent_contract) || !dna.public ||
      !Array.isArray(dna.examples)) {
    throw new Error('Unsupported or invalid canonical Build DNA');
  }
  return dna;
}

export async function fetchCanonical(url, expectedId, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return assertCanonical(await response.json(), expectedId);
}

export function makeBrief(dna, source, decisions) {
  return {
    format: 'how-to-web-build-brief',
    version: BUILD_BRIEF_VERSION,
    source,
    contract_version: dna.version,
    decisions,
    build_dna: dna
  };
}

export function formatBuildBrief(payload) {
  const { build_dna: dna, decisions, source } = payload;
  return [
    '# Umsetzung: ' + dna.title,
    'Verwende die unten vollständig eingebettete verbindliche Build DNA als Rekonstruktionsvertrag; ein Netzwerkzugriff ist nicht erforderlich. Passe die Umsetzung an das Zielprojekt an, statt die Referenzimplementierung oder ein fiktives Beispiel zu kopieren.',
    'Nutze die Entscheidungen als Richtung für die Umsetzung, nicht zur Aufhebung vertraglicher Vorgaben. Fehlende oder ungeklärte Antworten sind keine Aufforderung zum Raten. Frage nach und melde Hindernisse, bevor du betroffenes Verhalten implementierst. Gibt es eine Auswahlprüfung und ist die Wahl des Musters offen, prüfe zuerst die einfachste geeignete Alternative. Erfinde keine Geschäftsdaten, Backend-Garantien, URLs, Behauptungen oder technischen Anforderungen.',
    'Verstehe den Vertragsstatus nicht als Zertifizierung. Aktueller Quellenstatus: ' + dna.status + '. Wenn ein Vertrag den Status ready-for-review hat (zur Prüfung bereit), prüfe ihn und dokumentiere Einschränkungen, bevor du ein produktionsreifes Ergebnis präsentierst. Erhalte vorgeschriebene Semantik, Verhalten und Barrierefreiheit; behaupte keine Einsatzreife allein aufgrund optischer Übereinstimmung.',
    'Nutze vorhandene Komponenten und Gestaltungsvorgaben, wo sinnvoll. Nenne offene Entscheidungen, geänderte Dateien, tatsächlich ausgeführte Tests und Nachweise.',
    '## Gewählte Entscheidungen (Projektkontext; dem Vertrag untergeordnet)',
    JSON.stringify(decisions, null, 2),
    '## Verbindliche Build DNA (Version ' + dna.version + ')',
    'Quelle: ' + source,
    JSON.stringify(dna, null, 2)
  ].join('\n\n');
}

export function formatReviewBrief(dna) {
  return [
    '# Unabhängige Prüfung: ' + dna.title + '',
    'Untersuche die tatsächliche Umsetzung; ein gesetztes Kontrollkästchen ist kein Nachweis. Führe die relevanten Prüfungen zu Interaktion, Umbruch, Barrierefreiheit und fachlichen Anforderungen durch. Melde für jedes Kriterium BESTANDEN, NICHT BESTANDEN, NICHT ANWENDBAR mit Begründung oder NICHT GEPRÜFT mit Begründung und Nachweisen. Führe Korrekturen getrennt auf. Eine schemagültige Anleitung oder eine automatisierte Barrierefreiheitsprüfung beweist keine vollständige Konformität.',
    '## Abnahmekriterien',
    dna.acceptance.map((item, index) => '- ' + (index + 1) + '. ' + item).join('\n'),
    '## Verbindlicher Vertrag',
    JSON.stringify(dna, null, 2)
  ].join('\n\n');
}

export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function downloadText(name, value, type) {
  const url = URL.createObjectURL(new Blob([value], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

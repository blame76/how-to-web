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
    '# Build ' + dna.title,
    'Use the full canonical Build DNA embedded below as the normative reconstruction contract; no network access is required. Adapt the implementation to the target project instead of copying a reference implementation or fictional example.',
    'Use the decisions as implementation direction, not as overrides. Missing or unresolved answers are not instructions to guess. Ask for clarification and report blockers before implementing affected behaviour. If a selection gate exists and the pattern choice is open, assess the simplest suitable alternative first. Do not invent business data, backend guarantees, URLs, claims, or technical requirements.',
    'Do not interpret contract status as certification. Current source status: ' + dna.status + '. If a contract is ready-for-review, review it and record limitations before presenting a production-ready result. Preserve required semantics, behaviour and accessibility; do not claim readiness based on a visual match.',
    'Use existing components/tokens where appropriate. Report unresolved decisions, files changed, tests actually run and evidence.',
    '## Selected decisions (project context; subordinate to the contract)',
    JSON.stringify(decisions, null, 2),
    '## Canonical Build DNA (version ' + dna.version + ')',
    'Source: ' + source,
    JSON.stringify(dna, null, 2)
  ].join('\n\n');
}

export function formatReviewBrief(dna) {
  return [
    '# Independent ' + dna.title + ' review',
    'Inspect the actual implementation; do not treat a checked manual box as evidence. Run applicable interaction, reflow, accessibility and domain-specific tests. For every criterion, report PASS, FAIL, NOT APPLICABLE with reason, or NOT TESTED with reason and evidence. Report fixes separately. A schema-valid brief or automated accessibility check is not proof of full conformance.',
    '## Acceptance criteria',
    dna.acceptance.map((item, index) => '- ' + (index + 1) + '. ' + item).join('\n'),
    '## Canonical contract',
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

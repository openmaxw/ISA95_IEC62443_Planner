export function setSelectOptions(domId, values) {
  const element = document.getElementById(domId);
  if (!element) return;
  const normalized = (values ?? []).filter(Boolean);
  const fallbackValues = normalized.length ? normalized : ['待补充'];
  const current = element.value;
  element.innerHTML = fallbackValues.map((value) => `<option>${escapeHtml(value)}</option>`).join('');
  element.value = fallbackValues.includes(current) ? current : fallbackValues[0];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

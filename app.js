const W = MedlinkWorkflow;
const element = id => document.getElementById(id);
const storageKey = 'medlink-research-session-v1';
let alerts = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) {
    const seen = new Set();
    alerts = saved.filter(a => W.validAlert(a) && !seen.has(a.id) && seen.add(a.id)).slice(0, 200);
  }
} catch (_) { /* Continue with an in-memory session. */ }

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(alerts)); }
  catch (_) { element('match').textContent = 'Local storage unavailable. This session will last until refresh.'; }
}
function timeText(time) { return new Date(time).toLocaleString(); }
function render() {
  const summary = W.summarize(alerts);
  element('total').textContent = summary.total;
  element('new-count').textContent = summary.newCount;
  element('closed').textContent = summary.closed;
  element('mean').textContent = summary.meanAcknowledgementMs === null
    ? '—' : (summary.meanAcknowledgementMs / 1000).toFixed(1) + ' s';
  const filter = element('filter').value;
  const visible = alerts.filter(a => filter === 'All' || a.status === filter);
  const list = element('alerts');
  list.replaceChildren();
  element('empty').hidden = visible.length > 0;
  element('empty').textContent = alerts.length ? 'No alerts match this status.' : 'No simulated alerts yet.';
  element('export').disabled = alerts.length === 0;
  element('reset').disabled = alerts.length === 0;
  visible.forEach(a => {
    const location = W.locations.find(l => l.id === a.locationId);
    const facility = W.facilities.find(f => f.id === a.facilityId);
    const item = document.createElement('li');
    const title = document.createElement('p');
    title.className = 'status';
    title.textContent = 'Test #' + a.id + ' · ' + a.status;
    const details = document.createElement('p');
    details.textContent = location.name + ' → ' + facility.name + ' · ' + a.distanceKm.toFixed(2) + ' km';
    const timeline = document.createElement('p');
    timeline.textContent = 'Created ' + timeText(a.createdAt) +
      (a.acknowledgedAt === null ? '' : ' · Acknowledged ' + timeText(a.acknowledgedAt)) +
      (a.closedAt === null ? '' : ' · Closed ' + timeText(a.closedAt));
    item.append(title, details, timeline);
    if (a.status !== 'Closed') {
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'secondary';
      action.textContent = a.status === 'New' ? 'Acknowledge' : 'Close test';
      action.addEventListener('click', () => {
        const index = alerts.findIndex(entry => entry.id === a.id);
        if (index < 0) return;
        const current = alerts[index];
        const now = Math.max(Date.now(), current.acknowledgedAt || current.createdAt);
        alerts[index] = W.advanceAlert(current, now);
        save();
        render();
      });
      item.append(action);
    }
    list.append(item);
  });
}
W.locations.forEach(location => {
  const option = document.createElement('option');
  option.value = location.id;
  option.textContent = location.name;
  element('location').append(option);
});
element('simulate').addEventListener('click', () => {
  const id = alerts.reduce((max, a) => Math.max(max, a.id), 0) + 1;
  const alert = W.createAlert(element('location').value, id, Date.now());
  alerts.unshift(alert);
  alerts = alerts.slice(0, 200);
  const facility = W.facilities.find(f => f.id === alert.facilityId);
  element('match').textContent = 'Simulated SMS for ' + facility.name +
    ' · ' + alert.distanceKm.toFixed(2) + ' km away.';
  save();
  element('filter').value = 'All';
  render();
});
element('filter').addEventListener('change', render);
element('reset').addEventListener('click', () => {
  if (!window.confirm('Clear all simulated alerts in this browser session?')) return;
  alerts = [];
  save();
  element('match').textContent = 'Session cleared.';
  render();
});
element('export').addEventListener('click', () => {
  const blob = new Blob([W.toCsv(alerts)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'medlink-simulated-tests.csv';
  link.click();
  URL.revokeObjectURL(url);
});
render();

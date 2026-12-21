(function (root, factory) {
  const api = factory(typeof module !== 'undefined' && module.exports
    ? require('./geo.js') : root.MedlinkGeo);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MedlinkWorkflow = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (geo) {
  const locations = [
    { id: 'a', name: 'Test location A', lat: 14.660, lon: 120.950 },
    { id: 'b', name: 'Test location B', lat: 14.670, lon: 120.960 },
    { id: 'c', name: 'Test location C', lat: 14.665, lon: 120.955 }
  ];
  const facilities = [
    { id: 'clinic-a', name: 'Fictional Clinic A', lat: 14.662, lon: 120.951 },
    { id: 'clinic-b', name: 'Fictional Clinic B', lat: 14.672, lon: 120.963 }
  ];
  const statuses = ['New', 'Acknowledged', 'Closed'];
  function createAlert(locationId, sequence, now) {
    const location = locations.find(item => item.id === locationId);
    if (!location || !Number.isInteger(sequence) || sequence < 1 || !Number.isFinite(now)) {
      throw new RangeError('Invalid simulation parameters');
    }
    const match = geo.nearestFacility(location, facilities);
    return {
      id: sequence, locationId, facilityId: match.facility.id,
      distanceKm: match.distance, status: 'New',
      createdAt: now, acknowledgedAt: null, closedAt: null
    };
  }
  function advanceAlert(alert, now) {
    if (!Number.isFinite(now) || now < alert.createdAt ||
        (alert.acknowledgedAt !== null && now < alert.acknowledgedAt)) {
      throw new RangeError('Invalid event time');
    }
    if (alert.status === 'New') {
      return { ...alert, status: 'Acknowledged', acknowledgedAt: now };
    }
    if (alert.status === 'Acknowledged') {
      return { ...alert, status: 'Closed', closedAt: now };
    }
    throw new RangeError('Closed alerts cannot be advanced');
  }
  function summarize(alerts) {
    const acknowledged = alerts.filter(a => a.acknowledgedAt !== null);
    return {
      total: alerts.length,
      newCount: alerts.filter(a => a.status === 'New').length,
      closed: alerts.filter(a => a.status === 'Closed').length,
      meanAcknowledgementMs: acknowledged.length
        ? acknowledged.reduce((sum, a) => sum + a.acknowledgedAt - a.createdAt, 0) / acknowledged.length
        : null
    };
  }
  function validAlert(a) {
    return !!a && Number.isInteger(a.id) && a.id > 0 &&
      locations.some(l => l.id === a.locationId) &&
      facilities.some(f => f.id === a.facilityId) &&
      Number.isFinite(a.distanceKm) && a.distanceKm >= 0 &&
      statuses.includes(a.status) && Number.isFinite(a.createdAt) &&
      (a.status === 'New' ? a.acknowledgedAt === null && a.closedAt === null :
        Number.isFinite(a.acknowledgedAt) && a.acknowledgedAt >= a.createdAt &&
        (a.status === 'Acknowledged' ? a.closedAt === null :
          Number.isFinite(a.closedAt) && a.closedAt >= a.acknowledgedAt));
  }
  function toCsv(alerts) {
    const iso = time => time === null ? '' : new Date(time).toISOString();
    const rows = [['Test ID', 'Location', 'Facility', 'Distance km', 'Status',
      'Created', 'Acknowledged', 'Closed']];
    alerts.filter(validAlert).forEach(a => rows.push([
      a.id, a.locationId, a.facilityId, a.distanceKm.toFixed(3), a.status,
      iso(a.createdAt), iso(a.acknowledgedAt), iso(a.closedAt)
    ]));
    return rows.map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(',')).join('\n');
  }
  return { locations, facilities, statuses, createAlert, advanceAlert, summarize, validAlert, toCsv };
});

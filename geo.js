(function (root) {
  function validPoint(point) {
    return point && Number.isFinite(point.lat) && Number.isFinite(point.lon) &&
      Math.abs(point.lat) <= 90 && Math.abs(point.lon) <= 180;
  }
  function distanceKm(a, b) {
    if (!validPoint(a) || !validPoint(b)) throw new RangeError('Invalid coordinates');
    const radians = degrees => degrees * Math.PI / 180;
    const dLat = radians(b.lat - a.lat);
    const dLon = radians(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 +
      Math.cos(radians(a.lat)) * Math.cos(radians(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
  }
  function nearestFacility(point, facilities) {
    if (!validPoint(point)) throw new RangeError('Invalid coordinates');
    return facilities.filter(validPoint)
      .map(facility => ({ facility, distance: distanceKm(point, facility) }))
      .sort((a, b) => a.distance - b.distance)[0] || null;
  }
  const api = { validPoint, distanceKm, nearestFacility };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MedlinkGeo = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

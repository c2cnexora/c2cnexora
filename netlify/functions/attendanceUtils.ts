type AttendanceLike = {
  checkInAt?: string;
  checkOutAt?: string | null;
  durationMinutes?: number;
  checkInMeta?: any;
  checkOutMeta?: any;
};

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

export function computeDurationMinutes(record: AttendanceLike) {
  if (typeof record.durationMinutes === "number") return record.durationMinutes;
  if (!record.checkInAt) return 0;

  const start = new Date(record.checkInAt).getTime();
  const end = record.checkOutAt ? new Date(record.checkOutAt).getTime() : Date.now();

  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  return Math.floor((end - start) / 60000);
}

export function extractClientIp(event: any) {
  const headers = event?.headers || {};
  const rawIp =
    headers["x-nf-client-connection-ip"] ||
    headers["x-forwarded-for"] ||
    headers["client-ip"] ||
    "";

  if (!rawIp) return null;
  return String(rawIp).split(",")[0].trim();
}

export function computeAnomaly(record: AttendanceLike) {
  const flags: string[] = [];
  let score = 0;
  const durationMinutes = computeDurationMinutes(record);

  if (!record.checkOutAt && durationMinutes > 12 * 60) {
    flags.push("open-session-too-long");
    score += 20;
  }

  if (record.checkOutAt && durationMinutes < 15) {
    flags.push("very-short-session");
    score += 35;
  } else if (record.checkOutAt && durationMinutes < 60) {
    flags.push("short-session");
    score += 20;
  }

  const checkInMeta = record.checkInMeta || {};
  const checkOutMeta = record.checkOutMeta || {};

  if (
    checkInMeta?.deviceHash &&
    checkOutMeta?.deviceHash &&
    checkInMeta.deviceHash !== checkOutMeta.deviceHash
  ) {
    flags.push("device-changed");
    score += 25;
  }

  if (
    checkInMeta?.timezone &&
    checkOutMeta?.timezone &&
    checkInMeta.timezone !== checkOutMeta.timezone
  ) {
    flags.push("timezone-changed");
    score += 15;
  }

  if (
    checkInMeta?.ip &&
    checkOutMeta?.ip &&
    checkInMeta.ip !== checkOutMeta.ip
  ) {
    flags.push("ip-changed");
    score += 10;
  }

  const inLocation = checkInMeta?.location;
  const outLocation = checkOutMeta?.location;
  if (inLocation && outLocation) {
    const distanceKm = calculateDistanceKm(
      Number(inLocation.lat),
      Number(inLocation.lng),
      Number(outLocation.lat),
      Number(outLocation.lng)
    );
    if (distanceKm > 20) {
      flags.push("high-travel-distance");
      score += 30;
    } else if (distanceKm > 5) {
      flags.push("moderate-travel-distance");
      score += 15;
    }
  }

  return {
    score: Math.min(100, score),
    flags,
    durationMinutes,
  };
}

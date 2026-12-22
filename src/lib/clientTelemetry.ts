export type TelemetryLocationSource = 'gps' | 'ip' | 'timezone';
export type TelemetryDeviceType = 'Mobile' | 'Tablet' | 'Desktop';

export interface ClientParticipationTelemetry {
  locationLabel: string;
  city: string;
  region: string;
  country: string;
  timezone: string;
  locationSource: TelemetryLocationSource;
  latitude: number;
  longitude: number;
  deviceType: TelemetryDeviceType;
  osName: string;
  browserName: string;
  screenSize: string;
  deviceSummary: string;
}

interface ParsedDeviceInfo {
  deviceType: TelemetryDeviceType;
  osName: string;
  browserName: string;
  screenSize: string;
  deviceSummary: string;
}

interface GeoSnapshot {
  locationLabel: string;
  city: string;
  region: string;
  country: string;
  timezone: string;
  locationSource: TelemetryLocationSource;
  latitude: number;
  longitude: number;
  capturedAtMs: number;
}

function clampStr(val: unknown, maxLen: number): string {
  return String(val ?? '').trim().slice(0, maxLen);
}

function clampCoord(val: unknown, min: number, max: number): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return 0;
  return Math.max(min, Math.min(max, Number(num.toFixed(4))));
}

function detectBrowserTimezone(): string {
  try {
    return clampStr(Intl.DateTimeFormat().resolvedOptions().timeZone, 80) || 'UTC';
  } catch {
    return 'UTC';
  }
}

export function getClientDeviceInfo(): ParsedDeviceInfo {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') {
    return {
      deviceType: 'Desktop',
      osName: 'Unknown OS',
      browserName: 'Unknown Browser',
      screenSize: '0x0',
      deviceSummary: 'Desktop · Unknown OS · Unknown Browser',
    };
  }

  const ua = navigator.userAgent || '';
  const uaData = (
    navigator as Navigator & {
      userAgentData?: { mobile?: boolean; platform?: string };
    }
  ).userAgentData;
  const maxTouch = Number(navigator.maxTouchPoints ?? 0);

  let deviceType: TelemetryDeviceType = 'Desktop';
  if (/ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) {
    deviceType = 'Tablet';
  } else if (
    uaData?.mobile ||
    /mobi|iphone|ipod|android.*mobile|windows phone|blackberry/i.test(ua)
  ) {
    deviceType = 'Mobile';
  } else if (/macintosh/i.test(ua) && maxTouch > 1) {
    deviceType = 'Tablet';
  }

  let osName = 'Unknown OS';
  const androidMatch = ua.match(/Android\s+([0-9._]+)/i);
  const iosMatch = ua.match(/(?:iPhone|iPad|iPod).*OS\s+([0-9_]+)/i);
  const winMatch = ua.match(/Windows NT\s+([0-9.]+)/i);
  const macMatch = ua.match(/Mac OS X\s+([0-9_]+)/i);

  if (androidMatch) {
    osName = `Android ${androidMatch[1].replace(/_/g, '.')}`;
  } else if (iosMatch) {
    osName = `iOS ${iosMatch[1].replace(/_/g, '.')}`;
  } else if (winMatch) {
    const ver = winMatch[1];
    osName = ver === '10.0' ? 'Windows 10/11' : `Windows (${ver})`;
  } else if (macMatch) {
    osName = `macOS ${macMatch[1].replace(/_/g, '.')}`;
  } else if (/CrOS/i.test(ua)) {
    osName = 'ChromeOS';
  } else if (/Linux/i.test(ua)) {
    osName = 'Linux';
  } else if (uaData?.platform) {
    osName = clampStr(uaData.platform, 60) || 'Unknown OS';
  }

  let browserName = 'Unknown Browser';
  const edgeMatch = ua.match(/Edg(?:A|iOS)?\/([0-9.]+)/);
  const operaMatch = ua.match(/(?:OPR|Opera)\/([0-9.]+)/);
  const samsungMatch = ua.match(/SamsungBrowser\/([0-9.]+)/);
  const firefoxMatch = ua.match(/(?:Firefox|FxiOS)\/([0-9.]+)/);
  const chromeMatch = ua.match(/(?:Chrome|CriOS)\/([0-9.]+)/);
  const safariMatch = ua.match(/Version\/([0-9.]+).*Safari\//);

  if (edgeMatch) {
    browserName = `Edge ${edgeMatch[1].split('.')[0]}`;
  } else if (operaMatch) {
    browserName = `Opera ${operaMatch[1].split('.')[0]}`;
  } else if (samsungMatch) {
    browserName = `Samsung Internet ${samsungMatch[1].split('.')[0]}`;
  } else if (firefoxMatch) {
    browserName = `Firefox ${firefoxMatch[1].split('.')[0]}`;
  } else if (chromeMatch && !/Edg|OPR/i.test(ua)) {
    browserName = `Chrome ${chromeMatch[1].split('.')[0]}`;
  } else if (safariMatch) {
    browserName = `Safari ${safariMatch[1].split('.')[0]}`;
  }

  const width = Math.round(window.screen?.width ?? window.innerWidth ?? 0);
  const height = Math.round(window.screen?.height ?? window.innerHeight ?? 0);
  const screenSize = clampStr(`${width}x${height}`, 30) || '0x0';

  osName = clampStr(osName, 60) || 'Unknown OS';
  browserName = clampStr(browserName, 60) || 'Unknown Browser';

  const deviceSummary = clampStr(
    `${deviceType} · ${osName} · ${browserName} (${screenSize})`,
    180,
  );

  return {
    deviceType,
    osName,
    browserName,
    screenSize,
    deviceSummary,
  };
}

let cachedGeo: GeoSnapshot | null = null;
let inflightGeoPromise: Promise<GeoSnapshot> | null = null;

async function fetchJsonWithTimeout(url: string, timeoutMs = 2800): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, unknown>;
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

async function resolveIpLocation(timezone: string): Promise<GeoSnapshot | null> {
  // Primary: ipwho.is (HTTPS, no key)
  const ipWho = await fetchJsonWithTimeout('https://ipwho.is/', 2800);
  if (ipWho && ipWho.success !== false) {
    const city = clampStr(ipWho.city, 100);
    const region = clampStr(ipWho.region, 100);
    const country = clampStr(ipWho.country, 100);
    const label = clampStr(
      [city, region, country].filter(Boolean).join(', '),
      200,
    );
    if (label) {
      return {
        locationLabel: label,
        city,
        region,
        country,
        timezone: clampStr(
          (ipWho.timezone as { id?: string } | undefined)?.id || timezone,
          80,
        ),
        locationSource: 'ip',
        latitude: clampCoord(ipWho.latitude, -90, 90),
        longitude: clampCoord(ipWho.longitude, -180, 180),
        capturedAtMs: Date.now(),
      };
    }
  }

  // Fallback: get.geojs.io (HTTPS, no key)
  const geoJs = await fetchJsonWithTimeout('https://get.geojs.io/v1/ip/geo.json', 2800);
  if (geoJs) {
    const city = clampStr(geoJs.city, 100);
    const region = clampStr(geoJs.region, 100);
    const country = clampStr(geoJs.country, 100);
    const label = clampStr(
      [city, region, country].filter(Boolean).join(', '),
      200,
    );
    if (label) {
      return {
        locationLabel: label,
        city,
        region,
        country,
        timezone: clampStr(geoJs.timezone || timezone, 80),
        locationSource: 'ip',
        latitude: clampCoord(geoJs.latitude, -90, 90),
        longitude: clampCoord(geoJs.longitude, -180, 180),
        capturedAtMs: Date.now(),
      };
    }
  }

  return null;
}

async function resolveBrowserGpsLocation(timezone: string): Promise<GeoSnapshot | null> {
  if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
    return null;
  }

  try {
    const coords = await new Promise<GeolocationCoordinates>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos.coords),
        (err) => reject(err),
        {
          enableHighAccuracy: false,
          timeout: 4500,
          maximumAge: 300000,
        },
      );
    });

    const lat = clampCoord(coords.latitude, -90, 90);
    const lon = clampCoord(coords.longitude, -180, 180);

    const rev = await fetchJsonWithTimeout(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=en`,
      2800,
    );

    const locality = clampStr(rev?.locality, 100);
    const city = clampStr(rev?.city || locality, 100);
    const region = clampStr(rev?.principalSubdivision, 100);
    const country = clampStr(rev?.countryName, 100);
    const labelParts = Array.from(
      new Set([locality, city, region, country].filter(Boolean)),
    );
    const locationLabel =
      clampStr(labelParts.join(', '), 200) ||
      `Lat ${lat.toFixed(3)}, Lon ${lon.toFixed(3)}`;

    return {
      locationLabel,
      city,
      region,
      country,
      timezone,
      locationSource: 'gps',
      latitude: lat,
      longitude: lon,
      capturedAtMs: Date.now(),
    };
  } catch {
    return null;
  }
}

export async function prefetchParticipationTelemetry(): Promise<GeoSnapshot> {
  const now = Date.now();
  if (cachedGeo && now - cachedGeo.capturedAtMs < 5 * 60 * 1000) {
    return cachedGeo;
  }
  if (inflightGeoPromise) {
    return inflightGeoPromise;
  }

  const timezone = detectBrowserTimezone();
  inflightGeoPromise = (async () => {
    const ipPromise = resolveIpLocation(timezone);

    // Only attempt browser GPS if permission isn't explicitly denied
    let allowGps = true;
    try {
      if (navigator.permissions?.query) {
        const status = await navigator.permissions.query({
          name: 'geolocation' as PermissionName,
        });
        if (status.state === 'denied') {
          allowGps = false;
        }
      }
    } catch {
      // Ignore Permissions API errors
    }

    const gpsPromise = allowGps
      ? resolveBrowserGpsLocation(timezone)
      : Promise.resolve(null);

    const [gpsSnap, ipSnap] = await Promise.all([gpsPromise, ipPromise]);
    const best: GeoSnapshot = gpsSnap ??
      ipSnap ?? {
        locationLabel: clampStr(`Timezone: ${timezone}`, 200),
        city: '',
        region: '',
        country: '',
        timezone,
        locationSource: 'timezone',
        latitude: 0,
        longitude: 0,
        capturedAtMs: Date.now(),
      };

    cachedGeo = best;
    return best;
  })().finally(() => {
    inflightGeoPromise = null;
  });

  return inflightGeoPromise;
}

export async function captureParticipationTelemetry(
  waitBudgetMs = 800,
): Promise<ClientParticipationTelemetry> {
  const device = getClientDeviceInfo();
  const timezone = detectBrowserTimezone();

  let geo: GeoSnapshot | null = cachedGeo;
  if (!geo || Date.now() - geo.capturedAtMs > 5 * 60 * 1000) {
    const raceResult = await Promise.race<GeoSnapshot | null>([
      prefetchParticipationTelemetry(),
      new Promise<null>((resolve) => window.setTimeout(() => resolve(null), waitBudgetMs)),
    ]);
    geo = raceResult ?? cachedGeo;
  }

  if (!geo) {
    geo = {
      locationLabel: clampStr(`Timezone: ${timezone}`, 200),
      city: '',
      region: '',
      country: '',
      timezone,
      locationSource: 'timezone',
      latitude: 0,
      longitude: 0,
      capturedAtMs: Date.now(),
    };
  }

  return {
    locationLabel: clampStr(geo.locationLabel, 200) || `Timezone: ${timezone}`,
    city: clampStr(geo.city, 100),
    region: clampStr(geo.region, 100),
    country: clampStr(geo.country, 100),
    timezone: clampStr(geo.timezone || timezone, 80) || 'UTC',
    locationSource: geo.locationSource,
    latitude: clampCoord(geo.latitude, -90, 90),
    longitude: clampCoord(geo.longitude, -180, 180),
    deviceType: device.deviceType,
    osName: device.osName,
    browserName: device.browserName,
    screenSize: device.screenSize,
    deviceSummary: device.deviceSummary,
  };
}

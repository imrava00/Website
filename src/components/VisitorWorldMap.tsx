import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import worldAtlas from 'world-atlas/countries-110m.json';

interface VisitorLocation {
  locationKey: string;
  countryCode: string;
  countryName: string;
  city: string;
  lat: number;
  lon: number;
  visits: number;
  lastVisitAt: string;
}

interface CountryAggregate {
  countryCode: string;
  countryName: string;
  visits: number;
}

interface VisitorSummaryResponse {
  totalVisits: number;
  uniqueCountries: number;
  uniqueCities: number;
  countries: CountryAggregate[];
  locations: VisitorLocation[];
}

interface CountryProperties {
  name?: string;
}

interface MapViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface CountryShape {
  key: string;
  numericId: string;
  alpha2: string;
  name: string;
  d: string;
  bounds: [[number, number], [number, number]];
}

// Complete ISO 3166-1 numeric -> alpha-2 map for Natural Earth 110m countries
const NUMERIC_TO_ALPHA2: Record<string, string> = {
  '004': 'AF', '008': 'AL', '012': 'DZ', '024': 'AO', '032': 'AR', '036': 'AU',
  '040': 'AT', '031': 'AZ', '044': 'BS', '050': 'BD', '051': 'AM', '056': 'BE',
  '064': 'BT', '068': 'BO', '070': 'BA', '072': 'BW', '076': 'BR', '084': 'BZ',
  '090': 'SB', '096': 'BN', '100': 'BG', '104': 'MM', '108': 'BI', '112': 'BY',
  '116': 'KH', '120': 'CM', '124': 'CA', '140': 'CF', '144': 'LK', '148': 'TD',
  '152': 'CL', '156': 'CN', '158': 'TW', '170': 'CO', '178': 'CG', '180': 'CD',
  '188': 'CR', '191': 'HR', '192': 'CU', '196': 'CY', '203': 'CZ', '204': 'BJ',
  '208': 'DK', '214': 'DO', '218': 'EC', '222': 'SV', '226': 'GQ', '231': 'ET',
  '232': 'ER', '233': 'EE', '238': 'FK', '242': 'FJ', '246': 'FI', '250': 'FR',
  '260': 'TF', '262': 'DJ', '266': 'GA', '268': 'GE', '270': 'GM', '275': 'PS',
  '276': 'DE', '288': 'GH', '300': 'GR', '304': 'GL', '320': 'GT', '324': 'GN',
  '328': 'GY', '332': 'HT', '340': 'HN', '344': 'HK', '348': 'HU', '352': 'IS',
  '356': 'IN', '360': 'ID', '364': 'IR', '368': 'IQ', '372': 'IE', '376': 'IL',
  '380': 'IT', '384': 'CI', '388': 'JM', '392': 'JP', '398': 'KZ', '400': 'JO',
  '404': 'KE', '408': 'KP', '410': 'KR', '414': 'KW', '417': 'KG', '418': 'LA',
  '422': 'LB', '426': 'LS', '428': 'LV', '430': 'LR', '434': 'LY', '440': 'LT',
  '442': 'LU', '450': 'MG', '454': 'MW', '458': 'MY', '466': 'ML', '478': 'MR',
  '484': 'MX', '496': 'MN', '498': 'MD', '499': 'ME', '504': 'MA', '508': 'MZ',
  '512': 'OM', '516': 'NA', '524': 'NP', '528': 'NL', '540': 'NC', '548': 'VU',
  '554': 'NZ', '558': 'NI', '562': 'NE', '566': 'NG', '578': 'NO', '586': 'PK',
  '591': 'PA', '598': 'PG', '600': 'PY', '604': 'PE', '608': 'PH', '616': 'PL',
  '620': 'PT', '624': 'GW', '626': 'TL', '630': 'PR', '634': 'QA', '642': 'RO',
  '643': 'RU', '646': 'RW', '682': 'SA', '686': 'SN', '688': 'RS', '694': 'SL',
  '702': 'SG', '703': 'SK', '704': 'VN', '705': 'SI', '706': 'SO', '710': 'ZA',
  '716': 'ZW', '724': 'ES', '728': 'SS', '729': 'SD', '732': 'EH', '740': 'SR',
  '748': 'SZ', '752': 'SE', '756': 'CH', '760': 'SY', '762': 'TJ', '764': 'TH',
  '768': 'TG', '780': 'TT', '784': 'AE', '788': 'TN', '792': 'TR', '795': 'TM',
  '800': 'UG', '804': 'UA', '807': 'MK', '818': 'EG', '826': 'GB', '834': 'TZ',
  '840': 'US', '854': 'BF', '858': 'UY', '860': 'UZ', '862': 'VE', '887': 'YE',
  '894': 'ZM',
};

const MAP_WIDTH = 800;
const MAP_HEIGHT = 368;
const MIN_ZOOM = 1;
const MAX_ZOOM = 9;
const FULL_VIEWBOX: MapViewBox = { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT };
const SESSION_TRACK_KEY = 'imanuel_site_visit_tracked_v1';

function clampViewBox(vb: MapViewBox): MapViewBox {
  const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, MAP_WIDTH / vb.w));
  const w = MAP_WIDTH / zoom;
  const h = MAP_HEIGHT / zoom;
  const x = Math.min(Math.max(vb.x, 0), Math.max(0, MAP_WIDTH - w));
  const y = Math.min(Math.max(vb.y, 0), Math.max(0, MAP_HEIGHT - h));
  return { x, y, w, h };
}

function viewBoxForBounds(bounds: [[number, number], [number, number]]): MapViewBox {
  const [[x0, y0], [x1, y1]] = bounds;
  const bw = Math.max(x1 - x0, 1);
  const bh = Math.max(y1 - y0, 1);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const paddingFactor = 1.45;
  const scaleX = MAP_WIDTH / (bw * paddingFactor);
  const scaleY = MAP_HEIGHT / (bh * paddingFactor);
  const zoom = Math.min(MAX_ZOOM, Math.max(1.6, Math.min(scaleX, scaleY)));
  const w = MAP_WIDTH / zoom;
  const h = MAP_HEIGHT / zoom;
  return clampViewBox({ x: cx - w / 2, y: cy - h / 2, w, h });
}

function viewBoxForPoint(px: number, py: number, zoom = 6): MapViewBox {
  const clampedZoom = Math.min(MAX_ZOOM, Math.max(1.6, zoom));
  const w = MAP_WIDTH / clampedZoom;
  const h = MAP_HEIGHT / clampedZoom;
  return clampViewBox({ x: px - w / 2, y: py - h / 2, w, h });
}

function computeSmartCountryBounds(
  feat: Feature<Geometry, CountryProperties>,
  pathGenerator: ReturnType<typeof geoPath>
): [[number, number], [number, number]] {
  const fullBounds = pathGenerator.bounds(feat);
  if (feat.geometry.type !== 'MultiPolygon') {
    return fullBounds;
  }

  // Filter out antimeridian-wrapping fragments (Fiji, Russia) or distant overseas
  // territories (e.g., French Guiana for France) so clicking zooms cleanly to the mainland.
  const parts = feat.geometry.coordinates
    .map((coords) => {
      const polyFeature: Feature<Geometry, CountryProperties> = {
        type: 'Feature',
        properties: feat.properties,
        geometry: { type: 'Polygon', coordinates: coords },
      };
      const bounds = pathGenerator.bounds(polyFeature);
      const area = pathGenerator.area(polyFeature);
      const cx = (bounds[0][0] + bounds[1][0]) / 2;
      const cy = (bounds[0][1] + bounds[1][1]) / 2;
      return { bounds, area, cx, cy };
    })
    .filter(
      (p) =>
        Number.isFinite(p.bounds[0][0]) &&
        Number.isFinite(p.bounds[0][1]) &&
        Number.isFinite(p.bounds[1][0]) &&
        Number.isFinite(p.bounds[1][1])
    );

  if (parts.length <= 1) return fullBounds;

  parts.sort((a, b) => b.area - a.area);
  const primary = parts[0];
  const primaryW = primary.bounds[1][0] - primary.bounds[0][0];
  const primaryH = primary.bounds[1][1] - primary.bounds[0][1];
  const maxDistance = Math.max(125, Math.hypot(primaryW, primaryH) * 0.85);

  let minX = primary.bounds[0][0];
  let minY = primary.bounds[0][1];
  let maxX = primary.bounds[1][0];
  let maxY = primary.bounds[1][1];

  for (let i = 1; i < parts.length; i += 1) {
    const part = parts[i];
    const dist = Math.hypot(part.cx - primary.cx, part.cy - primary.cy);
    if (dist <= maxDistance) {
      minX = Math.min(minX, part.bounds[0][0]);
      minY = Math.min(minY, part.bounds[0][1]);
      maxX = Math.max(maxX, part.bounds[1][0]);
      maxY = Math.max(maxY, part.bounds[1][1]);
    }
  }

  return [
    [minX, minY],
    [maxX, maxY],
  ];
}

const WORLD_GEOMETRY = (() => {
  const topology = worldAtlas as unknown as Topology<{
    countries: GeometryCollection<CountryProperties>;
  }>;
  const fc = feature(topology, topology.objects.countries) as FeatureCollection<
    Geometry,
    CountryProperties
  >;
  // Exclude Antarctica (010) for balanced cartographic proportions
  const filteredFeatures: Array<Feature<Geometry, CountryProperties>> = fc.features.filter(
    (f) => String(f.id ?? '').padStart(3, '0') !== '010'
  );
  const filteredCollection: FeatureCollection<Geometry, CountryProperties> = {
    type: 'FeatureCollection',
    features: filteredFeatures,
  };

  const projection = geoNaturalEarth1().fitExtent(
    [
      [14, 14],
      [MAP_WIDTH - 14, MAP_HEIGHT - 14],
    ],
    filteredCollection
  );
  const pathGenerator = geoPath(projection);
  const graticulePath = pathGenerator(geoGraticule10()) ?? '';

  const countries: CountryShape[] = filteredFeatures.map((feat) => {
    const numericId = String(feat.id ?? '').padStart(3, '0');
    const alpha2 = NUMERIC_TO_ALPHA2[numericId] ?? '';
    const d = pathGenerator(feat) ?? '';
    const bounds = computeSmartCountryBounds(feat, pathGenerator);
    return {
      key: `${numericId}-${feat.properties?.name ?? ''}`,
      numericId,
      alpha2,
      name: feat.properties?.name ?? '',
      d,
      bounds,
    };
  });

  const countriesByAlpha2 = new Map<string, CountryShape>();
  const countriesByKey = new Map<string, CountryShape>();
  for (const country of countries) {
    if (country.alpha2 && !countriesByAlpha2.has(country.alpha2)) {
      countriesByAlpha2.set(country.alpha2, country);
    }
    countriesByKey.set(country.key, country);
  }

  return { projection, graticulePath, countries, countriesByAlpha2, countriesByKey };
})();

type HoveredTarget =
  | { kind: 'city'; location: VisitorLocation }
  | { kind: 'country'; countryCode: string; countryName: string; visits: number }
  | null;

export function VisitorWorldMap() {
  const [data, setData] = useState<VisitorSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hovered, setHovered] = useState<HoveredTarget>(null);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [zoomedCountryKey, setZoomedCountryKey] = useState<string | null>(null);
  const [viewBox, setViewBox] = useState<MapViewBox>(FULL_VIEWBOX);

  const viewBoxRef = useRef<MapViewBox>(FULL_VIEWBOX);
  const animFrameRef = useRef<number | null>(null);

  const animateViewBoxTo = useCallback((target: MapViewBox) => {
    const clampedTarget = clampViewBox(target);
    if (animFrameRef.current !== null) {
      window.cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      viewBoxRef.current = clampedTarget;
      setViewBox(clampedTarget);
      return;
    }

    const start = { ...viewBoxRef.current };
    const duration = 420;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next: MapViewBox = {
        x: start.x + (clampedTarget.x - start.x) * eased,
        y: start.y + (clampedTarget.y - start.y) * eased,
        w: start.w + (clampedTarget.w - start.w) * eased,
        h: start.h + (clampedTarget.h - start.h) * eased,
      };
      viewBoxRef.current = next;
      setViewBox(next);
      if (t < 1) {
        animFrameRef.current = window.requestAnimationFrame(step);
      } else {
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = window.requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        window.cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const currentZoom = MAP_WIDTH / viewBox.w;
  const isZoomed = currentZoom > 1.05 || zoomedCountryKey !== null;

  const resetZoom = useCallback(() => {
    setZoomedCountryKey(null);
    setSelectedKey(null);
    animateViewBoxTo(FULL_VIEWBOX);
  }, [animateViewBoxTo]);

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetZoom();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomed, resetZoom]);

  const handleZoomByFactor = useCallback(
    (factor: number) => {
      const cur = viewBoxRef.current;
      const cx = cur.x + cur.w / 2;
      const cy = cur.y + cur.h / 2;
      const nextZoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, (MAP_WIDTH / cur.w) * factor));
      if (nextZoom <= 1.02) {
        resetZoom();
        return;
      }
      const nextW = MAP_WIDTH / nextZoom;
      const nextH = MAP_HEIGHT / nextZoom;
      animateViewBoxTo({ x: cx - nextW / 2, y: cy - nextH / 2, w: nextW, h: nextH });
    },
    [animateViewBoxTo, resetZoom]
  );

  const handleCountryClick = useCallback(
    (country: CountryShape) => {
      if (zoomedCountryKey === country.key && !selectedKey) {
        resetZoom();
        return;
      }
      setSelectedKey(null);
      setZoomedCountryKey(country.key);
      animateViewBoxTo(viewBoxForBounds(country.bounds));
    },
    [zoomedCountryKey, selectedKey, animateViewBoxTo, resetZoom]
  );

  const handleLocationClick = useCallback(
    (loc: VisitorLocation) => {
      if (selectedKey === loc.locationKey) {
        resetZoom();
        return;
      }
      setSelectedKey(loc.locationKey);
      const countryShape = loc.countryCode
        ? WORLD_GEOMETRY.countriesByAlpha2.get(loc.countryCode)
        : undefined;
      const coords = WORLD_GEOMETRY.projection([loc.lon, loc.lat]);

      if (countryShape) {
        setZoomedCountryKey(countryShape.key);
        const targetVb = viewBoxForBounds(countryShape.bounds);
        // If the city lies inside the country's zoomed frame, frame the country;
        // otherwise (e.g., an overseas territory), center directly on the city.
        if (
          coords &&
          coords[0] >= targetVb.x &&
          coords[0] <= targetVb.x + targetVb.w &&
          coords[1] >= targetVb.y &&
          coords[1] <= targetVb.y + targetVb.h
        ) {
          animateViewBoxTo(targetVb);
          return;
        }
      } else {
        setZoomedCountryKey(null);
      }

      if (coords && Number.isFinite(coords[0]) && Number.isFinite(coords[1])) {
        animateViewBoxTo(viewBoxForPoint(coords[0], coords[1], 6));
      }
    },
    [selectedKey, animateViewBoxTo, resetZoom]
  );

  useEffect(() => {
    let cancelled = false;

    async function syncVisitors() {
      try {
        let alreadyTracked = false;
        try {
          alreadyTracked = window.sessionStorage.getItem(SESSION_TRACK_KEY) === '1';
        } catch {
          alreadyTracked = false;
        }

        let response: Response;
        if (!alreadyTracked) {
          let timezone = '';
          try {
            timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
          } catch {
            timezone = '';
          }
          response = await fetch('/api/visitors/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ timezone }),
          });
          if (response.ok) {
            try {
              window.sessionStorage.setItem(SESSION_TRACK_KEY, '1');
            } catch {
            }
          }
        } else {
          response = await fetch('/api/visitors');
        }

        if (!response.ok) {
          throw new Error('Visitor summary unavailable');
        }
        const json = (await response.json()) as VisitorSummaryResponse;
        if (!cancelled) {
          setData(json);
          setError(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void syncVisitors();
    return () => {
      cancelled = true;
    };
  }, []);

  const countryVisitMap = useMemo(() => {
    const map = new Map<string, CountryAggregate>();
    if (!data) return map;
    for (const c of data.countries) {
      map.set(c.countryCode, c);
    }
    return map;
  }, [data]);

  const maxCountryVisits = useMemo(() => {
    if (!data || data.countries.length === 0) return 1;
    return Math.max(1, ...data.countries.map((c) => c.visits));
  }, [data]);

  const projectedPins = useMemo(() => {
    if (!data) return [];
    return data.locations
      .map((loc) => {
        const coords = WORLD_GEOMETRY.projection([loc.lon, loc.lat]);
        if (!coords || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) {
          return null;
        }
        return {
          loc,
          x: coords[0],
          y: coords[1],
        };
      })
      .filter((item): item is { loc: VisitorLocation; x: number; y: number } => item !== null);
  }, [data]);

  const topLocations = useMemo(() => {
    if (!data) return [];
    return data.locations.slice(0, 6);
  }, [data]);

  const activeSelection = useMemo<HoveredTarget>(() => {
    if (hovered) return hovered;
    if (selectedKey && data) {
      const found = data.locations.find((l) => l.locationKey === selectedKey);
      if (found) return { kind: 'city', location: found };
    }
    if (zoomedCountryKey) {
      const country = WORLD_GEOMETRY.countriesByKey.get(zoomedCountryKey);
      if (country) {
        const visitEntry = country.alpha2 ? countryVisitMap.get(country.alpha2) : undefined;
        return {
          kind: 'country',
          countryCode: country.alpha2,
          countryName: visitEntry?.countryName ?? country.name,
          visits: visitEntry?.visits ?? 0,
        };
      }
    }
    return null;
  }, [hovered, selectedKey, zoomedCountryKey, data, countryVisitMap]);

  const getCountryFillClass = (alpha2: string, isZoomedTarget: boolean): string => {
    const entry = alpha2 ? countryVisitMap.get(alpha2) : undefined;
    if (!entry) {
      return isZoomedTarget
        ? 'fill-[#d7d1c4] dark:fill-slate-700'
        : 'fill-[#e6e2d9] dark:fill-slate-800/90 hover:fill-[#dcd7cc] dark:hover:fill-slate-700/90';
    }
    const ratio = entry.visits / maxCountryVisits;
    if (ratio >= 0.66) {
      return isZoomedTarget
        ? 'fill-blue-700 dark:fill-blue-400'
        : 'fill-blue-700/80 dark:fill-blue-500/75 hover:fill-blue-700 dark:hover:fill-blue-400';
    }
    if (ratio >= 0.3) {
      return isZoomedTarget
        ? 'fill-blue-600/80 dark:fill-blue-500/85'
        : 'fill-blue-600/50 dark:fill-blue-600/55 hover:fill-blue-600/70 dark:hover:fill-blue-500/75';
    }
    return isZoomedTarget
      ? 'fill-blue-500/55 dark:fill-blue-600/75'
      : 'fill-blue-500/30 dark:fill-blue-700/45 hover:fill-blue-500/45 dark:hover:fill-blue-600/65';
  };

  const strokeScale = 1 / Math.sqrt(currentZoom);
  const markerScale = 1 / Math.pow(currentZoom, 0.72);

  return (
    <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-paper dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <p className="font-sans text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
                  Visitor World Map
                </p>
                {isZoomed && (
                  <button
                    type="button"
                    onClick={resetZoom}
                    className="inline-flex items-center gap-1 rounded border border-slate-300/90 bg-white/80 px-1.5 py-0.5 font-sans text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900 cursor-pointer dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"
                  >
                    <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                    Reset view
                  </button>
                )}
              </div>
              <div className="min-h-[18px] font-sans text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {activeSelection ? (
                  activeSelection.kind === 'city' ? (
                    <span>
                      <strong className="font-semibold text-slate-800 dark:text-slate-100">
                        {activeSelection.location.city}
                      </strong>
                      {activeSelection.location.city !== activeSelection.location.countryName
                        ? `, ${activeSelection.location.countryName}`
                        : ''}
                      {' · '}
                      {activeSelection.location.visits.toLocaleString()}{' '}
                      {activeSelection.location.visits === 1 ? 'visit' : 'visits'}
                    </span>
                  ) : (
                    <span>
                      <strong className="font-semibold text-slate-800 dark:text-slate-100">
                        {activeSelection.countryName}
                      </strong>
                      {' · '}
                      {activeSelection.visits > 0
                        ? `${activeSelection.visits.toLocaleString()} ${
                            activeSelection.visits === 1 ? 'visit' : 'visits'
                          }`
                        : 'No recorded visits yet'}
                    </span>
                  )
                ) : (
                  <span>Click any country or marker to zoom in</span>
                )}
              </div>
            </div>

            <div className="relative px-2 py-2 sm:px-3">
              <svg
                viewBox={`${viewBox.x.toFixed(2)} ${viewBox.y.toFixed(2)} ${viewBox.w.toFixed(2)} ${viewBox.h.toFixed(2)}`}
                role="img"
                aria-label="Interactive world map showing aggregated website visitor locations"
                className="h-auto w-full select-none"
                onClick={(e) => {
                  if (e.target === e.currentTarget && isZoomed) {
                    resetZoom();
                  }
                }}
              >
                {/* Clickable ocean backdrop to zoom back out */}
                <rect
                  x={0}
                  y={0}
                  width={MAP_WIDTH}
                  height={MAP_HEIGHT}
                  fill="transparent"
                  className={isZoomed ? 'cursor-zoom-out' : undefined}
                  onClick={() => {
                    if (isZoomed) resetZoom();
                  }}
                />

                {/* Latitude / longitude graticule */}
                <path
                  d={WORLD_GEOMETRY.graticulePath}
                  fill="none"
                  className="pointer-events-none stroke-slate-200/75 dark:stroke-slate-800/80"
                  strokeWidth={(0.55 * strokeScale).toFixed(3)}
                />

                {/* Country polygons */}
                <g>
                  {WORLD_GEOMETRY.countries.map((country) => {
                    const visitEntry = country.alpha2
                      ? countryVisitMap.get(country.alpha2)
                      : undefined;
                    const isZoomedTarget = zoomedCountryKey === country.key;
                    return (
                      <path
                        key={country.key}
                        d={country.d}
                        className={`cursor-pointer transition-colors duration-150 ${
                          isZoomedTarget
                            ? 'stroke-blue-800 dark:stroke-blue-300'
                            : 'stroke-paper dark:stroke-slate-900'
                        } ${getCountryFillClass(country.alpha2, isZoomedTarget)}`}
                        strokeWidth={((isZoomedTarget ? 1.05 : 0.55) * strokeScale).toFixed(3)}
                        onMouseEnter={() => {
                          if (country.name || visitEntry) {
                            setHovered({
                              kind: 'country',
                              countryCode: country.alpha2,
                              countryName: visitEntry?.countryName ?? country.name,
                              visits: visitEntry?.visits ?? 0,
                            });
                          }
                        }}
                        onMouseLeave={() => setHovered(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCountryClick(country);
                        }}
                      />
                    );
                  })}
                </g>

                {/* Projected city markers */}
                <g>
                  {projectedPins.map(({ loc, x, y }) => {
                    const isFocused =
                      selectedKey === loc.locationKey ||
                      (hovered?.kind === 'city' &&
                        hovered.location.locationKey === loc.locationKey);
                    const baseR = Math.min(6.2, 2.9 + Math.sqrt(loc.visits) * 0.7);
                    const r = (isFocused ? baseR + 1.1 : baseR) * markerScale;
                    const haloR = (isFocused ? baseR + 5.1 : baseR + 4) * markerScale;
                    return (
                      <g
                        key={loc.locationKey}
                        transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}
                        role="button"
                        tabIndex={0}
                        aria-label={`${loc.city}, ${loc.countryName}: ${loc.visits} ${
                          loc.visits === 1 ? 'visit' : 'visits'
                        }`}
                        className="cursor-pointer focus:outline-none"
                        onMouseEnter={() => setHovered({ kind: 'city', location: loc })}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered({ kind: 'city', location: loc })}
                        onBlur={() => setHovered(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLocationClick(loc);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleLocationClick(loc);
                          }
                        }}
                      >
                        <circle
                          r={haloR}
                          className={`transition-opacity duration-150 ${
                            isFocused
                              ? 'fill-blue-700/25 dark:fill-blue-400/30'
                              : 'fill-blue-700/14 dark:fill-blue-400/18'
                          }`}
                        />
                        <circle
                          r={r}
                          className={
                            isFocused
                              ? 'fill-amber-600 stroke-paper dark:fill-amber-400 dark:stroke-slate-950'
                              : 'fill-blue-700 stroke-paper dark:fill-blue-400 dark:stroke-slate-950'
                          }
                          strokeWidth={(1.2 * markerScale).toFixed(3)}
                        />
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Compact zoom controls */}
              <div className="absolute right-3.5 bottom-3.5 flex items-center gap-1 rounded-lg border border-slate-200/90 bg-white/90 p-0.5 shadow-xs backdrop-blur-xs dark:border-slate-700/90 dark:bg-slate-900/90">
                <button
                  type="button"
                  onClick={() => handleZoomByFactor(1.6)}
                  disabled={currentZoom >= MAX_ZOOM - 0.05}
                  aria-label="Zoom in map"
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 cursor-pointer dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoomByFactor(1 / 1.6)}
                  disabled={!isZoomed}
                  aria-label="Zoom out map"
                  className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 cursor-pointer dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {isZoomed && (
                  <button
                    type="button"
                    onClick={resetZoom}
                    aria-label="Reset map zoom"
                    className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-4">
          <div>
            <p className="font-sans text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
              Global Readership
            </p>
            <h3 className="mt-1 font-latex text-xl font-bold text-slate-900 dark:text-slate-100">
              Website Visitors
            </h3>

            <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-slate-200 py-3.5 dark:border-slate-800">
              <div>
                <dt className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Visits
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {loading ? '--' : (data?.totalVisits ?? 0).toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Countries
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {loading ? '--' : (data?.uniqueCountries ?? 0).toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Cities
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {loading ? '--' : (data?.uniqueCities ?? 0).toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-2.5">
            <p className="font-sans text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Top Locations
            </p>
            {loading ? (
              <div className="space-y-2" aria-busy="true">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-5 animate-pulse rounded bg-slate-200/70 dark:bg-slate-800"
                  />
                ))}
              </div>
            ) : error ? (
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                Visitor statistics are temporarily unavailable.
              </p>
            ) : topLocations.length === 0 ? (
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                No visitor regions recorded yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {topLocations.map((loc) => {
                  const pct =
                    data && data.totalVisits > 0
                      ? Math.max(4, Math.round((loc.visits / data.totalVisits) * 100))
                      : 0;
                  const isActive =
                    selectedKey === loc.locationKey ||
                    (hovered?.kind === 'city' &&
                      hovered.location.locationKey === loc.locationKey);
                  return (
                    <li key={loc.locationKey}>
                      <button
                        type="button"
                        onMouseEnter={() => setHovered({ kind: 'city', location: loc })}
                        onMouseLeave={() => setHovered(null)}
                        onClick={() => handleLocationClick(loc)}
                        className={`group w-full rounded-md px-2 py-1 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                          isActive
                            ? 'bg-slate-200/70 dark:bg-slate-800'
                            : 'hover:bg-slate-100/80 dark:hover:bg-slate-900'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <span className="truncate font-sans font-medium text-slate-800 dark:text-slate-200">
                            {loc.city}
                            {loc.city !== loc.countryName ? (
                              <span className="font-normal text-slate-500 dark:text-slate-400">
                                {' '}
                                · {loc.countryName}
                              </span>
                            ) : null}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] font-medium text-slate-600 tabular-nums dark:text-slate-300">
                            {loc.visits.toLocaleString()}
                          </span>
                        </div>
                        <svg
                          viewBox="0 0 100 4"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="mt-1.5 block h-1 w-full overflow-hidden rounded-full"
                        >
                          <rect
                            x="0"
                            y="0"
                            width="100"
                            height="4"
                            className="fill-slate-200/80 dark:fill-slate-800"
                          />
                          <rect
                            x="0"
                            y="0"
                            width={pct}
                            height="4"
                            className={
                              isActive
                                ? 'fill-amber-600 dark:fill-amber-400'
                                : 'fill-blue-700/75 dark:fill-blue-400/80'
                            }
                          />
                        </svg>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <p className="font-sans text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            Aggregated by region across sessions. No personal IP addresses are stored.
          </p>
        </div>
      </div>
    </div>
  );
}

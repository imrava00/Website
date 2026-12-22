import { useEffect, useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import { useLanguage } from '../utils/language';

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
const SESSION_TRACK_KEY = 'imanuel_site_visit_tracked_v1';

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

  const countries = filteredFeatures.map((feat) => {
    const numericId = String(feat.id ?? '').padStart(3, '0');
    const alpha2 = NUMERIC_TO_ALPHA2[numericId] ?? '';
    const d = pathGenerator(feat) ?? '';
    return {
      key: `${numericId}-${feat.properties?.name ?? ''}`,
      numericId,
      alpha2,
      name: feat.properties?.name ?? '',
      d,
    };
  });

  return { projection, graticulePath, countries };
})();

type HoveredTarget =
  | { kind: 'city'; location: VisitorLocation }
  | { kind: 'country'; countryCode: string; countryName: string; visits: number }
  | null;

export function VisitorWorldMap() {
  const { isId, t } = useLanguage();
  const [data, setData] = useState<VisitorSummaryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hovered, setHovered] = useState<HoveredTarget>(null);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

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
    return null;
  }, [hovered, selectedKey, data]);

  const getCountryFillClass = (alpha2: string): string => {
    const entry = alpha2 ? countryVisitMap.get(alpha2) : undefined;
    if (!entry) {
      return 'fill-[#e6e2d9] dark:fill-slate-800/90 hover:fill-[#dcd7cc] dark:hover:fill-slate-700/90';
    }
    const ratio = entry.visits / maxCountryVisits;
    if (ratio >= 0.66) {
      return 'fill-blue-700/80 dark:fill-blue-500/75 hover:fill-blue-700 dark:hover:fill-blue-400';
    }
    if (ratio >= 0.3) {
      return 'fill-blue-600/50 dark:fill-blue-600/55 hover:fill-blue-600/70 dark:hover:fill-blue-500/75';
    }
    return 'fill-blue-500/30 dark:fill-blue-700/45 hover:fill-blue-500/45 dark:hover:fill-blue-600/65';
  };

  return (
    <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-paper dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-2.5 dark:border-slate-800">
              <p className="font-sans text-xs font-semibold tracking-wide text-slate-600 dark:text-slate-300">
                {t('Visitor World Map', 'Peta Pengunjung Dunia')}
              </p>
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
                      {isId
                        ? 'kunjungan'
                        : activeSelection.location.visits === 1
                        ? 'visit'
                        : 'visits'}
                    </span>
                  ) : (
                    <span>
                      <strong className="font-semibold text-slate-800 dark:text-slate-100">
                        {activeSelection.countryName}
                      </strong>
                      {' · '}
                      {activeSelection.visits.toLocaleString()}{' '}
                      {isId
                        ? 'kunjungan'
                        : activeSelection.visits === 1
                        ? 'visit'
                        : 'visits'}
                    </span>
                  )
                ) : (
                  <span>
                    {t(
                      'Hover a region or marker to inspect readership',
                      'Arahkan kursor ke wilayah atau penanda untuk melihat data pembaca'
                    )}
                  </span>
                )}
              </div>
            </div>

            <div className="relative px-2 py-2 sm:px-3">
              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                role="img"
                aria-label={t(
                  'World map showing aggregated website visitor locations',
                  'Peta dunia yang menampilkan sebaran wilayah pengunjung situs'
                )}
                className="h-auto w-full select-none"
              >
                {/* Latitude / longitude graticule */}
                <path
                  d={WORLD_GEOMETRY.graticulePath}
                  fill="none"
                  className="stroke-slate-200/75 dark:stroke-slate-800/80"
                  strokeWidth="0.55"
                />

                {/* Country polygons */}
                <g>
                  {WORLD_GEOMETRY.countries.map((country) => {
                    const visitEntry = country.alpha2
                      ? countryVisitMap.get(country.alpha2)
                      : undefined;
                    return (
                      <path
                        key={country.key}
                        d={country.d}
                        className={`stroke-paper dark:stroke-slate-900 transition-colors duration-150 ${getCountryFillClass(
                          country.alpha2
                        )}`}
                        strokeWidth="0.55"
                        onMouseEnter={() => {
                          if (visitEntry) {
                            setHovered({
                              kind: 'country',
                              countryCode: visitEntry.countryCode,
                              countryName: visitEntry.countryName,
                              visits: visitEntry.visits,
                            });
                          }
                        }}
                        onMouseLeave={() => setHovered(null)}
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
                    const r = isFocused ? baseR + 1.1 : baseR;
                    return (
                      <g
                        key={loc.locationKey}
                        transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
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
                        onClick={() =>
                          setSelectedKey((prev) =>
                            prev === loc.locationKey ? null : loc.locationKey
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedKey((prev) =>
                              prev === loc.locationKey ? null : loc.locationKey
                            );
                          }
                        }}
                      >
                        <circle
                          r={r + 4}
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
                          strokeWidth="1.2"
                        />
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 lg:col-span-4">
          <div>
            <p className="font-sans text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
              {t('Global Readership', 'Pembaca Global')}
            </p>
            <h3 className="mt-1 font-latex text-xl font-bold text-slate-900 dark:text-slate-100">
              {t('Website Visitors', 'Pengunjung Situs')}
            </h3>

            <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-slate-200 py-3.5 dark:border-slate-800">
              <div>
                <dt className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t('Visits', 'Kunjungan')}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {loading ? '--' : (data?.totalVisits ?? 0).toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t('Countries', 'Negara')}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {loading ? '--' : (data?.uniqueCountries ?? 0).toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {t('Cities', 'Kota')}
                </dt>
                <dd className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {loading ? '--' : (data?.uniqueCities ?? 0).toLocaleString()}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-2.5">
            <p className="font-sans text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {t('Top Locations', 'Lokasi Teratas')}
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
                {t(
                  'Visitor statistics are temporarily unavailable.',
                  'Data pengunjung sementara tidak tersedia.'
                )}
              </p>
            ) : topLocations.length === 0 ? (
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                {t('No visitor regions recorded yet.', 'Belum ada wilayah pengunjung yang tercatat.')}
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
                        onClick={() =>
                          setSelectedKey((prev) =>
                            prev === loc.locationKey ? null : loc.locationKey
                          )
                        }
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
            {t(
              'Aggregated by region across sessions. No personal IP addresses are stored.',
              'Diagregasi menurut wilayah antar sesi. Tidak ada alamat IP pribadi yang disimpan.'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

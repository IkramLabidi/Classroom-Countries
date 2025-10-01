import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";

interface Country {
  name: {
    common: string;
    official: string;
    nativeName: Record<string, { official: string; common: string }>;
  };
  capital: string[];
  population: number;
  flags: {
    png: string;
    svg: string;
    alt: string;
  };
  region: string;
  subregion: string;
  languages: Record<string, string>;
  currencies: Record<string, { name: string; symbol: string }>;
  borders: string[];
  area: number;
  timezones: string[];
  continents: string[];
  independent: boolean;
  unMember: boolean;
  status: string;
  cca2: string;
  cca3: string;
  ccn3: string;
  altSpellings: string[];
  tld: string[];
  latlng: number[];
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  idd: {
    root: string;
    suffixes: string[];
  };
  car: {
    side: string;
    signs: string[];
  };
  coatOfArms: {
    png: string;
    svg: string;
  };
  fifa: string;
  flag: string;
  startOfWeek: string;
  capitalInfo: {
    latlng: number[];
  };
  postalCode?: {
    format: string;
    regex: string;
  };
}

export function CountryDetailsPage() {
  const { countryName } = useParams();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetcher = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
        );

        const data = await response.json();

        if (data.length !== 0) {
          setCountry(data[0]);
        }
      } catch (error) {
        setCountry(null);
      } finally {
        setLoading(false);
      }
    };

    fetcher();
  }, [countryName]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 p-6 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!country) {
    return (
      <div className="min-h-screen bg-gray-900 p-6 flex flex-col items-center justify-center text-gray-300">
        <h1 className="text-3xl font-bold mb-4">Country not found</h1>
        <Link
          to="/countries"
          className="px-4 py-2 bg-purple-500 rounded-lg hover:bg-purple-600 transition-colors"
        >
          Back to Countries
        </Link>
      </div>
    );
  }

  const formatNumber = (num: number) => new Intl.NumberFormat().format(num);

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <Link
        to="/countries"
        className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors mb-6"
      >
        ← Back to Countries
      </Link>

      <div className="max-w-7xl mx-auto bg-gray-800 rounded-xl shadow-2xl overflow-hidden">
        <div className="relative h-96 overflow-hidden">
          <img
            src={country.flags.svg}
            alt={country.flags.alt || `${country.name.common} flag`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent">
            <div className="absolute bottom-0 left-0 p-8">
              <h1 className="text-5xl font-bold text-white mb-2">
                {country.name.common}
              </h1>
              <p className="text-xl text-gray-300">{country.name.official}</p>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="space-y-6">
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                  General Information
                </h2>
                <div className="space-y-3 text-gray-300">
                  <p className="flex items-center">
                    <span className="font-medium mr-2">🌍 Region:</span>
                    <span>{country.subregion || country.region}</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">🏛️ Capital:</span>
                    <span>{country.capital?.join(", ") || "N/A"}</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">👥 Population:</span>
                    <span>{formatNumber(country.population)}</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">📐 Area:</span>
                    <span>{formatNumber(country.area)} km²</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">🚗 Driving Side:</span>
                    <span className="capitalize">{country.car.side}</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">📅 Week Starts:</span>
                    <span className="capitalize">{country.startOfWeek}</span>
                  </p>
                </div>
              </div>

              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                  Languages
                </h2>
                <div className="flex flex-wrap gap-2">
                  {Object.values(country.languages || {}).map((lang, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                  Currencies
                </h2>
                <div className="space-y-3 text-gray-300">
                  {Object.entries(country.currencies || {}).map(
                    ([code, currency]) => (
                      <p key={code} className="flex items-center">
                        <span className="font-medium mr-2">💰 {code}:</span>
                        <span>
                          {currency.name} ({currency.symbol})
                        </span>
                      </p>
                    )
                  )}
                </div>
              </div>

              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                  Time Zones
                </h2>
                <div className="flex flex-wrap gap-2">
                  {country.timezones.map((timezone, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    >
                      {timezone}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                  Additional Information
                </h2>
                <div className="space-y-3 text-gray-300">
                  <p className="flex items-center">
                    <span className="font-medium mr-2">🌐 Domain:</span>
                    <span>{country.tld?.join(", ") || "N/A"}</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">📞 Calling Code:</span>
                    <span>
                      +{country.idd?.root}
                      {country.idd?.suffixes?.[0]}
                    </span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">🔢 ISO Codes:</span>
                    <span>
                      {country.cca2}, {country.cca3}
                      {country.ccn3 ? `, ${country.ccn3}` : ""}
                    </span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">⚽ FIFA Code:</span>
                    <span>{country.fifa || "N/A"}</span>
                  </p>
                  <p className="flex items-center">
                    <span className="font-medium mr-2">🏛️ UN Member:</span>
                    <span>{country.unMember ? "Yes" : "No"}</span>
                  </p>
                  {country.car.signs?.length > 0 && (
                    <p className="flex items-center">
                      <span className="font-medium mr-2">
                        🚙 Vehicle Signs:
                      </span>
                      <span>{country.car.signs.join(", ")}</span>
                    </p>
                  )}
                  {country.postalCode && (
                    <p className="flex items-center">
                      <span className="font-medium mr-2">
                        📮 Postal Format:
                      </span>
                      <span>{country.postalCode.format}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-gray-700/50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                  Maps
                </h2>
                <div className="space-y-3 text-gray-300">
                  <a
                    href={country.maps.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 bg-purple-500 text-white rounded-lg text-center hover:bg-purple-600 transition-colors"
                  >
                    View on Google Maps
                  </a>
                  <a
                    href={country.maps.openStreetMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 bg-purple-500/50 text-white rounded-lg text-center hover:bg-purple-600/50 transition-colors"
                  >
                    View on OpenStreetMap
                  </a>
                </div>
              </div>
            </div>
          </div>

          {country.coatOfArms?.png && (
            <div className="bg-gray-700/50 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold text-purple-400 mb-4">
                Coat of Arms
              </h2>
              <div className="flex justify-center">
                <img
                  src={country.coatOfArms.png}
                  alt={`Coat of arms of ${country.name.common}`}
                  className="max-h-64 object-contain"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

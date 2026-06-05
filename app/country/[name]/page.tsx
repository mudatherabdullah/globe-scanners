import Link from 'next/link';

async function getCountry(name: string) {
  const res = await fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`);
  const data = await res.json();
  return data[0];
}

export default async function CountryDetails({ params }: { params: { name: string } }) {
  const country = await getCountry(params.name);

  return (
    <main className="p-10 dark:text-white">
      <Link href="/" className="mb-8 inline-block px-6 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:opacity-80">
      &larr; Back to Home
    </Link>

      <h1 className="text-4xl font-bold">{country.name.common}</h1>
      <img src={country.flags.svg} alt={country.flags.alt} className="w-64 mt-4" />
      <div className="mt-6 space-y-2">
        <p><strong>Capital:</strong> {country.capital?.[0]}</p>
        <p><strong>Region:</strong> {country.region}</p>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
      </div>
    </main>
  );
}
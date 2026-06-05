import Link from 'next/link';
import { Country } from '../types';

export default function CountryCard({ country }: { country: Country }) {
  return (
    // استخدمنا Link للانتقال للمسار الديناميكي
    <Link href={`/country/${country.name.common.toLowerCase()}`}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform cursor-pointer">
       
        <img src={country.flags.svg} alt={country.flags.alt} className="h-40 w-full object-cover" />
        <div className="p-4">
          <h2 className="font-bold text-lg dark:text-white">{country.name.common}</h2>
        </div>
      </div>
    </Link>
  );
}
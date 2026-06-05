import ThemeToggle from './components/ThemeToggle';
import { Country } from './types';
import CountryList from './components/CountryList';

async function getCountries(): Promise<Country[]> {
  const res = await fetch('https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags,cca3');
  const data = await res.json();
  
  // تأكد أنك تعيد مصفوفة من الكائنات البسيطة فقط
  return data; 
}
export default async function Home() {
  const countries = await getCountries();
  return (
    <main className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold dark:text-white">GlobeScanner</h1>
        <ThemeToggle />
      </div>
      <CountryList countries={countries} />
    </main>
  );
}
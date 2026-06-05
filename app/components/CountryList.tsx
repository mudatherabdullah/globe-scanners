"use client";
import { useState } from 'react';
import { Country } from '../types';
import CountryCard from './CountryCard';

export default function CountryList({ countries }: { countries: Country[] }) {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [isOpen, setIsOpen] = useState(false); // للتحكم بفتح القائمة المنسدلة

  const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

  const filtered = countries.filter(c => 
    c.name.common.toLowerCase().includes(search.toLowerCase()) &&
    (region === "All" || c.region === region)
  );

  return (
    <div className="space-y-8">
      {/* شريط البحث والقائمة المنسدلة */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <input 
          className="w-full md:w-96 p-4 rounded-lg shadow-sm border dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          placeholder="Search for a country..."
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <div className="relative w-48">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-left flex justify-between dark:text-white"
          >
            {region === "All" ? "Filter by Region" : region}
            <span>{isOpen ? '▲' : '▼'}</span>
          </button>
          
          {isOpen && (
            <div className="absolute top-16 w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg p-2 z-10">
              {regions.map(r => (
                <button key={r} onClick={() => { setRegion(r); setIsOpen(false); }} className="block w-full p-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white">
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* عرض الدول */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {filtered.map(c => <CountryCard key={c.cca3} country={c} />)}
      </div>
    </div>
  );
}
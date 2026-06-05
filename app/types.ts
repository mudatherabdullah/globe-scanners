export interface Country {
  name: {
    common: string;
    official: string;
  };
  population: number;
  region: string;
  capital: string[];
  flags: {
    svg: string;
    alt: string;
  };
  cca3: string; // الكود الفريد للدولة (سنستخدمه للـ Routing)
}
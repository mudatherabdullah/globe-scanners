"use client";

export default function ThemeToggle() {
  const toggleDark = () => {
    // نتحقق من وجود الـ html قبل تنفيذ الأمر
    if (typeof window !== "undefined") {
      document.documentElement.classList.toggle('dark');
    }
  };

  return (
    <button 
      onClick={toggleDark} 
      className="p-2 bg-gray-200 dark:bg-gray-800 border rounded transition-all"
    >
      Toggle Mode
    </button>
  );
}
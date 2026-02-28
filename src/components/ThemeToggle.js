import { useEffect, useState } from 'react';

export default function ThemeToggle() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        // Determine initial theme
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
            setTheme('dark');
        } else {
            document.documentElement.classList.remove('dark');
            setTheme('light');
        }
    }, []);

    const toggleTheme = () => {
        if (theme === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setTheme('dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setTheme('light');
        }
    };

    return (
        <button
            onClick={toggleTheme}
            data-testid="theme-toggle"
            className="p-2 bg-gray-200 dark:bg-gray-800 rounded text-gray-800 dark:text-gray-200"
            aria-label="Toggle Dark Mode"
        >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
    );
}

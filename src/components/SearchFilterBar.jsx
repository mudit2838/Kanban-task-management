import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

export function SearchFilterBar({ searchQueryText, onSearchQueryChange }) {
  const searchInputRef = useRef(null);
  const [localSearchInputValue, setLocalSearchInputValue] = useState(searchQueryText);

  // Keep local input in sync if parent state is reset/cleared or changes from outside
  useEffect(() => {
    setLocalSearchInputValue(searchQueryText);
  }, [searchQueryText]);

  // Debounce the state change propagation to parent context
  useEffect(() => {
    const propagationDelayTimeoutId = setTimeout(() => {
      if (localSearchInputValue.trim() !== searchQueryText.trim() || localSearchInputValue !== searchQueryText) {
        onSearchQueryChange(localSearchInputValue);
      }
    }, 150);

    return () => clearTimeout(propagationDelayTimeoutId);
  }, [localSearchInputValue, searchQueryText, onSearchQueryChange]);

  useEffect(() => {
    const handleSearchInputKeyDown = (event) => {
      if (
        (event.key === '/' && document.activeElement !== searchInputRef.current) ||
        ((event.metaKey || event.ctrlKey) && event.key === 'k')
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleSearchInputKeyDown);
    return () => {
      window.removeEventListener('keydown', handleSearchInputKeyDown);
    };
  }, []);

  const handleClearSearchButtonClick = () => {
    setLocalSearchInputValue('');
    onSearchQueryChange('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="w-full max-w-md relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-500 dark:group-focus-within:text-brand-400 transition-colors duration-200">
        <Search className="h-4 w-4" aria-hidden="true" />
      </div>

      <input
        ref={searchInputRef}
        type="text"
        placeholder='Search tasks... (Press "/" to focus)'
        value={localSearchInputValue}
        onChange={(e) => setLocalSearchInputValue(e.target.value)}
        className="block w-full pl-9 pr-16 py-2.5 text-sm bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 rounded-xl text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 dark:focus:border-brand-500 focus:bg-white dark:focus:bg-slate-900 transition-all duration-200"
        aria-label="Search tasks"
      />

      <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
        {localSearchInputValue ? (
          <button
            onClick={handleClearSearchButtonClick}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-700"
            aria-label="Clear search query"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono text-[10px] font-medium text-slate-400 dark:text-slate-500 shadow-sm pointer-events-none select-none">
            <span>/</span>
          </kbd>
        )}
      </div>
    </div>
  );
}

export default SearchFilterBar;

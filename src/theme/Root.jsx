import React, {useEffect} from 'react';

export default function Root({children}) {
  useEffect(() => {
    const handleSearch = (event) => {
      if ((!event.ctrlKey && !event.metaKey) || event.altKey || event.shiftKey) return;
      const key = event.key.toLowerCase();
      if (event.code !== 'KeyK' && key !== 'k' && key !== 'л') return;
      const field = Array.from(document.querySelectorAll('.navbar__search-input'))
        .find((input) => input.getClientRects().length > 0 && !input.disabled);
      if (!field) return;
      event.preventDefault();
      event.stopPropagation();
      field.focus();
      field.select();
    };
    document.addEventListener('keydown', handleSearch, true);
    return () => document.removeEventListener('keydown', handleSearch, true);
  }, []);

  return <>{children}</>;
}

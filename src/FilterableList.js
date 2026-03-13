import { useState } from 'react';

function FilterableList({ items, render, placeholder = "Filtrer la liste..." }) {
    const [filter, setFilter] = useState('');

    const filteredItems = items.filter(item =>
        String(item)
            .toLowerCase()
            .includes(filter.toLowerCase())
    );

    return (
        <div>
            <input
                type="search"
                value={filter}
                onChange={e => setFilter(e.target.value)}
                placeholder={placeholder}
                style={{
                    width: '100%',
                    maxWidth: '400px',
                    padding: '0.6rem',
                    marginBottom: '1rem',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '1rem',
                }}
            />

            {render(filteredItems, filter)}
        </div>
    );
}

export default FilterableList;
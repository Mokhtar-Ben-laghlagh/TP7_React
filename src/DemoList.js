import FilterableList from './FilterableList';

function DemoListe() {
    const utilisateurs = [
        'Alice Dupont',
        'Bob Martin',
        'Charlie Lefèvre',
        'David Moreau',
        'Emma Rousseau',
        'Frank Bernard',
        'Gabriel Petit',
    ];

    return (
        <div style={{ padding: '1.5rem' }}>
            <h2>Recherche d'utilisateurs</h2>

            <FilterableList
                items={utilisateurs}
                placeholder="Chercher un nom..."
                render={(filtered, searchTerm) => (
                    <>
                        {filtered.length === 0 && searchTerm ? (
                            <p style={{ color: '#e74c3c', fontStyle: 'italic' }}>
                                Aucun utilisateur trouvé pour « {searchTerm} »
                            </p>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {filtered.map((nom, index) => (
                                    <li
                                        key={index}
                                        style={{
                                            padding: '0.6rem',
                                            borderBottom: '1px solid #eee',
                                        }}
                                    >
                                        {nom}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                )}
            />
        </div>
    );
}

export default DemoListe;
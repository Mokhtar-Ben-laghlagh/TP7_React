import Greeting from './Greeting';
import Counter from './Counter';
import DataLoader from './DataLoader';
import FilterableList from './FilterableList';
import LoginForm from './LoginForm';
import withTimestamp from './withTimestamp';
import withLogging from './withLogging';

import './App.css';  // ou index.css selon ton choix

const GreetingWithStamp = withTimestamp(withLogging(Greeting));
const CounterWithStamp = withTimestamp(Counter);

function App() {
    const names = ['Alice', 'Bob', 'Charlie', 'David', 'Emma', 'Sophie', 'Lucas'];

    return (
        <div className="container">
            <h1 className="section-title">TP React – Concepts & Design</h1>

            <div className="card">
                <h2>1. Salutation avec timestamp + logs</h2>
                <GreetingWithStamp name="Mokhtar" mood="malicieux" />
            </div>

            <div className="card">
                <h2>2. Compteur stylé</h2>
                <CounterWithStamp />
            </div>

            <div className="card">
                <h2>3. Liste via render props (DataLoader)</h2>
                <DataLoader
                    render={(data) => (
                        <ul className="list-none p-0">
                            {data.map((name) => (
                                <li key={name} className="py-2 px-3 bg-gray-50 rounded mb-2 border-l-4 border-indigo-500">
                                    → {name}
                                </li>
                            ))}
                        </ul>
                    )}
                />
            </div>

            <div className="card">
                <h2>4. Liste filtrable</h2>
                <FilterableList
                    items={names}
                    placeholder="Rechercher un prénom..."
                    render={(filtered, searchTerm) => (
                        <>
                            {filtered.length === 0 && searchTerm ? (
                                <p className="text-red-600 italic">
                                    Aucun résultat pour « {searchTerm} »
                                </p>
                            ) : (
                                <ul className="list-none p-0 divide-y divide-gray-100">
                                    {filtered.map((name) => (
                                        <li key={name} className="py-3 px-1 hover:bg-gray-50 transition">
                                            {name}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </>
                    )}
                />
            </div>

            <div className="card">
                <h2>5. Formulaire de connexion</h2>
                <LoginForm />
            </div>
        </div>
    );
}

export default App;
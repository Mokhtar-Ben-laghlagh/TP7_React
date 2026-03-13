import { useState } from 'react';

function LoginForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!username.trim()) newErrors.username = 'Le nom d’utilisateur est requis';
        if (!password.trim()) {
            newErrors.password = 'Le mot de passe est requis';
        } else if (password.length < 6) {
            newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert('Formulaire valide ! Connexion simulée...');
            setErrors({});
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-100"
        >
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">Connexion</h2>

            <div className="mb-6">
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                    Nom d'utilisateur
                </label>
                <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="input"
                    placeholder="Entrez votre nom d'utilisateur"
                />
                {errors.username && <p className="error-text">{errors.username}</p>}
            </div>

            <div className="mb-8">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Mot de passe
                </label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="input"
                    placeholder="Minimum 6 caractères"
                />
                {errors.password && <p className="error-text">{errors.password}</p>}
            </div>

            <button type="submit" className="btn btn-primary w-full text-lg py-3">
                Se connecter
            </button>
        </form>
    );
}

export default LoginForm;
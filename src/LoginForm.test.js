import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
    test('affiche les erreurs quand les champs sont vides', () => {
        render(<LoginForm />);

        // Soumission sans rien remplir
        fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

        expect(screen.getByText('Le nom d’utilisateur est requis')).toBeInTheDocument();
        expect(screen.getByText('Le mot de passe est requis')).toBeInTheDocument();
    });

    test('affiche une erreur si mot de passe trop court', () => {
        render(<LoginForm />);

        fireEvent.change(screen.getByLabelText(/nom d'utilisateur/i), {
            target: { value: 'lucifer' },
        });

        fireEvent.change(screen.getByLabelText(/mot de passe/i), {
            target: { value: '123' },
        });

        fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

        expect(
            screen.getByText('Le mot de passe doit contenir au moins 6 caractères')
        ).toBeInTheDocument();

        // L'erreur username ne doit plus apparaître
        expect(
            screen.queryByText('Le nom d’utilisateur est requis')
        ).not.toBeInTheDocument();
    });

    test('pas d’erreur quand tout est correct', () => {
        render(<LoginForm />);

        fireEvent.change(screen.getByLabelText(/nom d'utilisateur/i), {
            target: { value: 'lucifer' },
        });

        fireEvent.change(screen.getByLabelText(/mot de passe/i), {
            target: { value: 'azerty123' },
        });

        fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

        expect(
            screen.queryByText(/requis|caractères/)
        ).not.toBeInTheDocument();
    });
});
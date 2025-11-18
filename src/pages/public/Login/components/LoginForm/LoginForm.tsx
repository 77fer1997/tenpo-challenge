import { useState, type FormEvent } from 'react';
import { useLogin } from '../../hooks/useLogin';
import { FormInput } from '../FormInput/FormInput';
import { ErrorMessage } from '../ErrorMessage/ErrorMessage';
import { SubmitButton } from '../SubmitButton/SubmitButton';
import styles from './LoginForm.module.scss';

export const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading, error } = useLogin();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        await login({ email, password });
    };

    return (
        <div className={styles['login-form']}>
            <div className={styles['login-form__card']}>
                <h1 className={styles['login-form__title']}>Iniciar Sesión</h1>
                <form className={styles['login-form__form']} onSubmit={handleSubmit}>
                    <FormInput
                        id="email"
                        label="Correo Electrónico"
                        type="email"
                        value={email}
                        onChange={setEmail}
                        placeholder="luis@gmail.com"
                        required
                    />
                    <FormInput
                        id="password"
                        label="Contraseña"
                        type="password"
                        value={password}
                        onChange={setPassword}
                        placeholder="••••••••"
                        required
                    />
                    <ErrorMessage message={error} />
                    <SubmitButton isLoading={loading} />
                </form>
            </div>
        </div>
    );
};

import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

export default function Login() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await axios.post('api/auth', {login, password})
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('role', response.data.role);
            navigate('/products');
        } catch (error) {
            setError(error.response?.data?.detail || 'Ошибка при входе');
        }
    }

    return (
        <form onSubmit= {handleSubmit}>
            <input 
            type="text" 
            placeholder="Логин" 
            required
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            />
            <input 
            type="password" 
            placeholder="Пароль" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">
            Войти
            </button>
            {error && <p>{error}</p>}
        </form>

    );
}
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('club');
    const [error, setError] = useState('');

    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        let res;
        if (isLogin) {
            res = await login(email, password);
        } else {
            res = await signup(name, email, password, role);
        }

        if (res.success) {
            navigate('/');
        } else {
            setError(res.error);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
                <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>{isLogin ? 'Club Login' : 'Club Registration'}</h2>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '10px' }}>{error}</div>}

                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <div style={{ background: '#E2E8F0', padding: '4px', borderRadius: '8px', display: 'flex' }}>
                        <button
                            type="button"
                            onClick={() => setRole('club')}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '6px',
                                background: role === 'club' ? 'white' : 'transparent',
                                color: role === 'club' ? 'var(--primary)' : 'var(--text-light)',
                                fontWeight: role === 'club' ? '600' : '400',
                                boxShadow: role === 'club' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                transition: 'all 0.2s'
                            }}
                        >
                            Club Member
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('admin')}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '6px',
                                background: role === 'admin' ? 'white' : 'transparent',
                                color: role === 'admin' ? 'var(--primary)' : 'var(--text-light)',
                                fontWeight: role === 'admin' ? '600' : '400',
                                boxShadow: role === 'admin' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                transition: 'all 0.2s'
                            }}
                        >
                            Admin
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <input
                            className="input"
                            placeholder={role === 'admin' ? "Admin Name" : "Club Name"}
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    )}
                    <input
                        className="input"
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                    <input
                        className="input"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        {isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                <p style={{ marginTop: '20px', textAlign: 'center', color: 'var(--text-light)' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span
                        style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }}
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? 'Sign up' : 'Login'}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;

import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../config/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { AuthContext } from '../context/AuthContext';

export const Login = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [isRegistering, setIsRegistering] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [cargando, setCargando] = useState(false);
	
	const navigate = useNavigate();
	const contexto = useContext(AuthContext);

	// Si ya está logueado, redirigir al dashboard
	if (contexto?.usuario) {
		navigate('/dashboard');
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);
		setCargando(true);

		try {
			if (isRegistering) {
				// Registro
				await createUserWithEmailAndPassword(auth, email, password);
			} else {
				// Login
				await signInWithEmailAndPassword(auth, email, password);
			}
			// Redirige al dashboard al autenticarse exitosamente
			navigate('/dashboard');
		} catch (err: any) {
			setError(err.message || 'Error de autenticación');
		} finally {
			setCargando(false);
		}
	};

	return (
		<div className="auth-container">
			<div className="card auth-card">
				<h2>{isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
				
				{error && <p className="error-message">{error}</p>}

				<form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<input
						type="email"
						placeholder="Correo Electrónico"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						required
						className="form-input"
					/>
					<input
						type="password"
						placeholder="Contraseña"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
						className="form-input"
					/>
					
					<button type="submit" disabled={cargando}>
						{cargando ? 'Procesando...' : (isRegistering ? 'Registrarse' : 'Entrar')}
					</button>
				</form>

				<p style={{ marginTop: '1rem', textAlign: 'center' }}>
					{isRegistering ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}
					<button 
						type="button" 
						className="link-btn"
						onClick={() => setIsRegistering(!isRegistering)}
					>
						{isRegistering ? ' Inicia sesión' : ' Regístrate'}
					</button>
				</p>
			</div>
		</div>
	);
};

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';

function App() {
	return (
		<Router>
			<Routes>
				{/* Ruta por defecto redirige al login */}
				<Route path="/" element={<Navigate to="/login" replace />} />
				
				{/* Rutas principales */}
				<Route path="/login" element={<Login />} />
				<Route path="/dashboard" element={<Dashboard />} />
				
				{/* Fallback a login si la ruta no existe */}
				<Route path="*" element={<Navigate to="/login" replace />} />
			</Routes>
		</Router>
	);
}

export default App;

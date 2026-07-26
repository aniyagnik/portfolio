import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from '../components/Navbar';
import '../styles/layout.css';

function Layout() {
	const location = useLocation();

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}, [location.pathname]);

  return (
		<div className="layout">
			<header className="layout-header">
				<div className='container'>
					<Navbar />

					<main className="main-content">
						<div key={location.pathname} className="page-transition-wrapper">
							<Outlet/>
						</div>
					</main>
				</div>
			</header>
		</div>
	);
}

export default Layout;


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Main } from './pages/Main'
import { Gyerekek } from './pages/Gyerekek'
import { Ajandekok } from './pages/Ajandekok'
import { ApiProvider } from './apiContext'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{ index: true, element: <Main /> },
			{ path: 'gyerekek', element: <Gyerekek /> },
			{ path: 'ajandekok', element: <Ajandekok /> },
		],
	},
])

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<ApiProvider>
			<RouterProvider router={router} />
		</ApiProvider>
	</StrictMode>,
)

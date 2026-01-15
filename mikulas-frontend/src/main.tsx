import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Main } from './pages/Main'
import { Children } from './pages/Children'
import { ChildDetail } from './pages/ChildDetail'
import { GiftsPage } from './pages/Gifts'
import { SantaProvider } from './context/mikulasContext'

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{ index: true, element: <Main /> },
			{ path: 'children', element: <Children /> },
			{ path: 'children/:id', element: <ChildDetail /> },
			{ path: 'gifts', element: <GiftsPage /> },
		],
	},
])

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<SantaProvider>
			<RouterProvider router={router} />
		</SantaProvider>
	</StrictMode>,
)

import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { AboutPage } from '@/pages/About'
import { ContactPage } from '@/pages/Contact'
import { HomePage } from '@/pages/Home'
import { WorksPage } from '@/pages/Works'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'works', element: <WorksPage /> },
      { path: 'contact', element: <ContactPage /> },
    ],
  },
])

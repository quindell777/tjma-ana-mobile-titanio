import { BrowserRouter, Routes } from 'react-router-dom'
import { routesM6 } from '@/mobile/m6-titanio/routes'

/** Sistema ANA — versão mobile "Titânio". O login é a página inicial. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>{routesM6}</Routes>
    </BrowserRouter>
  )
}

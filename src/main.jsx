
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Game from './Game.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter([
    {
        path : '/',
        element : <App/>
    },
     {
        path : '/game',
        element : <Game/>
    }
])

createRoot(document.getElementById('root')).render(
 
    <RouterProvider router={router}/>

)

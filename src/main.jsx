import ReactDOM from "react-dom/client";
import './index.css'
//import Shop from './Shop.jsx'
import 'react-multi-carousel/lib/styles.css';
import { RouterProvider } from "react-router/dom";
import { router } from './routes';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <RouterProvider router={router} >
      <Navigation />
    </RouterProvider>,
)

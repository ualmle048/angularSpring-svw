import {Routes} from '@angular/router';
import {Home} from './home/home';
import {Details} from './details/details';
const routeConfig: Routes = [
  {
    path: '',
    component: Home,
    title: 'Cultivos',
  },
  {
    path: 'details/:id',
    component: Details,
    title: 'Detalle de cultivo',
  },
];
export default routeConfig;
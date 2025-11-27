import { Routes } from '@angular/router';
import { RamdonUser } from './page/ramdon-user/ramdon-user';
import { GestioRamdonUser } from './services/gestio-ramdon-user/gestio-ramdon-user';

export const routes: Routes = [
    {path:'',redirectTo:'inicio',pathMatch:'full'} ,
    {path:'ramdon-user', component:GestioRamdonUser},

];

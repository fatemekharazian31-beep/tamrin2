import { Routes } from '@angular/router';
import { Publictemplate } from './+pages/+public/public-template/publictemplate';
import { PrivateTemplate } from './+pages/+private/private-template/private-template';
import { Homepage } from './+pages/+public/home-page/homepage';
import { Shoppingcartpage } from './+pages/+public/shoppingcart-page/shoppingcartpage';
import { Productspage } from './+pages/+public/products-page/productspage';
import { Aboutpage } from './+pages/+public/about-page/aboutpage';
import { Loginpage } from './+pages/+public/login-page/loginpage';
import { Dashboardpage } from './+pages/+private/dashboard-page/dashboardpage';
import { Userspage } from './+pages/+private/users-page/userspage';
import * as privatepages from './+pages/+private/products-page/productspage';
import { Orderspage } from './+pages/+private/orders-page/orderspage';

export const routes: Routes = [
    {path:'public',component:Publictemplate,children:[
        {path:'home',component:Homepage},
        {path:'shoppingcart',component:Shoppingcartpage},
        {path:'products',component:Productspage},
        {path:'about',component:Aboutpage},
        {path:'login',component:Loginpage},
        {path:'',redirectTo:'home',pathMatch:'prefix'},
        {path:'**',redirectTo:'home'}
    ]},
    {path:'private',component:PrivateTemplate,children:[
        {path:'dashboard',component:Dashboardpage},
        {path:'users',component:Userspage},
        {path:'products',component:privatepages.Productspage},
        {path:'orders',component:Orderspage},
        {path:'',redirectTo:'dashboard',pathMatch:'prefix'},
        {path:'**',redirectTo:'dashboard'}
        
    ]},
    {path:'',redirectTo:'public',pathMatch:'full'},
    {path:'**',redirectTo:'public'}
];

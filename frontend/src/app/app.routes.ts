import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Feed } from './pages/feed/feed';
import { AddFeed } from './pages/add-feed/add-feed';
import { GetFeeds } from './pages/get-feeds/get-feeds';

export const routes: Routes = [
    {path: "", component:Register},
    {path:"Login", component:Login},
    {path:"feed/:id", component: Feed},
    { path:'addFeed/:id', component:AddFeed},
    { path:'getFeeds/:id', component:GetFeeds}
];

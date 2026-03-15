import { Routes } from '@angular/router';
import { ServicesList } from './pages/services-list/services-list';
import { Contact } from './pages/contact/contact';
import { ServiceDetail } from './pages/service-detail/service-detail';
import { SoftwaresList } from './pages/softwares-list/softwares-list';
import { SoftwareDetail } from './pages/software-detail/software-detail';
import { HardwareList } from './pages/hardware-list/hardware-list';
import { HardwareDetail } from './pages/hardware-detail/hardware-detail';
import { About } from './pages/about/about';

export const routes: Routes = [
    {path: "", redirectTo:"about", pathMatch:"full"},
    {path:'services', component:ServicesList},
    {path:'contact', component:Contact},
    {path:'services/:id', component:ServiceDetail},
    {path:'softwares', component:SoftwaresList},
    {path:'softwares/:id', component:SoftwareDetail},
    {path:'hardwares', component:HardwareList},
    {path:'hardwares/:id', component:HardwareDetail},
    {path:'about', component:About},
];

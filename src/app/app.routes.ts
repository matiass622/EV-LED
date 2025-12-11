import { Routes } from '@angular/router';
import { InicioComponent } from './componentes/inicio/inicio.component';
import { LedControl2Component } from './componentes/Habitacion_pequeña/led-control2.component';
import { LedControl } from './componentes/Sala_comedorled/led-control';
import { LedControl3Component } from './componentes/Habitacion_grande/led-control3.component';
import { LedControl4Component } from './componentes/Baño/led-control4.component';

export const routes: Routes = [
    {
        path: "",
        component: InicioComponent
    },
    {
        path: 'led-control2',
        component: LedControl2Component
    },
    {
        path: 'led-control',
        component: LedControl
    },
    {
        path: 'led-control3',
        component: LedControl3Component
    },
    {
        path: 'led-control4',
        component: LedControl4Component
    }
];

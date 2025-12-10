import { Routes } from '@angular/router';
import { Layout } from './src/app/core/layout/layout';
import { Tutores } from './src/app/modules/tutores/tutores';
import {authGuard} from "./src/app/core/auth/auth-guard";

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: 'tutores',
                canActivate: [authGuard],
                component: Tutores,
                children: [
                    {
                        path: '',
                        loadComponent: () => import('./src/app/modules/tutores/listagem/listagem').then(m => m.ListagemComponent)
                    },
                    {
                        path: 'formulario',
                        loadComponent: () => import('./src/app/modules/tutores/formulario/formulario').then(m => m.FormularioComponent)
                    },
                    {
                        path: 'formulario/:id',
                        loadComponent: () => import('./src/app/modules/tutores/formulario/formulario').then(m => m.FormularioComponent)
                    }
                ]
            },
            {
                path: '', 
                redirectTo: 'tutores',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: 'login',
        loadComponent: () => import('./src/app/modules/auth/login/login').then(m => m.LoginComponent)
    },
    {
        path: '**',
        redirectTo: 'tutores'
    }
];

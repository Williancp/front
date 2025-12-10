import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';
import { Router } from '@angular/router';
import { Observable, of, tap } from 'rxjs';

const API_URL = 'http://localhost:8081/auth';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly USER_KEY = 'auth_user';

    constructor(private httpClient: HttpClient, private router: Router) {}

    login(email: string, senha: string): Observable<Usuario> {
        return this.httpClient.post<Usuario>(`${API_URL}/login`, { email, senha }).pipe(
            tap((usuario) => {
                if (usuario) {
                    localStorage.setItem(this.USER_KEY, JSON.stringify(usuario));
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.USER_KEY);
        this.router.navigate(['/login']);
    }

    isLogged(): boolean {
        return !!localStorage.getItem(this.USER_KEY);
    }

    getUser(): Usuario | null {
        const raw = localStorage.getItem(this.USER_KEY);
        return raw ? (JSON.parse(raw) as Usuario) : null;
    }

    redirect(defaultUrl: string = '/tutores'): void {
        this.router.navigateByUrl(defaultUrl);
    }
}

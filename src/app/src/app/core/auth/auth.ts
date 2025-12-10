import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface LoginRequest {
    email: string;
    senha: string;
}

interface LoginResponse {
    id: number;
    nome: string;
    email: string;
}

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private apiUrl = 'http://localhost:8081/auth/login'; // endpoint do backend

    constructor(private http: HttpClient) {}

    login(email: string, senha: string): Observable<LoginResponse> {
        const body: LoginRequest = { email, senha };
        return this.http.post<LoginResponse>(this.apiUrl, body);
    }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable, tap} from 'rxjs';
import { Tutor } from '../models/tutor';


const API_URL = 'http://localhost:8081/tutores';

@Injectable({
  providedIn: 'root',
})
export class TutorService {
  constructor(private httpClient: HttpClient) {}

  getTutores(): Observable<Tutor[]> {
    return this.httpClient.get<Tutor[]>(`${API_URL}`);
  }

  getTutorById(id: number): Observable<Tutor> {
    return this.httpClient.get<Tutor>(`${API_URL}/${id}`);
  }

    create(tutor: Tutor): Observable<Tutor> {
        console.log('Enviando para o back-end:', tutor);

        return this.httpClient.post<Tutor>(`${API_URL}`, tutor).pipe(
            tap({
                next: res => console.log('Resposta do back-end:', res),
                error: err => console.error('Erro do back-end:', err)
            })
        );
    }

  update(tutor: Tutor): Observable<Tutor> {
    return this.httpClient.put<Tutor>(`${API_URL}/${tutor.id}`, tutor);
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${API_URL}/${id}`);
  }
}

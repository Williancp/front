import { Component, OnInit } from '@angular/core';
import { TutorService } from '../../../core/services/tutor-service';
import { Tutor } from '../../../core/models/tutor';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listagem',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listagem.html',
  styleUrl: './listagem.css',
})
export class ListagemComponent implements OnInit {
  tutores: Tutor[] = [];

  constructor(
      private tutorService: TutorService,
      private router: Router
  ) {}

  ngOnInit(): void {
    this.tutorService.getTutores().subscribe({
      next: (data: Tutor[]) => {
        this.tutores = data;
      },
      error: (err: any) => {
        console.error('Erro ao carregar tutores:', err);
      },
    });
  }

  editarTutor(id: number | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/tutores/formulario', id]);
    }
  }

  novoTutor(): void {
    this.router.navigate(['/tutores/formulario']);
  }

  deletarTutor(id: number | undefined): void {
    if (id !== undefined) {
      this.tutorService.delete(id).subscribe({
        next: () => {
          this.tutores = this.tutores.filter((t) => t.id !== id);
        },
        error: (err: any) => {
          console.error('Erro ao deletar tutor:', err);
        },
      });
    }
  }
}

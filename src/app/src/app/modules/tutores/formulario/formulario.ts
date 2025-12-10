import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TutorService } from '../../../core/services/tutor-service';
import { Tutor } from '../../../core/models/tutor';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class FormularioComponent implements OnInit {
  tutorForm: FormGroup;
  isEditMode: boolean = false;
  tutorId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tutorService: TutorService
  ) {
    this.tutorForm = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
        cpf: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.tutorId = +params['id'];
        this.tutorService.getTutorById(this.tutorId).subscribe({
          next: (tutor: Tutor) => {
            this.tutorForm.patchValue(tutor);
          },
          error: (err: any) => {
            console.error('Erro ao carregar tutor:', err);
          }
        });
      }
    });
  }

  salvar(): void {
    if (this.tutorForm.valid) {
      const tutor: Tutor = this.tutorForm.value;

      if (this.isEditMode) {
        this.tutorService.update(tutor).subscribe({
          next: () => {
            this.router.navigate(['/tutores']);
          },
          error: (err: any) => {
            console.error('Erro ao atualizar tutor:', err);
          }
        });
      } else {
        this.tutorService.create(tutor).subscribe({
          next: () => {
            this.router.navigate(['/tutores']);
          },
          error: (err: any) => {
            console.error('Erro ao criar tutor:', err);
          }
        });
      }
    }
  }

  voltar(): void {
    this.router.navigate(['/tutores']);
  }
}

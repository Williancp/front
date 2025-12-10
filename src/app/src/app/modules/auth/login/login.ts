import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth-service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login.html',
    styleUrls: ['./login.css'],
})
export class LoginComponent {
    loginForm: FormGroup;
    loginError: boolean = false;

    constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
        this.loginForm = this.fb.group({
            email: ['', Validators.required],
            senha: ['', Validators.required],
        });
    }

    login(): void {
        this.loginError = false;

        if (this.loginForm.valid) {
            const { email, senha } = this.loginForm.value;

            this.authService.login(email, senha).subscribe({
                next: (usuario) => {
                    if (usuario) {
                        this.authService.redirect();
                    } else {
                        this.loginError = true;
                    }
                },
                error: (err) => {
                    console.error('Erro de login:', err);
                    this.loginError = true;
                },
            });
        }
    }
}

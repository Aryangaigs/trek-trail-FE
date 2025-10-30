import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,CommonModule],
  standalone:true,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  constructor(private authService: AuthService,private router:Router) {}
  

  onSubmit(registerForm: NgForm) {
  

    const formData = registerForm.value;

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.authService.register(formData).subscribe({
      next: (res) => {
        console.log('Response:', res);
        alert(res.message || 'Registration successful!');
        this.router.navigate(['/login']);
        registerForm.reset();
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Something went wrong. Please try again.');
      }
    });
  }
}

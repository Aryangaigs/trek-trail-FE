import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
      constructor(private authService: AuthService,private router:Router) {}

      onSubmit(loginForm: NgForm) {
  

    const formData = loginForm.value;

   

    this.authService.login(formData).subscribe({
      next: (res) => {
        console.log('Response:', res);
        alert(res.message || 'login successful!');
        if(res.user.role==='admin'){
          this.router.navigate(['/homeadmin'])
        }else{
          this.router.navigate(['home'])
        }
      

        loginForm.reset();
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Something went wrong. Please try again.');
      }
    });
  }
}

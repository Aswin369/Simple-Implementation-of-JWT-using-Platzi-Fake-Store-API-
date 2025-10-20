import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  routerService = inject(Router)
  email:string = "";
  password:string = ""
  authService = inject(AuthService)
  login(event: Event) {
    event.preventDefault();
    console.log(`Login: ${this.email} && ${this.password}`)
    this.authService.login({email:this.email, password:this.password})
    .subscribe(()=>{
      alert('Login success')
      this.routerService.navigate(['/'])
    })
  }
}

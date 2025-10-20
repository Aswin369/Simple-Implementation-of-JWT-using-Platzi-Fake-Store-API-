import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [JsonPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  user!:any;
  authService = inject(AuthService)
  ngOnInit() {
    this.authService.getCurrentAuthUser().subscribe((r)=>{ 
      console.log(r)
      this.user = r
    })  
  }
  onLogout() {
    this.authService.logout()
  }

 refreshToken() {
  this.authService.refreshToken().subscribe({
  });
}

}

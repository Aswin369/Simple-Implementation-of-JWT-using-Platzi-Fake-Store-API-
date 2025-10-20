import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, EMPTY, Observable, retry, tap } from 'rxjs';
import {jwtDecode} from 'jwt-decode'

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly   JWT_TOKEN = 'JWT_TOKEN'
  private loggedUser!:string;
  private readonly REFRESH_TOKEN = 'REFRESH_TOKEN';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false)
  private http = inject(HttpClient)
  private routerService = inject(Router)
  constructor() { }

  login(user: { email: string; password: string }): Observable<any> {
  return this.http.post(' https://api.escuelajs.co/api/v1/auth/login', user)
    .pipe(
      tap((response: any) => this.doLoginUser(user.email, response))
    );
}

  private doLoginUser(email:string, token:any) {
    // alert(token)
      this.loggedUser = email
      this.storeJwtToken(token.access_token);
      this.storeRefreshToken(token.refresh_token);
      this.isAuthenticatedSubject.next(true)
  }

  private storeJwtToken(jwt:string) {
    // alert(this.JWT_TOKEN)
    localStorage.setItem(this.JWT_TOKEN,jwt)
  }

  private storeRefreshToken(refreshToken: string) {
  localStorage.setItem(this.REFRESH_TOKEN, refreshToken);
}

  logout() {
    localStorage.removeItem(this.JWT_TOKEN)
    this.isAuthenticatedSubject.next(false)
    this.routerService.navigate(['/login'])
  }

  getCurrentAuthUser() {
    return this.http.get('https://api.escuelajs.co/api/v1/auth/profile')
  }

  isLoggedIn() {
    return !!localStorage.getItem(this.JWT_TOKEN)
  }

  isTokenExpired() {
    const token = localStorage.getItem(this.JWT_TOKEN)
    if(!token) return true

    const decoded = jwtDecode(token)
    console.log('this is jwt decode',decoded)
    if(!decoded.exp){
      return true
    }
    const expirationDate = decoded.exp * 1000
    const now = new Date().getTime()
    return expirationDate < now
  }

  refreshToken(): Observable<any> {
  const refreshToken = localStorage.getItem(this.REFRESH_TOKEN);

  if (!refreshToken) {
    console.error('No refresh token found');
     this.logout();
     return EMPTY // or return an empty observable
  }

  return this.http.post<any>(
    'https://api.escuelajs.co/api/v1/auth/refresh-token',
    { refreshToken }
  )
  .pipe(
    tap((tokens: any) => {
      this.storeJwtToken(tokens.access_token);
      this.storeRefreshToken(tokens.refresh_token); // optional if API returns new one
    })
  );
}


}

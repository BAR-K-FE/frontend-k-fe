import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { environment } from '@env/environment';
import { LoginDto, AuthResponse, RolUsuario } from '../models/auth.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;

  // Usando Signals para el estado de autenticación
  currentUser = signal<AuthResponse['usuario'] | null>(null);
  isAuthenticated = computed(() => !!this.currentUser());
  rol = computed(() => this.currentUser()?.rol);

  constructor(private http: HttpClient, private router: Router) {
    this.checkToken();
  }

  login(credentials: LoginDto) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(res => {
        localStorage.setItem('access_token', res.access_token);
        this.currentUser.set(res.usuario);
      })
    );
  }

  logout() {
    localStorage.removeItem('access_token');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private checkToken() {
    const token = localStorage.getItem('access_token');
    if (token) {
      // En una app real, aquí se validaría el token o se recuperaría el perfil
      // Por ahora simulamos que tenemos el usuario si hay token
      // O podríamos decodificar el JWT si usamos @auth0/angular-jwt
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        this.currentUser.set(JSON.parse(storedUser));
      }
    }
  }

  hasRole(rol: RolUsuario): boolean {
    return this.rol() === rol;
  }
}

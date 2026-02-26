export type RolUsuario = 'ADMIN' | 'COCINA';

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  usuario: {
    id: string;
    nombre: string;
    email: string;
    rol: RolUsuario;
  };
}

export interface Cliente {
  idCliente?: number;
  nombre: string;
  correo: string;
  tipoIdentificacion: 'CC' | 'TI' | 'CE' | 'PASAPORTE';
  numeroIdentificacion: number;
}

export interface JwtPayload {
  sub: string;
  rol: string;
  correo?: string;
  exp: number;
}
export type TipoFramework = 'framework' | 'library' | 'tool';

export interface Framework {
  id: string;
  lenguaje_id: string;
  nombre: string;
  tipo: TipoFramework;
  slug?: string;
  url_oficial?: string;
  descripcion?: string;
  tags?: string[];
  relaciones?: any;
}

export interface Lenguaje {
  id: string;
  nombre: string;
  slug?: string;
  descripcion?: string;
  logoUrl?: string;
  frameworks?: Framework[];
}

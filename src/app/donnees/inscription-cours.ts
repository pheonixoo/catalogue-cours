export interface InscriptionCours {
  id?: number;
  coursId: number;
  nom: string;
  email: string;
  niveau: string;
  date: Date | string;
}
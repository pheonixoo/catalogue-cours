import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cours } from '../donnees/cours';

@Injectable({
  providedIn: 'root'
})
export class Catalogue {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/cours';

  private _cours = signal<Cours[]>([]);
  readonly cours = this._cours.asReadonly();

  readonly loading = signal(false);
  readonly erreur = signal('');

  constructor() {
    this.charger();
  }

  charger(): void {
    this.loading.set(true);
    this.erreur.set('');

    this.http.get<Cours[]>(this.apiUrl).subscribe({
      next: cours => {
        this._cours.set(cours);
        this.loading.set(false);
      },
      error: erreur => {
        console.error('Erreur API cours', erreur);
        this.erreur.set('Impossible de charger les cours.');
        this.loading.set(false);
      }
    });
  }

  lister(): Cours[] {
    return this.cours();
  }

  trouver(id: number): Cours | undefined {
    return this.cours().find(c => Number(c.id) === id);
  }
}
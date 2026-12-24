import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { InscriptionCours } from '../donnees/inscription-cours';

@Injectable({
  providedIn: 'root'
})
export class Inscriptions {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/inscriptions';

  private _liste = signal<InscriptionCours[]>([]);
  readonly nombreInscriptions = computed(() => this.liste().length);
  readonly liste = this._liste.asReadonly();

  readonly loading = signal(false);
  readonly erreur = signal('');

  constructor() {
    this.charger();
  }

  charger(): void {
    this.loading.set(true);
    this.erreur.set('');

    this.http.get<InscriptionCours[]>(this.apiUrl).subscribe({
      next: liste => {
        this._liste.set(liste);
        this.loading.set(false);
      },
      error: erreur => {
        console.error('Erreur chargement', erreur);
        this.erreur.set('Impossible de charger les inscriptions.');
        this.loading.set(false);
      }
    });
  }

  ajouter(inscription: InscriptionCours): void {
    this.erreur.set('');

    this.http.post<InscriptionCours>(this.apiUrl, inscription)
      .subscribe({
        next: nouvelle => {
          this._liste.update(liste => [...liste, nouvelle]);
        },
        error: erreur => {
          console.error('Erreur ajout', erreur);
          this.erreur.set('Impossible d’ajouter l’inscription.');
        }
      });
  }

  annuler(coursId: number): void {
    const inscription = this.liste()
      .find(i => i.coursId === coursId);

    if (inscription?.id == null) return;

    this.erreur.set('');

    this.http.delete(`${this.apiUrl}/${inscription.id}`)
      .subscribe({
        next: () => {
          this._liste.update(liste =>
            liste.filter(i => i.id !== inscription.id)
          );
        },
        error: erreur => {
          console.error('Erreur annulation', erreur);
          this.erreur.set('Impossible d’annuler l’inscription.');
        }
      });
  }

  estInscrit(coursId: number): boolean {
    return this.liste().some(i => i.coursId === coursId);
  }
}
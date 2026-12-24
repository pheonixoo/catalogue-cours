import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Session {
  connecte = signal(false);
  nom = signal('');

  constructor() {
    const nomSauvegarde = localStorage.getItem('nom');

    if (nomSauvegarde) {
      this.nom.set(nomSauvegarde);
      this.connecte.set(true);
    }

    effect(() => {
      if (this.connecte()) {
        localStorage.setItem('nom', this.nom());
      } else {
        localStorage.removeItem('nom');
      }
    });
  }

  connecter(nom: string) {
    this.nom.set(nom);
    this.connecte.set(true);
  }

  deconnecter() {
    this.nom.set('');
    this.connecte.set(false);
  }
}
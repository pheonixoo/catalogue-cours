import { Component } from '@angular/core';
import { ListeCours } from '../../composants/liste-cours/liste-cours';
import { Cours } from '../../donnees/cours';

@Component({
  selector: 'app-page-cours',
  imports: [ListeCours],
  templateUrl: './page-cours.html',
  styleUrl: './page-cours.css'
})
export class PageCours {
  coursRecu: Cours | null = null;

  recevoirCours(c: Cours) {
    this.coursRecu = c;
  }
}
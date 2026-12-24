import { Component, input } from '@angular/core';
import { Cours } from '../../donnees/cours';

@Component({
  imports: [],
  selector: 'app-detail-cours',
  templateUrl: './detail-cours.html',
  styleUrl: './detail-cours.css',
})
export class DetailCours {
  cours = input<Cours | null>(null);
}
import { Component, inject } from '@angular/core';
import { Inscriptions } from '../../services/inscriptions';

@Component({
  imports: [],
  selector: 'app-en-tete',
  styleUrl: './en-tete.css',
  templateUrl: './en-tete.html',
})
export class EnTete {
  inscriptions = inject(Inscriptions);
}
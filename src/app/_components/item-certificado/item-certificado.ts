import { Component, Input } from '@angular/core';
import { SecondaryButton } from '../secondary-button/secondary-button';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-item-certificado',
  imports: [SecondaryButton],
  templateUrl: './item-certificado.html',
  styleUrl: './item-certificado.css'
})
export class ItemCertificado {
  @Input() id: string = ''
  @Input() nomeAluno: string = ''
  @Input() dataEmissao: string = ''

  constructor(private router: Router){}
  redirecionarcertificado(){
    this.router.navigate(['certificado',this.id])
  }
}

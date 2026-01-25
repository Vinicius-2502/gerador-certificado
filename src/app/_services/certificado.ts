import { Injectable } from '@angular/core';
import { Certificado } from '../interfaces/certificado';

@Injectable({
  providedIn: 'root'
})
export class CertificadoService {
  certificados : Certificado[] = []


  adicionarCertificado( certificadoInfo : Certificado){
    this.certificados.unshift({ ... certificadoInfo})
    localStorage.setItem('certificados', JSON.stringify(this.certificados))
  }
}

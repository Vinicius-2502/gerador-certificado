import { Component, ViewChild, viewChild } from '@angular/core';

import { SecondaryButton } from "../../_components/secondary-button/secondary-button";
import { PrimaryButton } from "../../_components/primary-button/primary-button";
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { NgClass } from '@angular/common';
import { Router } from "@angular/router";
import { Certificado } from '../../interfaces/certificado';
import { CertificadoService } from '../../_services/certificado';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule, NgClass],
  templateUrl: './certificado-form.html',
  styleUrl: './certificado-form.css'
})
export class CertificadoForm {

  constructor(private certificadoService: CertificadoService,private route: Router){}
  // @ViewChild ('form') form! : NgForm

  certificado: Certificado = {
    id: '',
    atividades: [],
    nome: '',
    dataEmissao: ''
  }
  atividade: string = ''

  CampoInvalido(control : NgModel){
    return control.invalid && control.touched && (control.errors?.['required'] || control.errors?.['maxlength'])
  }

  formValido(){
    return this.certificado.atividades.length > 0 && this.certificado.nome.length > 0
  }

  adicionarAtividade(){
    if(this.atividade.length === 0){
      return
    }
    if(this.certificado.atividades.includes(this.atividade)){
      this.atividade = ''
      return
    }
    this.certificado.atividades.push(this.atividade)
    this.atividade = ''
  }

  excluirAtividade(index: number){
    this.certificado.atividades.splice(index, 1)
  }

  submit(){
    if(!this.formValido()){
      return
    }
    this.certificado.dataEmissao = this.dataAtual()
    this.certificado.id = uuidv4()
    this.certificadoService.adicionarCertificado(this.certificado)
    this.route.navigate(['/certificado', this.certificado.id])
    // this.certificado = this.estadoInicial()
    // this.form.resetForm()
  }

  dataAtual(){
    const dataAtual = new Date
    const dia = String(dataAtual.getDate()).padStart(2, '0')
    const mes = String(dataAtual.getMonth() + 1).padStart(2, '0')
    const ano = dataAtual.getFullYear()
    return `${dia}/${mes}/${ano}`
  }

  estadoInicial() : Certificado{
    return {
      id: '',
      atividades: [],
      nome: '',
      dataEmissao: ''
    }
  }

}


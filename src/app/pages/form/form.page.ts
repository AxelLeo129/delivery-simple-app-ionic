import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonSelect, IonSelectOption, IonContent, IonHeader, IonTitle, IonToolbar, IonMenuButton, IonButtons, IonCol, IonGrid, IonRow, IonInput, IonLabel, IonDatetime, IonModal, IonTextarea, IonButton } from '@ionic/angular/standalone';
import { TipoComida } from 'src/app/models/interfaces/comida';
import { tiposComida } from 'src/app/utils/constants';
import { RouterModule } from '@angular/router';

/**
 * FormPage
 * 
 * Página para realizar un pedido de comida.
 * 
 * @export
 * @class FormPage
 */
@Component({
  selector: 'app-form',
  templateUrl: './form.page.html',
  styleUrls: ['./form.page.scss'],
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, IonButton, IonSelect, IonSelectOption, IonTextarea, IonModal, IonDatetime, IonLabel, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonMenuButton, IonButtons, IonCol, IonGrid, IonRow, IonInput]
})
export class FormPage {

  @ViewChild('datePicker', { static: false }) datePicker!: IonDatetime;
  public showModal: boolean = false;
  public rawDate: string = '';
  public formattedDate: string = '';
  public tiposComida: TipoComida[] = tiposComida;
  public form: FormGroup;

  /**
   * 
   * @param fb form builder
   */
  constructor(private fb: FormBuilder) {
    this.form = this.createForm();
  }

  /**
   *
   * Crea un formulario reactivo.
   * 
   * @returns FormGroup 
   */
  createForm(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      date: ['', Validators.required],
      people: ['', Validators.required],
      foods: ['', Validators.required],
      foodTypes: [''],
      nickname: ['']
    });
  }

  /**
   * 
   * @param event 
   * 
   * Muestra el modal para seleccionar la fecha.
   */
  onDateSelected(event: any) {
    const value = event.detail.value;
    this.rawDate = value;
    const date = new Date(value);
    const formatted = `${date.getDate().toString().padStart(2, '0')}/${
      (date.getMonth() + 1).toString().padStart(2, '0')
    }/${date.getFullYear()}`;
    this.formattedDate = formatted;
    this.form.get('date')?.setValue(value);
    this.showModal = false;
  }

  /**
   * 
   * @param event 
   * 
   * Envia la infomación del formulario por WhatsApp.
   */
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const values = this.form.value;

    const nombreCompleto = `${values.name} ${values.lastname}`;
    const descripcion = values.foods;
    const personas = values.people;
    const tipoComida = values.foodTypes || 'No especificado';
    const fecha = this.formattedDate || 'No indicada';

    const mensaje = `¡Hola! Quiero hacer un pedido con Big Boss Delivery.
      Mi nombre es: ${nombreCompleto}.
      Mi pedido es el siguiente: ${descripcion}, para ${personas} personas.
      Comida tipo ${tipoComida}.
      Por favor, confirmar el pedido y tiempos de entrega.
      Fecha del pedido: ${fecha}`;
    const numeroWhatsApp = '50241118391';
    const url = `https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${encodeURIComponent(mensaje)}`;

    this.form.reset();
    window.open(url, '_blank');
  }

}

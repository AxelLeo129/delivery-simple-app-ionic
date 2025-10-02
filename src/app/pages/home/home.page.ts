import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonButtons, IonMenuButton } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [RouterModule,IonButtons, IonContent, IonHeader, IonToolbar, CommonModule, FormsModule, IonMenuButton]
})
export class HomePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonButton, 
  IonIcon,
  Platform 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { notificationsOutline, settingsOutline } from 'ionicons/icons';
import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardSubtitle, 
    IonCardContent, 
    IonButton, 
    IonIcon
  ],
})
export class HomePage implements OnInit {
  permissionGranted = false;

  constructor(private platform: Platform) {
    addIcons({ notificationsOutline, settingsOutline });
  }

  async ngOnInit() {
    await this.platform.ready();
    await this.requestPermissions();
  }

  async requestPermissions() {
    try {
      const result = await LocalNotifications.requestPermissions();
      this.permissionGranted = result.display === 'granted';
      
      if (this.permissionGranted) {
        console.log('Permisos de notificaciones concedidos');
      } else {
        console.log('Permisos de notificaciones denegados');
      }
    } catch (error) {
      console.error('Error al solicitar permisos:', error);
    }
  }

  async sendNotification() {
    if (!this.permissionGranted) {
      alert('Los permisos de notificaciones no están concedidos. Por favor, habilítalos en la configuración.');
      return;
    }

    try {
      await LocalNotifications.schedule({
        notifications: [
          {
            title: '¡Notificación de Prueba!',
            body: 'Esta es una notificación enviada desde tu app Ionic',
            id: Math.floor(Math.random() * 100000),
            schedule: { at: new Date(Date.now() + 1000) }, // 1 segundo después
            sound: undefined,
            attachments: undefined,
            actionTypeId: '',
            extra: null,
          },
        ],
      });

      console.log('Notificación programada exitosamente');
    } catch (error) {
      console.error('Error al enviar notificación:', error);
      alert('Error al enviar la notificación: ' + error);
    }
  }
}
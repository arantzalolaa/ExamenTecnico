import { Component, OnInit } from '@angular/core';
import { CapacitorWifi } from '@capgo/capacitor-wifi';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonLabel, IonItem, IonInput } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonInput, IonLabel, IonHeader, IonToolbar, IonTitle, IonContent, IonItem],
})
export class HomePage implements OnInit {
  ssid = 'No disponible';
  rssi = 'No disponible';
  networkInfo = 'No disponible';
  bssid = 'No disponible';
  ip = 'No disponible';
  frequency = 'No disponible';
  speed = 'No disponible';
  signal = 'No disponible';

  constructor() {
  }

  async ngOnInit() {
    const { rssi } = await CapacitorWifi.getRssi();
    this.rssi = `${rssi} dBm`;

    const { ssid } = await CapacitorWifi.getSsid();
    this.ssid = ssid;

    const info = await CapacitorWifi.getWifiInfo();
    this.networkInfo = info.ssid;
    this.bssid = info.bssid ?? 'No disponible';
    this.ip = info.ip;
    this.frequency = info.frequency ? `${info.frequency} MHz` : 'No disponible';
    this.speed = info.linkSpeed ? `${info.linkSpeed} Mbps` : 'No disponible';
    this.signal = info.signalStrength !== undefined ? String(info.signalStrength) : 'No disponible';
  }
}

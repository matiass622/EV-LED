import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-led-control',
  imports: [],
  templateUrl: './led-control.html',
  styleUrl: './led-control.css',
})
export class LedControl {

  estadoLed1 = signal(false);

  encender() {
    this.estadoLed1.set(true);
    fetch("http://172.16.100.7/led1/on"); // Arduino WiFi AP
  }

  apagar() {
    this.estadoLed1.set(false);
    fetch("http://172.16.100.7/led1/off");
  }

}

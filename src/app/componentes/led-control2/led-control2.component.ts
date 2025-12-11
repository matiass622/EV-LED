import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-led-control2',
  standalone: true,
  imports: [],
  templateUrl: './led-control2.component.html',
  styleUrl: './led-control2.component.css'
})
export class LedControl2Component {
  
  estadoLed2 = signal(false);

  encender() {
    this.estadoLed2.set(true);
    fetch("http://172.16.100.7/led2/on"); // Arduino WiFi AP
  }

  apagar() {
    this.estadoLed2.set(false);
    fetch("http://172.16.100.7/led2/off");
  }

}

import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-led-control3',
  standalone: true,
  imports: [],
  templateUrl: './led-control3.component.html',
  styleUrl: './led-control3.component.css'
})
export class LedControl3Component {

  estadoLed3 = signal(false);

  encender() {
    this.estadoLed3.set(true);
    fetch("http://172.16.100.7/led3/on");
  }

  apagar() {
    this.estadoLed3.set(false);
    fetch("http://172.16.100.7/led3/off");
  }


}

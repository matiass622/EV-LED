import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-led-control4',
  standalone: true,
  imports: [],
  templateUrl: './led-control4.component.html',
  styleUrl: './led-control4.component.css'
})
export class LedControl4Component {

  estadoLed4 = signal(false);

  encender() { 
    this.estadoLed4.set(true);
     fetch("http://172.16.100.7/led4/on");
  }

  apagar() {
    this.estadoLed4.set(false);
    fetch("http://172.16.100.7/led4/off");
  }

}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora-component',
  imports: [FormsModule],
  templateUrl: './calculadora-component.html',
  styleUrl: './calculadora-component.css',
})
export class CalculadoraComponent {
num1: number | null = null;
num2: number | null = null; 
resultado: string | number = 0;
ultimaOperacion: string | null = null;

//metodo para asignar última operación
ejecutar(tipo: string){
  this.ultimaOperacion = tipo;
  this.calcular();
}

calcular(){
  if (this.num1 === null || this.num2 === null) return; 

    switch (this.ultimaOperacion) {
      case '+': this.resultado = this.num1 + this.num2; break;
      case '-': this.resultado = this.num1 - this.num2; break;
      case '*': this.resultado = this.num1 * this.num2; break;
      case '/': this.resultado = this.num2 !== 0 ? (this.num1 /this.num2).toFixed(2) : 'ERR';
        break;
    }  
}

  limpiar(){
    this.num1 = null;
    this.num2 = null;
    this.resultado = 0;
    this.ultimaOperacion = null;
  }

}

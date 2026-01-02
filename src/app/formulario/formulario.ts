import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  @Output() calculo = new EventEmitter<number | string>();

  num1: number | null = null;
  num2: number | null = null;
  resultadoHijo: string | number = 0;
  ultimaOperacion: string | null = null;



  //metodo para asignar última operación
ejecutar(tipo: string){
  this.ultimaOperacion = tipo;
  this.calcular();
}

calcular(){
  if (this.num1 === null || this.num2 === null) return;
    let resultado: string | number = 0;
    switch (this.ultimaOperacion) {
      case '+': resultado = this.num1 + this.num2; break;
      case '-': resultado = this.num1 - this.num2; break;
      case '*': resultado = this.num1 * this.num2; break;
      case '/': resultado = this.num2 !== 0 ? (this.num1 / this.num2).toFixed(2) : 'ERR';
      break;
    }
    this.resultadoHijo = resultado;
    // IMPORTANTE: Emitimos el resultado al padre
    this.calculo.emit(this.resultadoHijo);
}

  limpiar(){
    this.num1 = null;
    this.num2 = null;
    this.resultadoHijo = 0;
    this.ultimaOperacion = null;
    this.calculo.emit(0); // IMPORTANTE: Avisamos al padre que el resultado ahora es 0
  }

}

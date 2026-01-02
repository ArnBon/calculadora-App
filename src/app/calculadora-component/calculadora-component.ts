import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Resultado } from '../resultado/resultado';
import { Formulario } from '../formulario/formulario';

@Component({
  selector: 'app-calculadora-component',
  imports: [FormsModule, Resultado, Formulario],
  templateUrl: './calculadora-component.html',
  styleUrl: './calculadora-component.css',
})
export class CalculadoraComponent {
// Esta es la variable que debes mostrar en el HTML del padre (en el display gris)
resultadoPadre: string | number = 0;


recibirOperacion(valor: string | number){
  //aqui el padre recibe el valor emitido por el hijo con el this
  this.resultadoPadre = valor;
}



}

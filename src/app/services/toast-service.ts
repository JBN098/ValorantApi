import {inject, Injectable} from '@angular/core';
import {ToastController} from "@ionic/angular";

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly toastCtrl: ToastController = inject(ToastController);

//Ponemos 2 parámetros a recibir como variables porque son los que cambian, los demás son no
  //en este caso el mensaje y el color, como no nos dicen nada de la duración. se queda en default
  async mostrarToast(message:string, colorin:string){
    const toast = await this.toastCtrl.create({
      message,
      // en message no isntanciamos el valor del objeto por el hecho de que la variable
      //parámetro se llama igual que el atributo, pero como ejemplo le hemos cambiado
      //como se llama la variable parámetro del color para así ver la diferencia
      color: colorin,
      duration: 3000,
      position: "middle"


    });
    await toast.present();
  }
}

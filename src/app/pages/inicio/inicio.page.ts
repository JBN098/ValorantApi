import {Component, inject, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar, IonButton,
  IonButtons,
  IonContent, IonFooter,
  IonHeader, IonIcon,
  IonImg, IonInfiniteScroll, IonInfiniteScrollContent, IonItem, IonItemOption, IonItemOptions, IonItemSliding, IonLabel,
  IonList, IonModal, IonText,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {DataService} from "../../services/data-service";
import {AgentValorant} from "../../common/interfaces";
import {addIcons} from "ionicons";
import {home, planet} from "ionicons/icons";
import {ToastService} from "../../services/toast-service";
import {InfiniteScrollCustomEvent} from "@ionic/angular";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonAvatar, IonImg, IonList, IonItem, IonLabel, IonModal, IonFooter, IonButton, IonText, IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class InicioPage implements OnInit {
  @ViewChild(IonList) list !: IonList;
    private readonly dataService: DataService = inject(DataService);
    private readonly toastService: ToastService = inject(ToastService);
    agentList: AgentValorant[] = [];
    //este otro array será para los otros agentes que se carguen después con el infinityScroll
    agentListShow: AgentValorant[] = [];

  constructor() {
    addIcons({
      home, planet
    })
  }

  ngOnInit() {
    this.loadAgents();
  }


  private loadAgents() {
    this.dataService.getValorantData().subscribe({
      next: data => {
        this.agentList = data.data;
        //Aqui ya empieza a trabajar el infinityScroll
        this.agentListShow = this.agentList.splice(0, 20);
      },
      error: err => {
        console.error(err);
      }
    })
  }

  selectItem(color: string, agent : AgentValorant) {
    if(color === 'success'){
      this.toastService.mostrarToast('Developer name: '+ agent.developerName, color)
    }else if(color === 'danger'){
      this.toastService.mostrarToast('Display name: '+ agent.displayName, color)
    }
    //esta es para cerrar los slidings
    this.list.closeSlidingItems()
  }
//Y esta será la función que cargue los 5 elementos más del infinite scroll, como el que contiene esos elementos es el agenList, debemos trabajar el condicional con esa variable
  // el evento a recibir como parámetro recordar que es DE TIPO InfiniteScrollCustomEvent
  loadMore(event: InfiniteScrollCustomEvent) {
    //El settTimeout NO es obligatorio pero lo hacemos para visualizar el icono del evento que hemos seteado
    setTimeout(() => {
      if(this.agentList.length > 5) {
        // aqui hacemos que vaya añadiendo los agentes empezando desde 0 a 5, esto lo hace la función splice
        this.agentListShow.push(...this.agentList.splice(0, 5));
        // y tenemos que decirle que esté completado
        event.target.complete();
      }else {
        //si me queda menos de 5, como me quedan mens de 5 que le agrege todos los que le quedan
        this.agentListShow.push(...this.agentList);
        event.target.complete();
        //una vez ya estén cargados todos los elementos tenemos que hacer que se desactive
        event.target.disabled = true;
      }
    }, 2000)
  }
}

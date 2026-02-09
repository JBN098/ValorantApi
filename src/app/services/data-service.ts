import {inject, Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {ApiResponseValorantData} from "../common/interfaces";

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly urlBase: string = "https://valorant-api.com/v1/agents";

  getValorantData(): Observable<ApiResponseValorantData>{
    return this.http.get<ApiResponseValorantData>(this.urlBase);
  }



}

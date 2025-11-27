import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class GestioRamdonUser {
  private urlBase: string= 'https://randomuser.me/api/?results=12&nat=es,mx'

  constructor(private http: HttpClient){}

    getUsers():Observable<any>{
      return this.http.get<any>(this.urlBase);
    }
    
  getUser(id:number): Observable<any>{
    return this.http.get<any>(`${this.urlBase}/${id}`);
  }
}


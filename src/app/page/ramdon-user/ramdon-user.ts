import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GestioRamdonUser } from '../../services/gestio-ramdon-user/gestio-ramdon-user';

@Component({
  selector: 'app-ramdon-user',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ramdon-user.html',
  styleUrl: './ramdon-user.scss',
})
export class RamdonUser {
  users : any[]=[];

  constructor(private gs: GestioRamdonUser){}

  ngOnInit():void{
    this.gs.getUsers().subscribe({
      next:(resp: any) => {
        console.log('Batos recibidos:',resp);
        this.users= resp.results;
        console.log('Usuarios almacenados:',this.users);
      },
      error:(err: any)=>{
        console.error('Error al obtener los usuarios:',err);
      },
      complete:()=>{
        console.log('Solicitud de usuarios completada');
      }
    });
  }
}

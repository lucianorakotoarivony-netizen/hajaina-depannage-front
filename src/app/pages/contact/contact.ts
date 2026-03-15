import { Component, OnInit, inject } from '@angular/core';
import { Data } from '../../services/data';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit{
  public dataService=inject(Data);
  status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
  ngOnInit(): void {
    this.dataService.loadContact();
  }
  onSubmit(event:Event){
    event.preventDefault();//Empêche le rechargement de la page
    this.status = 'success';
    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    //On transforme  le formData en objet json simple
    const data = Object.fromEntries(formData.entries());
    console.log('Données prêtes à être envoyées à Django :', data);

    //Simulation d'envoie
    setTimeout(()=>{
      this.status='success';
      form.reset();
    }, 1500);
  }
}

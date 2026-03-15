import { Component, inject, OnInit } from '@angular/core';
import { Data } from '../../services/data';
import { AriaryPipe } from '../../pipes/pipes.ariary';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services-list',
  imports: [AriaryPipe, RouterLink],
  templateUrl: './services-list.html',
  styleUrl: './services-list.scss',
})
export class ServicesList implements OnInit{
  public dataService = inject(Data);
  ngOnInit(): void {
    this.dataService.loadServiceListData();
  }
}

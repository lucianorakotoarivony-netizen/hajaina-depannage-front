import { Component, OnInit, inject } from '@angular/core';
import { AriaryPipe } from '../../pipes/pipes.ariary';
import { Data } from '../../services/data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-softwares-list',
  imports: [AriaryPipe, RouterLink],
  templateUrl: './softwares-list.html',
  styleUrl: './softwares-list.scss',
})
export class SoftwaresList implements OnInit{
  public dataService = inject(Data);
  ngOnInit(): void {
    this.dataService.loadSoftwareListData();
  }
}

import { Component, OnInit, inject } from '@angular/core';
import { AriaryPipe } from '../../pipes/pipes.ariary';
import { Data } from '../../services/data';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-hardware-list',
  imports: [AriaryPipe, RouterLink],
  templateUrl: './hardware-list.html',
  styleUrl: './hardware-list.scss',
})
export class HardwareList implements OnInit {
  public dataService = inject(Data);
  ngOnInit(): void {
    this.dataService.loadHardwareListData();
  }
}

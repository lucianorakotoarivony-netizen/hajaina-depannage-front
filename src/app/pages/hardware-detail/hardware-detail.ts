import { Component } from '@angular/core';
import { AriaryPipe } from '../../pipes/pipes.ariary';
import { Hardware } from '../../models/site.models';
import { RouterLink } from '@angular/router';
import { BaseDetail } from '../../base-detail';
@Component({
  selector: 'app-hardware-detail',
  imports: [AriaryPipe, RouterLink],
  templateUrl: './hardware-detail.html',
  styleUrl: './hardware-detail.scss',
})

export class HardwareDetail extends BaseDetail<Hardware>{
  listData = this.dataService.hardwareListData;
  detailData = this.dataService.hardwareDetailData;
  backRoute = "/hardwares";
  loadList(){
    this.dataService.loadHardwareListData();
  }
  loadDetail(id: string){
    this.dataService.loadHardwareDetailData(id);
  }
}

import { Component } from '@angular/core';
import { AriaryPipe } from '../../pipes/pipes.ariary';
import { RouterLink } from '@angular/router';
import { BaseDetail } from '../../base-detail';
import { Software } from '../../models/site.models';

@Component({
  selector: 'app-software-detail',
  imports: [AriaryPipe, RouterLink],
  templateUrl: './software-detail.html',
  styleUrl: './software-detail.scss',
})
export class SoftwareDetail extends BaseDetail<Software>{
  listData = this.dataService.softwareListData;
  detailData = this.dataService.softwareDetailData;
  backRoute = "/softwares";
  
  loadList(){
    this.dataService.loadSoftwareListData();
  }
  loadDetail(id: string){
    this.dataService.loadSoftwareDetailData(id);
  }
  
}

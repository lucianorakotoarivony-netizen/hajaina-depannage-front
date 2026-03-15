import { Component} from '@angular/core';
import { AriaryPipe } from '../../pipes/pipes.ariary';
import { RouterLink } from '@angular/router';
import { BaseDetail } from '../../base-detail';
import { Service } from '../../models/site.models';
@Component({
  selector: 'app-service-detail',
  imports: [AriaryPipe, RouterLink],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.scss',
})
export class ServiceDetail extends BaseDetail<Service>{
  listData = this.dataService.serviceListData;
  detailData = this.dataService.serviceDetailData;
  backRoute = '/services';
  loadList(){
    this.dataService.loadServiceListData();
  }
  loadDetail(id: string){
    this.dataService.loadServiceDetailData(id);
  }
}

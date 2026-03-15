import { Injectable, WritableSignal, computed, inject, signal } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { Home, Service, Contact, Software, Hardware, About } from '../models/site.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Data {
  private http = inject(HttpClient);
  private readonly API_URL = environment.apiUrl ;
  private baseUrl = environment.baseUrl;
  homeData = signal<Home | null>(null);
  serviceListData = signal<Service[]>([]);
  contactData = signal<Contact | null>(null);
  serviceDetailData = signal<Service | null>(null);
  softwareListData = signal<Software[]>([]);
  softwareDetailData = signal<Software | null>(null);
  hardwareListData = signal<Hardware[]>([]);
  hardwareDetailData = signal<Hardware | null>(null);
  aboutData = signal<About | null>(null);
  errorStatus = signal<boolean>(false);

  private fixtureImageUrl<T>(data:T):T{
    if (!data) return data;

    if (Array.isArray(data)){
      return data.map(item => this.fixtureImageUrl(item)) as any;
    }

    const obj= data as any;
    if (obj.image && typeof obj.image === 'string' && !obj.image.startsWith('http')) {
    obj.image = this.baseUrl + obj.image;
  }
  return data;
  }

  private fetchAndSetData<T>(url: string, target: WritableSignal<T | null>, initialValue: T | null){
    this.errorStatus.set(false);
    target.set(initialValue);
    this.http.get<T>(`${this.API_URL}/${url}/`).subscribe({
      next:(data) => {
        this.errorStatus.set(false);
        const cleanData= this.fixtureImageUrl(data);
        target.set(cleanData);
      },
      error:(err) => {
        this.errorStatus.set(true);
      }
    })
  }

  loadHome() {
    this.fetchAndSetData<Home>("home", this.homeData, null);
  }
  loadServiceListData(){
    this.fetchAndSetData<Service[]>("services", this.serviceListData, []);
  }
  loadServiceDetailData(id: string){
    this.fetchAndSetData<Service>(`services/${id}`, this.serviceDetailData, null);
  }
  loadSoftwareListData(){
    this.fetchAndSetData<Software[]>("softwares", this.softwareListData, []);
  }
  loadSoftwareDetailData(id:string){
    this.fetchAndSetData<Software>(`softwares/${id}`, this.softwareDetailData, null);
  }
  loadHardwareListData(){
    this.fetchAndSetData<Hardware[]>('hardwares', this.hardwareListData, []);
  }
  loadHardwareDetailData(id:string){
    this.fetchAndSetData<Hardware>(`hardwares/${id}`, this.hardwareDetailData, null)
  }
  loadAbout(){
    this.fetchAndSetData<About>("about", this.aboutData, null);
  }
  loadContact(){
    this.fetchAndSetData<Contact>("contact", this.contactData, null);
  }
}

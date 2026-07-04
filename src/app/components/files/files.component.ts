import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-files',
  templateUrl: './files.component.html',
  styleUrls: ['./files.component.css']
})
export class FilesComponent implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  constructor() { 
    console.log('FilesComponent constructor');
  }
  
  name = '';
  TotalPcs = '7';
  TotalWeight = '9';
  TotalCn = '45';
  ManifestDate = '';
  ToGateway = '';
  tags = '';
  colader = '';
  ServiceType = '';
  CityName = '';
  ManifestNo = '';
  CDNo = '';
  DtyPartner = '';
  submitted = false;
  PinCode = '';
  PCS = '';
  Weight = '';
  AWDNo = '';
  destination = '';
  onSubmit() { this.submitted = true; }

}

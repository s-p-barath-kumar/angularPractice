import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  AWBNo: string = '';
  CustomerName: string = '';
  Origin: string = '';
  ServiceType: string = '';
  Pincode: string = '';
  submitted = false;
  destination: string = '';
  State: string = '';
  CityName: string = '';
  CNName: string = '';
  CNPincode: string = '';
  CNState: string = '';
  CNCity: string = '';
  CNAddress: string = '';
  CNMobile: string = '';
  CEName: string = '';
  CESTate: string = '';
  CECity: string = '';
  CEState: string = '';
  CEMobile: string = '';
  CEAddress: string = '';
  TotPcs: string = '';
  ActualWgt: string = '';
  TotalCn: string = '';
  VolumetricWgt: string = '';
  ProductCatagory: string = '';
  InvoiceNumber: string = '';
  InvoiceValue: string = '';
  Remarks: string = '';
  BookingDate: string = '';
  EwayBillNo: string = '';
  PaymentMode: string = '';
  ChargeableWeight: string = '';
  RatePerKg: string = '';
  FreightAmt: string = '';
  FSCAmt: string = '';
  OtherCharge: string = '';
  TotalAmt: string = '';
  IGST: string = '';
  CGST: string = '';
  SGST: string = '';
  NetTotalAmt: string = '';
  CompanyName: string = '';
  InvoiceCurrency: string = '';
  DoorDelivery: string = '';
  BillingBranch: string = '';
  FreightChargeBy: string = '';
  DocType: string = '';
  BookedBy: string = '';

  onSubmit() { this.submitted = true; }


  constructor() { }

  ngOnInit(): void {
  }

}

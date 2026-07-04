import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

   apiUrl = 'http://13.202.251.155:81/rpg/origin_php/api_php_booking/index.php/get_Custom_Itemname';

   invoiceApi = 'http://13.202.251.155:81/rpg/origin_php/api_php_booking/index.php/get_invoice_list'

  constructor(private http: HttpClient) { }

    getUsers(): Observable<any> {
    return this.http.get(this.apiUrl);
  }


   getInvoiceList(data: any): Observable<any> {

    let params = new HttpParams()
      .set('point_id', data.point_id ?? 'null')
      .set('location_id', data.location_id ?? 'null')
      .set('invoiceNo', data.invoiceNo ?? 'null')
      .set('fromDate', data.fromDate ?? 'null')
      .set('toDate', data.toDate ?? 'null')
      .set('client', data.client ?? 'null')
      .set('item', data.item ?? 'null')
      .set('gst', data.gst ?? 'null');

    return this.http.get(this.invoiceApi, { params });
  }

}

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  apiUrl = 'http://13.202.251.155:81/rpg/origin_php/api_php_booking/index.php/get_Custom_Itemname';

  invoiceApi = 'http://13.202.251.155:81/rpg/origin_php/api_php_booking/index.php/get_invoice_list'

  loosePallet = 'http://13.202.251.155:81/jmr_wms_stock/origin_blending_php/api_php_booking/index.php/v1_SP_ds_loose_pallet_update_for_dispatch_get'

  updatePallet = 'http://13.202.251.155:81/jmr_wms_stock/origin_blending_php/api_php_booking/index.php/v1_SP_ds_loose_pallet_update_for_dispatch'

  binLocation = 'http://13.202.251.155:81/jmr_wms_stock/imp_master_blending_php/index.php/get_ex_wh_lo_by_availability?_s=y'
  constructor(private http: HttpClient) { }

  getUsers(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getLoosePallet(data: any): Observable<any> {
    let params = new HttpParams().set('pallet_no', data.pallet_no ?? 'null')
    return this.http.get(this.loosePallet, { params });
  }

  updatePalletApi(data: any) {
    return this.http.put(this.updatePallet, data)
  }

  getBinLocation(): Observable<any> {
    return this.http.get(this.binLocation);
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

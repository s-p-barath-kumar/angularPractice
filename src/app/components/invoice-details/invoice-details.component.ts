import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { StudentsService } from 'src/app/services/students.service';

declare var bootstrap: any;
@Component({
  selector: 'app-invoice-details',
  templateUrl: './invoice-details.component.html',
  styleUrls: ['./invoice-details.component.css']
})
export class InvoiceDetailsComponent implements OnInit {

  constructor(private userService: StudentsService) { }

  ngOnInit(): void {
    this.getInvoiceList();
  }
  dataSource: String[] = [];

  filters = {
    point_id: 12,
    location_id: 41,
    invoiceNo: '',
    fromDate: '',
    toDate: '',
    client: '',
    item: '',
    gst: ''
  };

  applyFilters() {
    this.getInvoiceList();
  }

  clearFilters() {

    this.filters = {
      point_id: 12,
      location_id: 41,
      invoiceNo: '',
      fromDate: '',
      toDate: '',
      client: '',
      item: '',
      gst: ''
    };

    this.getInvoiceList();
  }


  getInvoiceList() {
    this.userService.getInvoiceList(this.filters).subscribe({
      next: (res: any) => {
        console.log("code and status", res.code, res.status);
        if (res.code == "200" || res.status == "success") {
          console.log("invoice listt ----------", res.data);
          this.dataSource = res.data;
        } else {
          this.dataSource = [];
          console.error(res.error || 'No data found');
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }


  openFilterModal() {
    const modalElement = document.getElementById('filterModal');

    if (!modalElement) return;

    if (modalElement.parentElement !== document.body) {
      document.body.appendChild(modalElement);
    }

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    modal.show();
  }

}
import { Component, OnInit, ViewChild } from '@angular/core';
import { StudentsService } from '../../services/students.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {


  @ViewChild(MatPaginator)
  paginator!: MatPaginator;


  displayedColumns: string[] = [
    'item_id',
    'item_description',
    'banded_item',
    'item_value',
    'clearance_value',
    'total_value',
    'item_flavour',
    'item_brand',
    'item_name',
    'item_code',
    'bag_specification',
    'pack_size',
    'total_CFC',
    'business_type',
    'if_any_offer',
    'UOM',
    'loading_type',
    'active_status',
    'hsn_code',
    'gst_percent'

  ];

  dataSource = new MatTableDataSource([]);


  constructor(private userService: StudentsService) { }

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers() {

    this.userService.getUsers().subscribe(

      (response: any) => {
        console.log("Response ----", response.data);
        this.dataSource.data = response.data;
        this.dataSource.paginator = this.paginator;
      },

      (error) => {
        console.log(error);
      }

    );

  }
}

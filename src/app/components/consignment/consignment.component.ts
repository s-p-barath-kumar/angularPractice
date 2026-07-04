import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { StudentsService } from 'src/app/services/students.service';

@Component({
  selector: 'app-consignment',
  templateUrl: './consignment.component.html',
  styleUrls: ['./consignment.component.css']
})
export class ConsignmentComponent implements OnInit {


    @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  displayedColumns: string[] = [
    'item_id',
    'item_description',
    'item_code',
    'item_flavour',
    'action'
  ];

  dataSource = new MatTableDataSource([]);

  
    constructor(private userService: StudentsService) { }
  
    ngOnInit(): void {
      this.getAllUsers();
    }
  
    getAllUsers() {
  
      this.userService.getUsers().subscribe(
  
        (response: any) => {
          console.log(response);
          this.dataSource.data = response.data;
          this.dataSource.paginator = this.paginator;
        },
  
        (error) => {
          console.log(error);
        }
  
      );
  
    }
}


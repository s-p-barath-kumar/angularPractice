import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FilesComponent } from './components/files/files.component';
import { HomeComponent } from './components/home/home.component';
import { ConsignmentComponent } from './components/consignment/consignment.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { InvoiceDetailsComponent } from './components/invoice-details/invoice-details.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'files',
    component: InvoiceDetailsComponent
  }, 
  {
    path:'consignment',
    component: ConsignmentComponent
  },
  {
    path:'studentList',
    component: StudentListComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

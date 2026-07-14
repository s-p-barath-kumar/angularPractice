import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FilesComponent } from './components/files/files.component';
import { ConsignmentComponent } from './components/consignment/consignment.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { InvoiceDetailsComponent } from './components/invoice-details/invoice-details.component';
import { AdminComponent } from './components/admin/admin.component';
import { LoginComponent } from './components/login/login.component';
import { LoosePalletComponent } from './components/loose-pallet/loose-pallet.component';
import { StudentProfileComponent } from './components/student-profile/student-profile.component';
import { StudentComponent } from './components/student/student.component';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      {
        path: 'invoice',
        component: InvoiceDetailsComponent
      },
      {
        path: 'consignment',
        component: ConsignmentComponent
      },
      {
        path: 'studentList',
        component: StudentListComponent
      },
      {
        path: 'files',
        component: FilesComponent
      }

    ]
  },
  {
    path:'student',
    component: StudentComponent,
    children: [
      {
        path:'profile',
        component: StudentProfileComponent

      },
      {
        path:'loose-pallet',
        component: LoosePalletComponent 
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

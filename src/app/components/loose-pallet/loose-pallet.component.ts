import { Component, OnInit } from '@angular/core';
import { StudentsService } from 'src/app/services/students.service';

@Component({
  selector: 'app-loose-pallet',
  templateUrl: './loose-pallet.component.html',
  styleUrls: ['./loose-pallet.component.css']
})
export class LoosePalletComponent implements OnInit {

  dataSource: any[] = [];
  bin_location: String = "";
  current_cfc: String = "";
  bin_location_list: any[] = [];
  selected_location: String = ""

  constructor(private userService: StudentsService) { }

  ngOnInit(): void {
    this.getLoosePallet();
    this.getBinLocation();
  }

  palletUpdate = {
    pallet_no: '',
    current_cfc: '',
    bin_id: '',
    item_id: '',
  }

  setLoc(data: string) {
    if (!this.bin_location_list.includes(data)) {
      this.bin_location_list.unshift(data);
    }

    this.bin_location = data;
  }

  filters = {
    pallet_no: "",
  };

  applyFilters() {

    const validRows = this.dataSource.filter((x: any) =>
      x.current_cfc !== null &&
      x.current_cfc !== undefined &&
      x.current_cfc !== ''
    );

    this.palletUpdate = {
      pallet_no: this.filters.pallet_no,
      current_cfc: validRows.map((x: any) => x.current_cfc).join(','),
      item_id: validRows.map((x: any) => x.item_id).join(','),
      bin_id: this.dataSource[0]?.delivery_agent_id || ''
    };

    console.log("pallet data to pass in apis", this.palletUpdate);

    this.userService.updatePalletApi(this.palletUpdate).subscribe({
      next: (res: any) => {
        console.log("updated pallet", res.code, res.status);
        if (res.code == "200" || res.status == "success") {

          console.log("updated pallet invoice listt ----------", res.data);
        } else {
          console.error(res.error || 'No data found');
        }
      },
      error: (err) => {
        console.log(err);
      }
    });

  }

  clearFilters() {

    this.filters = {
      pallet_no: "",
    };

    this.bin_location = "";

    this.getLoosePallet();
  }

  getBinLocation() {
    this.userService.getBinLocation().subscribe({
      next: (res: any) => {
        if (res.code == "200" || res.status == "success") {
          this.bin_location_list = res.data.map((x: any) => x.exchange_point_wh_location_code);

          console.log("Location list ----------", this.bin_location_list);
        } else {
          console.error(res.error || 'No data found');
        }
      },
      error: (err) => {
        console.log(err);
      }
    })
  }


  getLoosePallet() {
    this.userService.getLoosePallet(this.filters).subscribe({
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

}

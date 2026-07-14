import { Component, OnInit } from '@angular/core';
import {
  ApexNonAxisChartSeries,
  ApexChart,
  ApexResponsive,
  ApexLegend,
  ApexPlotOptions,
  ApexDataLabels,
  ApexAxisChartSeries,
  ApexStroke,
  ApexFill,
  ApexGrid,
  ApexXAxis,
  ApexYAxis,
  ApexTooltip
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  colors: string[];
  legend: ApexLegend;
  plotOptions: ApexPlotOptions;
  dataLabels: ApexDataLabels;
  responsive: ApexResponsive[];
};

export type AreaChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  stroke: ApexStroke;
  fill: ApexFill;
  colors: string[];
  dataLabels: ApexDataLabels;
  grid: ApexGrid;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  tooltip: ApexTooltip;
};

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.css']
})
export class StudentProfileComponent implements OnInit {


  name: String = 'Julee Cruise';
  role: String = "Product Designer";
  portfolioWeb: String = "NewGenerArt.com";
  skills: any = ["UI/UX", "Art", "Design", "Illustration", "Mobile"];

  total_post: String = "194";
  total_project: String = "554";
  total_followers: String = "12.8k";
  total_following: String = "1.1k";
  task_list: any = [
    {
      id: 1,
      time: "16:04",
      disc: "Call conference with a new Client",
      isCompleted: true
    },
    {
      id: 2,
      time: "12:30",
      disc: "Presentation Demo Ecological Project",
      isCompleted: true
    },
    {
      id: 3,
      time: "14:04",
      disc: "Call with PR Manager",
      isCompleted: false
    },
    {
      id: 4,
      time: "14:30",
      disc: "Interview with a new UI/UX",
      isCompleted: false
    },
    {
      id: 5,
      time: "15:15",
      disc: "Call conference with a new Client",
      isCompleted: true
    },

  ]
  selected: Date = new Date();
  article_title: String = "Nastassia Orchinnikova";
  article_discription: String ="React Native allow us to create a boilerplate that have been crafted for both platforms. the ability to create an app both for Android and IOS..."
  constructor() {

  this.areaChart = {

    series: [
      {
        name: "Views",
        data: [10, 32, 15, 36, 18, 34, 28]
      }
    ],

    chart: {
      type: "area",
      height: 90,
      sparkline: {
        enabled: true
      },
      toolbar: {
        show: false
      }
    },

    colors: ["#ff6b9c"],

    stroke: {
      curve: "smooth",
      width: 3
    },

    fill: {
      type: "solid",
      opacity: 0.25
    },

    dataLabels: {
      enabled: false
    },

    grid: {
      show: false
    },

    xaxis: {
      labels: {
        show: false
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },

    yaxis: {
      show: false
    },

    tooltip: {
      enabled: false
    }

  };

}

  ngOnInit(): void {
  }

  public areaChart: Partial<AreaChartOptions>;

  public chartOptions: Partial<ChartOptions> = {
    series: [35, 40, 10, 35],
    chart: {
      type: "donut",
      height: 260
    },
    labels: ["New", "Progress", "Completed", "Canceled"],
    colors: ["#4F6EF7", "#F4B544", "#2FD7A4", "#FF4D94"],
    legend: {
      position: "bottom",
      fontSize: "13px",
    },
    dataLabels: {
      enabled: false
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            total: {
              show: true,
              label: "",
              formatter: () => "121"
            }
          }
        }
      }
    }
  };

}

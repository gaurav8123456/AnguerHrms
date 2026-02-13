
import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit  {
  ngAfterViewInit(): void {
    this.loadCharts();
  }
    loadCharts() {

    // 1️⃣ Line Chart
    new Chart('lineChart', {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Sales',
          data: [120, 150, 180, 170, 200, 220],
          borderColor: 'rgba(75, 192, 192, 1)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          tension: 0.4
        }]
      },
      options: { responsive: true }
    });

    // 2️⃣ Bar Chart
    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Users',
          data: [50, 75, 150, 100, 200, 250],
          backgroundColor: 'rgba(153, 102, 255, 0.6)'
        }]
      },
      options: { responsive: true }
    });

    // 3️⃣ Pie Chart
    new Chart('pieChart', {
      type: 'pie',
      data: {
        labels: ['North', 'South', 'East', 'West'],
        datasets: [{
          data: [3000, 5000, 2000, 4000],
          backgroundColor: [
            'rgba(255,99,132,0.6)',
            'rgba(54,162,235,0.6)',
            'rgba(255,206,86,0.6)',
            'rgba(75,192,192,0.6)'
          ]
        }]
      },
      options: { responsive: true }
    });

    // 4️⃣ Doughnut Chart
    new Chart('doughnutChart', {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'Processing', 'Completed', 'Cancelled'],
        datasets: [{
          data: [10, 20, 50, 5],
          backgroundColor: [
            '#facc15',
            '#60a5fa',
            '#34d399',
            '#f87171'
          ]
        }]
      },
      options: { responsive: true }
    });

    // 5️⃣ Radar Chart
    new Chart('radarChart', {
      type: 'radar',
      data: {
        labels: ['Quality', 'Support', 'Delivery', 'Price', 'Features'],
        datasets: [{
          label: 'Customer Satisfaction',
          data: [85, 90, 80, 75, 95],
          backgroundColor: 'rgba(255,159,64,0.2)',
          borderColor: 'rgba(255,159,64,1)',
          pointBackgroundColor: 'rgba(255,159,64,1)'
        }]
      },
      options: { responsive: true }
    });
  }
}



import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuDataService } from '../models/menu-data.data';
import { MenuItem } from '../models/menu.model';  


@Component({
  selector: 'app-layout',
   standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit {
  menus: MenuItem[] = [];
  sidebarCollapsed = false;
  showMobileSidebar = false;
  showUserMenu = false;
  
  constructor(private menuData: MenuDataService) {}

  ngOnInit(): void {
    this.menus = this.menuData.getMenu();
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleSubmenu(item: MenuItem) {
    item.open = !item.open;
  }

  toggleUserDropdown() {
    this.showUserMenu = !this.showUserMenu;
  }

  closeUserMenu() {
    this.showUserMenu = false;
  }
}
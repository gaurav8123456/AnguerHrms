export interface MenuItem {
  title: string;
  icon: string;
  route?: string;
  children?: MenuItem[];
  open?: boolean; // optional, for submenu toggle
}


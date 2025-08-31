import { Routes } from "@angular/router";
import { DashboardComponent } from "./features/dashboard/dashboard.component.js";
import { InventoryComponent } from "./features/inventory/inventory.component.js";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full",
  },
  {
    path: "dashboard",
    component: DashboardComponent,
  },
  {
    path: "inventory",
    component: InventoryComponent,
  },
];

import { Component } from "@angular/core";
import { SalesOverviewComponent } from "./sales-overview/sales-overview.component";
import { InventorySummaryComponent } from "./inventory-summary/inventory-summary.component";
import { PurchaseComponent } from "./purchase/purchase.component";
import { ProductComponent } from "./product/product.component";
import { SalesAndPurchaseComponent } from "./sales-and-purchase/sales-and-purchase.component";
import { OrderComponent } from "./order/order.component";
import { TopSellingComponent } from "./top-selling/top-selling.component";
import { LowQuantityComponent } from "./low-quantity/low-quantity.component";

@Component({
  selector: "app-dashboard",
  imports: [
    SalesOverviewComponent,
    InventorySummaryComponent,
    PurchaseComponent,
    ProductComponent,
    SalesAndPurchaseComponent,
    OrderComponent,
    TopSellingComponent,
    LowQuantityComponent,
  ],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.scss",
})
export class DashboardComponent {}

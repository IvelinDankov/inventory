import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { HeaderComponent } from "./shared/component/header/header.component";
import { SidebarComponent } from "./shared/component/sidebar/sidebar.component";
import { SalesOverviewComponent } from "./features/dashboard/sales-overview/sales-overview.component";
import { PurchaseComponent } from "./features/dashboard/purchase/purchase.component";
import { ProductComponent } from "./features/dashboard/product/product.component";
import { SalesAndPurchaseComponent } from "./features/dashboard/sales-and-purchase/sales-and-purchase.component";
import { InventorySummaryComponent } from "./features/dashboard/inventory-summary/inventory-summary.component";
import { OrderComponent } from "./features/dashboard/order/order.component";
import { TopSellingComponent } from "./features/dashboard/top-selling/top-selling.component";
import { LowQuantityComponent } from "./features/dashboard/low-quantity/low-quantity.component";

@Component({
  selector: "app-root",
  imports: [
    RouterOutlet,
    HeaderComponent,
    SidebarComponent,
    SalesOverviewComponent,
    PurchaseComponent,
    ProductComponent,
    SalesAndPurchaseComponent,
    InventorySummaryComponent,
    OrderComponent,
    TopSellingComponent,
    LowQuantityComponent,
  ],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  title = "inventory";
}

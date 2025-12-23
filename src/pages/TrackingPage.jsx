import { NavLink } from "react-router";
import { Header } from "../Components/Header";
import "./TrackingPage.css";

export function TrackingPage() {
  return (
    <>
      <title>tracking</title>

      <Header />
      <link rel="icon" href="tracking-favicon.png" />

      <div className="tracking-page">
        <div className="order-tracking">
          <NavLink
            className="back-to-orders-link link-primary"
            to="/orderspage"
          >
            View all orders
          </NavLink>

          <div className="delivery-date">Arriving on Monday, June 13</div>

          <div className="product-info">
            Black and Gray Athletic Cotton Socks - 6 Pairs
          </div>

          <div className="product-info">Quantity: 1</div>

          <img
            className="product-image"
            src="images/products/athletic-cotton-socks-6-pairs.jpg"
          />

          <div className="progress-labels-container">
            <div className="progress-label">Preparing</div>
            <div className="progress-label current-status">Shipped</div>
            <div className="progress-label">Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar"></div>
          </div>
        </div>
      </div>
    </>
  );
}

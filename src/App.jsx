// To render all lazy loaded components (day 27 projects)

import React, { Suspense, lazy } from "react";
// Project 1:
/* Dashboard */
const Header = lazy(() => import("./components/Header.jsx"));
const Sidebar = lazy(() => import("./components/Sidebar.jsx"));
const Content = lazy(() => import("./components/Content.jsx"));

// Project 2:
/* Gallery */
const Gallery = lazy(() => import("./components/Gallery.jsx"));

// Project 3:
/* Weather */
const CurrentWeather = lazy(() => import("./components/CurrentWeather.jsx"));
const Forecast = lazy(() => import("./components/Forecast.jsx"));

// Project 4:
/* E-Commerce */
const ProductDetails = lazy(() => import("./components/ProductDetails.jsx"));
const Reviews = lazy(() => import("./components/Reviews.jsx"));
const Suggestions = lazy(() => import("./components/Suggestions.jsx"));

export default function App() {
  return (
    <div style={{ padding: 20 }}>

      {/* DASHBOARD */}
      <Suspense fallback={<h3>Loading Dashboard...</h3>}>
        <Header />
        <div style={{ display: "flex" }}>
          <Sidebar />
          <Content />
        </div>
      </Suspense>

      <hr />

      {/* IMAGE GALLERY */}
      <Suspense fallback={<h3>Loading Gallery...</h3>}>
        <Gallery />
      </Suspense>

      <hr />

      {/* WEATHER */}
      <Suspense fallback={<h3>Loading Weather...</h3>}>
        <CurrentWeather />
        <Forecast />
      </Suspense>

      <hr />

      {/* E-COMMERCE */}
      <Suspense fallback={<h3>Loading Product Page...</h3>}>
        <ProductDetails />
        <Reviews />
        <Suggestions />
      </Suspense>

    </div>
  );
}
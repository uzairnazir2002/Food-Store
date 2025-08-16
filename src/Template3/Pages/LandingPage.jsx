import React, { useState } from 'react';
import IconsRow from '../Layout/LandingPage/IconsRow';
import BannersSection from '../Layout/LandingPage/BannersSection';
import TextSlider from "../Layout/LandingPage/TextSlider";
import RecentlyViewed from '../Layout/LandingPage/RecentlyViewed';
import PopularCategories from '../Layout/LandingPage/Categories/Popularcategory';
import WeeklyDiscounts from '../Layout/LandingPage/Categories/WeeklyDiscounts';
import VegetableFruitsDeals from '../Layout/LandingPage/Categories/VegetableFruitsDeals';
import Seafood from '../Layout/LandingPage/Categories/SeafoodDeals';
import Bakery from '../Layout/LandingPage/Categories/Bakery';
import TextSection from '../Layout/LandingPage/TextSection';
import Footer from '../Layout/LandingPage/Footer';
import DiscountsCards from '../Layout/LandingPage/DiscountsCards';
import CartSidebar from "../Layout/LandingPage/AddToCart/CartSidebar";
import FeaturedProducts from '../Layout/LandingPage/FeaturedProducts';
import Testimonials from '../Layout/LandingPage/Testimonials';


const Food = () => {
 
  return (
    <div className="w-full">
      <IconsRow />
      <BannersSection />
      <FeaturedProducts />
      <TextSlider />
      <RecentlyViewed />
      <PopularCategories />
      <WeeklyDiscounts />
      <VegetableFruitsDeals />
      <Seafood />
      <DiscountsCards />
      <Bakery />
      <TextSection />
      <Testimonials />
      {/* Newsletter Signup Section removed, now only in Footer */}
      <Footer />
      <CartSidebar />
    </div>
  );
};

export default Food;

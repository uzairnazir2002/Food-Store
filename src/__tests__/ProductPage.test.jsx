import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductPage from '../Template3/Pages/ProductPage';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { dataForSearching } from '../Template3/Layout/LandingPage/dataForSearching.js';

// Minimal smoke test for product detail interactions
describe('ProductPage detail view', () => {
  test('renders product title and allows thumbnail click and quantity change', async () => {
    // pick a product id from dataForSearching
    const prod = dataForSearching.products && dataForSearching.products[0];
    if (!prod) return;

    render(
      <MemoryRouter initialEntries={[`/product/${prod.id}`]}>
        <Routes>
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>
      </MemoryRouter>
    );

    // Title
    expect(await screen.findByText(prod.title)).toBeInTheDocument();

    // If thumbnails exist, click the second thumbnail
    const thumbs = screen.queryAllByRole('button', { name: /View image/i });
    if (thumbs.length > 1) {
      fireEvent.click(thumbs[1]);
      // after clicking, main image should still be present
      const mainImg = screen.getByAltText(prod.title);
      expect(mainImg).toBeInTheDocument();
    }

    // Quantity controls
    const inc = screen.getByLabelText(/Increase quantity/i);
    const dec = screen.getByLabelText(/Decrease quantity/i);
    const qty = screen.getByText('1');
    expect(qty).toBeInTheDocument();
    fireEvent.click(inc);
    expect(screen.getByText('2')).toBeInTheDocument();
    fireEvent.click(dec);
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});

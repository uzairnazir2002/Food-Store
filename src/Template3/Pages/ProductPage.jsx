import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { dataForSearching } from "../Layout/LandingPage/dataForSearching.js";
import { Search, X, Star, Filter } from "lucide-react";
import Fuse from "fuse.js";
import Footer from "../Layout/LandingPage/Footer";
import { useCart } from "../Layout/LandingPage/AddToCart/CartContext";
import { Heart as HeartIcon } from "lucide-react";
import { useWishlist } from "../Layout/LandingPage/AddToCart/WishlistContext";
import { formatPrice as fmtPrice, parsePrice as pPrice } from "../../utils/price";

const ProductPage = () => {
  const { addToCart, setIsCartOpen } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const [addedId, setAddedId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search).get("search")?.toLowerCase() || "";
  const categoryQuery = new URLSearchParams(location.search).get("category") || "";
  const { id: productId } = useParams();

  const allProducts = dataForSearching.products;
  const [searchQuery, setSearchQuery] = useState(query);
  const [sortOption, setSortOption] = useState("relevance");
  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({
    brand: [],
    stock: [],
    country: [],
    weight: [],
    category: categoryQuery ? [categoryQuery] : [],
  });
  const [showFilters, setShowFilters] = useState(false);

  const resultsRef = useRef(null);

  useEffect(() => {
    if (resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [query, filters, sortOption, currentPage]);

  const handleAdd = (item) => {
    addToCart(item);
    setIsCartOpen(true);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleCheckboxChange = (category, value) => {
    setFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((v) => v !== value)
        : [...prev[category], value],
    }));
  };

  // use shared price helpers
  const parsePrice = pPrice;
  const parsePriceSafe = pPrice;
  const formatPrice = fmtPrice;

  const applyAllFilters = (products) => {
    return products.filter((product) => {
      const brandMatch =
        filters.brand.length === 0 || filters.brand.includes(product.brand);
      const stockMatch =
        filters.stock.length === 0 || filters.stock.includes(product.stockStatus);
      const countryMatch =
        filters.country.length === 0 || filters.country.includes(product.country);
      const weightMatch =
        filters.weight.length === 0 || filters.weight.includes(product.weight);
      const categoryMatch =
        filters.category.length === 0 || filters.category.includes(product.category);
      return brandMatch && stockMatch && countryMatch && weightMatch && categoryMatch;
    });
  };

  const fuse = new Fuse(applyAllFilters(allProducts), {
    keys: ["title", "category"],
    threshold: 0.4,
  });

  const filteredProducts = query
    ? fuse.search(query).map((r) => r.item)
    : applyAllFilters(allProducts);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {
      case "priceLowHigh":
        return parsePrice(a.newPrice) - parsePrice(b.newPrice);
      case "priceHighLow":
        return parsePrice(b.newPrice) - parsePrice(a.newPrice);
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Add a function to clear all filters
  const clearAllFilters = () => {
    setFilters({ brand: [], stock: [], country: [], weight: [], category: [] });
  };

  // Determine product (keep hooks stable) and add to recently viewed
  const product = productId ? allProducts.find((p) => String(p.id) === String(productId)) : null;

  useEffect(() => {
    if (!product) return;
    try {
      const stored = localStorage.getItem("recentlyViewed");
      let arr = [];
      if (stored) {
        arr = JSON.parse(stored);
      }
      // Remove if already exists
      arr = arr.filter((p) => String(p.id) !== String(product.id));
      // Add to front
      arr.unshift({
        id: product.id,
        title: product.title,
        image: product.image,
        oldPrice: product.oldPrice,
        newPrice: product.newPrice,
        unit: product.unit || "",
        discount: product.discount || "",
      });
      // Keep only 8
      arr = arr.slice(0, 8);
      localStorage.setItem("recentlyViewed", JSON.stringify(arr));
    } catch (e) {}
  }, [product]);

  // Detail view helpers: gallery index and quantity
  const [detailImageIndex, setDetailImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // reset gallery and quantity when product changes
    setDetailImageIndex(0);
    setQuantity(1);
  }, [product]);

  // If productId param exists, show product detail view
  if (productId) {
    if (!product) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <h2 className="text-3xl font-bold text-red-600 mb-4">Product Not Found</h2>
          <p className="text-gray-500">Sorry, we couldn't find the product you're looking for.</p>
        </div>
      );
    }
  const images = product.images && product.images.length > 0 ? product.images : [product.image];

    return (
      <div className="px-4 py-10 bg-gradient-to-b from-white via-green-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border border-green-50 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-10 items-start">
              {/* Left: Image gallery */}
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-center">
                  <button
                    onClick={() => setSelectedProduct({ ...product, image: images[detailImageIndex] })}
                    className="w-full h-full"
                    aria-label="Open image"
                    type="button"
                  >
                    <img
                      src={images[detailImageIndex]}
                      alt={product.title}
                      className="w-full h-[420px] object-contain rounded-xl shadow-inner"
                    />
                  </button>
                </div>
        <div className="flex items-center gap-3 overflow-x-auto py-2" style={{ scrollBehavior: 'smooth' }}>
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setDetailImageIndex(idx)}
          className={`flex-none w-20 h-20 rounded-lg overflow-hidden border-2 ${idx === detailImageIndex ? 'border-green-600 ring-2 ring-green-100' : 'border-gray-200'} focus:outline-none`}
                      aria-label={`View image ${idx + 1}`}
                      type="button"
                    >
                      <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Details & Purchase */}
              <div className="space-y-4">
                <h1 className="text-2xl md:text-3xl font-extrabold text-green-800">{product.title}</h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="text-2xl md:text-3xl font-extrabold text-green-700">{formatPrice(product.newPrice)}</div>
                  {product.oldPrice && <div className="text-sm text-gray-400 line-through">{formatPrice(product.oldPrice)}</div>}
                  {product.discount && <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">{product.discount}</div>}
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < Math.round(product.rating || 0) ? 'text-yellow-400' : 'text-gray-200'} />
                    ))}
                    <span className="text-gray-500 text-sm">({product.rating ?? '0'})</span>
                  </div>
                  {/* Low stock / delivery info */}
                  {product.stockStatus && product.stockStatus.toLowerCase().includes('low') && (
                    <div className="text-sm text-red-600 font-medium ml-2">Low stock — order soon</div>
                  )}
                  <div className="text-sm text-gray-500 ml-2">Delivery: 2–4 business days</div>
                </div>

                <div className="text-gray-700 leading-relaxed">{product.description || 'No description available for this product.'}</div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-green-50/40 p-4 rounded-lg">
                    <h4 className="text-sm font-semibold text-green-800 mb-2">Nutrition (per serving)</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li><strong>Calories:</strong> {product.nutrition?.calories ?? '-'}</li>
                      <li><strong>Proteins:</strong> {product.nutrition?.proteins ?? '-'} g</li>
                      <li><strong>Fats:</strong> {product.nutrition?.fats ?? '-'} g</li>
                      <li><strong>Carbs:</strong> {product.nutrition?.carbohydrates ?? '-'} g</li>
                    </ul>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Details</h4>
                    <dl className="text-sm text-gray-600 grid grid-cols-2 gap-y-2">
                      <dt className="text-gray-500">Brand</dt><dd>{product.generalInfo?.brand ?? '-'}</dd>
                      <dt className="text-gray-500">Weight</dt><dd>{product.generalInfo?.weight ?? '-'}</dd>
                      <dt className="text-gray-500">Country</dt><dd>{product.generalInfo?.country ?? '-'}</dd>
                      <dt className="text-gray-500">Shelf Life</dt><dd>{product.generalInfo?.shelfLife ?? '-'}</dd>
                      <dt className="text-gray-500">Storage</dt><dd>{product.generalInfo?.storageTemperature ?? '-'}</dd>
                      <dt className="text-gray-500">Allergens</dt><dd>{product.generalInfo?.allergens ?? '-'}</dd>
                    </dl>
                  </div>
                </div>

                {/* Sticky purchase row (mobile) and inline on desktop */}
                <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-2 bg-white border rounded-lg px-3 py-2">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="px-2 text-lg text-gray-600"
                      aria-label="Decrease quantity"
                    >-</button>
                    <div className="px-3 font-medium">{quantity}</div>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="px-2 text-lg text-gray-600"
                      aria-label="Increase quantity"
                    >+</button>
                  </div>

                  <div className="flex-1 flex gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleAdd({ ...product, quantity }); }}
                      disabled={addedId === product.id}
                      className={`flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg py-3 shadow-lg transition ${addedId === product.id ? 'opacity-60 cursor-not-allowed' : ''}`}
                    >
                      {addedId === product.id ? 'Added' : `Add to Cart • ${formatPrice(product.newPrice)}`}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                      className="bg-white border border-pink-200 text-pink-600 rounded-lg px-4 py-3 shadow-sm hover:bg-pink-50"
                    >
                      <HeartIcon className={wishlist.some((w) => w.id === product.id) ? 'text-pink-500' : 'text-gray-400'} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Extended details area */}
            <div className="border-t border-gray-100 p-6 md:p-8 bg-gray-50">
              <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">About this product</h3>
                  <p className="text-gray-700 mb-4">{product.longDescription || product.description || 'No further details provided.'}</p>

                  <h4 className="text-md font-semibold text-gray-800 mb-2">Full Product Details</h4>
                  <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-700">
                    <dt className="text-gray-500">Genus / Species</dt><dd>{product.generalInfo?.genusSpecies ?? '-'}</dd>
                    <dt className="text-gray-500">Method</dt><dd>{product.generalInfo?.method ?? '-'}</dd>
                    <dt className="text-gray-500">Packaging</dt><dd>{product.generalInfo?.packaging ?? '-'}</dd>
                    <dt className="text-gray-500">Barcode</dt><dd>{product.generalInfo?.barcode ?? '-'}</dd>
                    <dt className="text-gray-500">Certification</dt><dd>{product.generalInfo?.certification ?? '-'}</dd>
                    <dt className="text-gray-500">Producer</dt><dd>{product.generalInfo?.producer ?? '-'}</dd>
                    <dt className="text-gray-500">Vegan</dt><dd>{product.generalInfo?.vegan ? 'Yes' : 'No'}</dd>
                    <dt className="text-gray-500">Gluten Free</dt><dd>{product.generalInfo?.glutenFree ? 'Yes' : 'No'}</dd>
                    <dt className="text-gray-500">Organic</dt><dd>{product.generalInfo?.organic ? 'Yes' : 'No'}</dd>
                  </dl>
                </div>

                <aside className="bg-white rounded-lg border border-gray-100 p-4 shadow-sm">
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Quick facts</h4>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li><strong>Category:</strong> {product.category}</li>
                    <li><strong>Unit:</strong> {product.unit ?? '-'}</li>
                    <li><strong>Stock:</strong> {product.stockStatus ?? 'In stock'}</li>
                    <li><strong>Shipping:</strong> Free over $50</li>
                  </ul>
                </aside>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <div className="p-6 space-y-8">
        {/* Sticky Search Bar */}
        <div className="sticky top-0 z-30 bg-white pb-4 mb-4 shadow-sm rounded-b-xl">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full">
              <label htmlFor="search-products" className="block text-sm font-medium text-gray-700 mb-1">Search Products</label>
              <div className="relative">
                <input
                  id="search-products"
                  type="text"
                  placeholder="Search for products..."
                  className="pr-10 pl-4 py-2 border rounded-full w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#8CBC67] placeholder:text-gray-400"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') navigate(`/product?search=${encodeURIComponent(e.target.value)}`);
                  }}
                />
                <button
                  onClick={() => navigate(`/product?search=${encodeURIComponent(searchQuery)}`)}
                  className="absolute right-3 top-2.5 text-gray-600 hover:text-[#8CBC67] transition"
                >
                  <Search size={18} />
                </button>
              </div>
            </div>
            <button
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-700 hover:bg-[#7aa958] transition rounded-2xl shadow-lg sm:hidden"
              onClick={() => setShowFilters(f => !f)}
            >
              <Filter size={18} /> Filters
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar or Drawer */}
          <div className={`transition-all duration-300 ${showFilters ? 'block' : 'hidden'} md:block md:w-64 bg-white rounded-xl shadow p-4 h-fit sticky top-24 z-20`}> 
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-lg text-green-700">Filters</span>
              <button onClick={clearAllFilters} className="text-xs text-red-500 hover:underline">Clear All</button>
            </div>
            {/* Example filter group: Brand */}
            <div className="mb-4">
              <span className="block font-medium mb-2">Brand</span>
              {/* Replace with dynamic brand list if available */}
              {['Brand A', 'Brand B', 'Brand C'].map(brand => (
                <label key={brand} className="flex items-center gap-2 mb-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.brand.includes(brand)}
                    onChange={() => handleCheckboxChange('brand', brand)}
                    className="accent-green-600"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
            {/* Add more filter groups for stock, country, weight, category as needed */}
          </div>

          {/* Main Product Listing */}
          <div className="flex-1">
            {/* Sorting and Items Per Page */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
              <div className="flex gap-4">
                <select
                  className="border rounded px-3 py-1 text-sm"
                  value={sortOption}
                  onChange={e => setSortOption(e.target.value)}
                >
                  <option value="relevance">Relevance</option>
                  <option value="priceLowHigh">Price: Low to High</option>
                  <option value="priceHighLow">Price: High to Low</option>
                </select>
                <select
                  className="border rounded px-3 py-1 text-sm"
                  value={itemsPerPage}
                  onChange={e => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  {[9, 18, 36].map(count => (
                    <option key={count} value={count}>
                      Show {count}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {/* Active Filters */}
            <div className="flex flex-wrap gap-2 mb-4">
              {Object.entries(filters).map(([key, values]) =>
                values.map(val => (
                  <span
                    key={`${key}-${val}`}
                    className="inline-flex items-center bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full animate-pulse"
                  >
                    {val}
                    <button
                      className="ml-1 text-green-600 hover:text-green-800"
                      onClick={() =>
                        setFilters(prev => ({
                          ...prev,
                          [key]: prev[key].filter(v => v !== val),
                        }))
                      }
                    >
                      &times;
                    </button>
                  </span>
                ))
              )}
            </div>
            {/* Product Results (existing code) */}
            <div ref={resultsRef}>
              {paginatedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {paginatedProducts.map((product) => (
                    <div
                      key={product.id}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/product/${product.id}`); }}
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition relative focus:outline-none focus:ring-2 focus:ring-green-200 cursor-pointer group"
                    >
                      {/* Wishlist button */}
                      <button
                        className="absolute top-3 right-3 z-10"
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                        aria-label={wishlist.some((item) => item.id === product.id) ? "Remove from wishlist" : "Add to wishlist"}
                      >
                        <HeartIcon
                          size={22}
                          className={wishlist.some((item) => item.id === product.id) ? "text-red-500 fill-red-500" : "text-gray-400"}
                          fill={wishlist.some((item) => item.id === product.id) ? "currentColor" : "none"}
                        />
                      </button>
                      <div className="relative rounded-lg overflow-hidden mb-3 sm:mb-4">
                        <img
                          src={product.image}
                          alt={product.title}
                          loading="lazy"
                          className="w-full h-36 sm:h-48 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1 group-hover:text-green-700 transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mb-1">{product.category}</p>
                      <div className="flex items-center gap-2 mb-1">
                        {product.oldPrice && (
                          <span className="line-through text-gray-400 text-sm">
                            {product.oldPrice}
                          </span>
                        )}
                        <span className="text-[#8CBC67] font-bold text-lg">
                          ${parsePrice(product.newPrice).toFixed(2)}
                        </span>
                        {product.discount && (
                          <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs font-medium">
                            {product.discount}
                          </span>
                        )}
                      </div>
                      {product.rating && (
                        <div className="flex items-center gap-1 text-yellow-500 text-sm mb-2">
                          {[...Array(Math.round(product.rating))].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              fill="currentColor"
                              strokeWidth={0}
                            />
                          ))}
                          <span className="text-gray-600 ml-1">
                            ({product.rating})
                          </span>
                        </div>
                      )}
                      <div className="mt-3 sm:mt-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAdd(product);
                          }}
                          className={`w-full text-white text-xs sm:text-sm py-2 rounded-lg shadow-md ${
                            addedId === product.id
                              ? "bg-gray-400"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                          disabled={addedId === product.id}
                          style={{ minHeight: 40 }}
                        >
                          {addedId === product.id ? "Added" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 mt-10">No products found.</p>
              )}
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 border rounded ${
                    currentPage === i + 1 ? "bg-[#8CBC67] text-white" : "bg-white"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {selectedProduct && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-[95%] max-w-md relative overflow-y-auto max-h-[90vh]">
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute top-2 right-2 text-gray-600 hover:text-black"
                  >
                    <X size={20} />
                  </button>
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="w-full h-full object-cover rounded mb-4"
                  />
                  <h2 className="text-xl font-bold mb-2">
                    {selectedProduct.title}
                  </h2>
                  <p className="text-sm text-gray-500 mb-2">
                    {selectedProduct.category}
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    {selectedProduct.oldPrice && (
                      <span className="line-through text-gray-400 text-sm">
                        {selectedProduct.oldPrice}
                      </span>
                    )}
                    <span className="text-[#8CBC67] text-lg font-bold">
                      ${parsePrice(selectedProduct.newPrice).toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {selectedProduct.title} is one of our most loved items in the <strong>{selectedProduct.category}</strong> category.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductPage;

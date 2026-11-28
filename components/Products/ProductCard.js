"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { useCartStore } from "../../store/useCartStore";
import { getImageUrl, handleImageError, placeholderSVG } from '../../utils/imageUtils';
import toast from "react-hot-toast";

const ProductCard = ({ product, showSaleBadge = false }) => {
  const { addItem } = useCartStore();
  const outOfStock = product.stock_quantity <= 0;

  const handleAddToCart = () => {
    addItem(product);
    toast.success("Added to cart!");
  };

  // Safely get image URL
  const imageUrl = getImageUrl(product.image);

  // Only treat original_price as a discount when it is higher than the price.
  // The badge and the struck-through price both use this same check.
  const price = Number(product.price) || 0;
  const originalPrice = Number(product.original_price ?? product.originalPrice) || 0;
  const hasDiscount = originalPrice > price;

  return (
    <div className="relative flex flex-col bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group hover:shadow-lg transition-shadow h-full">

      {/* Status Badges */}
      <div className="absolute top-2 left-2 flex flex-col space-y-1 z-10">
        {product.is_featured && (
          <span className="bg-blue-500 text-white px-2 py-1 text-xs rounded">NEW</span>
        )}
        {showSaleBadge && product.on_sale && (
          <span className="bg-red-500 text-white px-2 py-1 text-xs rounded">ON SALE</span>
        )}
      </div>

      {/* Discount Badge */}
      {hasDiscount && (
        <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 text-xs rounded z-10">
          -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
        </div>
      )}

      {/* Product Image */}
      <Link href={`/products/${product.id}`} className="flex-shrink-0">
        <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
          <Image
            src={imageUrl || placeholderSVG}
            alt={product.name || "Product"}
            fill
            onError={handleImageError}
            unoptimized={!!product.image}
            className="object-contain w-full h-full p-2"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-grow p-4">
        <div className="text-xs text-gray-500 uppercase mb-1">
          {product.category?.name || "GENERAL"}
        </div>

        <Link href={`/products/${product.id}`}>
          <h3 className="font-medium text-gray-900 mb-2 hover:text-blue-600 line-clamp-2">
            {product.name || "Unnamed Product"}
          </h3>
        </Link>

        {product.stock_quantity > 0 ? (
          <span className="text-green-600 text-xs">In Stock</span>
        ) : (
          <span className="text-red-600 text-xs">Out of Stock</span>
        )}

        {/* Push price & button to the bottom */}
        <div className="mt-auto">
          <div className="flex items-center justify-between mt-2">
            <div>
              <span className="text-lg font-bold text-blue-600">
                KSh {product.price?.toLocaleString() || "0"}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-500 line-through ml-2">
                  KSh {originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Cart icon only */}
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            aria-label="Add to cart"
            title={outOfStock ? "Out of stock" : "Add to cart"}
            className="w-full mt-3 bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCartIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
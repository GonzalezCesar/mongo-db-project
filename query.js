// ==============================
// PROYECTO: AmazonSales Analytics
// Colección: amazon_sales
// ==============================

// Pipeline 1: Reporte de ventas por categoría
print("=== Pipeline 1: Ventas por categoría ===");
db.products.aggregate([
  {
    $match: { category_clean: { $exists: true } }
  },
  {
    $group: {
      _id: "$category_clean",
      totalSales: { $sum: "$rating_count_clean" },
      averageRating: { $avg: "$rating" },
      totalProducts: { $sum: 1 }
    }
  },
  {
    $sort: { totalSales: -1 }
  }
]);

// Pipeline 2: Top productos con mejor rating y >50 reseñas
print("\n=== Pipeline 2: Top productos ===");
db.products.aggregate([
  {
    $match: {
      rating_count_clean: { $gt: 50 },
      rating: { $exists: true, $ne: null }
    }
  },
  {
    $sort: { rating: -1 }
  },
  {
    $limit: 10
  },
  {
    $project: {
      _id: 0,
      product_name: 1,
      rating: 1,
      rating_count_clean: 1,
      category_clean: 1,
      discounted_price_clean: 1
    }
  }
]);

// Pipeline 3: Agrupación por rangos de precio
print("\n=== Pipeline 3: Rangos de precio ===");
db.products.aggregate([
  {
    $bucket: {
      groupBy: "$discounted_price_clean",
      boundaries: [0, 500, 2000, 5000, 10000, 20000],
      default: "Más de 20000",
      output: {
        count: { $sum: 1 },
        productos_ejemplo: { $push: { $slice: ["$product_name", 3] } },
        precio_min: { $min: "$discounted_price_clean" },
        precio_max: { $max: "$discounted_price_clean" },
        precio_promedio: { $avg: "$discounted_price_clean" }
      }
    }
  },
  {
    $sort: { _id: 1 }
  }
]);
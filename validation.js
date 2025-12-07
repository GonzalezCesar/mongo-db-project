db.runCommand({
  collMod: "amazon_sales",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Validador de Ventas Amazon",
      required: ["product_id", "product_name", "category"],
      properties: {
        
        product_id: {
          bsonType: "string",
          description: "El ID del producto debe ser un string único y es obligatorio."
        },
        
        product_name: {
          bsonType: "string",
          description: "El nombre debe ser un texto y es obligatorio."
        },
        
        discounted_price_clean: {
          bsonType: ["double", "int", "decimal"],
          minimum: 0,
          description: "El precio limpio debe ser un número positivo."
        },
        
        rating_count_clean: {
          bsonType: ["int", "double", "long"],
          minimum: 0,
          description: "El conteo de ratings debe ser un número entero positivo."
        },

        category_clean: {
          bsonType: "string",
          description: "La categoría limpia debe ser texto."
        },

        rating: {
          bsonType: ["double", "string", "int"], 
          description: "La calificación del producto."
        }
      }
    }
  },

  validationLevel: "strict", 
  validationAction: "error" 
});
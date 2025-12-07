# Amazon Sales Analytics & Search Engine 🚀

**Universidad Nacional Experimental de Guayana (UNEG)** **Asignatura:** Sistemas de Bases de Datos II  
**Proyecto:** N° 1 - Migración a NoSQL (MongoDB)

---

## 📋 Descripción del Proyecto

Este proyecto consiste en la migración, análisis y optimización de un dataset de ventas de Amazon (`amazon_sales`) hacia **MongoDB Atlas**. 

El objetivo principal es aprovechar las capacidades de una base de datos documental para:
1.  **Realizar análisis complejos** sobre productos y ventas utilizando Aggregation Framework.
2.  **Optimizar el rendimiento** mediante una estrategia de indexación eficiente.
3.  **Implementar un motor de búsqueda** avanzado con Atlas Search.

## 🛠️ Tecnologías y Herramientas

* **Motor de Base de Datos:** MongoDB Atlas.
* **Interfaz de Gestión:** MongoDB Compass / MongoDB Shell (`mongosh`).
* **Dataset:** Amazon Sales Dataset.

---

## ⚙️ Configuración e Instalación

Sigue estos pasos para levantar el proyecto en tu entorno local o en la nube.

### 1. Conexión a la Base de Datos
El proyecto utiliza una base de datos llamada `mongo-db-project` y una colección principal `amazon_sales`.

### 2. Importación del Dataset
1.  Abrir **MongoDB Compass**.
2.  Conectarse al clúster de Atlas.
3.  Crear la base de datos: `mongo-db-project`.
4.  Crear la colección: `amazon_sales`.
5.  Importar el archivo `amazon.csv` (CSV) seleccionando los tipos de datos adecuados (números para precios y ratings).

### 3. Estructura del Repositorio
El proyecto contiene los siguientes scripts clave:

* `queries.js`: Contiene los pipelines de agregación para el análisis de ventas.
* `performance.js`: Scripts para la creación de índices en la Shell.
* `atlas_search.json`: Configuración JSON para el índice de búsqueda en Atlas.

---

## 📊 Análisis de Datos (Aggregation Framework)

Se han desarrollado tres pipelines analíticos principales (ver `queries.js`):

1.  **Análisis por Categoría:** Calcula el total de productos y el precio promedio por categoría.
    * *Optimización:* Utiliza un índice en `category_clean`.
2.  **Top Productos:** Identifica los 5 productos con mejores descuentos y alta calificación (>4.0).
    * *Optimización:* Utiliza un índice compuesto en `rating` y `discount_percentage`.
3.  **Rangos de Descuento:** Agrupa los productos en rangos porcentuales (0-20%, 20-40%, etc.) usando `$bucket`.

> **Nota:** Para ejecutar estos scripts, copiar el código dentro de la pestaña "Aggregations" en MongoDB Compass.

---

## 🚀 Performance e Indexación

Se implementó una estrategia de indexación para reducir el tiempo de respuesta y evitar el escaneo completo de la colección (`COLLSCAN`).

**Índices creados:**
* `idx_category_analysis`: Optimiza agrupaciones por categoría.
* `idx_top_products`: Índice compuesto para filtros de rating y ordenamiento por descuento.
* `idx_discount_buckets`: Acelera la segmentación por precios.
* `idx_product_lookup`: Búsqueda rápida por ID de producto.

---

## 🔍 Atlas Search (Funcionalidad Bonus)

Se habilitó un motor de búsqueda avanzado utilizando **Atlas Search**.

* **Características:** Búsqueda de texto completo (Full-text search) en nombre y descripción del producto.
* **Fuzzy Search:** Tolerancia a errores ortográficos (ej. buscar "cabel" encuentra "Cable").

**Configuración del Índice (JSON):**
El índice de búsqueda fue configurado con mapeo estático para los campos `product_name` y `about_product`.

---

## 👥 Equipo de Desarrollo

* Fabiana Martinez
* Cesar Abache
* Sebastian Ortiz

---
*Proyecto realizado para la cátedra de la Profa. Clinia Cordero - Semestre 2025-11.*
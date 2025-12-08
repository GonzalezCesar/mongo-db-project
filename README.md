# GlobalMarket Analytics & Search Engine 🚀

**Universidad Nacional Experimental de Guayana (UNEG)**
**Departamento de Ciencia y Tecnología**
**Asignatura:** Sistemas de Bases de Datos II (Semestre 2025-11)
**Proyecto:** N° 1 - Migración a NoSQL (MongoDB)

---

## 📋 Contexto del Proyecto

El equipo ha sido contratado por **"GlobalMarket"**, una startup de comercio electrónico en expansión. Su infraestructura actual (Relacional) está fallando bajo la carga de consultas complejas.

[cite_start]**Nuestra misión:** Migrar y optimizar el catálogo de productos utilizando el **Amazon Sales Dataset** en **MongoDB Atlas**, implementando validaciones de esquema, un motor de búsqueda eficiente y un dashboard de análisis en tiempo real[cite: 16, 18, 20].

---

## 🛠️ Tecnologías y Herramientas

* **Motor de Base de Datos:** MongoDB Atlas (M0 Free Tier).
* **Gestión:** MongoDB Compass / Shell (`mongosh`).
* **Visualización:** MongoDB Charts.
* [cite_start]**Dataset:** Amazon Sales Dataset (>1,000 documentos)[cite: 21].

---

## ⚙️ Configuración e Instalación (Cómo levantar el proyecto)

### 1. Requisitos Previos
* Tener una cuenta en MongoDB Atlas.
* Tener instalado MongoDB Compass.

### 2. Importación de Datos
1.  Crear la base de datos: `mongo-db-project`.
2.  Crear la colección: `amazon_sales`.
3.  Importar el archivo `amazon.csv`. [cite_start]**Importante:** Asegurar que los campos de precio y rating se importen como tipos numéricos (Double/Int) y no como Strings para que las agregaciones funcionen correctamente[cite: 29].

### 3. Estructura del Repositorio
[cite_start]Este repositorio cumple con los entregables técnicos solicitados[cite: 43]:

* [cite_start]`validation.js`: Script con las reglas de validación JSON (Schema Validation) para asegurar la integridad de datos (precios positivos, formatos correctos)[cite: 28, 44].
* [cite_start]`queries.js`: Contiene los pipelines de agregación para el reporte de ventas y análisis[cite: 45].
* `atlas_search.json`: Configuración para el índice de búsqueda (Lucene).

---

## 📊 Consultas Avanzadas (Aggregation Framework)

[cite_start]Se han construido pipelines de agregación para responder a preguntas clave del negocio[cite: 31]:

1.  [cite_start]**Reporte de Ventas por Categoría:** Calcula métricas de ventas agrupadas por categoría utilizando `$match`, `$group` y `$project`[cite: 32].
2.  [cite_start]**Top Productos:** Identifica productos con calificación > 4.0 y alto volumen de reseñas, ordenados por descuento[cite: 33].
3.  [cite_start]**Segmentación de Precios (Bucket Pattern):** Agrupa el inventario en rangos de descuento (Bajo, Medio, Alto) utilizando `$bucket`[cite: 34].

---

## 🚀 Performance e Indexación

Para optimizar los tiempos de respuesta y evitar el `COLLSCAN`, se han creado los siguientes índices en la colección `amazon_sales`, tal como se visualiza en el entorno de Atlas:

| Definición del Índice | Tipo | Uso Principal |
| :--- | :--- | :--- |
| `_id_` | UNIQUE | Identificador único por defecto. |
| `category_clean_1` | REGULAR | Optimiza el **Pipeline 1** (Agrupación por categorías). |
| `rating_1_rating_count_clean_1_discount_percentage_-1` | COMPOUND | Optimiza el **Pipeline 2** (Top Productos). Cubre filtro, ordenamiento y proyección (ESR Rule). |
| `discount_percentage_1` | REGULAR | Optimiza el **Pipeline 3** (Buckets de descuento). |
| `category_clean_1_discounted_price_clean_1` | COMPOUND | Optimiza búsquedas de precios específicos dentro de una categoría. |

> [cite_start]*Nota: Se utilizó "Explain Plan" para verificar la efectividad de estos índices[cite: 39].*

---

## 🔍 Atlas Search (Funcionalidad Bonus)

Se implementó un índice de búsqueda con **Lucene** para permitir la "Búsqueda Difusa" (Fuzzy Search). [cite_start]Esto permite a los usuarios encontrar productos (por ejemplo, "cables") incluso si cometen errores tipográficos al escribir[cite: 36].

* **Archivo de config:** `atlas_search.json`
* **Campos indexados:** `product_name`, `about_product`.

---

## 📈 Dashboard (MongoDB Charts)

[cite_start]Como valor agregado, se generó un dashboard visual para representar gráficamente los resultados de las agregaciones sin necesidad de un frontend complejo[cite: 51].

🔗 **Link al Dashboard:** [Ver Gráficas en MongoDB Charts](https://charts.mongodb.com/charts-project-0-rzfwhry/public/dashboards/1189f7b3-a0ea-4398-8147-5c87735ac174)

---

## 👥 Equipo de Desarrollo

* Fabiana Martinez
* Cesar Abache
* Sebastian Ortiz

---
*Proyecto entregado el 05-12-2025 para la cátedra de la Profa. Clinia Cordero.*
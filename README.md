# Dashboard Administrativo - E-commerce

Dashboard completo para gestión de ventas de un e-commerce de productos de limpieza.

##  Características

-  Dashboard con estadísticas en tiempo real
-  Gráficos de líneas y barras (Recharts)
-  Tabla con paginación
-  Filtros por categoría y fecha
-  CRUD completo de ventas
-  Diseño responsive
-  UI moderna con Tailwind CSS
-  Base de datos Supabase/PostgreSQL

##  Tecnologías

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- Supabase
- date-fns

##  Instalación

1. Clona el repositorio
2. Instala las dependencias: `npm install`
3. Configura las variables de entorno en `.env.local`
4. Configura la base de datos en Supabase (ver SQL abajo)
5. Inicia el servidor: `npm run dev`

##  Configuración de Base de Datos

Ejecuta este SQL en el editor de Supabase:

```sql
CREATE TABLE sales (
  id BIGSERIAL PRIMARY KEY,
  fecha DATE NOT NULL,
  producto TEXT NOT NULL,
  categoria TEXT NOT NULL,
  monto DECIMAL(10, 2) NOT NULL,
  cantidad INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO sales (fecha, producto, categoria, monto, cantidad) VALUES
('2024-12-01', 'Detergente Líquido 5L', 'Detergentes', 8500, 3),
('2024-12-01', 'Lavandina Concentrada 2L', 'Desinfectantes', 3200, 5),
('2024-12-02', 'Limpiador Multiuso', 'Limpiadores', 2500, 8),
('2024-12-02', 'Esponja Pack x12', 'Accesorios', 1800, 10),
('2024-12-03', 'Detergente en Polvo 3kg', 'Detergentes', 6200, 4);

ALTER TABLE sales ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all access for sales" ON sales
  FOR ALL USING (true) WITH CHECK (true);
```

##  Deploy en Vercel

1. Push a GitHub
2. Importa en Vercel
3. Configura las variables de entorno
4. Deploy! 

##  Variables de Entorno

```
NEXT_PUBLIC_SUPABASE_URL=tu_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
```

##  Licencia

MIT
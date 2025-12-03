# Instrucciones de Deployment

## 1. Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre del repositorio: `dashboard-admin`
3. Descripción: "Dashboard administrativo para e-commerce con Next.js y Supabase"
4. Público
5. NO inicialices con README
6. Crea el repositorio

## 2. Subir Código a GitHub

Ejecuta estos comandos en PowerShell desde C:\tmp\dashboard-admin:

```powershell
git remote add origin https://github.com/TU_USUARIO/dashboard-admin.git
git branch -M main
git push -u origin main
```

## 3. Configurar Supabase

1. Ve a https://supabase.com
2. Crea un nuevo proyecto
3. En SQL Editor, ejecuta:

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
('2024-12-03', 'Detergente en Polvo 3kg', 'Detergentes', 6200, 4),
('2024-11-28', 'Desinfectante Pisos 1L', 'Desinfectantes', 2800, 6),
('2024-11-29', 'Limpia Vidrios 500ml', 'Limpiadores', 1500, 12),
('2024-11-30', 'Guantes Látex Pack x50', 'Accesorios', 4500, 2);

ALTER TABLE sales ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all access for sales" ON sales FOR ALL USING (true) WITH CHECK (true);
```

4. Ve a Settings > API
5. Copia:
   - Project URL
   - anon/public key

## 4. Deploy en Vercel

1. Ve a https://vercel.com
2. Click en "Add New Project"
3. Importa tu repositorio de GitHub
4. En "Environment Variables" agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`: tu_project_url
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: tu_anon_key
5. Click en "Deploy"

¡Listo! Tu app estará en producción en minutos.

## 5. Desarrollo Local

Para trabajar localmente:

1. Copia `.env.example` a `.env.local`
2. Completa con tus credenciales de Supabase
3. `npm run dev`
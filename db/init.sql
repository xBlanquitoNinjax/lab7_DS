CREATE TABLE clientes (
                          id SERIAL PRIMARY KEY,
                          nombre VARCHAR(100),
                          correo VARCHAR(100),
                          telefono VARCHAR(20),
                          direccion VARCHAR(200)
);

CREATE TABLE productos (
                           id SERIAL PRIMARY KEY,
                           nombre VARCHAR(100),
                           precio NUMERIC(10,2),
                           categoria VARCHAR(100),
                           stock INT
);

CREATE TABLE proveedores (
                             id SERIAL PRIMARY KEY,
                             nombre VARCHAR(100),
                             contacto VARCHAR(100),
                             telefono VARCHAR(20),
                             direccion VARCHAR(200),
                             ruc VARCHAR(20)
);

-- Datos de ejemplo (20 filas por tabla)

INSERT INTO clientes(nombre, correo, telefono, direccion)
SELECT 'Cliente ' || i,
       'cliente' || i || '@mail.com',
       '999999' || lpad(i::text, 2, '0'),
       'Direccion ' || i
FROM generate_series(1,20) AS s(i);

INSERT INTO productos(nombre, precio, categoria, stock)
SELECT 'Producto ' || i,
       5.5 * i,
       'Categoria ' || i,
       2 * i
FROM generate_series(1,20) AS s(i);

INSERT INTO proveedores(nombre, contacto, telefono, direccion, ruc)
SELECT 'Proveedor ' || i,
       'Contacto ' || i,
       '123456' || lpad(i::text, 2, '0'),
       'Calle ' || i,
       'RUC' || lpad(i::text, 8, '0')
FROM generate_series(1,20) AS s(i);

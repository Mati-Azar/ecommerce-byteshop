export async function ObtenerProductos() {
  const response = await fetch(
    "https://693f777a12c964ee6b6ffee0.mockapi.io/byte-shop/api/v1/productos"
  );
  const data = await response.json();
  return data;
}

export async function ObtenerUnicoProducto(id) {
  const response = await fetch(
    `https://693f777a12c964ee6b6ffee0.mockapi.io/byte-shop/api/v1/productos/${id}`
  );
  const data = await response.json();
  return data;
}

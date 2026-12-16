// ============================================================
//  BASE DE DATOS DE LA TIENDA - solo edita este archivo
// ============================================================
const CONFIG = {
  whatsapp: "50583370486",        // <-- TU NÚMERO aquí, con 505 y sin espacios. Ej: "505XXXXXXXX"
  icono: "logo.png"    // <-- TU ICONO: guarda la imagen junto a index.html y escribe su nombre
};

// Cambia "precio" (en dólares, sin $). Usa null para mostrar "Consultar".
// Para agregar un producto: copia una línea, pégala AL FINAL y pon su foto en la carpeta fotos.
// "para" puede ser: "Ella", "Él" o "Unisex"
const PRODUCTOS = [
  {"marca": "Hugo Boss", "nombre": "Boss Bottled Night", "para": "Él", "ml": "100 ml", "precio": 80, "foto": "fotos/hugo-boss-boss-bottled-night.jpg"},
  {"marca": "Carolina Herrera", "nombre": "Carolina Herrera Eau de Parfum", "para": "Ella", "ml": "100 ml", "precio": 115, "foto": "fotos/carolina-herrera-carolina-herrera-eau-de-parfum.jpg"},
  {"marca": "Lancôme", "nombre": "Idôle L’Intense", "para": "Ella", "ml": "75 ml", "precio": 170, "foto": "fotos/lancome-idole-lintense.jpg"},
  {"marca": "Dolce & Gabbana", "nombre": "The One", "para": "Ella", "ml": "", "precio": 115, "foto": "fotos/dolce-gabbana-the-one.jpg"},
  {"marca": "Dolce & Gabbana", "nombre": "The Only One Intense", "para": "Ella", "ml": "", "precio": 120, "foto": "fotos/dolce-gabbana-the-only-one-intense.jpg"},
  {"marca": "Perry Ellis", "nombre": "360° for Women", "para": "Ella", "ml": "100 ml", "precio": 55, "foto": "fotos/perry-ellis-360-for-women.jpg"},
  {"marca": "Lancôme", "nombre": "La Vie Est Belle (refill + travel spray)", "para": "Ella", "ml": "100 + 15 ml", "precio": 180, "foto": "fotos/lancome-la-vie-est-belle-refill-travel-spray.jpg"},
  {"marca": "Perry Ellis", "nombre": "360° Purple", "para": "Ella", "ml": "200 ml", "precio": 65, "foto": "fotos/perry-ellis-360-purple.jpg"},
  {"marca": "Lancôme", "nombre": "Idôle Aura", "para": "Ella", "ml": "100 ml", "precio": null, "foto": "fotos/lancome-idole-aura.jpg"},
  {"marca": "Chanel", "nombre": "Chance Eau Tendre", "para": "Ella", "ml": "100 ml", "precio": 260, "foto": "fotos/chanel-chance-eau-tendre.jpg"},
  {"marca": "Calvin Klein", "nombre": "Sheer Beauty", "para": "Ella", "ml": "100 ml", "precio": 75, "foto": "fotos/calvin-klein-sheer-beauty.jpg"},
  {"marca": "Carolina Herrera", "nombre": "212 Sexy Men (set)", "para": "Él", "ml": "100 ml", "precio": 110, "foto": "fotos/carolina-herrera-212-sexy-men-set.jpg"},
  {"marca": "Perry Ellis", "nombre": "360° Black", "para": "Él", "ml": "100 ml", "precio": 60, "foto": "fotos/perry-ellis-360-black.jpg"},
  {"marca": "Curve", "nombre": "Curve for Men", "para": "Él", "ml": "125 ml", "precio": 60, "foto": "fotos/curve-curve-for-men.jpg"},
  {"marca": "Afnan", "nombre": "9am", "para": "Él", "ml": "100 ml", "precio": 65, "foto": "fotos/afnan-9am.jpg"},
  {"marca": "Carolina Herrera", "nombre": "212 Men NYC", "para": "Él", "ml": "100 ml", "precio": 110, "foto": "fotos/carolina-herrera-212-men-nyc.jpg"},
  {"marca": "Perry Ellis", "nombre": "18 Intense", "para": "Él", "ml": "100 ml", "precio": 55, "foto": "fotos/perry-ellis-18-intense.jpg"},
  {"marca": "Carolina Herrera", "nombre": "212 VIP Men", "para": "Él", "ml": "100 ml", "precio": 120, "foto": "fotos/carolina-herrera-212-vip-men.jpg"},
  {"marca": "Perry Ellis", "nombre": "360° Red Set Deluxe", "para": "Él", "ml": "Set", "precio": 65, "foto": "fotos/perry-ellis-360-red-set-deluxe.jpg"},
  {"marca": "Dior", "nombre": "Miss Dior Parfum", "para": "Ella", "ml": "", "precio": 230, "foto": "fotos/dior-miss-dior-parfum.jpg"},
  {"marca": "Carolina Herrera", "nombre": "212 Sexy", "para": "Ella", "ml": "100 ml", "precio": 130, "foto": "fotos/carolina-herrera-212-sexy.jpg"},
  {"marca": "Nina Ricci", "nombre": "Nina Rouge", "para": "Ella", "ml": "80 ml", "precio": 85, "foto": "fotos/nina-ricci-nina-rouge.jpg"},
  {"marca": "Dolce & Gabbana", "nombre": "The One Gold Intense", "para": "Ella", "ml": "75 ml", "precio": 120, "foto": "fotos/dolce-gabbana-the-one-gold-intense.jpg"},
  {"marca": "Carolina Herrera", "nombre": "Very Good Girl", "para": "Ella", "ml": "80 ml", "precio": 170, "foto": "fotos/carolina-herrera-very-good-girl.jpg"},
  {"marca": "Lancôme", "nombre": "La Vie Est Belle L’Eau de Parfum", "para": "Ella", "ml": "100 ml", "precio": 160, "foto": "fotos/lancome-la-vie-est-belle-leau-de-parfum.jpg"},
  {"marca": "Afnan", "nombre": "9pm", "para": "Él", "ml": "100 ml", "precio": 65, "foto": "fotos/afnan-9pm.jpg"},
  {"marca": "Hugo Boss", "nombre": "Boss Bottled Eau de Parfum", "para": "Él", "ml": "100 ml", "precio": 100, "foto": "fotos/hugo-boss-boss-bottled-eau-de-parfum.jpg"},
  {"marca": "Versace", "nombre": "Eros Eau de Parfum", "para": "Él", "ml": "", "precio": 115, "foto": "fotos/versace-eros-eau-de-parfum.jpg"},
  {"marca": "Afnan", "nombre": "9am Dive", "para": "Unisex", "ml": "100 ml", "precio": 60, "foto": "fotos/afnan-9am-dive.jpg"},
  {"marca": "Hugo Boss", "nombre": "Boss Bottled Set", "para": "Él", "ml": "Set", "precio": 100, "foto": "fotos/hugo-boss-boss-bottled-set.jpg"},
  {"marca": "Perry Ellis", "nombre": "360° Red", "para": "Él", "ml": "50 ml", "precio": 55, "foto": "fotos/perry-ellis-360-red.jpg"},
  {"marca": "Giorgio Armani", "nombre": "Acqua di Giò Profondo Parfum", "para": "Él", "ml": "", "precio": 180, "foto": "fotos/giorgio-armani-acqua-di-gio-profondo-parfum.jpg"},
  {"marca": "Carolina Herrera", "nombre": "CH Men", "para": "Él", "ml": "", "precio": 115, "foto": "fotos/carolina-herrera-ch-men.jpg"},
  {"marca": "Afnan", "nombre": "9pm Rebel", "para": "Él", "ml": "100 ml", "precio": 65, "foto": "fotos/afnan-9pm-rebel.jpg"},
  {"marca": "Ralph Lauren", "nombre": "Polo Red", "para": "Él", "ml": "200 ml", "precio": 120, "foto": "fotos/ralph-lauren-polo-red.jpg"},
  {"marca": "Azzaro", "nombre": "Wanted Set", "para": "Él", "ml": "Set", "precio": 110, "foto": "fotos/azzaro-wanted-set.jpg"},
  {"marca": "Carolina Herrera", "nombre": "212 VIP Black Elixir", "para": "Él", "ml": "100 ml", "precio": 160, "foto": "fotos/carolina-herrera-212-vip-black-elixir.jpg"},
  {"marca": "Calvin Klein", "nombre": "Escape for Men", "para": "Él", "ml": "100 ml", "precio": 65, "foto": "fotos/calvin-klein-escape-for-men.jpg"},
  {"marca": "Calvin Klein", "nombre": "CK One", "para": "Unisex", "ml": "200 ml", "precio": 65, "foto": "fotos/calvin-klein-ck-one.jpg"},
  {"marca": "Calvin Klein", "nombre": "Euphoria Men", "para": "Él", "ml": "50 ml", "precio": 70, "foto": "fotos/calvin-klein-euphoria-men.jpg"},
  {"marca": "Giorgio Armani", "nombre": "Acqua di Giò Parfum", "para": "Él", "ml": "30 ml", "precio": 190, "foto": "fotos/giorgio-armani-acqua-di-gio-parfum.jpg"},
  {"marca": "Jean Paul Gaultier", "nombre": "Le Male Elixir Absolu", "para": "Él", "ml": "", "precio": 180, "foto": "fotos/jean-paul-gaultier-le-male-elixir-absolu.jpg"},
  {"marca": "Carolina Herrera", "nombre": "Chic", "para": "Ella", "ml": "80 ml", "precio": 90, "foto": "fotos/carolina-herrera-chic.jpg"},
];

// ============================================================
//  OFERTAS - pasan en el carrusel del inicio
// ============================================================
// "nombre" debe ser igual al de la lista de arriba. "precio" es el precio de oferta.
// Para activar una, quita las // del inicio de la línea y cambia los datos.
// Si no hay ofertas, el carrusel muestra las fragancias.
const OFERTAS = [
  // { marca: "Chanel", nombre: "Chance Eau Tendre", precio: 230 },
  {"marca": "Calvin Klein", "nombre": "Escape for Men", "para": "Él", "ml": "100 ml", "precio": 65, "foto": "fotos/calvin-klein-escape-for-men.jpg"},
  {"marca": "Calvin Klein", "nombre": "CK One", "para": "Unisex", "ml": "200 ml", "precio": 65, "foto": "fotos/calvin-klein-ck-one.jpg"},
  {"marca": "Calvin Klein", "nombre": "Euphoria Men", "para": "Él", "ml": "50 ml", "precio": 70, "foto": "fotos/calvin-klein-euphoria-men.jpg"},
  {"marca": "Giorgio Armani", "nombre": "Acqua di Giò Parfum", "para": "Él", "ml": "30 ml", "precio": 190, "foto": "fotos/giorgio-armani-acqua-di-gio-parfum.jpg"},
  {"marca": "Jean Paul Gaultier", "nombre": "Le Male Elixir Absolu", "para": "Él", "ml": "", "precio": 180, "foto": "fotos/jean-paul-gaultier-le-male-elixir-absolu.jpg"},
  {"marca": "Carolina Herrera", "nombre": "Chic", "para": "Ella", "ml": "80 ml", "precio": 90, "foto": "fotos/carolina-herrera-chic.jpg"}
];

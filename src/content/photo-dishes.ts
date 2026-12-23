/**
 * Dishes identified from the restaurant's own photographs (December 2026).
 *
 * Names and ingredients are read off the plate, so they still need the
 * kitchen's confirmation — above all the meat under a breading and the sauces.
 *
 * `priceCents: 0` means "no price given yet": the site shows "price on request"
 * and refuses to order the dish. Allergens are left empty for the same reason —
 * guessing them would be worse than asking guests to check with staff.
 */
import type { MenuItemSeed } from './menu'

type Ingredient = MenuItemSeed['ingredients'][number]

const ING: Record<string, [string, string, string]> = {
  haehnchen: ['Thịt gà', 'Hähnchen', 'Chicken'],
  rind: ['Thịt bò', 'Rindfleisch', 'Beef'],
  ente: ['Thịt vịt', 'Ente', 'Duck'],
  lachs: ['Cá hồi', 'Lachs', 'Salmon'],
  garnelen: ['Tôm', 'Garnelen', 'Prawns'],
  tofu: ['Đậu phụ', 'Tofu', 'Tofu'],
  ei: ['Trứng ốp la', 'Spiegelei', 'Fried egg'],
  reis: ['Cơm trắng', 'Jasminreis', 'Jasmine rice'],
  reisnudeln: ['Bún', 'Reisnudeln', 'Rice vermicelli'],
  reispapier: ['Bánh tráng', 'Reispapier', 'Rice paper'],
  udon: ['Mì udon', 'Udon-Nudeln', 'Udon noodles'],
  bratnudeln: ['Mì xào', 'Gebratene Nudeln', 'Fried noodles'],
  teig: ['Vỏ bánh', 'Teigblätter', 'Pastry wrappers'],
  panade: ['Lớp bột chiên giòn', 'Knusprige Panade', 'Crispy coating'],
  gemuese: ['Rau củ', 'Gemüse', 'Vegetables'],
  brokkoli: ['Bông cải xanh', 'Brokkoli', 'Broccoli'],
  paprika: ['Ớt chuông', 'Paprika', 'Bell pepper'],
  zucchini: ['Bí ngòi', 'Zucchini', 'Courgette'],
  bohnen: ['Đậu que', 'Grüne Bohnen', 'Green beans'],
  pilze: ['Nấm', 'Pilze', 'Mushrooms'],
  paksoi: ['Cải thìa', 'Pak Choi', 'Pak choi'],
  salat: ['Xà lách', 'Salat', 'Lettuce'],
  gurke: ['Dưa leo', 'Gurke', 'Cucumber'],
  moehre: ['Cà rốt', 'Karotten', 'Carrot'],
  tomate: ['Cà chua', 'Tomaten', 'Tomatoes'],
  mango: ['Xoài', 'Mango', 'Mango'],
  banane: ['Chuối', 'Banane', 'Banana'],
  orange: ['Cam', 'Orange', 'Orange'],
  minze: ['Bạc hà', 'Minze', 'Mint'],
  kraeuter: ['Rau thơm', 'Frische Kräuter', 'Fresh herbs'],
  koriander: ['Ngò rí', 'Koriander', 'Coriander'],
  lauch: ['Hành lá', 'Frühlingszwiebeln', 'Spring onion'],
  knoblauch: ['Tỏi', 'Knoblauch', 'Garlic'],
  chili: ['Ớt', 'Chili', 'Chili'],
  limette: ['Chanh', 'Limette', 'Lime'],
  nuss: ['Đậu phộng', 'Erdnüsse', 'Peanuts'],
  erdnusssauce: ['Sốt đậu phộng nước cốt dừa', 'Erdnuss-Kokos-Sauce', 'Peanut coconut sauce'],
  currysauce: ['Sốt cà ri đỏ nước cốt dừa', 'Rote Currysauce mit Kokosmilch', 'Red coconut curry sauce'],
  dunklesauce: ['Nước sốt đậm đà', 'Dunkle Würzsauce', 'Savoury brown sauce'],
  teriyaki: ['Sốt teriyaki', 'Teriyaki-Sauce', 'Teriyaki sauce'],
  chilisauce: ['Nước chấm chua ngọt', 'Süß-scharfe Sauce', 'Sweet chili sauce'],
  sojasauce: ['Nước tương', 'Sojasauce', 'Soy sauce'],
  mayo: ['Sốt mayonnaise', 'Mayonnaise-Dip', 'Mayo dip'],
  bruehe: ['Nước dùng', 'Brühe', 'Broth'],
  suesskartoffel: ['Khoai lang', 'Süßkartoffel', 'Sweet potato'],
  edamame: ['Đậu nành non', 'Edamame', 'Edamame'],
  salz: ['Muối biển', 'Meersalz', 'Sea salt'],
  schoko: ['Sốt sô-cô-la', 'Schokoladensauce', 'Chocolate sauce'],
  kaffee: ['Cà phê', 'Kaffee', 'Coffee'],
  kondensmilch: ['Sữa đặc', 'Kondensmilch', 'Condensed milk'],
  suessebohnen: ['Đậu', 'Bohnen', 'Beans'],
  gelee: ['Thạch', 'Gelee', 'Jelly'],
  kokosmilch: ['Nước cốt dừa', 'Kokosmilch', 'Coconut milk'],
  lotustee: ['Trà sen', 'Lotustee', 'Lotus tea'],
}

export function ingredientList(keys: string): Ingredient[] {
  return keys.split(' ').map((k) => {
    const [nameVi, nameDe, nameEn] = ING[k]!
    return { nameVi, nameDe, nameEn }
  })
}

export const photoPath = (slug: string) => `/images/mon/${slug}.jpg`

/** Short description built from the ingredient list, so the two cannot disagree. */
function describe(list: Ingredient[]) {
  const join = (k: 'nameVi' | 'nameDe' | 'nameEn', lower: boolean) =>
    list.map((i, n) => (lower && n > 0 ? i[k].toLowerCase() : i[k])).join(', ') + '.'
  return {
    descriptionVi: join('nameVi', true),
    descriptionDe: join('nameDe', false),
    descriptionEn: join('nameEn', true),
  }
}

type Row = [
  slug: string,
  category: string,
  nameVi: string,
  nameDe: string,
  nameEn: string,
  ingredients: string,
  flags?: 'veg' | 'spicy',
]

const ROWS: Row[] = [
  ['canh-nam', 'pho-suppen', 'Canh Nấm Rau Củ', 'Gemüsesuppe mit Pilzen', 'Mushroom Vegetable Soup', 'pilze paksoi koriander lauch bruehe', 'veg'],

  ['ga-xao-sot', 'reisgerichte', 'Gà Xào Sốt Đậm Đà', 'Hähnchen in dunkler Sauce', 'Chicken in Brown Sauce', 'haehnchen brokkoli paprika bohnen dunklesauce reis'],
  ['ga-xao-rau-cu', 'reisgerichte', 'Gà Xào Rau Củ', 'Hähnchen mit Gemüse', 'Chicken with Vegetables', 'haehnchen brokkoli zucchini tomate reis'],
  ['ga-chien-sot-dua-lac', 'reisgerichte', 'Gà Chiên Sốt Đậu Phộng', 'Knuspriges Hähnchen in Erdnusssauce', 'Crispy Chicken in Peanut Sauce', 'haehnchen erdnusssauce salat gemuese reis'],
  ['ga-chien-ca-ri-do', 'reisgerichte', 'Gà Chiên Cà Ri Đỏ', 'Knuspriges Hähnchen in rotem Curry', 'Crispy Chicken Red Curry', 'haehnchen currysauce bohnen salat reis', 'spicy'],
  ['vit-gion-rau', 'reisgerichte', 'Vịt Giòn Rau Củ', 'Knusprige Ente mit Gemüse', 'Crispy Duck with Vegetables', 'ente gemuese paprika salat reis'],
  ['vit-sot-dam-da', 'reisgerichte', 'Vịt Giòn Sốt Đậm Đà', 'Knusprige Ente in dunkler Sauce', 'Crispy Duck in Brown Sauce', 'ente dunklesauce salat moehre reis'],
  ['tom-ca-ri-do', 'reisgerichte', 'Tôm Cà Ri Đỏ', 'Rotes Curry mit Garnelen', 'Red Prawn Curry', 'garnelen currysauce gemuese kraeuter reis', 'spicy'],

  ['bun-bo-nam-bo', 'nudelgerichte', 'Bún Bò Nam Bộ', 'Reisnudelsalat mit Rindfleisch', 'Beef Vermicelli Salad', 'rind reisnudeln gurke moehre nuss kraeuter'],
  ['udon-bo-xao', 'nudelgerichte', 'Udon Xào Bò', 'Gebratene Udon mit Rindfleisch', 'Stir-fried Beef Udon', 'udon rind paksoi bohnen brokkoli'],
  ['mi-xao-vit', 'nudelgerichte', 'Mì Xào Vịt Giòn', 'Gebratene Nudeln mit knuspriger Ente', 'Fried Noodles with Crispy Duck', 'ente bratnudeln paksoi zucchini brokkoli paprika'],
  ['bun-dau-phu', 'nudelgerichte', 'Bún Đậu Phụ Chiên', 'Reisnudel-Bowl mit knusprigem Tofu', 'Crispy Tofu Vermicelli Bowl', 'tofu reisnudeln salat moehre kraeuter', 'veg'],

  ['bo-nong-da', 'grill-bbq', 'Bò Nóng Trên Đá', 'Rindfleisch von der heißen Platte', 'Sizzling Beef Plate', 'rind bohnen paprika dunklesauce reis'],
  ['ca-hoi-teriyaki', 'grill-bbq', 'Cá Hồi Sốt Teriyaki', 'Lachs Teriyaki', 'Salmon Teriyaki', 'lachs teriyaki gemuese salat reis'],

  ['sushi-chien-gion', 'sushi-sashimi', 'Sushi Cuộn Chiên Giòn', 'Frittierte Sushi-Rollen', 'Crispy Fried Sushi Rolls', 'reis panade teriyaki chilisauce gemuese'],

  ['rau-cu-xao', 'vegetarisch', 'Rau Củ Xào', 'Gebratenes Gemüse', 'Stir-fried Vegetables', 'brokkoli zucchini paprika bohnen pilze', 'veg'],
  ['dau-phu-niu', 'vegetarisch', 'Đậu Phụ Niêu Đất', 'Tofu im Tontopf', 'Claypot Tofu', 'tofu brokkoli gemuese lauch reis', 'veg'],
  ['tau-hu-trung-op-la', 'vegetarisch', 'Tô Đậu Phụ Trứng Ốp La', 'Tofu-Bowl mit Spiegelei', 'Tofu Bowl with Fried Egg', 'tofu ei brokkoli bohnen paprika pilze'],

  ['nem-ran', 'vorspeisen', 'Nem Rán', 'Frühlingsrollen', 'Spring Rolls', 'teig gemuese chilisauce moehre'],
  ['hoanh-thanh-chien', 'vorspeisen', 'Hoành Thánh Chiên', 'Knusprige Wan Tan', 'Fried Wontons', 'teig chilisauce salat'],
  ['xiu-mai', 'vorspeisen', 'Xíu Mại Hấp', 'Gedämpfte Dim Sum (Siu Mai)', 'Steamed Siu Mai', 'teig sojasauce lauch'],
  ['tom-chien-com', 'vorspeisen', 'Tôm Chiên Giòn', 'Knusprige Garnelen', 'Crispy Prawns', 'garnelen panade salat chilisauce'],
  ['ga-chien-gion', 'vorspeisen', 'Gà Viên Chiên Giòn', 'Knusprige Hähnchenbällchen', 'Crispy Chicken Bites', 'haehnchen panade mayo teriyaki'],
  ['goi-xoai-tom', 'vorspeisen', 'Gỏi Xoài Tôm', 'Mangosalat mit Garnelen', 'Mango Salad with Prawns', 'mango garnelen gurke tomate kraeuter'],
  ['edamame', 'vorspeisen', 'Đậu Nành Edamame', 'Edamame', 'Edamame', 'edamame salz', 'veg'],
  ['khoai-lang-chien', 'vorspeisen', 'Khoai Lang Chiên', 'Süßkartoffel-Pommes', 'Sweet Potato Fries', 'suesskartoffel mayo'],
  ['dau-que-xao', 'vorspeisen', 'Đậu Que Xào', 'Gebratene grüne Bohnen', 'Stir-fried Green Beans', 'bohnen lauch knoblauch', 'veg'],
  ['cai-thia-xao-toi', 'vorspeisen', 'Cải Thìa Xào Tỏi', 'Pak Choi mit Knoblauch', 'Garlic Pak Choi', 'paksoi knoblauch sojasauce', 'veg'],

  ['banh-xoai', 'desserts', 'Bánh Xoài', 'Mango-Teigtäschchen', 'Mango Dumplings', 'mango schoko orange minze', 'veg'],
  ['chuoi-chien', 'desserts', 'Chuối Chiên', 'Gebackene Banane', 'Fried Banana', 'banane panade nuss orange minze', 'veg'],
]

export const photoDishes: MenuItemSeed[] = ROWS.map(
  ([slug, category, nameVi, nameDe, nameEn, keys, flag], i) => {
    const ingredients = ingredientList(keys)
    return {
      slug,
      category,
      nameVi,
      nameDe,
      nameEn,
      ...describe(ingredients),
      ingredients,
      priceCents: 0,
      thumbnail: photoPath(slug),
      poster: photoPath(slug),
      video: null,
      isBestseller: false,
      isVegetarian: flag === 'veg',
      spicyLevel: flag === 'spicy' ? 'MEDIUM' : 'NONE',
      calories: null,
      preparationMinutes: null,
      rating: 0,
      ratingCount: 0,
      allergenCodes: [],
      isSignature: false,
      isAvailable: true,
      sortOrder: 20 + i,
    }
  },
)

/** Ingredient lists for the dishes that were on the menu before the photos. */
export const INGREDIENTS_BY_SLUG: Record<string, string> = {
  'bun-bo-hue': 'rind reisnudeln bruehe chili kraeuter limette',
  'com-tam-suon': 'reis gurke tomate lauch',
  'sushi-set-premium': 'reis lachs gurke sojasauce',
  'banh-xeo': 'teig garnelen kraeuter salat chilisauce',
  'bun-cha-ha-noi': 'reisnudeln kraeuter salat chilisauce',
  'ca-phe-viet': 'kaffee kondensmilch',
  'pho-ga': 'haehnchen reisnudeln bruehe lauch koriander',
  'pho-chay': 'tofu pilze reisnudeln bruehe gemuese',
  'goi-cuon-chay': 'reispapier tofu reisnudeln salat kraeuter',
  'goi-cuon-tom': 'reispapier garnelen reisnudeln salat kraeuter chilisauce',
  'sashimi-lachs': 'lachs sojasauce',
  'che-ba-mau': 'suessebohnen gelee kokosmilch',
  'tra-sen': 'lotustee',
}

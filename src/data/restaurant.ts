export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://shreerampavitrabhojanalaya.in";

export interface MenuItem {
  id: number;
  name: string;
  englishName: string;
  description: string;
  category: MenuCategory;
  image: string;
  featured?: boolean;
}

export type MenuCategory =
  | "Paneer Special"
  | "Mashala Special"
  | "Sada/Seasonal Sabji"
  | "Roti/Nan/Paratha"
  | "Rice"
  | "Salad/Papad"
  | "Raita/Lassi/Chach"
  | "Thali";

export const menuCategories: readonly ("All" | MenuCategory)[] = [
  "All",
  "Paneer Special",
  "Mashala Special",
  "Sada/Seasonal Sabji",
  "Roti/Nan/Paratha",
  "Rice",
  "Salad/Papad",
  "Raita/Lassi/Chach",
  "Thali",
];

export const categoryLabels: Record<"All" | MenuCategory, string> = {
  All: "All Dishes",
  "Paneer Special": "Paneer Special",
  "Mashala Special": "Masala Special",
  "Sada/Seasonal Sabji": "Sada & Seasonal Sabji",
  "Roti/Nan/Paratha": "Roti, Naan & Paratha",
  Rice: "Rice & Biryani",
  "Salad/Papad": "Salad & Papad",
  "Raita/Lassi/Chach": "Raita, Lassi & Chach",
  Thali: "Special Thalis",
};

export const menuItems: MenuItem[] = [
  // Paneer Special
  {
    id: 1,
    name: "श्री राम स्पेशल पनीर",
    englishName: "Shree Ram Special Paneer",
    description: "Rich and creamy signature house special paneer dish",
    category: "Paneer Special",
    image: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041902/ramspecial_gzg6lo.png",
    featured: true,
  },
  {
    id: 2,
    name: "काजू पनीर",
    englishName: "Kaju Paneer",
    description: "Paneer cooked with rich roasted cashew gravy",
    category: "Paneer Special",
    image: "https://i.ytimg.com/vi/473t-TdWKuo/maxresdefault.jpg",
    featured: true,
  },
  {
    id: 3,
    name: "काजू करी",
    englishName: "Kaju Curry",
    description: "Cashew curry rich, velvety, and mildly spiced",
    category: "Paneer Special",
    image: "https://i0.wp.com/vegehomecooking.com/wp-content/uploads/2024/02/KajuMasala29.jpg?resize=700%2C700&ssl=1",
  },
  {
    id: 4,
    name: "कड़ाही पनीर",
    englishName: "Kadhai Paneer",
    description: "Paneer cooked with crunchy capsicum and aromatic spices",
    category: "Paneer Special",
    image: "https://www.whiskaffair.com/wp-content/uploads/2020/08/Kadai-Paneer-2-3.jpg",
    featured: true,
  },
  {
    id: 5,
    name: "पनीर भुर्जी",
    englishName: "Paneer Bhurji",
    description: "Freshly grated paneer tossed with onion, tomato, and masala",
    category: "Paneer Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4eUPIxCrX2W6nU4DQy_1_oB2LA33u_OZslv2-Z7IxH2M5pP_kBFvqcdc&s=10",
  },
  {
    id: 6,
    name: "शाही पनीर",
    englishName: "Shahi Paneer",
    description: "Royal paneer curry with smooth cream and aromatic spices",
    category: "Paneer Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsAw5JTAntU9lN3iq9ITE3il1N9_k0wTju_OITjp66cyKu4r9Tp87pJXEEIlgh5dCj6MADPvdBYvxKNIkC06fI4N7us7d9z7PXlF2mR8&s=10",
    featured: true,
  },
  {
    id: 7,
    name: "खोया पनीर",
    englishName: "Khoya Paneer",
    description: "Soft paneer simmered in rich traditional khoya gravy",
    category: "Paneer Special",
    image: "https://thisthatmore.blog/wp-content/uploads/2021/12/shahi-paneer-recipe-5-1.jpg",
  },
  {
    id: 8,
    name: "मटर पनीर",
    englishName: "Matar Paneer",
    description: "Homestyle paneer with tender green peas curry",
    category: "Paneer Special",
    image: "https://indianshealthyrecipes.com/wp-content/uploads/2024/07/ShahiPaneer-3.jpg",
  },
  {
    id: 9,
    name: "पनीर कोफ्ता",
    englishName: "Paneer Kofta",
    description: "Golden paneer dumplings served in creamy golden gravy",
    category: "Paneer Special",
    image: "https://carveyourcraving.com/wp-content/uploads/2021/09/Best-Malai-Kofta-recipe-500x375.jpg",
  },
  {
    id: 10,
    name: "पालक पनीर",
    englishName: "Palak Paneer",
    description: "Fresh paneer cubes in velvety tempered spinach puree",
    category: "Paneer Special",
    image: "https://www.cookwithmanali.com/wp-content/uploads/2019/08/Palak-Paneer-500x500.jpg",
  },
  {
    id: 11,
    name: "छोला पनीर",
    englishName: "Chhola Paneer",
    description: "Spiced chickpeas paired with soft fresh paneer",
    category: "Paneer Special",
    image: "https://i.ytimg.com/vi/yePfexqJIPo/maxresdefault.jpg",
  },
  {
    id: 12,
    name: "पनीर प्याज",
    englishName: "Paneer Pyaaz",
    description: "Paneer sautéed with caramelized onions and house spices",
    category: "Paneer Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_Q3MwUzetz7l3cr5z64STyZks63Mfsl9tZA&s",
  },
  {
    id: 13,
    name: "पनीर मसाला",
    englishName: "Paneer Masala",
    description: "Classic spicy North Indian paneer curry",
    category: "Paneer Special",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/02/paneer-curry-recipe.jpg",
  },
  {
    id: 14,
    name: "पनीर बटर मसाला",
    englishName: "Paneer Butter Masala",
    description: "Cottage cheese simmered in rich buttery tomato gravy",
    category: "Paneer Special",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2014/11/paneer-butter-masala-recipe-2.jpg",
  },
  {
    id: 15,
    name: "मिक्स वेज",
    englishName: "Mix Veg",
    description: "Seasonal garden vegetables cooked in savory Indian masala",
    category: "Paneer Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVCCaaMnkmG1zNGBAF_U4XkkrB0he6-xaj5g&s",
  },
  {
    id: 16,
    name: "हांडी पनीर",
    englishName: "Handi Paneer",
    description: "Slow-cooked handi style paneer with traditional tempering",
    category: "Paneer Special",
    image: "https://enjoyinfourseason.com/wp-content/uploads/2022/05/Fourseason-HANDI-PANEER.jpg",
  },
  {
    id: 17,
    name: "पनीर लवाबादर",
    englishName: "Paneer Lababdar",
    description: "Paneer in luscious creamy tomato and spice gravy",
    category: "Paneer Special",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/01/paneer-lababdar.jpg",
  },
  {
    id: 18,
    name: "पनीर टिक्का लवाबादर",
    englishName: "Paneer Tikka Lababdar",
    description: "Char-grilled paneer tikka finished in rich lababdar gravy",
    category: "Paneer Special",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/01/paneer-lababdar.jpg",
  },
  {
    id: 19,
    name: "पनीर मशरूम",
    englishName: "Paneer Mushroom",
    description: "Tender mushrooms and paneer in silky spiced gravy",
    category: "Paneer Special",
    image: "https://img.clearcals.com/recipes/8a9ee3789e70f132a108f18ed267916350541b7e/medium.jpg",
  },

  // Mashala Special
  {
    id: 20,
    name: "सेव मसाला",
    englishName: "Sev Masala",
    description: "Crispy gram-flour sev simmered in spiced Rajasthani curry",
    category: "Mashala Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShj-DTOHIiIHoyLET-4umJO3lul8_up7IjfA&s",
  },
  {
    id: 21,
    name: "मशरूम मसाला",
    englishName: "Mushroom Masala",
    description: "Fresh button mushrooms in rich onion-tomato masala",
    category: "Mashala Special",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/12/mushroom-curry-recipe-indian.jpg",
  },
  {
    id: 22,
    name: "गट्टा मसाला",
    englishName: "Gatta Masala",
    description: "Authentic Rajasthani gram-flour dumplings in spiced curry",
    category: "Mashala Special",
    image: "https://i.ytimg.com/vi/1PwGZLIXTYE/maxresdefault.jpg",
  },
  {
    id: 23,
    name: "चना मसाला",
    englishName: "Chana Masala",
    description: "Tangy and aromatic North Indian chickpea curry",
    category: "Mashala Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-CoaPS55AffvqyQiKmwHbcu4PWkR-VCTOgQ&s",
  },
  {
    id: 24,
    name: "गोभी मसाला",
    englishName: "Gobhi Masala",
    description: "Cauliflower florets cooked in warm homestyle spices",
    category: "Mashala Special",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRuFo94odxN8BQ2clCScncNBdcOX8d1HWzHw&s",
  },
  {
    id: 25,
    name: "पालक मसाला",
    englishName: "Palak Masala",
    description: "Nutritious spinach curry tempered with garlic and cumin",
    category: "Mashala Special",
    image: "https://lh3.googleusercontent.com/KklPZoUm34kmo7UgoCE2wyErK7bk5h8cnIabu5h5xu8jdVzv6yZG1jvnLs00h3tYo-Z33A91KIpWK1sz-bxwrQ97aSb3g5yDuQ",
  },
  {
    id: 26,
    name: "मटर मसाला",
    englishName: "Matar Masala",
    description: "Sweet green peas simmered in flavorful spice blend",
    category: "Mashala Special",
    image: "/images/dishes/matar-masala.jpg",
  },
  {
    id: 27,
    name: "आलू मसाला",
    englishName: "Aloo Masala",
    description: "Classic spiced potato curry crafted with whole spices",
    category: "Mashala Special",
    image: "https://untoldrecipesbynosheen.com/wp-content/uploads/2020/09/aloo-masala-featured.jpg",
  },
  {
    id: 28,
    name: "भिंडी मसाला",
    englishName: "Bhindi Masala",
    description: "Tender okra stir-fried with onions and tangy dry spices",
    category: "Mashala Special",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/05/bhindi-masala-recipe.jpg",
  },

  // Sada/Seasonal Sabji
  {
    id: 29,
    name: "मटर मशरूम",
    englishName: "Matar Mushroom",
    description: "Green peas with fresh mushroom in savory curry",
    category: "Sada/Seasonal Sabji",
    image: "https://static.toiimg.com/photo/75534551.cms",
  },
  {
    id: 30,
    name: "मलाई मटर",
    englishName: "Malai Matar",
    description: "Tender green peas cooked in rich creamy sauce",
    category: "Sada/Seasonal Sabji",
    image: "https://i0.wp.com/pistachiodoughnut.com/wp-content/uploads/2023/01/IMG_3786_jpg.jpg?resize=800%2C840&ssl=1",
  },
  {
    id: 31,
    name: "मलाई प्याज",
    englishName: "Malai Pyaaz",
    description: "Traditional Rajasthani onion curry in rich cream base",
    category: "Sada/Seasonal Sabji",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6LTZyzcNjA_xs_GjWityvmfgNvWQPG1ptvQ&s",
  },
  {
    id: 32,
    name: "मलाई कोफ्ता",
    englishName: "Malai Kofta",
    description: "Melt-in-mouth kofta balls in mild creamy gravy",
    category: "Sada/Seasonal Sabji",
    image: "https://i0.wp.com/thetwincookingproject.net/wp-content/uploads/2020/03/Malai-Kofta-7.jpg?fit=1667%2C2500&ssl=1",
  },
  {
    id: 33,
    name: "दम आलू",
    englishName: "Dum Aloo",
    description: "Baby potatoes slow-cooked in spiced aromatic gravy",
    category: "Sada/Seasonal Sabji",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/dum-aloo-recipe.jpg",
  },
  {
    id: 34,
    name: "दाल फ्राई",
    englishName: "Dal Fry",
    description: "Comforting yellow lentils tempered with cumin and herbs",
    category: "Sada/Seasonal Sabji",
    image: "https://www.whiskaffair.com/wp-content/uploads/2020/04/North-Indian-Homestyle-Toor-Dal-2-3.jpg",
  },
  {
    id: 35,
    name: "बटर दाल फ्राई",
    englishName: "Butter Dal Fry",
    description: "Homestyle yellow dal enriched with pure butter tadka",
    category: "Sada/Seasonal Sabji",
    image: "https://www.ohmyveg.co.uk/wp-content/uploads/2024/11/Dal-Bukhara-500x500.jpg",
  },
  {
    id: 36,
    name: "दाल मखानी",
    englishName: "Dal Makhani",
    description: "Slow-simmered black lentils with butter and cream",
    category: "Sada/Seasonal Sabji",
    image: "https://www.kannammacooks.com/wp-content/uploads/maa-ki-dal-kaali-dal-black-dal.jpg",
    featured: true,
  },
  {
    id: 37,
    name: "दाल तड़का",
    englishName: "Dal Tadka",
    description: "Aromatic lentils topped with sizzling desi ghee tempering",
    category: "Sada/Seasonal Sabji",
    image: "https://aromaticessence.co/wp-content/uploads/2022/01/toor_dal_featured.jpg",
  },
  {
    id: 38,
    name: "लहसुन चटनी",
    englishName: "Lahsun Chutney",
    description: "Fiery authentic Rajasthani hand-ground garlic chutney",
    category: "Sada/Seasonal Sabji",
    image: "https://www.whiskaffair.com/wp-content/uploads/2014/12/Garlic-Chutney-3.jpg",
  },
  {
    id: 39,
    name: "टमाटर चटनी",
    englishName: "Tamatar Chutney",
    description: "Sweet and tangy roasted tomato chutney",
    category: "Sada/Seasonal Sabji",
    image: "https://lh4.googleusercontent.com/proxy/MtdTkUeNvV9sNbUF9h5dkgpPzKWvLxnosJ9lGk_Z64MxEUf5Ifn356jr5q7I6r3sihWsVexlzPc2Jot_-jgubkAdx1MG8vY8ZMpXgwYexLbktPpiia1qIl9tUy5SOR5yUNy5NA",
  },
  {
    id: 40,
    name: "सेव टमाटर",
    englishName: "Sev Tamatar",
    description: "Famous tangy tomato curry topped with crisp sev",
    category: "Sada/Seasonal Sabji",
    image: "https://thewhiskaddict.com/wp-content/uploads/2024/12/IMG_1265-scaled.jpg",
  },
  {
    id: 41,
    name: "सेव भाज़ी",
    englishName: "Sev Bhaji",
    description: "Hearty mix vegetable and sev preparation",
    category: "Sada/Seasonal Sabji",
    image: "https://b.zmtcdn.com/data/dish_photos/fc4/53ae54a4cbc2c558cfd804171f001fc4.png",
  },
  {
    id: 42,
    name: "दही फ्राई",
    englishName: "Dahi Fry",
    description: "Tempered spiced curd curry with curry leaves and cumin",
    category: "Sada/Seasonal Sabji",
    image: "/images/dishes/dahi-fry.jpg",
  },
  {
    id: 43,
    name: "भिंडी फ्राई",
    englishName: "Bhindi Fry",
    description: "Crisp pan-fried okra tossed with mild spices",
    category: "Sada/Seasonal Sabji",
    image: "https://yourfoodfantasy.com/wp-content/webpc-passthru.php?src=https://yourfoodfantasy.com/wp-content/uploads/2017/03/bhindi-masala-recipe-your-food-fantasy.jpg&nocache=1",
  },
  {
    id: 44,
    name: "आलू छोला",
    englishName: "Aloo Chhola",
    description: "Wholesome potato and chickpea homestyle curry",
    category: "Sada/Seasonal Sabji",
    image: "https://cdn.jhattse.com/resize?width=640&url=https://jhattse.com/api/v1/file/?key=images/product/114269/107646/Z88XML39_OIP-(3).jpeg&quality=75&type=webp",
  },
  {
    id: 45,
    name: "आलू मटर",
    englishName: "Aloo Matar",
    description: "Comforting potato and green peas gravy",
    category: "Sada/Seasonal Sabji",
    image: "https://mygoodfoodworld.com/wp-content/uploads/2022/11/aloo-matar-recipe-served-with-salad.jpg",
  },
  {
    id: 46,
    name: "आलू टमाटर",
    englishName: "Aloo Tamatar",
    description: "Simple pure vegetarian potato and tomato curry",
    category: "Sada/Seasonal Sabji",
    image: "https://theflavorbells.com/wp-content/uploads/2022/09/aloo-tamatar-ki-sabzi-1.jpg",
  },
  {
    id: 47,
    name: "आलू गोभी",
    englishName: "Aloo Gobhi",
    description: "Dry spiced cauliflower and potato stir-fry",
    category: "Sada/Seasonal Sabji",
    image: "https://shwetainthekitchen.com/wp-content/uploads/2024/01/aloo-gobi.jpg",
  },
  {
    id: 48,
    name: "पालक टमाटर",
    englishName: "Palak Tamatar",
    description: "Fresh spinach sautéed with ripe tomatoes",
    category: "Sada/Seasonal Sabji",
    image: "https://img-global.cpcdn.com/recipes/a8ef7f6bf32ce62c/680x781cq80/%E0%A4%AA%E0%A4%B2%E0%A4%95-%E0%A4%9F%E0%A4%AE%E0%A4%9F%E0%A4%B0-%E0%A4%95-%E0%A4%B8%E0%A4%AC%E0%A4%9C-palak-tamatar-ki-sabzi-recipe-in-hindi-%E0%A4%B0%E0%A4%B8%E0%A4%AA-%E0%A4%AE%E0%A4%96%E0%A4%AF-%E0%A4%A4%E0%A4%B8%E0%A4%B5%E0%A4%B0.jpg",
  },
  {
    id: 49,
    name: "बेसन गट्टा",
    englishName: "Besan Gatta",
    description: "Traditional Rajasthani gram-flour gatta curry",
    category: "Sada/Seasonal Sabji",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW3vLxm2z3M5IgsExJ6xEKrWQSSc25hoP_MA&s",
  },
  {
    id: 50,
    name: "आलू पालक",
    englishName: "Aloo Palak",
    description: "Healthy potatoes cooked with fresh garden spinach",
    category: "Sada/Seasonal Sabji",
    image: "https://www.closetcooking.com/wp-content/uploads/2009/07/Palak-Paneer-500.jpg",
  },
  {
    id: 51,
    name: "गाजर मटर",
    englishName: "Gajar Matar",
    description: "Seasonal sweet carrots and green peas sabzi",
    category: "Sada/Seasonal Sabji",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNwLhBMTRv0d3l0KUqgmp8a8forGSNd6dKdA&s",
  },
  {
    id: 52,
    name: "आलू प्याज",
    englishName: "Aloo Pyaaz",
    description: "Homestyle potato and onion sabzi with cumin",
    category: "Sada/Seasonal Sabji",
    image: "https://i2.wp.com/whatscookingmom.in/wp-content/uploads/2012/01/aloo-pyaz-ki-sabji.jpg?fit=1200%2C800&ssl=1",
  },
  {
    id: 53,
    name: "आलू जीरा",
    englishName: "Aloo Jeera",
    description: "Roasted cumin-tempered potatoes with coriander",
    category: "Sada/Seasonal Sabji",
    image: "https://www.theloveofspice.com/wp-content/uploads/2022/04/jeera-aloo.jpg",
  },

  // Roti/Nan/Paratha
  {
    id: 54,
    name: "तवा रोटी सादा",
    englishName: "Plain Tawa Roti",
    description: "Soft whole-wheat flatbread cooked fresh on hot tawa",
    category: "Roti/Nan/Paratha",
    image: "https://www.simplyrecipes.com/thmb/kfKdjryQIBH-MkGQXqN9mSfu-Yc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Roti-LEAD-3-38a1295fbb884aaabd42a34bcad9ea82.jpg",
  },
  {
    id: 55,
    name: "तवा बटर रोटी",
    englishName: "Butter Tawa Roti",
    description: "Soft tawa phulka brushed generously with fresh butter",
    category: "Roti/Nan/Paratha",
    image: "https://www.spiceupthecurry.com/wp-content/uploads/2022/05/phulka-roti-recipe-1.jpg",
  },
  {
    id: 56,
    name: "तंदूरी रोटी सादा",
    englishName: "Plain Tandoori Roti",
    description: "Crisp clay-oven baked whole wheat tandoori roti",
    category: "Roti/Nan/Paratha",
    image: "https://cdn.mos.cms.futurecdn.net/z9yrzoMFd7hcFnvjzNjv5P.jpg",
  },
  {
    id: 57,
    name: "तंदूरी बटर रोटी",
    englishName: "Butter Tandoori Roti",
    description: "Char-kissed tandoori roti glazed with butter",
    category: "Roti/Nan/Paratha",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/09/tandoori-roti-recipe.jpg",
  },
  {
    id: 58,
    name: "लच्छा पराठा",
    englishName: "Lachha Paratha",
    description: "Flaky multi-layered crispy golden paratha",
    category: "Roti/Nan/Paratha",
    image: "https://simpleindianmeals.com/wp-content/uploads/2022/11/Lacha-Paratha.jpg",
  },
  {
    id: 59,
    name: "प्लेन नान",
    englishName: "Plain Naan",
    description: "Pillowy soft clay-oven baked naan bread",
    category: "Roti/Nan/Paratha",
    image: "https://cdn.jhattse.com/resize?width=640&url=https://jhattse.com/api/v1/file/?key=images/product/107174/102674/ZUIW7EEH_OIP-(2).jpeg&quality=75&type=webp",
  },
  {
    id: 60,
    name: "बटर नान",
    englishName: "Butter Naan",
    description: "Fluffy tandoori naan finished with melted butter",
    category: "Roti/Nan/Paratha",
    image: "https://orders.popskitchen.in/storage/2024/09/image-68.png",
  },
  {
    id: 61,
    name: "मिस्सी रोटी",
    englishName: "Missi Roti",
    description: "Savory spiced gram-flour and wheat traditional roti",
    category: "Roti/Nan/Paratha",
    image: "https://img-global.cpcdn.com/steps/0dcaeb49b7fc029a/400x400cq80/photo.jpg",
  },
  {
    id: 62,
    name: "आलू पराठा तवा",
    englishName: "Tawa Aloo Paratha",
    description: "Stuffed spiced potato flatbread pan-roasted on tawa",
    category: "Roti/Nan/Paratha",
    image: "https://cdn.uengage.io/uploads/28289/image-731962-1746427340.jpeg",
  },
  {
    id: 63,
    name: "आलू पराठा तंदूरी",
    englishName: "Tandoori Aloo Paratha",
    description: "Crisp tandoor-baked potato stuffed paratha",
    category: "Roti/Nan/Paratha",
    image: "https://pipingpotcurry.com/wp-content/uploads/2022/11/Aloo-Paratha-Homemade-Recipe-Piping-Pot-Curry.jpg",
  },
  {
    id: 64,
    name: "गार्लिक नान",
    englishName: "Garlic Naan",
    description: "Tandoori naan topped with roasted garlic and coriander",
    category: "Roti/Nan/Paratha",
    image: "https://thebellyrulesthemind.net/wp-content/uploads/2020/09/Garlic-Naan-3.jpg",
  },
  {
    id: 65,
    name: "स्टफ नान",
    englishName: "Stuffed Naan",
    description: "Soft naan filled with savory spiced stuffing",
    category: "Roti/Nan/Paratha",
    image: "https://i2.wp.com/www.vegrecipesofindia.com/wp-content/uploads/2016/09/paneer-kulcha-recipe.jpg",
  },
  {
    id: 66,
    name: "पनीर पराठा",
    englishName: "Paneer Paratha",
    description: "Generously stuffed grated paneer and herb paratha",
    category: "Roti/Nan/Paratha",
    image: "https://www.whiskaffair.com/wp-content/uploads/2022/07/Aloo-Paneer-Paratha-2-3.jpg",
  },
  {
    id: 67,
    name: "गोभी पराठा",
    englishName: "Gobhi Paratha",
    description: "Wholesome spiced cauliflower stuffed flatbread",
    category: "Roti/Nan/Paratha",
    image: "/images/dishes/gobhi-paratha.jpg",
  },
  {
    id: 68,
    name: "कश्मीरी नान",
    englishName: "Kashmiri Naan",
    description: "Mildly sweet naan enriched with dry fruits and nuts",
    category: "Roti/Nan/Paratha",
    image: "https://cdn.tasteatlas.com/images/dishes/c52267822d004898adf1bafd47fedfad.jpg?w=600",
  },

  // Rice
  {
    id: 69,
    name: "प्लेन राइस",
    englishName: "Plain Steamed Rice",
    description: "Fluffy aromatic steamed basmati rice",
    category: "Rice",
    image: "https://media.istockphoto.com/id/491090528/photo/cooked-rice.jpg?s=612x612&w=0&k=20&c=WNeDEUEioyyk6FQZQrVMrtFMDVdtbwtK951eZ8q5FNY=",
  },
  {
    id: 70,
    name: "जीरा राइस",
    englishName: "Jeera Rice",
    description: "Basmati rice tempered with fragrant roasted cumin",
    category: "Rice",
    image: "https://5.imimg.com/data5/GX/YE/YA/SELLER-2533668/plain-rice-500x500.PNG",
  },
  {
    id: 71,
    name: "वेज पुलाव",
    englishName: "Veg Pulao",
    description: "Fragrant rice cooked with colorful garden vegetables",
    category: "Rice",
    image: "https://www.indianveggiedelight.com/wp-content/uploads/2019/07/veg-pulao-featured.jpg",
  },
  {
    id: 72,
    name: "वेज बिरयानी",
    englishName: "Veg Biryani",
    description: "Layered aromatic basmati rice with whole spices and veggies",
    category: "Rice",
    image: "https://theartisticcook.com/wp-content/uploads/2024/01/Vegetablebiryani1.jpg",
  },
  {
    id: 73,
    name: "हैदराबादी बिरयानी",
    englishName: "Hyderabadi Veg Biryani",
    description: "Rich dum-style spiced vegetarian Hyderabadi biryani",
    category: "Rice",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/biryani-rice-kuska-recipe.jpg",
  },
  {
    id: 74,
    name: "पनीर पुलाव",
    englishName: "Paneer Pulao",
    description: "Aromatic basmati rice tossed with golden paneer cubes",
    category: "Rice",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/07/paneer-pulao-recipe.jpg",
  },
  {
    id: 75,
    name: "मटर पुलाव",
    englishName: "Matar Pulao",
    description: "Light fragrant rice cooked with sweet green peas",
    category: "Rice",
    image: "https://www.indianveggiedelight.com/wp-content/uploads/2017/10/instant-pot-green-peas-pulao-featured.jpg",
  },
  {
    id: 76,
    name: "मसाला राइस",
    englishName: "Masala Rice",
    description: "Savory spiced rice stir-fried with herbs and spices",
    category: "Rice",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKwGBuEsP9TAnFHTAatd7l4CqiMkHI_M5qGw&s",
  },

  // Salad/Papad
  {
    id: 77,
    name: "ग्रीन सलाद",
    englishName: "Green Salad",
    description: "Crisp seasonal cucumber, carrot, tomato, and lemon platter",
    category: "Salad/Papad",
    image: "/images/dishes/green-salad.jpg",
  },
  {
    id: 78,
    name: "टमाटर सलाद",
    englishName: "Tomato Salad",
    description: "Freshly sliced ripe tomatoes seasoned with chaat masala",
    category: "Salad/Papad",
    image: "https://www.allrecipes.com/thmb/LfbpQFfVUPPMhRX_RYq0GorAIHQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/222659-tomato-mozzarella-salad-4x3-b7b7b2ae2218495983f06d761429d5e3-1b0000ca19c040e28c340aaad8be70b8.jpg",
  },
  {
    id: 79,
    name: "ऑनियन सलाद",
    englishName: "Onion Salad",
    description: "Crisp onion rings tossed with lemon and tangy spices",
    category: "Salad/Papad",
    image: "https://www.indianveggiedelight.com/wp-content/uploads/2023/01/indian-onion-salad-featured.jpg",
  },
  {
    id: 80,
    name: "सादा पापड़",
    englishName: "Plain Roasted Papad",
    description: "Light crispy roasted traditional lentil papad",
    category: "Salad/Papad",
    image: "https://5.imimg.com/data5/EE/OS/NY/SELLER-41808417/plain-papad-500x500.jpg",
  },
  {
    id: 81,
    name: "फ्राई पापड़",
    englishName: "Fried Papad",
    description: "Golden crispy fried papad accompaniment",
    category: "Salad/Papad",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ87Q5cwylpmIghWnbAJ9Sr693Uf_0WHZ1kdQ&s",
  },
  {
    id: 82,
    name: "मसाला पापड़",
    englishName: "Masala Papad",
    description: "Crispy papad topped with onion, tomato, coriander & spices",
    category: "Salad/Papad",
    image: "https://www.whiskaffair.com/wp-content/uploads/2020/09/Masala-Papad-2-3.jpg",
  },

  // Raita/Lassi/Chach
  {
    id: 83,
    name: "दही",
    englishName: "Fresh Curd",
    description: "Cool, creamy, freshly set homemade curd",
    category: "Raita/Lassi/Chach",
    image: "https://5.imimg.com/data5/MJ/VV/GM/ANDROID-57269714/product-jpeg-500x500.jpg",
  },
  {
    id: 84,
    name: "बुंदी रायता",
    englishName: "Boondi Raita",
    description: "Refreshing whipped curd with crisp spiced boondi",
    category: "Raita/Lassi/Chach",
    image: "https://www.cookwithmanali.com/wp-content/uploads/2022/04/Boondi-Raita.jpg",
  },
  {
    id: 85,
    name: "वेज रायता",
    englishName: "Veg Raita",
    description: "Cooling yogurt mixed with finely chopped garden veggies",
    category: "Raita/Lassi/Chach",
    image: "https://enjoyinfourseason.com/wp-content/uploads/2022/05/Fourseason-MIX-VEG-RAITA.jpg",
  },
  {
    id: 86,
    name: "मीठी लस्सी",
    englishName: "Sweet Lassi",
    description: "Thick chilled churned sweet yogurt drink",
    category: "Raita/Lassi/Chach",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/lassi-recipe.jpg",
  },
  {
    id: 87,
    name: "नमकीन लस्सी",
    englishName: "Salted Lassi",
    description: "Refreshing salted lassi with roasted cumin",
    category: "Raita/Lassi/Chach",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBTuaerAHNuOGI9N092Fb9Onww5MYusK0vGg&s",
  },
  {
    id: 88,
    name: "छाछ (पैक)",
    englishName: "Packaged Chaach",
    description: "Chilled packaged spiced buttermilk",
    category: "Raita/Lassi/Chach",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLqGY-rlIgnGLNVvLi7LlrG9viX7Dh8GvZIQ&s",
  },
  {
    id: 89,
    name: "छाछ गिलास",
    englishName: "Fresh Masala Chaach",
    description: "Tall glass of fresh spiced buttermilk with mint & cumin",
    category: "Raita/Lassi/Chach",
    image: "https://media-cdn.tripadvisor.com/media/photo-s/13/9f/bc/f6/masala-chach-or-butter.jpg",
  },

  // Thali
  {
    id: 90,
    name: "राजस्थानी थाली",
    englishName: "Rajasthani Thali",
    description: "पनीर सब्जी, गट्टा मसाला, दाल फ्राई, रायता, चावल, 1 लच्छा पराठा, 2 बटर रोटी, सलाद",
    category: "Thali",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPgjAHJdS0BG9HKyeAYjtt9qG1gdp9ldfwCYkeDFGi2CbTEAlrBExKAHBhAKYMKFnt124&usqp=CAU",
    featured: true,
  },
  {
    id: 91,
    name: "स्पेशल थाली",
    englishName: "Shree Ram Special Thali",
    description: "शाही पनीर, मिक्स वेज, दाल मक्खानी, रायता, वेज पुलाव, 1 बटर नान, 1 मिस्सी रोटी, सलाद, पापड़, अचार",
    category: "Thali",
    image: "https://i.pinimg.com/736x/5c/b2/69/5cb269a6facd3d6e8b758279b9cdc74f.jpg",
    featured: true,
  },
];

export const restaurantInfo = {
  name: "श्री राम पवित्र भोजनालय",
  englishName: "Shree Ram Pavitra Bhojanalaya",
  tagline: "Pure Vegetarian Restaurant • Serving Since 35+ Years",
  shortDescription:
    "Experience authentic Indian & Rajasthani vegetarian cuisine prepared with love, hygiene, and generational recipes for over 35 years.",
  fullDescription: [
    "Shree Ram Pavitra Bhojanalaya is a family-owned restaurant that has been serving authentic Indian vegetarian cuisine for over 35 years. We believe in serving food that is not just delicious, but also pure and prepared with utmost care and devotion.",
    "Our kitchen follows traditional cooking methods passed down through generations, ensuring that every dish retains its authentic homestyle flavor. We use only the finest quality ingredients, sourced from trusted suppliers, and every meal is cooked fresh daily.",
    "At Shree Ram Pavitra Bhojanalaya, we understand that food is not just about satisfying hunger, but about bringing families and travelers together. Our warm hospitality, spacious family hall, and open-air seating make every meal memorable.",
    "We are committed to maintaining the highest standards of cleanliness and hygiene, making sure that every dish leaving our kitchen is prepared in a pure and sacred environment—just as the name 'Pavitra' (pure) suggests.",
  ],
  contact: {
    phone: "+91 9358752231",
    phoneRaw: "919358752231",
    whatsapp: "+91 9358752231",
    email: "sharmadhaba2231@gmail.com",
    address: "Benar Rd, Sarna Doongar, Jaipur, Rajasthan 302012",
    shortAddress: "Benar Rd, Sarna Doongar, Rajasthan 302012",
    hours: "11:00 AM – 11:45 PM (All Days)",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=27.0101834,75.7166008+(Shree+Ram+Pavitra+Bhojnalaya)&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=Shree+Ram+Pavitra+Bhojnalaya+Benar+Rd+Sarna+Doongar+Rajasthan+302012",
    googleReviewUrl: "https://g.page/r/Ccq-9z-vKvxfEBM/review",
  },
  galleryImages: [
    {
      id: 1,
      url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041987/familyhall_qbpvdj.jpg",
      title: "Spacious Family Dining Hall",
      alt: "Family dining hall at Shree Ram Pavitra Bhojanalaya",
      tag: "Family Hall",
      focalClass: "object-center",
      isPortraitPoster: false,
    },
    {
      id: 2,
      url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041946/outdoorseating_pqf7op.jpg",
      title: "Open-Air Evening Seating",
      alt: "Outdoor seating area at Shree Ram Pavitra Bhojanalaya",
      tag: "Outdoor Seating",
      focalClass: "object-bottom",
      isPortraitPoster: false,
    },
    {
      id: 3,
      url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754042188/normalhall_inrrae.jpg",
      title: "Comfortable Main Dining Area",
      alt: "Main dining hall interior at Shree Ram Pavitra Bhojanalaya",
      tag: "Main Hall",
      focalClass: "object-bottom",
      isPortraitPoster: false,
    },
    {
      id: 4,
      url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041977/widefront_kn0h6f.jpg",
      title: "Highway Front & Parking",
      alt: "Wide front exterior of Shree Ram Pavitra Bhojanalaya on Benar Road",
      tag: "Exterior",
      focalClass: "object-bottom",
      isPortraitPoster: false,
    },
    {
      id: 5,
      url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041979/front_odlhlu.jpg",
      title: "Warm Welcoming Entrance",
      alt: "Front entrance of Shree Ram Pavitra Bhojanalaya",
      tag: "Entrance",
      focalClass: "object-[center_65%]",
      isPortraitPoster: false,
    },
    {
      id: 6,
      url: "https://res.cloudinary.com/drbuztqdo/image/upload/f_auto,q_auto,w_1200/v1754041917/menufront_pyrdpp.jpg",
      title: "Traditional Pure Veg Kitchen",
      alt: "Menu and kitchen showcase at Shree Ram Pavitra Bhojanalaya",
      tag: "Kitchen & Menu",
      focalClass: "object-center",
      isPortraitPoster: true,
    },
  ],
  testimonials: [
    {
      quote:
        "Best pure veg food on Benar Road! The Shree Ram Special Paneer, soft rotis, and Rajasthani Thali taste just like home—fresh, clean, and full of flavor.",
      author: "Family Diner",
      highlight: "Pure Veg & Homestyle Taste",
    },
    {
      quote:
        "Spotless family hall and very polite hospitality. Whether stopping with family or friends late evening, everything is served piping hot and hygienic.",
      author: "Regular Guest",
      highlight: "Clean Family Dining",
    },
    {
      quote:
        "Authentic Dal Makhani, Gatta Masala, and fresh Masala Chaach. Serving the community with consistent purity and taste for over three decades!",
      author: "Jaipur Local",
      highlight: "35+ Years Trust",
    },
  ],
};

export interface PreOrderItem {
  id: string;
  name: string;
  englishName: string;
  badge: string;
  minGuests: string;
  description: string;
  image: string;
  alt: string;
}

export const preOrderItems: readonly PreOrderItem[] = [
  {
    id: "dal-baati-churma",
    name: "दाल बाटी चूरमा",
    englishName: "Dal Baati Churma",
    badge: "On Pre-Order Only",
    minGuests: "20+ Guests",
    description:
      "Traditional Rajasthani ghee-soaked baked baatis, spiced dal, sweet churma, and garlic chutney — freshly prepared exclusively on advance order for family functions, pujas, and group feasts (not served daily walk-in).",
    image: "/images/dishes/dal-baati-churma.jpg",
    alt: "Authentic Rajasthani Dal Baati Churma thali available on pre-order for 20+ guests at Shree Ram Pavitra Bhojanalaya Jaipur",
  },
  {
    id: "puri-sabji",
    name: "पूरी सब्जी",
    englishName: "Puri Sabji",
    badge: "Bulk / Event Order",
    minGuests: "20+ Guests",
    description:
      "Hot golden puffed pooris paired with homestyle spiced potato & seasonal sabji — ideal for 20+ guests, birthday gatherings, bhandaras, office lunches, and religious ceremonies in Jaipur.",
    image: "/images/dishes/puri-sabji.jpg",
    alt: "Fresh golden Puri Sabji prepared for bulk orders of 20+ people at Shree Ram Pavitra Bhojanalaya Jaipur",
  },
];

export interface LocalArea {
  name: string;
  hindi: string;
  note: string;
}

export const jaipurServiceAreas: readonly LocalArea[] = [
  {
    name: "Benar Road & Sarna Doongar",
    hindi: "बेनाड़ रोड व सरना डूंगर",
    note: "Right on Benar Rd with easy highway parking & family hall",
  },
  {
    name: "Jhotwara, Jaipur",
    hindi: "झोटवाड़ा, जयपुर",
    note: "Popular nearby pure veg bhojanalaya & family dhaba (~10 min drive)",
  },
  {
    name: "Vidyadhar Nagar (Vidhyadhar Nagar)",
    hindi: "विद्याधर नगर",
    note: "Trusted destination for pure veg paneer, Rajasthani thali & 20+ pre-orders",
  },
  {
    name: "Niwaru Road & Kalwar Road",
    hindi: "निवारू रोड व कालवाड़ रोड",
    note: "Fresh tawa/tandoori roti, seasonal sabji & family takeaway",
  },
  {
    name: "Murlipura & Harmada",
    hindi: "मुरलीपुरा व हरमाड़ा",
    note: "Hygienic Pavitra vegetarian dining open daily till 11:45 PM",
  },
  {
    name: "Sikar Road & Dadi Ka Phatak",
    hindi: "सीकर रोड व दादी का फाटक",
    note: "Highway-friendly pure veg restaurant & dhaba style fresh meals",
  },
];

export interface LocalFaq {
  question: string;
  answer: string;
}

export const localFaqs: readonly LocalFaq[] = [
  {
    question:
      "Which is the best pure vegetarian restaurant and family dhaba near Jhotwara, Vidyadhar Nagar, and Benar Road Jaipur?",
    answer:
      "Shree Ram Pavitra Bhojanalaya (श्री राम पवित्र भोजनालय) on Benar Rd, Sarna Doongar, Jaipur has served 100% pure vegetarian North Indian and Rajasthani meals for over 35 years. Guests from Jhotwara, Vidyadhar Nagar (Vidhyadhar Nagar), Niwaru Road, Kalwar Road, Murlipura, Harmada, and Sikar Road visit daily for clean family-hall and open-air dhaba-style dining.",
  },
  {
    question:
      "What Paneer Sabji, Masala Sabji, Dal, Roti, and Thali dishes are available on the menu?",
    answer:
      "Our 91-dish daily pure veg menu includes Paneer Specials (Shree Ram Special Paneer, Shahi Paneer, Kadai Paneer, Paneer Butter Masala, Matar Paneer, Palak Paneer), Masala Specials (Kaju Curry, Malai Kofta, Dal Makhani, Dal Fry, Chana Masala), Sada & Seasonal Sabjis (Sev Tamatar, Gatta Masala, Aloo Gobi, Bhindi Masala, Mix Veg), fresh Tawa & Tandoori Roti, Butter Naan, Missi Roti, Jeera Rice, Veg Biryani, Raita, Lassi, and Rajasthani / Shree Ram Special Thalis.",
  },
  {
    question:
      "Are Dal Baati Churma and Puri Sabji available daily, or for bulk orders (20+ people)?",
    answer:
      "Dal Baati Churma and Puri Sabji are prepared freshly on advance pre-order only — they are not kept ready for daily walk-in orders. We accept bulk and event orders for 20 or more guests (family functions, pujas, parties, office meals, and bhandaras) with custom sabji, roti, rice, and thali combinations. Call +91 9358752231 or message us on WhatsApp in advance to book your order.",
  },
  {
    question: "What are the opening hours and seating facilities?",
    answer:
      "We are open every day from 11:00 AM to 11:45 PM (Monday to Sunday), offering a spacious indoor family dining hall, comfortable main hall, open-air evening seating, and easy Benar Road parking.",
  },
  {
    question: "Do you offer takeaway / parcel and family or group meal inquiries?",
    answer:
      "Yes! Freshly packed parcel takeaway orders and family/traveler group seating inquiries can be placed quickly by calling +91 9358752231 or messaging us on WhatsApp.",
  },
  {
    question: "Is the kitchen 100% pure vegetarian ('Pavitra')?",
    answer:
      "Yes. Every dish is prepared in a strictly 100% pure vegetarian kitchen with fresh dairy, trusted spices, and traditional homestyle hygiene maintained for 35+ years.",
  },
];

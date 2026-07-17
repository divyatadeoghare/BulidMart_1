import basket_icon from './basket_icon.png'
import logo from './logo.png'
import logo_h from './logo_h.png'
import header_img from './header_img.png'
import search_icon from './search_icon.png'
import Cement from './category/Cement.jpg'
import Bricks from './category/Bricks.png'
import Steel from './category/steel.jpg'
import Tiles from './category/tiles.jpg'
import Sand from './category/Sand.jpg'
import Pipes from './category/Pipes.jpg'
import Paint from './category/paint.jpg'
import Tools from './category/tools.jpg'
import Electrical from './category/electrical.jpg'

// Cement Images
import product_1 from './Cement/Ultratech.jpg'
import product_2 from './Cement/Ambuja.jpg'
import product_3 from './Cement/ACC_Limited.jpg'
import product_4 from './Cement/Shree_Cement.png'
import product_5 from './Cement/Dalmia_Cement.jpg'

// Bricks
import product_6 from './Bricks/Fly_Ash_Bricks.jpg'
import product_7 from './Bricks/Jindal_Mechno_Bricks.jpg'
import product_8 from './Bricks/Mahaluxmi_Bricks.jpg'
import product_9 from './Bricks/Wienerberger_India.jpg'

// Paint (FIXED: Paint not paints)
import product_10 from './Paint/Asian_Paints.jpg'
import product_11 from './Paint/Berger_Paints.jpg'
import product_12 from './Paint/Indigo_Paints.jpg'
import product_13 from './Paint/Kansai_Nerolac_Paints.jpg'
import product_14 from './Paint/Shalimar_Paints.jpg'
import product_15 from './Paint/AkzoNobel_India.jpg'

// Pipes (FIXED: Pipes not pipes + file name)
import product_16 from './Pipes/Ashirvad_Pipes.jpeg'
import product_17 from './Pipes/Astral_Pipes.jpg'
import product_18 from './Pipes/Finolex_ PVC_pipe.jpg'   // space after _
import product_19 from './Pipes/Prince_Pipes_and_Fittings.jpg'
import product_20 from './Pipes/Supreme_Industries.jpg'
import product_21 from './Pipes/APL_Apollo_Tubes.jpg'

// Sand (FIXED names)
import product_22 from './Sand/Manufactured_Sand.jpeg'
import product_23 from './Sand/Plaster_Sand.jpeg'
import product_24 from './Sand/River_Sand.jpg'
import product_25 from './Sand/Robo_Silicon.jpg'
import product_26 from './Sand/Tavara_Mines_Minerals.jpg'
import product_27 from './Sand/VRG_Blue_Metals.jpg'

// Steel (FIXED names)
import product_28 from './Steel/Essar_Steel.jpg'
import product_29 from './Steel/Jindal_Steel.jpg'
import product_30 from './Steel/JSW_Steel.jpg'
import product_31 from './Steel/Steel_Authority.jpg'
import product_32 from './Steel/Tata_Steel.jpg'
import product_33 from './Steel/Vizag_Steel.jpg'

// Tiles (FIXED names)
import product_34 from './Tiles/Asian_Granito_Tiles.png'
import product_35 from './Tiles/Cera_Tiles.jpg'
import product_36 from './Tiles/Johnson_Tiles.jpg'
import product_37 from './Tiles/Kajaria_Ceramics.jpg'
import product_38 from './Tiles/Nitco_Tiles.jpg'
import product_39 from './Tiles/Orientbell_Tiles.jpg'
import product_40 from './Tiles/Somany_Ceramics.jpg'

// Tools (FIXED names)
import product_41 from './Tools/Black_Decker_India.jpg'
import product_42 from './Tools/Bosch_India.jpg'
import product_43 from './Tools/DeWalt_India.jpg'
import product_44 from './Tools/Hilti_India.jpg'
import product_45 from './Tools/Makita_India.jpg'
import product_46 from './Tools/Stanley_Black_Decker.jpg'
import product_47 from './Tools/Taparia_Tools.jpg'

// Electrical (FIXED: spaces in filenames)
import product_48 from './Electrical/Anchor_by_Panasonic.jpg'
import product_49 from './Electrical/Finolex_Cables.jpg'
import product_50 from './Electrical/Havells.jpg'
import product_51 from './Electrical/Legrand_India.jpg'
import product_52 from './Electrical/Polycab_India.jpg'



import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import linkedin_icon from './linkedin_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import cross_icon from './cross_icon.png'
import selector_icon from './selector_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'
import checked from './checked.png'
import un_checked from './un_checked.png'

export const assets = {
    logo,
    logo_h,
    basket_icon,
    header_img,
    search_icon,
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
    app_store,
    play_store,
    linkedin_icon,
    facebook_icon,
    twitter_icon,
    cross_icon,
    selector_icon,
    profile_icon,
    logout_icon,
    bag_icon,
    parcel_icon,
    checked,
    un_checked
}

export const menu_list = [
    {
        menu_name: "Cement",
        menu_image: Cement
    },
    {
        menu_name: "Bricks",
        menu_image: Bricks
    },
    {
        menu_name: "Steel",
        menu_image: Steel
    },
    {
        menu_name: "Tiles",
        menu_image: Tiles
    },
    {
        menu_name: "Sand",
        menu_image: Sand
    },
    {
        menu_name: "Pipes",
        menu_image: Pipes
    },
    {
        menu_name: "Paint",
        menu_image: Paint
    },
    {
        menu_name: "Tools",
        menu_image: Tools
    },
    {
        menu_name: "Electrical",
        menu_image: Electrical
    }
]

export const product_list = [
    // Cement
    {
        _id: "1",
        name: "Ultratech Cement",
        image: product_1,
        price: 380,
        unit: "per bag",
        description: "Premium quality cement for strong and durable construction.",
        category: "Cement"
    },
    {
        _id: "2",
        name: "Ambuja Cement",
        image: product_2,
        price: 370,
        unit: "per bag",
        description: "Reliable cement suitable for residential and commercial projects.",
        category: "Cement"
    },
    {
        _id: "3",
        name: "ACC Limited Cement",
        image: product_3,
        price: 365,
        unit: "per bag",
        description: "High strength cement ideal for foundations and slabs.",
        category: "Cement"
    },
    {
        _id: "4",
        name: "Shree Cement",
        image: product_4,
        price: 360,
        unit: "per bag",
        description: "Durable cement with excellent binding strength.",
        category: "Cement"
    },
    {
        _id: "5",
        name: "Dalmia Cement",
        image: product_5,
        price: 375,
        unit: "per bag",
        description: "Trusted cement brand for quality construction work.",
        category: "Cement"
    },

    // Bricks
    {
        _id: "6",
        name: "Fly Ash Bricks",
        image: product_6,
        price: 8,
        unit: "per piece",
        description: "Eco-friendly bricks with smooth finish and good strength.",
        category: "Bricks"
    },
    {
        _id: "7",
        name: "Jindal Mechno Bricks",
        image: product_7,
        price: 10,
        unit: "per piece",
        description: "High-quality bricks for durable construction.",
        category: "Bricks"
    },
    {
        _id: "8",
        name: "Mahaluxmi Bricks",
        image: product_8,
        price: 12,
        unit: "per piece",
        description: "Strong bricks suitable for heavy-duty building work.",
        category: "Bricks"
    },
    {
        _id: "9",
        name: "Wienerberger Bricks",
        image: product_9,
        price: 9,
        unit: "per piece",
        description: "Premium clay bricks for modern construction.",
        category: "Bricks"
    },

    // Paint
    {
        _id: "10",
        name: "Asian Paints",
        image: product_10,
        price: 1450,
        unit: "per 10L",
        description: "Premium wall paint with smooth finish and long life.",
        category: "Paint"
    },
    {
        _id: "11",
        name: "Berger Paints",
        image: product_11,
        price: 1380,
        unit: "per 10L",
        description: "High coverage paint for interior and exterior walls.",
        category: "Paint"
    },
    {
        _id: "12",
        name: "Indigo Paints",
        image: product_12,
        price: 1320,
        unit: "per 10L",
        description: "Stylish and durable paint for modern spaces.",
        category: "Paint"
    },
    {
        _id: "13",
        name: "Kansai Nerolac Paints",
        image: product_13,
        price: 1400,
        unit: "per 10L",
        description: "Quality wall coating with excellent color finish.",
        category: "Paint"
    },
    {
        _id: "14",
        name: "Shalimar Paints",
        image: product_14,
        price: 1280,
        unit: "per 10L",
        description: "Affordable and durable paint for home use.",
        category: "Paint"
    },
    {
        _id: "15",
        name: "AkzoNobel Paints",
        image: product_15,
        price: 1500,
        unit: "per 10L",
        description: "Premium decorative paint for elegant wall finishes.",
        category: "Paint"
    },

    // Pipes
    {
        _id: "16",
        name: "Ashirvad Pipes",
        image: product_16,
        price: 320,
        unit: "per piece",
        description: "Strong and leak-resistant pipes for plumbing systems.",
        category: "Pipes"
    },
    {
        _id: "17",
        name: "Astral Pipes",
        image: product_17,
        price: 340,
        unit: "per piece",
        description: "Trusted plumbing pipes with long-lasting performance.",
        category: "Pipes"
    },
    {
        _id: "18",
        name: "Finolex PVC Pipe",
        image: product_18,
        price: 300,
        unit: "per piece",
        description: "Durable PVC pipe suitable for water supply systems.",
        category: "Pipes"
    },
    {
        _id: "19",
        name: "Prince Pipes and Fittings",
        image: product_19,
        price: 330,
        unit: "per piece",
        description: "Quality pipe fittings for residential and commercial use.",
        category: "Pipes"
    },
    {
        _id: "20",
        name: "Supreme Industries Pipes",
        image: product_20,
        price: 350,
        unit: "per piece",
        description: "Heavy-duty pipes for drainage and water systems.",
        category: "Pipes"
    },
    {
        _id: "21",
        name: "APL Apollo Tubes",
        image: product_21,
        price: 420,
        unit: "per piece",
        description: "Strong steel tubes for industrial and building projects.",
        category: "Pipes"
    },

    // Sand
    {
        _id: "22",
        name: "Manufactured Sand",
        image: product_22,
        price: 1200,
        unit: "per ton",
        description: "Manufactured sand widely used in concrete work.",
        category: "Sand"
    },
    {
        _id: "23",
        name: "Plaster Sand",
        image: product_23,
        price: 1300,
        unit: "per ton",
        description: "Fine quality sand suitable for plastering work.",
        category: "Sand"
    },
    {
        _id: "24",
        name: "River Sand",
        image: product_24,
        price: 1500,
        unit: "per ton",
        description: "Natural river sand ideal for construction and masonry.",
        category: "Sand"
    },
    {
        _id: "25",
        name: "Robo Silicon Sand",
        image: product_25,
        price: 1250,
        unit: "per ton",
        description: "Processed sand with uniform quality for building work.",
        category: "Sand"
    },
    {
        _id: "26",
        name: "Tavara Sand",
        image: product_26,
        price: 1280,
        unit: "per ton",
        description: "Construction grade sand for structural applications.",
        category: "Sand"
    },
    {
        _id: "27",
        name: "VRG Blue Metals Sand",
        image: product_27,
        price: 1275,
        unit: "per ton",
        description: "High quality sand for concrete and plaster use.",
        category: "Sand"
    },

    // Steel
    {
        _id: "28",
        name: "Essar Steel",
        image: product_28,
        price: 60000,
        unit: "per ton",
        description: "Strong steel material for reinforced construction.",
        category: "Steel"
    },
    {
        _id: "29",
        name: "Jindal Steel",
        image: product_29,
        price: 61500,
        unit: "per ton",
        description: "Premium steel bars for durable structural work.",
        category: "Steel"
    },
    {
        _id: "30",
        name: "JSW Steel",
        image: product_30,
        price: 62000,
        unit: "per ton",
        description: "Reliable construction steel for buildings and frames.",
        category: "Steel"
    },
    {
        _id: "31",
        name: "SAIL Steel",
        image: product_31,
        price: 61000,
        unit: "per ton",
        description: "High strength steel from a trusted Indian brand.",
        category: "Steel"
    },
    {
        _id: "32",
        name: "Tata Steel",
        image: product_32,
        price: 63000,
        unit: "per ton",
        description: "Top-grade steel suitable for all types of projects.",
        category: "Steel"
    },
    {
        _id: "33",
        name: "Vizag Steel",
        image: product_33,
        price: 60500,
        unit: "per ton",
        description: "Durable reinforcement steel for construction work.",
        category: "Steel"
    },

    // Tiles
    {
        _id: "34",
        name: "Asian Granito Tiles",
        image: product_34,
        price: 55,
        unit: "per sq.ft",
        description: "Stylish and durable tiles for floors and walls.",
        category: "Tiles"
    },
    {
        _id: "35",
        name: "Cera Tiles",
        image: product_35,
        price: 60,
        unit: "per sq.ft",
        description: "Elegant ceramic tiles for home interiors.",
        category: "Tiles"
    },
    {
        _id: "36",
        name: "Johnson Tiles",
        image: product_36,
        price: 58,
        unit: "per sq.ft",
        description: "High quality tiles for residential and office spaces.",
        category: "Tiles"
    },
    {
        _id: "37",
        name: "Kajaria Tiles",
        image: product_37,
        price: 65,
        unit: "per sq.ft",
        description: "Premium designer tiles for modern homes.",
        category: "Tiles"
    },
    {
        _id: "38",
        name: "Nitco Tiles",
        image: product_38,
        price: 62,
        unit: "per sq.ft",
        description: "Decorative tiles with premium surface finish.",
        category: "Tiles"
    },
    {
        _id: "39",
        name: "Orientbell Tiles",
        image: product_39,
        price: 57,
        unit: "per sq.ft",
        description: "Beautiful tiles for flooring and wall decoration.",
        category: "Tiles"
    },
    {
        _id: "40",
        name: "Somany Ceramics",
        image: product_40,
        price: 64,
        unit: "per sq.ft",
        description: "Durable ceramic tiles for stylish interiors.",
        category: "Tiles"
    },

    // Tools
    {
        _id: "41",
        name: "Black Decker Tool",
        image: product_41,
        price: 2800,
        unit: "per piece",
        description: "Power drill for home improvement and site work.",
        category: "Tools"
    },
    {
        _id: "42",
        name: "Bosch Tool",
        image: product_42,
        price: 4200,
        unit: "per piece",
        description: "Bosch power tools for cutting, drilling and repair work.",
        category: "Tools"
    },
    {
        _id: "43",
        name: "DeWalt Tool Kit",
        image: product_43,
        price: 9500,
        unit: "per set",
        description: "Professional cordless tools for heavy-duty tasks.",
        category: "Tools"
    },
    {
        _id: "44",
        name: "Hilti Rotary Hammer",
        image: product_44,
        price: 12500,
        unit: "per piece",
        description: "Powerful hammer drill for concrete and masonry.",
        category: "Tools"
    },
    {
        _id: "45",
        name: "Makita Drill Machine",
        image: product_45,
        price: 3600,
        unit: "per piece",
        description: "Compact electric drill for workshop and construction use.",
        category: "Tools"
    },
    {
        _id: "46",
        name: "Stanley Tool Set",
        image: product_46,
        price: 5200,
        unit: "per set",
        description: "Complete hand tool set for maintenance and repair.",
        category: "Tools"
    },
    {
        _id: "47",
        name: "Taparia Spanner Set",
        image: product_47,
        price: 1500,
        unit: "per set",
        description: "Durable spanner set for mechanical and repair work.",
        category: "Tools"
    },

    // Electrical
    {
        _id: "48",
        name: "Anchor by Panasonic Switch",
        image: product_48,
        price: 120,
        unit: "per piece",
        description: "Modular switch for safe and modern electrical fittings.",
        category: "Electrical"
    },
    {
        _id: "49",
        name: "Finolex Cables",
        image: product_49,
        price: 950,
        unit: "per roll",
        description: "High quality electrical wires for home and office wiring.",
        category: "Electrical"
    },
    {
        _id: "50",
        name: "Havells Wire",
        image: product_50,
        price: 980,
        unit: "per roll",
        description: "Reliable electrical wire with good insulation quality.",
        category: "Electrical"
    },
    {
        _id: "51",
        name: "Legrand Switches",
        image: product_51,
        price: 180,
        unit: "per piece",
        description: "Premium modular switches and sockets for interiors.",
        category: "Electrical"
    },
    {
        _id: "52",
        name: "Polycab Wire",
        image: product_52,
        price: 970,
        unit: "per roll",
        description: "Trusted electrical cable for safe power connection.",
        category: "Electrical"
    }
];
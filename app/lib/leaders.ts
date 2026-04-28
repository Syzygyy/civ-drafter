// BBG (Better Balanced Game) Leaders for Civ 6 - Version 7.4
// Based on the community-maintained mod that rebalances all civilizations
// Source: https://civ6bbg.github.io/en_US/leaders_7.4.html

export interface Leader {
  id: string;
  name: string;
  civilization: string;
  ability: string;
  dynasty?: string; // For leaders with multiple versions
  icon?: string; // Optional icon reference
}

export const BBG_LEADERS: Leader[] = [
  // America
  { id: "america_abraham_lincoln", name: "Abraham Lincoln", civilization: "America", ability: "Emancipation Proclamation" },
  { id: "america_teddy_roosevelt", name: "Teddy Roosevelt", civilization: "America", ability: "Antiquities and Parks", dynasty: "Bull Moose" },
  { id: "america_teddy_roosevelt_rr", name: "Teddy Roosevelt", civilization: "America", ability: "Roosevelt Corollary", dynasty: "Rough Rider" },
  
  // Arabia
  { id: "arabia_saladin", name: "Saladin", civilization: "Arabia", ability: "Righteousness of the Faith", dynasty: "Vizier" },
  { id: "arabia_saladin_sultan", name: "Saladin", civilization: "Arabia", ability: "The Victorious", dynasty: "Sultan" },
  
  // Australia
  { id: "australia_john_curtin", name: "John Curtin", civilization: "Australia", ability: "Citadel of Civilization" },
  
  // Aztec
  { id: "aztec_montezuma", name: "Montezuma", civilization: "Aztec", ability: "Gifts for the Tlatoani" },
  
  // Babylon
  { id: "babylon_hammurabi", name: "Hammurabi", civilization: "Babylon", ability: "Ninu Ilu Sirum" },
  
  // Brazil
  { id: "brazil_pedro_ii", name: "Pedro II", civilization: "Brazil", ability: "Magnanimous" },
  
  // Byzantium
  { id: "byzantium_basil_ii", name: "Basil II", civilization: "Byzantium", ability: "Porphyrogénnētos" },
  { id: "byzantium_theodora", name: "Theodora", civilization: "Byzantium", ability: "Metanoia" },
  
  // Canada
  { id: "canada_wilfrid_laurier", name: "Wilfrid Laurier", civilization: "Canada", ability: "The Last Best West" },
  
  // China
  { id: "china_kublai_khan", name: "Kublai Khan", civilization: "China", ability: "Gerege", dynasty: "China" },
  { id: "china_qin_shi_huang", name: "Qin Shi Huang", civilization: "China", ability: "The First Emperor", dynasty: "Mandate of Heaven" },
  { id: "china_qin_shi_huang_uni", name: "Qin Shi Huang", civilization: "China", ability: "Thirty-Six Stratagems", dynasty: "Unifier" },
  { id: "china_wu_zetian", name: "Wu Zetian", civilization: "China", ability: "Manual of Entrapment" },
  { id: "china_yongle", name: "Yongle", civilization: "China", ability: "Lijia" },
  
  // Cree
  { id: "cree_poundmaker", name: "Poundmaker", civilization: "Cree", ability: "Favorable Terms" },
  
  // Egypt
  { id: "egypt_cleopatra", name: "Cleopatra", civilization: "Egypt", ability: "Mediterranean's Bride", dynasty: "Egyptian" },
  { id: "egypt_cleopatra_ptolemaic", name: "Cleopatra", civilization: "Egypt", ability: "Arrival of Hapi", dynasty: "Ptolemaic" },
  { id: "egypt_ramses_ii", name: "Ramses II", civilization: "Egypt", ability: "Abu Simbel" },
  
  // England
  { id: "england_eleanor", name: "Eleanor of Aquitaine", civilization: "England", ability: "Court of Love", dynasty: "England" },
  { id: "england_elizabeth_i", name: "Elizabeth I", civilization: "England", ability: "Drake's Legacy" },
  { id: "england_victoria", name: "Victoria", civilization: "England", ability: "Pax Britannica", dynasty: "Age of Empire" },
  { id: "england_victoria_steam", name: "Victoria", civilization: "England", ability: "Age of Steam", dynasty: "Age of Steam" },
  
  // Ethiopia
  { id: "ethiopia_menelik_ii", name: "Menelik II", civilization: "Ethiopia", ability: "Council of Ministers" },
  
  // France
  { id: "france_catherine_de_medici", name: "Catherine de Medici", civilization: "France", ability: "Catherine's Flying Squadron", dynasty: "Black Queen" },
  { id: "france_catherine_de_medici_mag", name: "Catherine de Medici", civilization: "France", ability: "Catherine's Magnificences", dynasty: "Magnificence" },
  { id: "france_eleanor", name: "Eleanor of Aquitaine", civilization: "France", ability: "Court of Love", dynasty: "France" },
  
  // Gaul
  { id: "gaul_ambiorix", name: "Ambiorix", civilization: "Gaul", ability: "King of the Eburones" },
  { id: "gaul_vercingetorix", name: "Vercingetorix", civilization: "Gaul", ability: "Gallic Confederation" },
  
  // Georgia
  { id: "georgia_tamar", name: "Tamar", civilization: "Georgia", ability: "Glory of the World, Kingdom and Faith" },
  
  // Germany
  { id: "germany_frederick_barbarossa", name: "Frederick Barbarossa", civilization: "Germany", ability: "Holy Roman Emperor" },
  { id: "germany_ludwig_ii", name: "Ludwig II", civilization: "Germany", ability: "Swan King" },
  
  // Gran Colombia
  { id: "gran_colombia_simón_bolivar", name: "Simón Bolívar", civilization: "Gran Colombia", ability: "Campaña Admirable" },
  
  // Greece
  { id: "greece_gorgo", name: "Gorgo", civilization: "Greece", ability: "Thermopylae" },
  { id: "greece_pericles", name: "Pericles", civilization: "Greece", ability: "Surrounded by Glory" },
  
  // Hungary
  { id: "hungary_matthias_corvinus", name: "Matthias Corvinus", civilization: "Hungary", ability: "Raven King" },
  
  // Inca
  { id: "inca_pachacuti", name: "Pachacuti", civilization: "Inca", ability: "Qhapaq Ñan" },
  
  // India
  { id: "india_chandragupta", name: "Chandragupta", civilization: "India", ability: "Arthashastra" },
  { id: "india_gandhi", name: "Gandhi", civilization: "India", ability: "Satyagraha" },
  
  // Indonesia
  { id: "indonesia_gitarja", name: "Gitarja", civilization: "Indonesia", ability: "Exalted Goddess of the Three Worlds" },
  
  // Japan
  { id: "japan_hojo_tokimune", name: "Hojo Tokimune", civilization: "Japan", ability: "Divine Wind" },
  { id: "japan_tokugawa", name: "Tokugawa", civilization: "Japan", ability: "Bakuhan" },
  
  // Khmer
  { id: "khmer_jayavarman_vii", name: "Jayavarman VII", civilization: "Khmer", ability: "Monasteries of the King" },
  
  // Kongo
  { id: "kongo_mvemba_a_nzinga", name: "Mvemba a Nzinga", civilization: "Kongo", ability: "Religious Convert" },
  { id: "kongo_nzinga_mbande", name: "Nzinga Mbande", civilization: "Kongo", ability: "Queen of Ndongo and Matamba" },
  
  // Korea
  { id: "korea_sejong", name: "Sejong", civilization: "Korea", ability: "Hangul" },
  { id: "korea_seondeok", name: "Seondeok", civilization: "Korea", ability: "Hwarang" },
  
  // Macedon
  { id: "macedon_alexander", name: "Alexander", civilization: "Macedon", ability: "To World's End" },
  { id: "macedon_olympias", name: "Olympias", civilization: "Macedon", ability: "Cabeiri Mysteries" },
  
  // Mali
  { id: "mali_mansa_musa", name: "Mansa Musa", civilization: "Mali", ability: "Sahel Merchants" },
  { id: "mali_sundiata_keita", name: "Sundiata Keita", civilization: "Mali", ability: "Sogolon" },
  
  // Māori
  { id: "māori_kupe", name: "Kupe", civilization: "Māori", ability: "Kupe's Voyage" },
  
  // Mapuche
  { id: "mapuche_lautaro", name: "Lautaro", civilization: "Mapuche", ability: "Swift Hawk" },
  
  // Maya
  { id: "maya_lady_six_sky", name: "Lady Six Sky", civilization: "Maya", ability: "Ix Mutal Ajaw" },
  { id: "maya_te_kinich_ii", name: "Te' K'inich II", civilization: "Maya", ability: "Wrath of Venus" },
  
  // Mongolia
  { id: "mongolia_genghis_khan", name: "Genghis Khan", civilization: "Mongolia", ability: "Mongol Horde" },
  { id: "mongolia_kublai_khan", name: "Kublai Khan", civilization: "Mongolia", ability: "Gerege", dynasty: "Mongolia" },
  
  // Netherlands
  { id: "netherlands_wilhelmina", name: "Wilhelmina", civilization: "Netherlands", ability: "Radio Oranje" },
  
  // Norway
  { id: "norway_harald_hardrada", name: "Harald Hardrada", civilization: "Norway", ability: "Varangian Guard", dynasty: "Varangian" },
  { id: "norway_harald_hardrada_konge", name: "Harald Hardrada", civilization: "Norway", ability: "Thunderbolt of the North", dynasty: "Konge" },
  
  // Nubia
  { id: "nubia_amanitore", name: "Amanitore", civilization: "Nubia", ability: "Kandake of Meroë" },
  
  // Ottomans
  { id: "ottomans_suleiman", name: "Suleiman", civilization: "Ottomans", ability: "Grand Vizier", dynasty: "Kanuni" },
  { id: "ottomans_suleiman_muhtesem", name: "Suleiman", civilization: "Ottomans", ability: "The Magnificent", dynasty: "Muhteşem" },
  
  // Persia
  { id: "persia_cyrus", name: "Cyrus", civilization: "Persia", ability: "Fall of Babylon" },
  { id: "persia_nader_shah", name: "Nader Shah", civilization: "Persia", ability: "Sword of Persia" },
  
  // Phoenicia
  { id: "phoenicia_ahiram", name: "Ahiram", civilization: "Phoenicia", ability: "Merchant Princes" },
  { id: "phoenicia_dido", name: "Dido", civilization: "Phoenicia", ability: "Founder of Carthage" },
  
  // Poland
  { id: "poland_jadwiga", name: "Jadwiga", civilization: "Poland", ability: "Lithuanian Union" },
  
  // Portugal
  { id: "portugal_joão_iii", name: "João III", civilization: "Portugal", ability: "Porta do Cerco" },
  
  // Rome
  { id: "rome_julius_caesar", name: "Julius Caesar", civilization: "Rome", ability: "Veni, Vidi, Vici" },
  { id: "rome_trajan", name: "Trajan", civilization: "Rome", ability: "Trajan's Column" },
  
  // Russia
  { id: "russia_peter", name: "Peter", civilization: "Russia", ability: "The Grand Embassy" },
  
  // Scotland
  { id: "scotland_robert_the_bruce", name: "Robert the Bruce", civilization: "Scotland", ability: "Bannockburn" },
  
  // Scythia
  { id: "scythia_tomyris", name: "Tomyris", civilization: "Scythia", ability: "Killer of Cyrus" },
  
  // Spain
  { id: "spain_philip_ii", name: "Philip II", civilization: "Spain", ability: "El Escorial" },
  
  // Sumeria
  { id: "sumeria_gilgamesh", name: "Gilgamesh", civilization: "Sumeria", ability: "Adventures of Enkidu" },
  
  // Swahili
  { id: "swahili_al_hasan_ibn_sulaiman", name: "Al-Hasan ibn Sulaiman", civilization: "Swahili", ability: "Palace of Husuni Kubwa" },
  
  // Sweden
  { id: "sweden_kristina", name: "Kristina", civilization: "Sweden", ability: "Minerva of the North" },
  
  // Teotihuacán
  { id: "teotihuacan_spearthrower_owl", name: "Spearthrower Owl", civilization: "Teotihuacán", ability: "Lord of the West" },
  
  // Thule
  { id: "thule_kiviuq", name: "Kiviuq", civilization: "Thule", ability: "Heart Not Stone" },
  
  // Tibet
  { id: "tibet_trisong_detsen", name: "Trisong Detsen", civilization: "Tibet", ability: "Capture of Chang'an" },
  
  // Vietnam
  { id: "vietnam_bà_triệu", name: "Bà Triệu", civilization: "Vietnam", ability: "Drive Out The Aggressors" },
  
  // Zulu
  { id: "zulu_shaka", name: "Shaka", civilization: "Zulu", ability: "Amabutho" },
];

export const CIVILIZATIONS: string[] = Array.from(new Set(BBG_LEADERS.map(l => l.civilization))).sort();

export const pickRandomLeaders = (count: number): Leader[] => {
  const shuffled = [...BBG_LEADERS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
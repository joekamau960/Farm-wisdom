(document.addEventListener('DOMContentLoaded', function() {
    const MOCK_DATA = {
        locations: [
            { name: "Baringo", weather: "28°C, Sunny", crops: ["maize", "beans", "sorghum", "livestock", "green grams", "finger millet", "pigeon peas", "cowpeas", "mangoes"] },
            { name: "Bomet", weather: "22°C, Cloudy", crops: ["tea", "maize", "potatoes", "vegetables", "dairy", "avocado", "cabbages", "peas", "carrots"] },
            { name: "Bungoma", weather: "24°C, Light Rain", crops: ["sugarcane", "maize", "beans", "millet", "sweet potatoes", "bananas", "soya beans", "groundnuts", "sunflower"] },
            { name: "Busia", weather: "26°C, Humid", crops: ["cassava", "maize", "sorghum", "finger millet", "sweet potatoes", "groundnuts", "rice", "simsim", "cowpeas"] },
            { name: "Elgeyo-Marakwet", weather: "20°C, Cool", crops: ["potatoes", "maize", "wheat", "barley", "dairy", "peas", "carrots", "cabbages", "beetroot"] },
            { name: "Embu", weather: "23°C, Partly Cloudy", crops: ["coffee", "tea", "macadamia", "vegetables", "rice", "bananas", "avocado", "miraa", "passion fruit", "strawberries"] },
            { name: "Garissa", weather: "34°C, Very Hot", crops: ["sorghum", "livestock", "watermelon", "millet", "green grams", "mangoes", "camel milk", "drought-resistant vegetables"] },
            { name: "Homa Bay", weather: "27°C, Sunny", crops: ["maize", "sorghum", "sunflower", "sugarcane", "cotton", "tobacco", "beans", "fish farming", "groundnuts"] },
            { name: "Isiolo", weather: "31°C, Hot & Dry", crops: ["livestock", "sorghum", "millet", "green grams", "camel milk", "drought-resistant vegetables", "cowpeas"] },
            { name: "Kajiado", weather: "26°C, Windy", crops: ["livestock", "beans", "vegetables", "sorghum", "pigeon peas", "maize", "fodder", "watermelon", "peas"] },
            { name: "Kakamega", weather: "25°C, Showers", crops: ["sugarcane", "tea", "maize", "sweet potatoes", "bananas", "soya beans", "avocado", "vegetables", "dairy"] },
            { name: "Kericho", weather: "21°C, Drizzle", crops: ["tea", "maize", "vegetables", "potatoes", "dairy", "avocado", "peas", "cabbages"] },
            { name: "Kiambu", weather: "22°C, Cool & Cloudy", crops: ["coffee", "tea", "vegetables", "avocado", "potatoes", "dairy", "flowers", "herbs", "strawberries", "passion fruit", "cabbages", "onions"] },
            { name: "Kilifi", weather: "29°C, Humid & Sunny", crops: ["cashew", "cassava", "maize", "coconut", "mangoes", "green grams", "sisal", "citrus", "bixa", "simsim"] },
            { name: "Kirinyaga", weather: "24°C, Partly Cloudy", crops: ["rice", "coffee", "tea", "macadamia", "vegetables", "bananas", "avocado", "passion fruit"] },
            { name: "Kisii", weather: "23°C, Cloudy", crops: ["bananas", "tea", "maize", "avocado", "sweet potatoes", "macadamia", "dairy", "pyrethrum", "vegetables", "peas"] },
            { name: "Kisumu", weather: "28°C, Hot & Humid", crops: ["rice", "sugarcane", "maize", "sorghum", "vegetables", "fish farming", "cotton", "simsim", "cowpeas"] },
            { name: "Kitui", weather: "29°C, Sunny & Dry", crops: ["sorghum", "beans", "livestock", "green grams", "mangoes", "pigeon peas", "cowpeas", "watermelon", "drought-resistant vegetables"] },
            { name: "Kwale", weather: "30°C, Sunny", crops: ["cashew", "coconut", "maize", "cassava", "mangoes", "green grams", "sisal", "bixa", "simsim", "spices"] },
            { name: "Laikipia", weather: "24°C, Sunny", crops: ["wheat", "barley", "livestock", "potatoes", "cabbages", "peas", "dairy", "flowers", "carrots", "beetroot"] },
            { name: "Lamu", weather: "31°C, Hot & Humid", crops: ["cashew", "coconut", "cotton", "mangoes", "rice", "simsim", "bixa", "spices", "fish farming"] },
            { name: "Machakos", weather: "27°C, Partly Cloudy", crops: ["beans", "maize", "sorghum", "green grams", "mangoes", "pigeon peas", "cowpeas", "watermelon", "vegetables"] },
            { name: "Makueni", weather: "28°C, Sunny", crops: ["beans", "sorghum", "maize", "green grams", "mangoes", "livestock", "watermelon", "pigeon peas", "cowpeas", "drought-resistant vegetables"] },
            { name: "Mandera", weather: "35°C, Very Hot", crops: ["livestock", "sorghum", "millet", "camel milk", "drought-resistant vegetables"] },
            { name: "Marsabit", weather: "30°C, Windy & Dry", crops: ["livestock", "sorghum", "millet", "camel milk", "drought-resistant vegetables"] },
            { name: "Meru", weather: "22°C, Cool", crops: ["coffee", "tea", "bananas", "macadamia", "potatoes", "avocado", "miraa", "vegetables", "dairy", "passion fruit", "strawberries"] },
            { name: "Migori", weather: "26°C, Sunny", crops: ["sugarcane", "tobacco", "maize", "beans", "sorghum", "cotton", "groundnuts", "fish farming"] },
            { name: "Mombasa", weather: "31°C, Hot & Humid", crops: ["vegetables", "coconut", "mangoes", "cashew", "fish farming", "spices", "urban farming"] },
            { name: "Murang'a", weather: "23°C, Cloudy", crops: ["coffee", "tea", "avocado", "macadamia", "vegetables", "bananas", "dairy", "passion fruit"] },
            { name: "Nairobi", weather: "25°C, Partly Cloudy", crops: ["vegetables", "maize", "potatoes", "herbs", "flowers", "dairy", "urban farming", "strawberries", "onions"] },
            { name: "Nakuru", weather: "22°C, Sunny Intervals", crops: ["potatoes", "wheat", "maize", "barley", "cabbages", "dairy", "flowers", "peas", "carrots", "onions"] },
            { name: "Nandi", weather: "22°C, Light Showers", crops: ["tea", "maize", "sugarcane", "avocado", "dairy", "forest products", "vegetables", "bananas"] },
            { name: "Narok", weather: "24°C, Sunny", crops: ["wheat", "barley", "maize", "livestock", "potatoes", "peas", "sunflower", "dairy"] },
            { name: "Nyamira", weather: "22°C, Cloudy", crops: ["tea", "bananas", "maize", "avocado", "sweet potatoes", "macadamia", "dairy", "pyrethrum", "vegetables"] },
            { name: "Nyandarua", weather: "18°C, Cool & Misty", crops: ["potatoes", "peas", "carrots", "cabbages", "wheat", "dairy", "onions", "beetroot", "strawberries"] },
            { name: "Nyeri", weather: "21°C, Cool", crops: ["coffee", "tea", "potatoes", "vegetables", "macadamia", "dairy", "avocado", "passion fruit", "strawberries"] },
            { name: "Samburu", weather: "29°C, Sunny & Dry", crops: ["livestock", "sorghum", "millet", "camel milk", "drought-resistant vegetables"] },
            { name: "Siaya", weather: "27°C, Sunny", crops: ["maize", "sorghum", "cassava", "sugarcane", "beans", "cotton", "groundnuts", "fish farming", "cowpeas"] },
            { name: "Taita-Taveta", weather: "28°C, Partly Cloudy", crops: ["vegetables", "maize", "beans", "sorghum", "mangoes", "livestock", "sisal", "green grams", "cashew"] },
            { name: "Tana River", weather: "32°C, Hot", crops: ["rice", "maize", "livestock", "sorghum", "mangoes", "watermelon", "drought-resistant vegetables", "simsim"] },
            { name: "Tharaka-Nithi", weather: "25°C, Cloudy", crops: ["coffee", "sorghum", "beans", "green grams", "pigeon peas", "livestock", "miraa", "mangoes", "cowpeas"] },
            { name: "Trans Nzoia", weather: "23°C, Sunny", crops: ["maize", "wheat", "beans", "dairy", "sunflower", "peas", "soya beans", "barley", "potatoes"] },
            { name: "Turkana", weather: "33°C, Very Hot & Dry", crops: ["sorghum", "livestock", "millet", "camel milk", "drought-resistant vegetables", "cowpeas"] },
            { name: "Uasin Gishu", weather: "20°C, Cool & Sunny", crops: ["maize", "wheat", "sunflower", "barley", "dairy", "potatoes", "peas", "cabbages", "carrots", "onions"] },
            { name: "Vihiga", weather: "24°C, Cloudy", crops: ["tea", "maize", "bananas", "avocado", "sweet potatoes", "vegetables", "dairy", "macadamia"] },
            { name: "Wajir", weather: "34°C, Hot & Dry", crops: ["livestock", "sorghum", "millet", "camel milk", "drought-resistant vegetables"] },
            { name: "West Pokot", weather: "27°C, Sunny", crops: ["maize", "sorghum", "livestock", "beans", "millet", "green grams", "cowpeas"] }
        ],
        cropDetails: {
            'maize': { id: 'maize', name: 'Maize', guide: `<h3>Maize Growing Guide</h3><p>Suited for well-drained soils with a pH of 5.5-7.0. Plant at the onset of long rains (March-April for most regions, Oct-Nov for short rains). Watch for pests like Fall Armyworm, Maize Stem Borer, and African Bollworm. Common diseases include Maize Lethal Necrosis Disease (MLND), Grey Leaf Spot, and Rust. Optimal temperature: 20-30°C. Requires about 600-1200mm rainfall per season. Consider hybrid varieties (e.g., PH4, H614, DKC 8031, H6213, SC 637) for better yields and disease resistance. Proper spacing (75cm between rows, 30cm between plants) is key. Apply DAP at planting and CAN/Urea as top dressing. Harvest when cobs are dry and kernels are hard, typically 3-5 months after planting.</p><p><strong>Additional Maize Data:</strong> Important for food security and livestock feed. Rotate with legumes like beans to improve soil fertility. Common challenges include erratic rainfall and high fertilizer costs. Integrated pest management (IPM) is critical for controlling the Fall Armyworm. Hybrid varieties generally offer higher yields and better disease resistance, while open-pollinated varieties can be cheaper but may have lower yield potential.</p>` },
            'beans': { id: 'beans', name: 'Beans', guide: `<h3>Beans Growing Guide</h3><p>Fast-growing legume, excellent for crop rotation and intercropping with maize. Thrives in well-drained loamy soils with pH 6.0-7.0. Watch for pests like Aphids, Bean Weevils (storage), Bean Flies, and Red Spider Mites. Common diseases include Anthracnose, Bean Common Mosaic Virus (BCMV), and Rust. Matures in 2-3 months. Choose varieties suited to your region (e.g., KAT B1 for dry areas, Rosecoco, Canadian Wonder, Mwezi Moja, Nyayo). Use certified seeds. Plant at 10-20cm spacing in rows 45cm apart. Harvest when pods are dry.</p><p><strong>Additional Beans Data:</strong> Beans contribute to soil nitrogen through fixation. They are a vital source of protein for many Kenyan households. Pest control often involves early detection and using appropriate insecticides or organic sprays. Store properly dried beans to prevent weevil infestations. Intercropping with maize can help suppress weeds and improve overall land productivity.</p>` },
            'sorghum': { id: 'sorghum', name: 'Sorghum', guide: `<h3>Sorghum Growing Guide</h3><p>Drought-resistant crop suitable for arid and semi-arid lands (ASALs). Matures in 3-4 months. Needs minimal rainfall (400-800mm) and tolerates high temperatures. Pests include shoot fly and stem borer. Diseases: long smut, downy mildew. Protect from bird damage. Rich in antioxidants and dietary fiber. Plant spacing 60x15cm.</p><p><strong>Additional Sorghum Data:</strong> Key for food security in ASALs. Varieties like Gadam and Serena are preferred. Can be used for food (uji, ugali), animal feed, and brewing. Bird management is critical, especially during grain filling. Promotes soil conservation due to its extensive root system. It's an excellent choice for climate change adaptation strategies.</p>` },
            'tea': { id: 'tea', name: 'Tea', guide: `<h3>Tea Growing Guide</h3><p>Requires acidic soils (pH 4.5-5.5) and high, well-distributed rainfall (1200-2500mm annually). Thrives in cool, high-altitude areas (1500-2500m above sea level) with temperatures between 18-30°C. Pests: mites, thrips, tea mosquito bug. Diseases: armillaria root rot, blister blight. Regular pruning, plucking (every 7-14 days), and pest/disease management are essential. Key cash crop in Kenya, largely managed by smallholder farmers under KTDA.</p><p><strong>Additional Tea Data:</strong> Kenya is a world leader in black tea export. Specialty teas (green, white, purple) are gaining traction. Sustainable practices and fair trade certification are becoming increasingly important for market access. Climate change impacts, particularly unpredictable rainfall, pose challenges to production. Proper soil erosion control on tea farms is vital given the hilly terrain where it's often grown.</p>` },
            'potatoes': { id: 'potatoes', name: 'Potatoes', guide: `<h3>Potato Growing Guide</h3><p>Best in cool, well-drained, deep sandy loam soils with pH 5.0-6.0. Earth up soil around plants to encourage tuber growth and prevent greening. Optimal temperature: 15-20°C. Requires consistent moisture. Watch for early and late blight, bacterial wilt, and potato virus Y. Pests: cutworms, potato tuber moth, aphids. Use certified seed potatoes (varieties like Asante, Tigoni, Sherekea, Arka). Plant at 30cm spacing in rows 75cm apart. Harvest 3-4 months after planting when foliage yellows and dies.</p><p><strong>Additional Potatoes Data:</strong> Important for both subsistence and commercial farming. Proper storage to prevent sprouting and rot is crucial. Integrated pest and disease management, especially for late blight, is essential for good yields. Crop rotation helps prevent soil-borne diseases. Adequate potassium is important for tuber development.</p>` },
            'sugarcane': { id: 'sugarcane', name: 'Sugarcane', guide: `<h3>Sugarcane Growing Guide</h3><p>Requires hot, humid conditions (20-30°C) and plenty of water (1500-2500mm annually). Matures over 12-18 months. Grows best in deep, well-drained loamy soils with pH 6.0-7.0. Pests: stem borers, white grubs, mealybugs. Diseases: smut, mosaic virus, red rot. Plant using setts (stem cuttings). Major cash crop in Western Kenya.</p><p><strong>Additional Sugarcane Data:</strong> Challenges include declining sugar factories, cane poaching, and competition from imported sugar. Intercropping with legumes in early stages can improve soil health. Requires significant investment in land preparation and harvesting. Ratoon cropping (harvesting new growth from previous stumps) is common to reduce planting costs.</p>` },
            'cassava': { id: 'cassava', name: 'Cassava', guide: `<h3>Cassava Growing Guide</h3><p>Drought-tolerant root crop. Can grow in poor, sandy loam soils with pH 5.0-7.0. Watch for Cassava Mosaic Disease (CMD) and Cassava Brown Streak Disease (CBSD). Pests: mealybugs, green mite. Matures in 6-18 months depending on variety. Tolerates low rainfall and withstands long dry spells. An important food security crop, particularly in coastal and western regions. Propagated from stem cuttings.</p><p><strong>Additional Cassava Data:</strong> Promoted as a climate-resilient crop. Can be processed into flour, starch, or animal feed. Varieties resistant to CMD and CBSD are crucial. Proper processing to remove cyanogenic compounds is vital for safe consumption. It's a versatile crop for food and industrial uses.</p>` },
            'coffee': { id: 'coffee', name: 'Coffee', guide: `<h3>Coffee Growing Guide</h3><p>Grows in high-altitude areas (1200-2000m ASL) with acidic, well-drained soils (pH 5.0-6.0). Optimal temperature: 15-25°C. Needs well-distributed rainfall (1000-2000mm annually). Pests: coffee berry borer, leaf miner, mealybugs, antestia bugs. Diseases: Coffee Berry Disease (CBD), Leaf Rust, Bacterial Blight. Requires careful pruning, weeding, and management. A significant cash crop in Kenya (Arabica variety).</p><p><strong>Additional Coffee Data:</strong> Kenyan coffee is renowned globally for its high quality and distinct flavor profile. Challenges include fluctuating global prices, aging trees, and climate change impacts. Farmer cooperatives play a key role in processing and marketing. Value addition through roasting and branding is an emerging area. Shade management and soil conservation are critical practices.</p>` },
            'macadamia': { id: 'macadamia', name: 'Macadamia', guide: `<h3>Macadamia Growing Guide</h3><p>A high-value nut crop that prefers well-drained, deep loamy soils (pH 5.5-6.5) and moderate rainfall (1000-1500mm). Trees take 5-7 years to start bearing fruit. Requires warm, humid climate (15-25°C). Pests: stink bugs, thrips, macadamia nut borer. Diseases: phytophthora root rot, anthracnose. Excellent for export, particularly from Central and Eastern regions.</p><p><strong>Additional Macadamia Data:</strong> Growing demand in international markets for nuts. Proper post-harvest handling and drying are essential for quality. Grafted seedlings are preferred for faster maturity and consistent yield. Can be intercropped with other short-term crops during establishment. Provides good long-term income.</p>` },
            'livestock': { id: 'livestock', name: 'Livestock Farming', guide: `<h3>Livestock Guide</h3><p>Focus on pastoralism (cattle, goats, sheep, camels) in ASALs, and dairy/beef farming in high-potential areas. Ensure access to water, quality pasture/fodder, and concentrate feeds. Key for arid lands. Proper vaccination, parasite control (ticks, worms), and disease control (e.g., Foot and Mouth, East Coast Fever, Lumpy Skin Disease) are crucial. Consider rotational grazing for pasture health. Improved breeds and artificial insemination can enhance productivity (milk, meat). Marketing of livestock and products is vital.</p><p><strong>Additional Livestock Data:</strong> Livestock provides income, food, manure, and draught power. Challenges include disease outbreaks, pasture degradation, and water scarcity. Climate-smart livestock practices, like fodder production and improved housing, are increasingly important. Value addition, such as milk processing or leather production, can boost returns. Proper waste management (manure for biogas or organic fertilizer) adds environmental benefits.</p>` },
            'wheat': { id: 'wheat', name: 'Wheat', guide: `<h3>Wheat Growing Guide</h3><p>Grown in large-scale farms in cooler, medium-to-high altitude areas (1800-2800m ASL) like the Rift Valley. Prefers well-drained loamy soils (pH 5.5-7.5). Requires 300-900mm of rainfall during growing season. Pests: aphids, stalk borers, armyworms. Diseases: stem rust, stripe rust, leaf rust, Septoria blotch. Plant in March-April (long rains). Harvest 4-5 months after planting.</p><p><strong>Additional Wheat Data:</strong> Essential for flour production. Rust diseases are a major threat, necessitating resistant varieties and timely fungicide application. Mechanization is common in large-scale wheat farming. Soil testing to determine fertilizer needs is recommended. Crop rotation helps in disease management and nutrient cycling.</p>` },
            'sunflower': { id: 'sunflower', name: 'Sunflower', guide: `<h3>Sunflower Growing Guide</h3><p>Drought-tolerant and takes about 3-4 months to mature. Provides oil and seeds. Grows well in a wide range of soils, prefers full sun. Pests: aphids, cutworms, stalk borers, birds. Diseases: rust, powdery mildew, head rot. Good for crop rotation and attracts pollinators.</p><p><strong>Additional Sunflower Data:</strong> Valued for edible oil and animal feed (sunflower cake). Can be a good cash crop for smallholders in dry areas. Proper spacing ensures good head development. Requires protection from birds during seed filling. It's a good break crop in cereal rotations.</p>` },
            'cashew': { id: 'cashew', name: 'Cashew Nuts', guide: `<h3>Cashew Nut Guide</h3><p>Thrives in coastal areas with sandy soils (pH 5.5-6.5). Drought-resistant once established. Flowers during dry season, fruits mature during wet season. Pests: cashew stem girdler, thrips, whiteflies, cashew mosquito bug. Diseases: powdery mildew, anthracnose. A significant export crop from the coast.</p><p><strong>Additional Cashew Data:</strong> Revival efforts are underway to boost production in coastal regions. Processing of raw cashews is labor-intensive but adds significant value. Intercropping with legumes can enhance soil fertility. Offers good income potential once trees mature. Provides shade and helps with soil erosion control.</p>` },
            'rice': { id: 'rice', name: 'Rice', guide: `<h3>Rice Growing Guide</h3><p>Grown in flooded paddies (irrigated) or via rain-fed systems. Requires abundant water and warm temperatures (20-35°C). Thrives in heavy clay soils with good water retention. Pests: stem borers, rice bugs, leaf folders, African rice gall midge. Diseases: blast, bacterial blight, rice yellow mottle virus. Important staple food, especially in Mwea Irrigation Scheme, Ahero, and Bunyala.</p><p><strong>Additional Rice Data:</strong> Mwea Irrigation Scheme is the largest rice-producing area in Kenya. Both aromatic (basmati) and non-aromatic varieties are grown. Water management is critical for paddy rice. Research focuses on high-yielding and drought-tolerant upland rice varieties. Proper fertilization and weed control are essential for good yields.</p>` },
            'bananas': { id: 'bananas', name: 'Bananas', guide: `<h3>Banana Growing Guide</h3><p>Requires rich, well-drained soil (pH 6.0-7.0) and consistent moisture (1200-2000mm rainfall annually). High potassium demand. Grows best in warm, humid climates. Pests: weevils, nematodes, thrips, aphids. Diseases: banana bacterial wilt (BBW), Fusarium wilt (Panama disease), Black Sigatoka. Pruning, de-suckering, and proper mat management are important for yield and disease control.</p><p><strong>Additional Banana Data:</strong> Both cooking and dessert bananas are widely consumed. Tissue culture seedlings are preferred for disease-free planting material. Proper sanitation (removing diseased plants) is crucial to prevent the spread of BBW. Post-harvest handling to minimize bruising and extend shelf life is important. Intercropping with shade-tolerant crops can be beneficial.</p>` },
            'coconut': { id: 'coconut', name: 'Coconut', guide: `<h3>Coconut Guide</h3><p>A key crop for coastal regions, providing oil, food, and fibre. Thrives in sandy soils near the coast. Needs plenty of sunshine and rainfall. Pests: rhinoceros beetle, red palm weevil, scale insects. Diseases: lethal yellowing, stem bleeding. Long-lived trees. Important for the local economy.</p><p><strong>Additional Coconut Data:</strong> Used for virgin coconut oil, coir products (mats, ropes), copra, and local beverages. Research focuses on disease-resistant varieties and improving yields. Value addition through processing is crucial for higher returns. Agroforestry systems incorporating coconuts are common along the coast.</p>` },
            'cotton': { id: 'cotton', name: 'Cotton', guide: `<h3>Cotton Guide</h3><p>Grows in warm climates with distinct wet and dry seasons for growth and harvesting. Needs fertile, well-drained soils (pH 6.0-7.0). Pests: bollworms, aphids, cotton stainers, mirids. Diseases: bacterial blight, fusarium wilt. Requires careful pest management and can be labor-intensive.</p><p><strong>Additional Cotton Data:</strong> Once a major cash crop, its production declined but is seeing revival efforts. Key for textile industry. Integrated pest management is vital for sustainable cotton production, reducing reliance on synthetic pesticides. Proper water management and nutrient supply are critical for lint quality.</p>` },
            'tobacco': { id: 'tobacco', name: 'Tobacco', guide: `<h3>Tobacco Guide</h3><p>A cash crop requiring specific curing processes after harvesting. Needs fertile, well-drained soils and adequate rainfall. Pests: cutworms, tobacco aphid, budworms. Diseases: mosaic virus, black shank, frogeye leaf spot. Cultivation is declining due to health concerns and policy changes.</p><p><strong>Additional Tobacco Data:</strong> Grown under contract with tobacco companies. Labor-intensive with high input costs. Declining social acceptance and increasing regulation lead to diversification efforts by farmers. Proper crop rotation helps manage soil-borne diseases.</p>` },
            'avocado': { id: 'avocado', name: 'Avocado', guide: `<h3>Avocado Guide</h3><p>High-value export crop (Hass variety highly sought). Prefers well-drained, deep loamy soils (pH 5.0-7.0) and moderate temperatures (20-25°C). Needs consistent moisture, especially during flowering and fruiting (1000-1500mm rainfall). Pests: fruit flies, thrips, false codling moth, avocado mites. Diseases: root rot, anthracnose, scab, avocado sunblotch. Pruning is essential for fruit quality and canopy management. Takes 3-5 years to bear fruit.</p><p><strong>Additional Avocado Data:</strong> Kenya is a major exporter of Hass avocados. Cold chain management is crucial for maintaining quality during export. Farmer training on good agricultural practices (GAP) is important for meeting international market standards. Intercropping with other shade-tolerant crops or cover crops is beneficial. Demand for organic avocados is growing.</p>` },
            'vegetables': { id: 'vegetables', name: 'Horticulture/Vegetables', guide: `<h3>Vegetable Farming Guide</h3><p>Includes crops like tomatoes, onions, kales (sukuma wiki), spinach, cabbages, capsicum, carrots, French beans, and traditional leafy greens. Often grown with irrigation. Requires fertile soil and good management practices. Specific needs vary by vegetable. High demand in local and export markets. Common pests: aphids, whiteflies, thrips, cutworms, leaf miners. Common diseases: early/late blight, powdery mildew, bacterial wilt, mosaic viruses.</p><p><strong>Additional Vegetables Data:</strong> High demand both locally and for export. Many vegetables are short-cycle, allowing for quick returns. Protected cultivation (greenhouses) can increase yields and quality, and reduce pest pressure. Integrated pest and disease management is critical due to rapid pest cycles. Crop rotation prevents disease buildup. Proper harvesting and post-harvest handling extend shelf life.</p>` },
            'barley': { id: 'barley', name: 'Barley', guide: `<h3>Barley Guide</h3><p>A cereal crop, often grown under contract for brewing (e.g., for EABL). Similar conditions to wheat, prefers cooler climates and well-drained soils (pH 6.0-7.0). Pests: aphids, cutworms, armyworms. Diseases: powdery mildew, rusts, net blotch. Important in high-altitude areas like Nakuru and Timboroa. Harvest 3-4 months after planting.</p><p><strong>Additional Barley Data:</strong> Dual-purpose crop (malt barley for brewing, feed barley for livestock). Contract farming provides assured market, but farmers must meet quality specifications. Proper rotation and disease-resistant varieties are important for yield stability. Requires good weed control for optimal growth.</p>` },
            'peas': { id: 'peas', name: 'Peas', guide: `<h3>Peas Guide</h3><p>A cool-season crop often grown for export in high-altitude areas (1500-2500m ASL). Needs well-drained soil and consistent moisture. Pests: aphids, pea weevil, pod borers. Diseases: powdery mildew, fusarium wilt, blight. Fast-growing legume, good for intercropping. Harvest 2-3 months after planting.</p><p><strong>Additional Peas Data:</strong> Both garden peas and snow peas are popular. High demand in export markets for fresh consumption. Requires careful harvesting to avoid damage. Nitrogen-fixing, improving soil fertility for subsequent crops. Can be trellised for easier harvesting and better quality.</p>` },
            'carrots': { id: 'carrots', name: 'Carrots', guide: `<h3>Carrots Guide</h3><p>A root vegetable that prefers loose, sandy soil and cool temperatures for best quality. Requires consistent moisture for good root development. Pests: carrot rust fly, nematodes, aphids. Diseases: Alternaria blight, powdery mildew. Good for market. Harvest 2-3 months after planting.</p><p><strong>Additional Carrots Data:</strong> Varieties include Nantes, Chantenay, and Kuroda. Good soil preparation (fine tilth, no stones) is crucial for straight roots. Intercropping with onions can deter some pests. Rich in Vitamin A. Proper spacing prevents root malformation.</p>` },
            'millet': { id: 'millet', name: 'Millet', guide: `<h3>Millet Growing Guide</h3><p>A hardy cereal crop (including Pearl and Finger Millet), highly drought-tolerant, suitable for semi-arid areas. Requires minimal water. Pests: birds, stem borers, shoot fly. Diseases: smut, downy mildew, blast. Important for food security and nutritional value. Matures in 2-4 months depending on variety. Often intercropped.</p><p><strong>Additional Millet Data:</strong> Finger millet is highly nutritious and used for porridge and traditional brews. Pearl millet is more drought-tolerant. Essential for diversifying food systems in the face of climate change. Requires significant effort to protect from birds at maturity. Can be grown on marginal lands.</p>` },
            'green grams': { id: 'green grams', name: 'Green Grams (Ndengu)', guide: `<h3>Green Grams Guide</h3><p>Fast-growing legume, uses little water, and fetches good prices in markets. Thrives in hot and dry conditions. Excellent for intercropping and improving soil fertility. Pests: bean bruchids (storage), aphids, pod borers. Diseases: powdery mildew, leaf spot, yellow mosaic virus. Matures in 2-3 months. Popular in Eastern Kenya.</p><p><strong>Additional Green Grams Data:</strong> Popular varieties include Njira, KS20, and KVR 26. Good for soil health due to nitrogen fixation. Important for household nutrition and as a cash crop. Proper drying and storage are critical to prevent post-harvest losses from bruchids. Can be a quick source of income for farmers.</p>` },
            'pigeon peas': { id: 'pigeon peas', name: 'Pigeon Peas', guide: `<h3>Pigeon Peas Guide</h3><p>Drought-tolerant legume, often grown in semi-arid regions. Provides protein-rich food and improves soil fertility. Long growing season (5-9 months) but reliable in dry conditions. Pests: pod borers, aphids, pod flies. Diseases: fusarium wilt, powdery mildew. Can be intercropped with maize/sorghum.</p><p><strong>Additional Pigeon Peas Data:</strong> Perennial crop, can be harvested for several seasons. Important for food security and income in ASALs. Leaves can be used as fodder. Requires relatively little input once established. Helps in soil erosion control on slopes.</p>` },
            'watermelon': { id: 'watermelon', name: 'Watermelon', guide: `<h3>Watermelon Growing Guide</h3><p>Thrives in warm climates with plenty of sun. Needs well-drained, sandy loam soils (pH 6.0-7.0) and consistent moisture, especially during fruit development. Pests: aphids, fruit flies, cucumber beetles, squash bugs. Diseases: powdery mildew, anthracnose, downy mildew, fusarium wilt. Good for dry seasons if irrigation is available. Harvest 2-3 months after planting.</p><p><strong>Additional Watermelon Data:</strong> High water content, refreshing in hot climates. Varieties vary in size and sweetness. Requires good pest and disease management, especially for fruit flies and fungal diseases. Market demand is high during hot seasons. Proper pollination is essential for good fruit set.</p>` },
            'mangoes': { id: 'mangoes', name: 'Mangoes', guide: `<h3>Mango Growing Guide</h3><p>A popular fruit tree in hot and dry regions, particularly Eastern and Coastal Kenya. Prefers deep, well-drained soils (pH 5.5-7.5). Requires good watering during establishment and flowering, then less when fruiting. Pests: fruit flies, mango mealybugs, thrips, scale insects. Diseases: anthracnose, powdery mildew, bacterial black spot. Important export crop. Trees start bearing fruit after 3-5 years.</p><p><strong>Additional Mangoes Data:</strong> Varieties like Apple, Ngowe, Kent, Tommy Atkins, and Van Dyke are common. Proper pruning for good canopy management and fruit quality. Post-harvest handling to reduce spoilage is crucial. Export markets offer good prices, but require strict quality control. Integrated pest management for fruit flies is critical.</p>` },
            'cowpeas': { id: 'cowpeas', name: 'Cowpeas (Maharagwe za Kienyeji)', guide: `<h3>Cowpeas Growing Guide</h3><p>Drought-tolerant legume widely grown in semi-arid and arid regions. Adaptable to various soil types, prefers well-drained sandy loams (pH 5.5-7.0). Both leaves (kunde) and grains are consumed. Pests: aphids, pod borers, storage weevils. Diseases: powdery mildew, cowpea mosaic virus. Matures in 2-3 months for green pods, 3-4 months for dry grains. Good for intercropping and soil fertility improvement.</p><p><strong>Additional Cowpeas Data:</strong> Important for food security, providing protein and micronutrients. The leaves are a popular traditional vegetable in many Kenyan communities. Early maturity varieties are favored in dry areas. Proper drying and storage of grains are essential to prevent post-harvest losses from bruchids. Promotes soil health through nitrogen fixation.</p>` },
            
            'fish farming': { id: 'fish farming', name: 'Fish Farming', guide: `<h3>Fish Farming Guide</h3><p>Commonly practiced with Tilapia and Catfish in ponds or tanks. Requires consistent access to clean water and appropriate feeds. Water quality management (pH, oxygen levels, ammonia) is critical. Pests: predatory birds, frogs, snakes. Diseases: bacterial infections (fin rot, dropsy), fungal infections (cotton wool disease), parasitic infestations (white spot disease). Regular pond maintenance, proper feeding, and disease prevention are key. Important for food security and income generation.</p><p><strong>Additional Fish Farming Data:</strong> Cage farming in lakes is also practiced. Access to quality fingerlings and affordable feed are major challenges. Value addition, like filleting or smoking fish, can increase market prices. Integrated aquaculture (e.g., combining fish farming with vegetable production using nutrient-rich pond water) can improve efficiency. Biosecurity measures prevent disease spread.</p>` },

            'dairy': { id: 'dairy', name: 'Dairy Farming', guide: `<h3>Dairy Farming Guide</h3><p>Focuses on milk production from cattle (e.g., Friesian, Ayrshire, Jersey, Guernsey, Sahiwal). Requires good quality fodder (Napier grass, Boma Rhodes, Lucerne), concentrate feeds, and consistent water supply. Proper housing (zero-grazing units or semi-grazing), breeding programs (AI is common), and calf rearing are crucial. Common diseases: Mastitis, East Coast Fever (ECF), Foot and Mouth Disease (FMD), Lumpy Skin Disease (LSD), Anaplasmosis, Trypanosomiasis, Milk Fever. Regular vaccination, deworming, and tick control are essential. Proper milk handling and hygiene are vital for quality.</p><p><strong>Additional Dairy Farming Data:</strong> Dairy is a major source of livelihood for many smallholder farmers. Challenges include high feed costs, disease outbreaks, and market access issues. Value addition through milk processing (yogurt, cheese, mala) can increase profitability. Record-keeping for milk production, breeding, and health is important for farm management. Climate change resilience strategies include fodder conservation and water harvesting.</p>` },

            'camel milk': { id: 'camel milk', name: 'Camel Milk Production', guide: `<h3>Camel Milk Production Guide</h3><p>Primarily found in arid and semi-arid lands (ASALs). Camels (dromedary) are highly adapted to harsh conditions, producing milk even during droughts. Requires extensive grazing land and access to water points. Diseases: Trypanosomiasis (Surra), Camel Pox, Mange, Anthrax, Internal and External Parasites. Proper herd health management, including vaccination and deworming, is important. Milk is highly nutritious and has a longer shelf life than cow milk.</p><p><strong>Additional Camel Milk Data:</strong> Culturally significant in pastoralist communities. Growing market for camel milk due to its perceived health benefits (lower fat, higher vitamin C, hypoallergenic). Challenges include limited processing facilities, poor infrastructure for transport, and cultural barriers to commercialization. Research focuses on improving camel breeds for higher milk yields. Value addition includes fermented milk products and powder.</p>` },

            'chickens': { id: 'chickens', name: 'Chicken Farming', guide: `<h3>Chicken Farming Guide</h3><p>Popular for meat (broilers) and eggs (layers), and kienyeji (indigenous) chickens. Requires proper housing (coops with ventilation, perches, nesting boxes), balanced feed (chick mash, growers mash, layers mash, broiler starter/finisher), and clean water. Common diseases: Newcastle Disease (NCD), Gumboro (Infectious Bursal Disease), Fowl Pox, Coccidiosis, Fowl Cholera, Marek's Disease, Avian Influenza. Regular vaccination schedules, biosecurity measures, and hygiene are crucial for disease prevention. Good market demand for both eggs and meat.</p><p><strong>Additional Chicken Farming Data:</strong> Kienyeji chickens are favored for their hardiness and organic appeal. Commercial farming requires significant capital for feed and housing. Small-scale farmers can integrate chickens with crop farming (e.g., for manure). Record keeping for egg production, feed consumption, and mortality helps in management. Challenges include high feed costs and disease outbreaks. Proper waste management (manure) can be a source of organic fertilizer.</p>` },

            'goat farming': { id: 'goat farming', name: 'Goat Farming', guide: `<h3>Goat Farming Guide</h3><p>Goats (meat and dairy breeds) are well-suited for diverse climates in Kenya, including ASALs. Require adequate pasture, fodder (e.g., Calliandra, Leucaena), and supplementary feeds. Housing should be raised, well-ventilated, and have good drainage. Common diseases: Peste des Petits Ruminants (PPR), Contagious Caprine Pleuropneumonia (CCPP), Foot and Mouth Disease (FMD), Caseous Lymphadenitis, Helminthiasis (worms), external parasites (ticks, lice, mites), and pneumonia. Regular deworming, vaccination, and tick control are essential. Good for small-scale farmers due to faster maturity and reproduction rates.</p><p><strong>Additional Goat Farming Data:</strong> Goat meat has high demand. Goat milk is gaining popularity for its nutritional benefits and digestibility. Cross-breeding local goats with exotic breeds (e.g., Galla, Boer for meat; Saanen, Toggenburg for milk) can improve productivity. Proper record-keeping of kidding rates, growth, and milk production is vital. Rotational grazing helps maintain pasture health and reduces parasite burden. Value addition can include milk processing or manure sales.</p>` },

            'sheep farming': { id: 'sheep farming', name: 'Sheep Farming', guide: `<h3>Sheep Farming Guide</h3><p>Raised for meat (e.g., Dorper, Red Maasai), wool (e.g., Merino), and sometimes milk. Adaptable to various environments. Require good pasture/fodder and access to water. Housing should provide shelter from elements and predators. Common diseases: Peste des Petits Ruminants (PPR), Nairobi Sheep Disease (NSD), Foot and Mouth Disease (FMD), Contagious Ecthyma (Orf), internal parasites (worms like Haemonchus contortus), external parasites (ticks, sheep keds), and pneumonia. Regular deworming, vaccination, and tick control are crucial. Rotational grazing is beneficial.</p><p><strong>Additional Sheep Farming Data:</strong> Dorper sheep are popular for their fast growth and meat quality in dry areas. Wool sheep are more suited to cooler, high-altitude regions. Lambing management is important for survival rates. Challenges include predation and parasite control. Value addition can involve meat processing, wool products, or manure. Sheep contribute to diversified farming systems and can utilize marginal lands effectively.</p>` },

            'drought-resistant vegetables': { id: 'drought-resistant vegetables', name: 'Drought-Resistant Vegetables', guide: `<h3>Drought-Resistant Vegetables Guide</h3><p>Includes crops like Amaranth (Terere), African Nightshade (Managu), Spider Plant (Sageti/Mitoo), Cowpeas (Kunde), Jute Mallow (Mrenda), and some varieties of traditional greens. These vegetables thrive with minimal water, making them suitable for arid and semi-arid regions or during dry spells. Require well-drained soils and can benefit from organic matter. Pests and diseases vary by crop, but generally hardy. Important for nutrition and food security in challenging environments.</p><p><strong>Additional Drought-Resistant Vegetables Data:</strong> Highly nutritious, rich in vitamins and minerals. Often require less intensive management compared to exotic vegetables. Can be intercropped with other crops. Seed saving for traditional varieties helps preserve genetic diversity. Promotion of these crops is key for climate change adaptation and improved dietary diversity.</p>` },

            'sweet potatoes': { id: 'sweet potatoes', name: 'Sweet Potatoes', guide: `<h3>Sweet Potatoes Growing Guide</h3><p>Hardy root crop, tolerant of marginal soils and relatively drought-resistant. Prefers well-drained sandy loams (pH 5.5-6.5). Propagated from vine cuttings. Matures in 4-6 months. Pests: sweet potato weevils, nematodes, aphids. Diseases: sweet potato virus disease (SPVD), fungal leaf spot. Important food security crop, especially in Western and Nyanza regions.</p><p><strong>Additional Sweet Potatoes Data:</strong> Versatile in use (food, animal feed, industrial starch). Orange-fleshed varieties are rich in Vitamin A, addressing nutritional deficiencies. Proper storage is key to minimize post-harvest losses. Can be intercropped with legumes or cereals. Promotes food diversity and resilience.</p>` },

            'groundnuts': { id: 'groundnuts', name: 'Groundnuts (Peanuts)', guide: `<h3>Groundnuts Growing Guide</h3><p>Legume crop, prefers well-drained sandy loam soils (pH 5.9-7.0) and warm climates. Requires good moisture during flowering and pod formation. Matures in 3-5 months. Pests: aphids, termites, groundnut leaf miner, pod borers. Diseases: early/late leaf spot, rust, groundnut rosette virus. Important for oil extraction and as a protein source.</p><p><strong>Additional Groundnuts Data:</strong> Nitrogen-fixing, improving soil fertility. Aflatoxin contamination is a major concern, requiring proper drying and storage to prevent fungal growth. Shelling and sorting are important post-harvest activities. Can be intercropped with cereals like maize or sorghum. Offers good income potential.</p>` },
            
            'simsim': { id: 'simsim', name: 'Simsim (Sesame)', guide: `<h3>Simsim Growing Guide</h3><p>Drought-tolerant oilseed crop, suitable for arid and semi-arid areas. Prefers well-drained sandy loams (pH 5.0-8.0). Matures in 3-4 months. Pests: sesame seed bug, pod borers. Diseases: bacterial blight, leaf spot. Valued for its oil (cooking, cosmetics) and seeds (baking, confectionery).</p><p><strong>Additional Simsim Data:</strong> High demand in local and export markets. Requires minimal inputs once established. Harvesting can be labor-intensive as capsules mature unevenly. Proper post-harvest handling to prevent seed loss is crucial. Good for crop rotation and income diversification.</p>` },

            'finger millet': { id: 'finger millet', name: 'Finger Millet', guide: `<h3>Finger Millet Growing Guide</h3><p>A hardy and nutritious cereal crop, highly drought-tolerant, suited for semi-arid areas. Grows well in a variety of soils, prefers well-drained loams. Matures in 3-5 months. Pests: birds, stem borers, blast. Diseases: blast, smut. Important for food security and traditional brews. Rich in calcium and iron.</p><p><strong>Additional Finger Millet Data:</strong> Key for diversifying food systems and resilience against climate change. Requires significant effort to protect from birds during maturity. Can be intercropped with legumes. Used for porridge (uji) and ugali. Long storage life. Good for marginal lands.</p>` },

            'pyrethrum': { id: 'pyrethrum', name: 'Pyrethrum', guide: `<h3>Pyrethrum Growing Guide</h3><p>A perennial flower crop grown for its natural insecticide (pyrethrins) extracted from the flowers. Thrives in cool, high-altitude areas (1800-2800m ASL) with well-distributed rainfall. Prefers well-drained soils (pH 6.0-7.0). Pests: thrips, aphids, mites. Diseases: fusarium wilt, powdery mildew. Requires regular harvesting of mature flowers (every 2-3 weeks).</p><p><strong>Additional Pyrethrum Data:</strong> Kenya was once a leading global producer. Revival efforts are underway due to increasing demand for natural pesticides. Labor-intensive harvesting. Requires careful drying of flowers to maintain pyrethrin content. Provides continuous income over several years once established. Good for intercropping with short-term crops during establishment.</p>` },

            'passion fruit': { id: 'passion fruit', name: 'Passion Fruit', guide: `<h3>Passion Fruit Growing Guide</h3><p>A high-value fruit crop, popular for its juice. Prefers well-drained loamy soils (pH 6.0-7.0) and moderate temperatures (20-30°C). Requires trellising for support. Needs consistent moisture, especially during flowering and fruiting. Pests: fruit flies, aphids, mites, mealybugs. Diseases: fusarium wilt, brown spot, woodiness virus. Requires regular pruning and pest/disease management. Harvesting is continuous as fruits mature.</p><p><strong>Additional Passion Fruit Data:</strong> Purple passion fruit is most common for fresh market and juice. Yellow passion fruit is hardier and used for processing. Requires significant investment in trellising and initial management. Grafting on yellow passion fruit rootstock can provide disease resistance. Market demand is high both locally and for export. Pruning manages vine growth and improves air circulation.</p>` },
            
            'strawberries': { id: 'strawberries', name: 'Strawberries', guide: `<h3>Strawberries Growing Guide</h3><p>High-value berry crop, popular for fresh consumption and processing. Prefers well-drained, fertile loamy soils (pH 5.5-6.5) and cool temperatures (15-25°C). Often grown on raised beds with mulching. Requires consistent moisture. Pests: spider mites, aphids, slugs, birds. Diseases: powdery mildew, botrytis fruit rot, leaf spot, root rot. Can be grown in open fields or greenhouses.</p><p><strong>Additional Strawberries Data:</strong> Short cycle, quick returns for farmers. Intensive labor for harvesting. Requires careful nutrient and water management. Protection from birds and slugs is crucial. Demand for fresh strawberries is high in urban areas. Value addition includes jams, juices, and desserts. New varieties adapted to local conditions are being introduced.</p>` },
            
            'onions': { id: 'onions', name: 'Onions', guide: `<h3>Onions Growing Guide</h3><p>A widely consumed vegetable, important for local markets. Prefers well-drained, loose, fertile soils (pH 6.0-7.0) and full sun. Requires consistent moisture during bulbing, then dry conditions for maturity. Pests: onion thrips, cutworms, onion maggots. Diseases: purple blotch, downy mildew, basal rot. Plant from seeds or sets. Harvest 3-4 months after planting when tops fall over.</p><p><strong>Additional Onions Data:</strong> Varieties include Red Creole, Bombay Red, and Texas Grano. Proper curing after harvest is essential for good storage. High demand, especially for red onions. Crop rotation helps manage soil-borne diseases. Adequate spacing allows for good bulb development. Can be a profitable short-term crop.</p>` },

            'cabbages': { id: 'cabbages', name: 'Cabbages', guide: `<h3>Cabbages Growing Guide</h3><p>Popular leafy vegetable, grown for local markets. Prefers fertile, well-drained loamy soils (pH 6.0-7.0) and cool temperatures. Requires consistent moisture. Pests: diamondback moth, aphids, cutworms, cabbage loopers. Diseases: black rot, soft rot, downy mildew, clubroot. Transplant seedlings. Harvest 2-3 months after transplanting when heads are firm.</p><p><strong>Additional Cabbages Data:</strong> Varieties include Gloria, Copenhagen Market, and Drum Head. High demand and relatively short growth cycle. Proper spacing and nutrient management are important for good head size. Protection from pests, especially diamondback moth, is crucial. Can be intercropped with other vegetables. Proper harvesting extends marketability.</p>` },
            
            'beetroot': { id: 'beetroot', name: 'Beetroot', guide: `<h3>Beetroot Growing Guide</h3><p>Root vegetable, grown for its roots and leaves. Prefers well-drained, fertile soils (pH 6.0-7.5) and cool temperatures. Requires consistent moisture for good root development. Pests: aphids, leaf miners, flea beetles. Diseases: powdery mildew, leaf spot. Plant from seeds. Harvest 2-3 months after planting when roots are desired size.</p><p><strong>Additional Beetroot Data:</strong> Nutritious, rich in vitamins and minerals. Both the roots and leaves are edible. Good for intercropping. Relatively easy to grow. Increasing demand due to health awareness. Proper thinning of seedlings is important for good root development.</p>.</p>` },
            
            'sisal': { id: 'sisal', name: 'Sisal', guide: `<h3>Sisal Growing Guide</h3><p>A drought-tolerant fiber crop, grown in semi-arid regions. Requires well-drained soils and warm temperatures. Takes several years to mature before first harvest. Pests: sisal weevil, scale insects. Diseases: zebra disease, leaf spot. Important for ropes, sacks, and other fiber products.</p><p><strong>Additional Sisal Data:</strong> Environmentally friendly crop. Used for bio-energy and other by-products. Provides long-term income but has a slow return on investment. Requires processing machinery for fiber extraction. Contributes to soil conservation in dry areas.</p>` },
            
            'citrus': { id: 'citrus', name: 'Citrus (Oranges, Lemons, Limes, Grapefruits)', guide: `<h3>Citrus Growing Guide</h3><p>Fruit trees that prefer well-drained loamy soils (pH 6.0-7.0) and warm climates. Requires consistent moisture, especially during flowering and fruiting. Pests: fruit flies, aphids, scale insects, citrus psyllids. Diseases: citrus greening disease (HLB), canker, gummosis. Grafted seedlings are recommended for disease resistance and faster maturity. Pruning is essential for tree health and fruit production.</p><p><strong>Additional Citrus Data:</strong> High demand for fresh fruit and juice. Citrus greening is a serious threat, requiring management of psyllids and removal of infected trees. Value addition through juicing and essential oil extraction. Provides long-term income. Proper fertilization and irrigation are crucial for good yields.</p>` },
            
            'bixa': { id: 'bixa', name: 'Bixa (Annatto)', guide: `<h3>Bixa Growing Guide</h3><p>A plant grown for its seeds, which produce a natural food coloring (annatto). Thrives in warm, humid climates with well-drained soils. Drought-tolerant once established. Pests: scale insects. Diseases: few major diseases. Relatively low maintenance. Matures in 1-2 years.</p><p><strong>Additional Bixa Data:</strong> Natural alternative to artificial food colorings. Used in dairy products, processed foods, and textiles. Growing demand for natural ingredients. Can provide steady income once established. Harvested when seed pods turn reddish-brown.</p>` },

            'spices': { id: 'spices', name: 'Spices (Chilli, Ginger, Turmeric, Black Pepper)', guide: `<h3>Spices Growing Guide</h3><p>Includes various high-value crops. Requirements vary greatly by spice. Generally prefer warm climates and well-drained soils. Ginger and turmeric prefer shade; chilli needs full sun. Pests and diseases are specific to each crop. High demand in local and export markets for culinary and medicinal uses.</p><p><strong>Additional Spices Data:</strong> Can be highly profitable per unit area. Requires specific processing (drying, grinding) for market. Opportunities for value addition. Chilli (Capsicum) is a popular cash crop, especially in dry areas with irrigation. Ginger and turmeric are gaining popularity for health benefits. Black pepper is a long-term vine crop.</p>` },

            'miraa': { id: 'miraa', name: 'Miraa (Khat)', guide: `<h3>Miraa Growing Guide</h3><p>A perennial shrub grown for its fresh leaves and young shoots, which are chewed for their stimulant properties. Thrives in cool to warm climates with well-drained soils. Requires consistent moisture but is relatively drought-tolerant once established. Pests: few major pests. Diseases: few major diseases. Harvested regularly by plucking fresh leaves. Important cash crop in specific regions like Meru and Embu.</p><p><strong>Additional Miraa Data:</strong> Highly controversial crop due to its stimulant effects and legality in some countries. Provides significant income for farmers where grown. Rapid market demand. Relatively low input requirements once established. Cultivation is sensitive to market regulations and social perception.</p>` },
            
            'urban farming': { id: 'urban farming', name: 'Urban Farming', guide: `<h3>Urban Farming Guide</h3><p>Practice of cultivating, processing, and distributing food in or around urban areas. Can include sack farming, vertical gardens, hydroponics, aquaponics, and small-scale backyard farming. Focuses on high-value, fast-growing crops like leafy greens, herbs, and some vegetables. Requires efficient use of space and resources. Benefits include fresh produce, reduced food miles, and income generation.</p><p><strong>Additional Urban Farming Data:</strong> Addresses food security challenges in cities. Utilizes limited space effectively. Can involve recycling waste for compost. Community gardens and rooftop farming are growing trends. Challenges include access to clean land, water, and initial capital. Promotes local food systems and healthier diets.</p>` },

            'fodder': { id: 'fodder', name: 'Fodder Crops', guide: `<h3>Fodder Crops Growing Guide</h3><p>Includes crops grown specifically for animal feed, such as Napier grass, Lucerne (Alfalfa), Boma Rhodes grass, Calliandra, and Desmodium. Essential for livestock farming, especially dairy. Requires good soil fertility and consistent moisture for optimal growth. Management practices vary by crop (e.g., cutting frequency for Napier). Crucial for ensuring year-round feed supply, particularly during dry seasons.</p><p><strong>Additional Fodder Crops Data:</strong> Improves animal productivity and reduces reliance on expensive commercial feeds. Silage and hay making are key for fodder preservation. Leguminous fodder crops (Lucerne, Calliandra, Desmodium) also fix nitrogen, improving soil fertility. Proper planning ensures sufficient feed for livestock numbers. Helps mitigate impacts of drought on livestock.</p>` },

            'flowers': { id: 'flowers', name: 'Floriculture/Flowers', guide: `<h3>Floriculture Guide</h3><p>Cultivation of flowering and ornamental plants. Kenya is a major exporter of cut flowers (roses, carnations, alstroemeria). Requires specific climatic conditions (high altitude, moderate temperatures), fertile, well-drained soils, and controlled environments (greenhouses for most export varieties). Intensive management for pests (mites, thrips, aphids), diseases (downy mildew, botrytis, fusarium wilt), and nutrient supply. High-value export crop.</p><p><strong>Additional Flowers Data:</strong> Major foreign exchange earner for Kenya. Requires significant investment in infrastructure (greenhouses, irrigation, cold storage). Highly sensitive to global market demand and logistics. Strict quality control and pest-free production are essential for export. Employment intensive sector. Environmental concerns related to water use and pesticide application are managed through sustainable practices.</p>` },
            
            'herbs': { id: 'herbs', name: 'Herbs', guide: `<h3>Herbs Growing Guide</h3><p>Includes culinary and medicinal herbs like coriander, parsley, basil, mint, rosemary, thyme, and medicinal aloes. Can be grown in small plots, containers, or even indoors. Generally prefer well-drained soils and good sunlight, though some prefer partial shade. Pests and diseases vary. High demand in local markets and for export (e.g., fresh culinary herbs). Relatively short growth cycle.</p><p><strong>Additional Herbs Data:</strong> Good for diversifying income, especially for small-scale farmers. Can be intercropped with vegetables. Offers potential for value addition (drying, essential oils). Growing interest in organic herb production. Requires careful harvesting and post-harvest handling to maintain quality and aroma.</p>` },

            'soya beans': { id: 'soya beans', name: 'Soya Beans', guide: `<h3>Soya Beans Growing Guide</h3><p>Legume crop, valued for its high protein and oil content. Prefers well-drained loamy soils (pH 6.0-7.0) and warm climates. Requires good moisture during flowering and pod development. Matures in 3-5 months. Pests: aphids, pod borers, cutworms. Diseases: rust, powdery mildew, mosaic virus. Important for food (soy milk, tofu), animal feed (soy meal), and industrial uses (oil).</p><p><strong>Additional Soya Beans Data:</strong> Nitrogen-fixing, improving soil fertility. Increasing demand in Kenya due to growing poultry and livestock industries (for feed) and dietary trends. Requires proper inoculation with rhizobium bacteria for nitrogen fixation. Proper drying and storage are crucial to prevent spoilage. Can be a profitable cash crop.</p>` },
            'cabbages': { id: 'cabbages', name: 'Cabbages', guide: `<h3>Cabbage Growing Guide</h3><p>A popular vegetable requiring fertile, well-drained soil and consistent moisture. Grows best in cooler temperatures (15-20°C). Pests: diamondback moth, aphids, cutworms, cabbage loopers, whiteflies. Diseases: black rot, clubroot, downy mildew, blackleg. Requires regular fertilization and pest monitoring. Harvest 2-4 months after transplanting.</p><p><strong>Additional Cabbages Data:</strong> Widely consumed leafy vegetable. Varieties vary in size and maturity period. Crop rotation is important to prevent soil-borne diseases. Consistent watering prevents cracking of heads. Proper spacing ensures good head development and air circulation.</p>` },
            'finger millet': { id: 'finger millet', name: 'Finger Millet', guide: `<h3>Finger Millet Growing Guide</h3><p>A highly nutritious and drought-resistant cereal, common in Western and Eastern Kenya. Adapts well to various soil types. Pests: birds, stem borers, shoot fly. Diseases: blast, head smut, rust. Important for food security and traditional diets. Matures in 3-5 months.</p><p><strong>Additional Finger Millet Data:</strong> Rich in calcium and iron, making it highly nutritious. Used for flour (for uji and ugali) and traditional brews. Can be intercropped. Important for climate resilience in drier areas. Requires bird scaring at maturity. Can thrive in marginal soils.</p>` },
            'sweet potatoes': { id: 'sweet potatoes', name: 'Sweet Potatoes', guide: `<h3>Sweet Potatoes Growing Guide</h3><p>Drought-tolerant root crop, easy to grow and highly nutritious (especially orange-fleshed varieties rich in Vitamin A). Thrives in various conditions. Pests: sweet potato weevils, armyworms, leaf miners, spider mites. Diseases: sweet potato virus disease (SPVD), fusarium wilt. Can be harvested piecemeal (3-5 months after planting), but watch for weevils. Propagated from vine cuttings.</p><p><strong>Additional Sweet Potatoes Data:</strong> Orange-fleshed varieties are promoted for combating Vitamin A deficiency. Versatile crop, roots can be boiled, fried, or processed into flour. Proper storage is crucial to prevent weevil damage. Responds well to organic manure. Provides good ground cover, helping with erosion control.</p>` },
            'dairy': { id: 'dairy', name: 'Dairy Farming', guide: `<h3>Dairy Farming Guide</h3><p>Focuses on milk production. Requires good pasture/fodder management, balanced animal nutrition (feeds, minerals, supplements), disease control (e.g., East Coast Fever, mastitis, Foot and Mouth, Lumpy Skin Disease), proper housing, and access to clean water. High potential for income generation, especially in high-rainfall areas like the Rift Valley and Central Kenya. Artificial insemination and improved breeds (Friesian, Ayrshire, Jersey, Guernsey) enhance productivity. Milk chilling plants and cooperatives are crucial for market access.</p><p><strong>Additional Dairy Data:</strong> A significant contributor to Kenya's agricultural GDP. Challenges include high feed costs, tick-borne diseases, and milk price fluctuations. Proper waste management (manure) for biogas production and organic fertilizer is beneficial. Access to veterinary services is vital for herd health. Genetic improvement through AI is key for long-term productivity.</p>` },
            'milk': { id: 'milk', name: 'Milk Production', guide: `<h3>Milk Production Guide</h3><p>Directly related to dairy farming. Key factors for high milk yield include quality feed (silage, hay, concentrates), proper hydration, good animal health (regular deworming, vaccinations, parasite control), stress reduction, and appropriate milking practices (hygiene, regular milking schedule, complete milking). Market access for milk, whether through cooperatives, processors, or direct sales, is crucial.</p><p><strong>Additional Milk Production Data:</strong> Milk quality is as important as quantity. Regular testing for milk quality and hygiene ensures market acceptance. Proper record-keeping for individual cows helps monitor production and identify problems. Value addition through processing into yogurt, cheese, butter, or fermented milk can increase profitability. Cold chain management is vital for quality.</p>` },
            'herbs': { id: 'herbs', name: 'Herb Farming', guide: `<h3>Herb Farming Guide</h3><p>Includes a wide variety of aromatic and medicinal plants (e.g., rosemary, basil, mint, thyme, coriander, parsley, oregano). Often grown for local markets, hotels, or export. Requires specific soil conditions and climate depending on the herb. Can be grown in small spaces, even urban areas, using methods like container gardening or vertical farming. Generally low pest and disease incidence if managed well.</p><p><strong>Additional Herb Data:</strong> High-value crops with potential for niche markets. Can be grown organically with ease. Requires good post-harvest handling for freshness and shelf life. Demand for culinary and medicinal herbs is growing. They can also deter some pests when intercropped with vegetables.</p>` },
            'flowers': { id: 'flowers', name: 'Flower Farming (Floriculture)', guide: `<h3>Flower Farming Guide</h3><p>A high-value export-oriented sub-sector, particularly cut flowers like roses, carnations, alstroemeria, and gypsophila. Requires specific climate conditions, often greenhouses, and intensive management including precise nutrient application, pest control (mites, thrips, aphids), and disease management (powdery mildew, botrytis, downy mildew). Concentrated around Lake Naivasha, Nakuru, and Thika. High initial investment, high returns.</p><p><strong>Additional Flowers Data:</strong> Kenya is a leading global exporter of cut flowers. Requires advanced technology, skilled labor, and adherence to strict international quality and environmental standards. Airfreight logistics are crucial. Water recycling and integrated pest management are key for sustainable production. Ethical sourcing and fair labor practices are increasingly important for market access.</p>` },
            'soya beans': { id: 'soya beans', name: 'Soya Beans', guide: `<h3>Soya Beans Growing Guide</h3><p>A versatile legume grown for oil, protein, and animal feed. Improves soil fertility through nitrogen fixation. Prefers well-drained loamy soils (pH 6.0-7.0) and moderate rainfall (500-800mm). Pests: aphids, leaf miners, pod borers. Diseases: rust, powdery mildew, bacterial blight, soya bean mosaic virus. Matures in 3-4 months. Increasing demand in Kenya for food and feed production.</p><p><strong>Additional Soya Beans Data:</strong> Increasingly popular due to its nutritional value and versatility. Used in various food products (soya milk, tofu, flour) and as animal feed. Good for diversifying crop rotation systems. Requires inoculation with rhizobium bacteria for effective nitrogen fixation. Proper drying is important to prevent post-harvest spoilage.</p>` },
            'groundnuts': { id: 'groundnuts', name: 'Groundnuts (Peanuts)', guide: `<h3>Groundnuts Growing Guide</h3><p>A legume grown for its edible nuts and oil. Prefers light, sandy loam soils (pH 5.9-7.0) and warm climates with moderate rainfall (500-1000mm). Pests: aphids, leaf miners, termites, pod borers, storage weevils. Diseases: early leaf spot, late leaf spot, rust, rosette virus, aflatoxin contamination. Important food and cash crop in Western Kenya. Harvest when leaves yellow and dry, typically 3-4 months after planting.</p><p><strong>Additional Groundnuts Data:</strong> Susceptible to aflatoxin contamination if not dried and stored properly. Resistant varieties and good post-harvest practices are crucial. Good source of protein and healthy fats. Can be intercropped with cereals. Proper curing is essential for quality and safe storage.</p>` },
            'pyrethrum': { id: 'pyrethrum', name: 'Pyrethrum', guide: `<h3>Pyrethrum Growing Guide</h3><p>A natural insecticide crop, grown mainly in cool, high-altitude regions (1800-2700m ASL) like Kisii and Nyandarua. Requires well-drained soils and good rainfall. Flowers are harvested for pyrethrins. Long-term perennial crop. Requires regular weeding and careful harvesting.</p><p><strong>Additional Pyrethrum Data:</strong> Kenya was once the world's leading producer. Revival efforts are aimed at regaining market share. Offers a stable income for farmers in designated growing zones. Environmentally friendly insecticide, highly sought after. Requires careful post-harvest handling to preserve pyrethrin content.</p>` },
            'fish farming': { id: 'fish farming', name: 'Fish Farming (Aquaculture)', guide: `<h3>Fish Farming Guide</h3><p>Involves raising fish (e.g., Tilapia, Catfish, Trout) in ponds, tanks, or cages. Requires access to clean water, quality feeds, proper pond management (water quality, aeration), and disease control. Can provide high protein food source and income. Popular in Western Kenya and parts of Central Kenya.</p><p><strong>Additional Fish Farming Data:</strong> Growing potential for local consumption and export. Integrated with crop farming (aquaponics) or livestock farming (manure for pond fertilization) for efficiency. Proper pond construction and water quality management are essential. Tilapia is the most common farmed species. Market access for fresh and processed fish is key.</p>` },
            'miraa': { id: 'miraa', name: 'Miraa (Khat)', guide: `<h3>Miraa Growing Guide</h3><p>A stimulant plant primarily grown in Meru and Tharaka-Nithi. Requires specific warm and moist conditions. A controversial cash crop due to its stimulant properties, but economically significant in its growing regions. Requires minimal care once established but is labor-intensive during harvesting.</p><p><strong>Additional Miraa Data:</strong> Its legality and export markets vary by country. Provides a significant source of income for thousands of households in specific regions. Faces challenges from international bans and social concerns. Grown on steep slopes, requiring erosion control measures. Harvesters select young, tender leaves for chewing.</p>` },
            'strawberries': { id: 'strawberries', name: 'Strawberries', guide: `<h3>Strawberries Growing Guide</h3><p>A high-value fruit crop, often grown for fresh consumption or processing. Prefers well-drained, slightly acidic soils (pH 5.5-6.5) and cool to moderate temperatures. Can be grown in open fields or greenhouses/shade nets. Susceptible to fungal diseases (e.g., powdery mildew, grey mold, leaf spot) and pests (aphids, mites, slugs, birds). Requires consistent watering and nutrient management.</p><p><strong>Additional Strawberries Data:</strong> Demand for fresh strawberries is high in urban markets and hotels. Can provide quick returns due to short maturity period. Requires intensive management for high yields and quality. Protect from birds and slugs. Proper mulching helps keep fruits clean and conserves moisture. Can be grown vertically for space efficiency.</p>` },
            'sisal': { id: 'sisal', name: 'Sisal', guide: `<h3>Sisal Growing Guide</h3><p>A fibrous plant grown in semi-arid areas of Coastal and Eastern Kenya. Drought-tolerant and requires minimal inputs. Used for ropes, twine, carpets, and handicrafts. A long-term perennial crop (10-15 years). Provides consistent income for farmers in dry regions. Propagated from suckers or bulbils.</p><p><strong>Additional Sisal Data:</strong> Environmentally friendly crop, can grow on marginal lands. Offers a stable long-term income source. Value addition by processing into finer products or even for biofuel. Revival efforts are underway in former large-scale sisal estates. Its deep root system helps prevent soil erosion.</p>` },
            'citrus': { id: 'citrus', name: 'Citrus (Oranges, Lemons, Limes, Grapefruits)', guide: `<h3>Citrus Growing Guide</h3><p>Popular fruit trees in warm to hot climates with well-drained soils (pH 6.0-7.0). Requires adequate rainfall or irrigation. Pests: fruit flies, aphids, citrus psyllid, scale insects, leaf miners. Diseases: citrus greening, canker, gummosis, melanose. Pruning and nutrient management are important for fruit quality and yield. Trees start bearing fruit in 3-5 years.</p><p><strong>Additional Citrus Data:</strong> Wide range of varieties suitable for different uses (fresh eating, juice). Fruit flies are a major challenge, requiring integrated management. Grafted seedlings ensure faster bearing and true-to-type fruits. Good for diversifying farm income. Proper irrigation management prevents fruit splitting and drop.</p>` },
            'bixa': { id: 'bixa', name: 'Bixa (Annatto)', guide: `<h3>Bixa Growing Guide</h3><p>A shrub grown for its seeds, which produce a natural red-orange dye (annatto) used in food coloring and cosmetics. Thrives in warm, humid climates and well-drained soils. A good cash crop for coastal regions with export potential. Generally low maintenance once established.</p><p><strong>Additional Bixa Data:</strong> Natural food colorant, in demand globally as an alternative to synthetic dyes. Drought-tolerant once established. Relatively low maintenance. Can be a good income source for farmers in appropriate zones. Seeds are harvested when dry.</p>` },
            'simsim': { id: 'simsim', name: 'Simsim (Sesame)', guide: `<h3>Simsim Growing Guide</h3><p>A drought-tolerant oilseed crop popular in Western and Coastal Kenya. Grows well in sandy loam soils and warm climates. Seeds are used for oil, cooking, and confectionery. Requires minimal inputs and has good market demand. Matures in 3-4 months.</p><p><strong>Additional Simsim Data:</strong> High demand for oil and in confectioneries. Good for smallholder farmers due to low input requirements. Important for crop diversification in semi-arid regions. Requires careful harvesting to minimize shattering losses. Rich in beneficial oils and minerals.</p>` },
            'cowpeas': { id: 'cowpeas', name: 'Cowpeas (kunde)', guide: `<h3>Cowpeas Growing Guide</h3><p>A highly nutritious and drought-tolerant legume, leaves and pods are consumed. Good for intercropping, improves soil fertility. Resilient in dry conditions. Pests: aphids, pod borers, bean flies. Diseases: mosaic viruses, bacterial blight, powdery mildew. Matures quickly, 2-3 months. Can be harvested continuously for leaves.</p><p><strong>Additional Cowpeas Data:</strong> Important traditional vegetable and pulse. Leaves are a popular source of vitamins and minerals. Multiple harvests are possible. Good for soil health due to nitrogen fixation. Varieties like K80 and Kichoche are common. Adaptable to different soil types.</p>` },
            'onions': { id: 'onions', name: 'Onions', guide: `<h3>Onion Growing Guide</h3><p>A popular bulb vegetable. Prefers well-drained, sandy loam soils with good organic matter and a pH of 6.0-7.0. Requires consistent moisture but is sensitive to waterlogging. Pests: onion thrips, cutworms, onion maggots. Diseases: downy mildew, purple blotch, neck rot. Can be grown from sets or seeds. Takes 3-5 months to mature.</p><p><strong>Additional Onions Data:</strong> High demand in local markets. Proper curing after harvest extends shelf life. Storage in cool, dry, well-ventilated areas prevents spoilage. Pest and disease management is crucial for bulb quality. Different varieties are available for red, white, and yellow onions.</p>` },
            'beetroot': { id: 'beetroot', name: 'Beetroot', guide: `<h3>Beetroot Growing Guide</h3><p>A root vegetable valued for its edible roots and leaves. Grows best in cool weather and well-drained, fertile soils with a pH of 6.0-7.0. Requires consistent moisture. Pests: leaf miners, aphids, cutworms. Diseases: powdery mildew, cercospora leaf spot, damping-off. Matures in 2-3 months.</p><p><strong>Additional Beetroot Data:</strong> Nutritious and versatile. Can be harvested young for tender greens. Good for home gardens and niche markets. Consistent moisture is key to prevent woody roots. Good for juice and salads.</p>` },
            'passion fruit': { id: 'passion fruit', name: 'Passion Fruit', guide: `<h3>Passion Fruit Growing Guide</h3><p>A climbing vine grown for its sweet, tangy fruit. Prefers well-drained, slightly acidic soils (pH 6.0-7.0) and moderate temperatures (20-25°C). Requires trellising for support. Pests: fruit flies, aphids, mites, mealybugs. Diseases: fusarium wilt, brown spot, woody virus. High market demand for fresh fruit and juice. Fruit starts to ripen 6-9 months after planting.</p><p><strong>Additional Passion Fruit Data:</strong> Popular for juice processing and fresh consumption. Trellising is essential for plant support and ease of harvesting. Regular pruning promotes vigorous growth and fruiting. Grafting onto resistant rootstock can help with soil-borne diseases. Both purple and yellow varieties are grown.</p>` },
            'drought-resistant vegetables': { id: 'drought-resistant vegetables', name: 'Drought-Resistant Vegetables', guide: `<h3>Drought-Resistant Vegetables Guide</h3><p>These are crucial for ASALs and changing climates. Examples include traditional leafy greens like amaranth (terere), spider plant (sagaa), slenderleaf (mchicha), and cowpeas leaves (kunde). Also crops like watermelon, certain types of pumpkins, and some varieties of indigenous vegetables are highly tolerant to dry conditions. Focus on efficient water use (mulching, drip irrigation), and selecting adapted varieties. Many indigenous vegetables are also highly nutritious.</p><p><strong>Additional Drought-Resistant Vegetables Data:</strong> Indigenous vegetables are highly nutritious and adapted to local conditions. They often require less water and inputs than exotic varieties. Promoting their cultivation enhances food security and dietary diversity in dry areas. Seed saving is common for these crops. They also play a role in traditional diets and medicinal uses.</p>` },
            'camel milk': { id: 'camel milk', name: 'Camel Milk Production', guide: `<h3>Camel Milk Production Guide</h3><p>A vital livestock product in northern Kenya. Camels are highly adapted to arid environments and produce milk even during droughts. Camel milk is nutritious and has a longer shelf life. Focus on proper camel health, adequate grazing, and water access. Emerging market for value-added camel milk products like fermented milk and cheese. Requires specific handling for hygiene.</p><p><strong>Additional Camel Milk Data:</strong> Increasingly recognized for its nutritional and medicinal properties. Provides a stable source of income for pastoralist communities. Requires specialized handling and hygiene for quality. Market linkages for camel milk and its products are developing. Camels are also important for transport and meat in ASALs.</p>` },
            'urban farming': { id: 'urban farming', name: 'Urban Farming', guide: `<h3>Urban Farming Guide</h3><p>Growing food in urban or peri-urban areas using various methods like sack farming, vertical gardens, hydroponics, or small plots. Addresses food security, provides income, and utilizes limited space efficiently. Popular for high-value vegetables, herbs, and small livestock. Requires creative use of resources and innovative techniques.</p><p><strong>Additional Urban Farming Data:</strong> Contributes to local food supply, reduces food miles, and creates green spaces. Techniques like hydroponics and aquaponics allow for soilless cultivation with high water efficiency. Community gardens can foster social cohesion and knowledge sharing. Waste recycling and composting are integral to urban farming sustainability. Offers opportunities for youth engagement.</p>` },
            'forest products': { id: 'forest products', name: 'Forest Products (Non-Timber)', guide: `<h3>Forest Products Guide</h3><p>Includes honey, mushrooms, medicinal plants, natural fibers, and fruits harvested from forest areas or through agroforestry systems. Sustainable harvesting and value addition can provide income for communities living near forests. Requires conservation efforts to ensure long-term availability. Can be a source of diversified income.</p><p><strong>Additional Forest Products Data:</strong> Essential for livelihoods of forest-dependent communities. Promotes biodiversity conservation when managed sustainably. Certification schemes for sustainably harvested forest products are emerging. Provides opportunities for community-based enterprises. Supports ecological balance and wildlife habitats.</p>` },
            'fodder': { id: 'fodder', name: 'Fodder Production', guide: `<h3>Fodder Production Guide</h3><p>Growing feed crops (e.g., Napier grass, Lucerne, Boma Rhodes, Desmodium) specifically for livestock. Crucial for dairy and beef farming, especially during dry seasons when natural pastures are scarce. Ensures consistent feed supply, improving animal productivity. Silage and hay making are important preservation methods.</p><p><strong>Additional Fodder Data:</strong> Reduces reliance on expensive commercial feeds. Improves milk yield and meat quality. Fodder conservation (silage, hay) ensures feed availability year-round. Napier grass is a widely adopted fodder crop due to its high biomass and drought tolerance. Leguminous fodder crops improve protein content in feed.</p>` },
            'spices': { id: 'spices', name: 'Spice Farming', guide: `<h3>Spice Farming Guide</h3><p>Cultivation of aromatic plants for their flavorful parts (seeds, fruits, roots, bark, or flowers). Examples include chili, ginger, turmeric, cardamom, vanilla, and black pepper. Requires specific climate and soil conditions. Often high-value crops with good export potential. Can be grown for local markets too.</p><p><strong>Additional Spices Data:</strong> Growing demand for natural spices globally. Can be intercropped with other perennial crops. Requires careful post-harvest drying and processing to retain flavor and quality. Niche markets offer good returns for specialized spices. Offers diversification opportunities for farmers.</p>` },
            'organic matter': { id: 'organic matter', name: 'Organic Matter', guide: `<h3>Organic Matter in Soil Guide</h3><p>Organic matter refers to decomposing plant and animal residues in the soil. It is vital for soil health, improving soil structure, water retention, nutrient availability, and fostering beneficial microbial activity. Practices like composting, mulching, incorporating crop residues, and using green manures increase soil organic matter.</p><p><strong>Additional Organic Matter Data:</strong> Acts like a sponge, holding water and nutrients. Provides food for soil microorganisms, essential for nutrient cycling. Reduces soil erosion and compaction. Long-term accumulation of organic matter enhances overall soil fertility and resilience. It's a cornerstone of sustainable agriculture.</p>` },
            'phytophthora root rot': { id: 'phytophthora root rot', name: 'Phytophthora Root Rot', guide: `<h3>Phytophthora Root Rot Guide</h3><p>A destructive fungal-like disease that causes roots to rot, leading to wilting, yellowing, and eventual death of the plant. It thrives in waterlogged or poorly drained soils. Affects a wide range of crops including avocado, macadamia, and many vegetables. Management includes ensuring good drainage, planting on raised beds, using resistant rootstock, and applying fungicides where appropriate.</p><p><strong>Additional Phytophthora Root Rot Data:</strong> Often called 'water mold' because it thrives in wet conditions. Spreads through contaminated soil and water. Prevention is key as it's difficult to control once established. Avoid overwatering and improve soil aeration. Biological control agents can also be used as a preventative measure.</p>` },
            'aflatoxin contamination': { id: 'aflatoxin contamination', name: 'Aflatoxin Contamination', guide: `<h3>Aflatoxin Contamination Guide</h3><p>Aflatoxins are toxic compounds produced by certain molds (Aspergillus species) that can grow on crops like maize, groundnuts, and sorghum, especially under hot, humid, and poorly stored conditions. Consumption of contaminated food is highly dangerous to human and animal health. Prevention includes proper drying of crops to safe moisture levels, good storage practices (dry, cool, well-ventilated, pest-free), and using resistant crop varieties. Regular testing of harvested grain is crucial.</p><p><strong>Additional Aflatoxin Contamination Data:</strong> A major food safety and trade challenge in Kenya. Causes liver damage and suppresses the immune system. Farmers should dry crops on raised surfaces (tarpaulins, drying racks), not directly on the ground. Use hermetic bags for storage to prevent mold growth. Awareness and training on post-harvest handling are vital.</p>` },
            'water quality': { id: 'water quality', name: 'Water Quality (Aquaculture)', guide: `<h3>Water Quality Guide for Fish Farming</h3><p>Maintaining optimal water quality (temperature, pH, dissolved oxygen, ammonia, nitrite, nitrate levels) is critical for fish health and growth in aquaculture. Poor water quality can lead to stress, disease, and fish mortality. Regular monitoring using test kits is essential. Aeration systems, proper feeding, and regular water changes help manage water quality.</p><p><strong>Additional Water Quality Data:</strong> Specific parameters vary by fish species. Too much ammonia or nitrite is toxic to fish. Adequate dissolved oxygen is crucial, especially in warm water. Biofilters help remove harmful waste products. Responsible use of feeds prevents overfeeding and subsequent water pollution. Good water quality translates to healthy fish and better yields.</p>` },
            'soil erosion': { id: 'soil erosion', name: 'Soil Erosion Control', guide: `<h3>Soil Erosion Control Guide</h3><p>Soil erosion is the displacement of the upper layer of soil, caused by wind, water, or tillage, leading to loss of fertile topsoil. Control measures include **terracing** on slopes, **contour plowing**, **mulching**, **cover cropping**, **agroforestry**, planting **vetiver grass**, and maintaining permanent soil cover. Crucial for sustainable land management.</p><p><strong>Additional Soil Erosion Data:</strong> Reduces agricultural productivity, pollutes water bodies with sediment and nutrients, and can lead to desertification. Implementing several control measures together (integrated approach) is most effective. Proper drainage systems prevent gully formation. Protecting riparian zones helps stabilize riverbanks.</p>` },
            'farm mechanization': { id: 'farm mechanization', name: 'Farm Mechanization', guide: `<h3>Farm Mechanization Guide</h3><p>Refers to the use of machinery and equipment in farming operations (e.g., tractors, plows, planters, harvesters, irrigation pumps). It increases efficiency, reduces labor costs, improves timeliness of operations, and can lead to increased yields. Adoption varies from simple hand tools to complex heavy machinery.</p><p><strong>Additional Farm Mechanization Data:</strong> Can range from small, affordable tools for smallholders to large tractors for commercial farms. Access to spare parts, maintenance services, and training are key challenges in Kenya. Government initiatives sometimes support access to affordable machinery. It can improve precision and reduce drudgery.</p>` },
            'greenhouse farming': { id: 'greenhouse farming', name: 'Greenhouse Farming', guide: `<h3>Greenhouse Farming Guide</h3><p>Cultivating crops in a controlled environment under transparent roofing. Offers benefits like extended growing seasons, protection from extreme weather and pests, and efficient water use. Ideal for high-value crops like tomatoes, capsicum, and flowers. Requires initial investment but can yield higher quality and quantity.</p><p><strong>Additional Greenhouse Farming Data:</strong> Allows for precise control of temperature, humidity, and nutrients (hydroponics). Reduces pesticide use by creating a barrier against pests. Water-efficient systems like drip irrigation are common. Requires good ventilation to prevent fungal diseases. A popular choice for commercial horticulture.</p>` },
            'organic pest control': { id: 'organic pest control', name: 'Organic Pest Control', guide: `<h3>Organic Pest Control Guide</h3><p>Managing pests without synthetic chemicals. Methods include **biological control** (using natural enemies like ladybugs, predatory mites), **cultural practices** (crop rotation, proper sanitation, resistant varieties, trap cropping), **physical barriers** (netting, sticky traps), and **organic sprays** (neem oil, insecticidal soaps, garlic/chili concoctions). Emphasizes prevention and ecological balance.</p><p><strong>Additional Organic Pest Control Data:</strong> A core component of organic farming. Reduces exposure to harmful chemicals for farmers and consumers. Promotes biodiversity in the farm ecosystem. Requires careful observation and early intervention. Can be more labor-intensive but builds long-term farm resilience.</p>` }
        },
        faq: {
            },
        livestockDetails: {
            'cattle': { id: 'cattle', name: 'Cattle Farming', guide: `<h3>Cattle Farming Guide</h3><p>Includes dairy and beef cattle. Dairy breeds like Friesian, Ayrshire, Jersey, Guernsey, and Sahiwal are popular for milk production. Beef breeds such as Boran, Sahiwal, and exotic crosses like the Boran x Hereford are common. Requires adequate pasture, quality fodder (e.g., Napier grass, Lucerne, Rhodes grass), and supplementary feeds. Housing options vary from free-range to zero-grazing units. Breeding programs (natural or Artificial Insemination - AI) are key for herd improvement. Proper calf management, including colostrum feeding, is vital for survival and growth.</p><p><strong>Common Cattle Diseases:</strong> East Coast Fever (ECF), Foot and Mouth Disease (FMD), Lumpy Skin Disease (LSD), Anaplasmosis, Trypanosomiasis (Nagana), Mastitis, Black Quarter, Anthrax, and Contagious Bovine Pleuropneumonia (CBPP). Regular vaccination, deworming, and tick control are crucial preventative measures. Implement strict biosecurity to prevent disease introduction.</p><p><strong>Additional Cattle Farming Data:</strong> Cattle provide milk, meat, manure, and draught power. Challenges include high feed costs, disease outbreaks, and water scarcity in arid regions. Value addition includes milk processing (yogurt, cheese), meat processing, and leather production. Rotational grazing maintains pasture health. Record-keeping is essential for tracking production, health, and breeding.</p>` },
            'goats': { id: 'goats', name: 'Goat Farming', guide: `<h3>Goat Farming Guide</h3><p>Goats are versatile livestock, raised for meat (e.g., Boer, Galla, Small East African Goat) and milk (e.g., Saanen, Toggenburg). They are adaptable to various climates, including semi-arid areas. Require pasture, fodder crops (like Calliandra, Leucaena), and mineral supplements. Housing should be raised, well-ventilated, and dry to prevent respiratory and hoof problems. Goats mature faster and reproduce more quickly than cattle, making them suitable for small-scale farmers.</p><p><strong>Common Goat Diseases:</strong> Peste des Petits Ruminants (PPR), Contagious Caprine Pleuropneumonia (CCPP), Foot and Mouth Disease (FMD), Caseous Lymphadenitis (CL), Helminthiasis (internal worms), external parasites (ticks, lice, mites), and pneumonia. Regular deworming (with rotation of dewormers), vaccination, and external parasite control are essential. Proper waste management helps reduce parasite load.</p><p><strong>Additional Goat Farming Data:</strong> High demand for goat meat, especially for cultural events. Goat milk is gaining popularity for its nutritional benefits and digestibility, particularly for those with lactose intolerance. Cross-breeding can enhance productivity. Record-keeping for kidding rates, growth rates, and milk yield is important for farm profitability. Goats are efficient browsers, making them useful for bush control.</p>` },
            'sheep': { id: 'sheep', name: 'Sheep Farming', guide: `<h3>Sheep Farming Guide</h3><p>Sheep are raised for meat (e.g., Dorper, Red Maasai), wool (e.g., Merino), and sometimes milk. They are adaptable to various environments across Kenya. Requires good pasture and supplementary feeds, especially during dry seasons. Shelter should protect from extreme weather and predators. Breeding management is crucial for lambing success.</p><p><strong>Common Sheep Diseases:</strong> Peste des Petits Ruminants (PPR), Nairobi Sheep Disease (NSD), Foot and Mouth Disease (FMD), Contagious Ecthyma (Orf/Mouth Sores), internal parasites (e.g., Haemonchus contortus - barber pole worm), external parasites (ticks, sheep keds), and bacterial pneumonia. Implement a regular deworming schedule, vaccination program, and effective tick control. Rotational grazing helps reduce parasite burden in pastures.</p><p><strong>Additional Sheep Farming Data:</strong> Dorper sheep are highly favored for their rapid growth and meat quality, especially in drier regions. Wool production is concentrated in cooler, high-altitude areas. Lamb survival rates are critical for profitability. Sheep provide income, meat, wool, and manure. Challenges include predation and effective parasite control. They are good grazers and can be part of diversified farming systems.</p>` },
            'camels': { id: 'camels', name: 'Camel Farming', guide: `<h3>Camel Farming Guide</h3><p>Primarily practiced in arid and semi-arid lands (ASALs) for milk, meat, and transport. Dromedary camels are highly adapted to harsh, dry conditions, requiring less water and thriving on sparse vegetation. They are a crucial livelihood source for pastoralist communities. Management involves extensive grazing, supplementary feeding during extreme droughts, and access to water points.</p><p><strong>Common Camel Diseases:</strong> Trypanosomiasis (Surra), Camel Pox, Mange (Sarcoptic Scabies), Anthrax, Internal and External Parasites, Contagious Camel Pleuropneumonia (CCPP), and Salmonellosis. Regular veterinary check-ups, targeted vaccinations, and parasite control (e.g., spraying for mange) are vital. Biosecurity measures are important for preventing disease spread in herds.</p><p><strong>Additional Camel Farming Data:</strong> Camel milk is highly nutritious and has a longer shelf life compared to cow milk, making it a crucial food source during droughts. There is a growing commercial market for camel milk due to its health benefits. Challenges include limited infrastructure for milk collection and processing, and traditional farming practices. Camels contribute significantly to the resilience of pastoral livelihoods in dryland environments.</p>` }
        },
        faq: {
            "what are the best indigenous vegetables to grow in [county]": "To provide specific recommendations, please tell me the county you are interested in. For example, 'What are the best indigenous vegetables to grow in Machakos?'",
            "how to grow kales": "Kales (Sukuma Wiki) are common vegetables. They prefer fertile, well-drained soils and consistent moisture. Plant seeds in a nursery and transplant when seedlings are about 10-15cm tall. Space them about 45cm apart. Water regularly. Watch out for aphids and diamondback moth. Harvest continuously by plucking outer leaves.",
            "how to grow managu": "Managu (African Nightshade) grows well in well-drained loamy soils with a pH of 5.5-6.8. It thrives in temperatures between 18°C–30°C and requires 800–1500mm rainfall annually, with supplementary irrigation during dry spells. You can establish it from seeds in a nursery and transplant when ready. Harvest the leaves selectively when mature, which encourages regrowth.",
            "how to grow terere": "Terere (Amaranth) is a highly nutritious, drought-tolerant leafy green. It adapts to various soil types but prefers fertile, well-drained soils. Plant seeds directly or raise in a nursery. It grows fast and can be harvested repeatedly by plucking leaves. Watch for leaf miners and aphids. It's a good source of iron and vitamins.",
            "how to control ticks in cattle": "Tick control in cattle is crucial for preventing diseases like East Coast Fever. Methods include regular dipping or spraying with acaricides, rotational grazing to break tick life cycles, and using tick-resistant breeds. Always follow veterinary advice on appropriate acaricides and their application.",
            "what is the price of milk in [county]": "I do not have real-time market price data as prices fluctuate. However, for general trends, you can check with local dairy cooperatives, milk processors, or agricultural market information services in your area. Prices often vary by season and quality.",
            "where can I buy fertilizers": "You can purchase fertilizers from licensed agro-dealers, agricultural cooperatives, and farm supply stores across Kenya. Ensure you buy from reputable sources to get genuine products and always check for KEBS (Kenya Bureau of Standards) certification.",
            "how to get a farm loan": "To get a farm loan in Kenya, you can approach commercial banks (e.g., KCB, Equity Bank, NCBA), agricultural finance institutions (e.g., Agricultural Finance Corporation - AFC), and SACCOs (Savings and Credit Co-operative Societies) that offer agricultural credit. You'll typically need a business plan, collateral, and a good credit history. Some government programs also offer subsidized loans to farmers.",
            "what are common pests in maize": "Common pests in maize include Fall Armyworm, Maize Stem Borer, and African Bollworm. Integrated Pest Management (IPM) strategies, including resistant varieties, biological control, and targeted use of pesticides, are recommended.",
            "what are common diseases in maize": "Common diseases in maize include Maize Lethal Necrosis Disease (MLND), Grey Leaf Spot, and Rust. Using resistant varieties, practicing crop rotation, and proper sanitation are key control measures.",
            "how to make silage": "Silage is fermented fodder used to preserve animal feed, especially during dry seasons. Common crops for silage in Kenya include maize and Napier grass. The process involves wilting the crop, chopping it, packing it tightly into a silo (pit, trench, or bag) to remove air, and then sealing it to allow anaerobic fermentation. This preserves nutrients and palatability.",
            "what is soil testing": "Soil testing is the process of analyzing a soil sample to determine its nutrient content, pH level, and other characteristics. This information helps farmers understand soil deficiencies and apply the correct type and amount of fertilizers, leading to healthier crops and more efficient use of resources. You can get soil testing services from KALRO (Kenya Agricultural and Livestock Research Organization) or private agricultural laboratories.",
            "what is agricultural extension services": "Agricultural extension services provide farmers with advice, training, and information on best farming practices, new technologies, pest and disease control, and market access. In Kenya, these services are offered by government agencies (e.g., county agricultural departments), NGOs, and private companies. They are crucial for improving productivity and livelihoods.",
        },
        marketTrends: [
            { month: 'Jan', price: 3200, crop: 'maize', unit: '90kg bag' }, { month: 'Feb', price: 3500, crop: 'maize', unit: '90kg bag' }, { month: 'Mar', price: 3400, crop: 'maize', unit: '90kg bag' },
            { month: 'Apr', price: 3800, crop: 'maize', unit: '90kg bag' }, { month: 'May', price: 4200, crop: 'maize', unit: '90kg bag' }, { month: 'Jun', price: 4000, crop: 'maize', unit: '90kg bag' },
            { month: 'Jul', price: 3900, crop: 'maize', unit: '90kg bag' }, { month: 'Aug', price: 3750, crop: 'maize', unit: '90kg bag' }, { month: 'Sep', price: 3600, crop: 'maize', unit: '90kg bag' },
            { month: 'Oct', price: 3850, crop: 'maize', unit: '90kg bag' }, { month: 'Nov', price: 4100, crop: 'maize', unit: '90kg bag' }, { month: 'Dec', price: 4300, crop: 'maize', unit: '90kg bag' },
            { month: 'Jan', price: 70, crop: 'tea', unit: 'kg (processed)' }, { month: 'Feb', price: 72, crop: 'tea', unit: 'kg (processed)' }, { month: 'Mar', price: 71, crop: 'tea', unit: 'kg (processed)' },
            { month: 'Apr', price: 75, crop: 'tea', unit: 'kg (processed)' }, { month: 'May', price: 78, crop: 'tea', unit: 'kg (processed)' }, { month: 'Jun', price: 76, crop: 'tea', unit: 'kg (processed)' },
            { month: 'Jul', price: 74, crop: 'tea', unit: 'kg (processed)' }, { month: 'Aug', price: 73, crop: 'tea', unit: 'kg (processed)' }, { month: 'Sep', price: 70, crop: 'tea', unit: 'kg (processed)' },
            { month: 'Oct', price: 68, crop: 'tea', unit: 'kg (processed)' }, { month: 'Nov', price: 69, crop: 'tea', unit: 'kg (processed)' }, { month: 'Dec', price: 70, crop: 'tea', unit: 'kg (processed)' },
            { month: 'Jan', price: 80, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Feb', price: 85, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Mar', price: 82, crop: 'coffee', unit: 'kg (cherry)' },
            { month: 'Apr', price: 90, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'May', price: 95, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Jun', price: 93, crop: 'coffee', unit: 'kg (cherry)' },
            { month: 'Jul', price: 91, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Aug', price: 88, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Sep', price: 87, crop: 'coffee', unit: 'kg (cherry)' },
            { month: 'Oct', price: 89, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Nov', price: 92, crop: 'coffee', unit: 'kg (cherry)' }, { month: 'Dec', price: 96, crop: 'coffee', unit: 'kg (cherry)' },
            { month: 'Jan', price: 6500, crop: 'beans', unit: '90kg bag' }, { month: 'Feb', price: 6800, crop: 'beans', unit: '90kg bag' }, { month: 'Mar', price: 6700, crop: 'beans', unit: '90kg bag' },
            { month: 'Apr', price: 7000, crop: 'beans', unit: '90kg bag' }, { month: 'May', price: 7300, crop: 'beans', unit: '90kg bag' }, { month: 'Jun', price: 7100, crop: 'beans', unit: '90kg bag' },
            { month: 'Jul', price: 6900, crop: 'beans', unit: '90kg bag' }, { month: 'Aug', price: 6600, crop: 'beans', unit: '90kg bag' }, { month: 'Sep', price: 6400, crop: 'beans', unit: '90kg bag' },
            { month: 'Oct', price: 6600, crop: 'beans', unit: '90kg bag' }, { month: 'Nov', price: 6900, crop: 'beans', unit: '90kg bag' }, { month: 'Dec', price: 7200, crop: 'beans', unit: '90kg bag' },
            { month: 'Jan', price: 4500, crop: 'potatoes', unit: '50kg bag' }, { month: 'Feb', price: 4200, crop: 'potatoes', unit: '50kg bag' }, { month: 'Mar', price: 4000, crop: 'potatoes', unit: '50kg bag' },
            { month: 'Apr', price: 3800, crop: 'potatoes', unit: '50kg bag' }, { month: 'May', price: 3600, crop: 'potatoes', unit: '50kg bag' }, { month: 'Jun', price: 3900, crop: 'potatoes', unit: '50kg bag' },
            { month: 'Jul', price: 4100, crop: 'potatoes', unit: '50kg bag' }, { month: 'Aug', price: 4300, crop: 'potatoes', unit: '50kg bag' }, { month: 'Sep', price: 4600, crop: 'potatoes', unit: '50kg bag' },
            { month: 'Oct', price: 4800, crop: 'potatoes', unit: '50kg bag' }, { month: 'Nov', price: 4700, crop: 'potatoes', unit: '50kg bag' }, { month: 'Dec', price: 4600, crop: 'potatoes', unit: '50kg bag' },
            { month: 'Jan', price: 120, crop: 'avocado', unit: 'per fruit' }, { month: 'Feb', price: 130, crop: 'avocado', unit: 'per fruit' }, { month: 'Mar', price: 150, crop: 'avocado', unit: 'per fruit' },
            { month: 'Apr', price: 180, crop: 'avocado', unit: 'per fruit' }, { month: 'May', price: 200, crop: 'avocado', unit: 'per fruit' }, { month: 'Jun', price: 190, crop: 'avocado', unit: 'per fruit' },
            { month: 'Jul', price: 170, crop: 'avocado', unit: 'per fruit' }, { month: 'Aug', price: 150, crop: 'avocado', unit: 'per fruit' }, { month: 'Sep', price: 140, crop: 'avocado', unit: 'per fruit' },
            { month: 'Oct', price: 130, crop: 'avocado', unit: 'per fruit' }, { month: 'Nov', price: 125, crop: 'avocado', unit: 'per fruit' }, { month: 'Dec', price: 120, crop: 'avocado', unit: 'per fruit' },
            { month: 'Jan', price: 2500, crop: 'rice', unit: 'kg' }, { month: 'Feb', price: 2600, crop: 'rice', unit: 'kg' }, { month: 'Mar', price: 2550, crop: 'rice', unit: 'kg' },
            { month: 'Apr', price: 2700, crop: 'rice', unit: 'kg' }, { month: 'May', price: 2800, crop: 'rice', unit: 'kg' }, { month: 'Jun', price: 2750, crop: 'rice', unit: 'kg' },
            { month: 'Jul', price: 2700, crop: 'rice', unit: 'kg' }, { month: 'Aug', price: 2650, crop: 'rice', unit: 'kg' }, { month: 'Sep', price: 2600, crop: 'rice', unit: 'kg' },
            { month: 'Oct', price: 2700, crop: 'rice', unit: 'kg' }, { month: 'Nov', price: 2850, crop: 'rice', unit: 'kg' }, { month: 'Dec', price: 2900, crop: 'rice', unit: 'kg' },
            { month: 'Jan', price: 30, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Feb', price: 32, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Mar', price: 31, crop: 'milk', unit: 'liter (farmgate)' },
            { month: 'Apr', price: 33, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'May', price: 35, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Jun', price: 34, crop: 'milk', unit: 'liter (farmgate)' },
            { month: 'Jul', price: 32, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Aug', price: 30, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Sep', price: 28, crop: 'milk', unit: 'liter (farmgate)' },
            { month: 'Oct', price: 30, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Nov', price: 32, crop: 'milk', unit: 'liter (farmgate)' }, { month: 'Dec', price: 33, crop: 'milk', unit: 'liter (farmgate)' },
            { month: 'Jan', price: 2000, crop: 'green grams', unit: 'kg' }, { month: 'Feb', price: 2100, crop: 'green grams', unit: 'kg' }, { month: 'Mar', price: 2050, crop: 'green grams', unit: 'kg' },
            { month: 'Apr', price: 2200, crop: 'green grams', unit: 'kg' }, { month: 'May', price: 2300, crop: 'green grams', unit: 'kg' }, { month: 'Jun', price: 2250, crop: 'green grams', unit: 'kg' },
            { month: 'Jul', price: 2200, crop: 'green grams', unit: 'kg' }, { month: 'Aug', price: 2150, crop: 'green grams', unit: 'kg' }, { month: 'Sep', price: 2100, crop: 'green grams', unit: 'kg' },
            { month: 'Oct', price: 2200, crop: 'green grams', unit: 'kg' }, { month: 'Nov', price: 2350, crop: 'green grams', unit: 'kg' }, { month: 'Dec', price: 2400, crop: 'green grams', unit: 'kg' },
            { month: 'Jan', price: 80, crop: 'mangoes', unit: 'per fruit' }, { month: 'Feb', price: 75, crop: 'mangoes', unit: 'per fruit' }, { month: 'Mar', price: 70, crop: 'mangoes', unit: 'per fruit' },
            { month: 'Apr', price: 65, crop: 'mangoes', unit: 'per fruit' }, { month: 'May', price: 60, crop: 'mangoes', unit: 'per fruit' }, { month: 'Jun', price: 55, crop: 'mangoes', unit: 'per fruit' },
            { month: 'Jul', price: 50, crop: 'mangoes', unit: 'per fruit' }, { month: 'Aug', price: 45, crop: 'mangoes', unit: 'per fruit' }, { month: 'Sep', price: 40, crop: 'mangoes', unit: 'per fruit' },
            { month: 'Oct', price: 35, crop: 'mangoes', unit: 'per fruit' }, { month: 'Nov', price: 40, crop: 'mangoes', unit: 'per fruit' }, { month: 'Dec', price: 50, crop: 'mangoes', unit: 'per fruit' },
            { month: 'Jan', price: 15, crop: 'cabbages', unit: 'per head' }, { month: 'Feb', price: 18, crop: 'cabbages', unit: 'per head' }, { month: 'Mar', price: 20, crop: 'cabbages', unit: 'per head' },
            { month: 'Apr', price: 22, crop: 'cabbages', unit: 'per head' }, { month: 'May', price: 25, crop: 'cabbages', unit: 'per head' }, { month: 'Jun', price: 23, crop: 'cabbages', unit: 'per head' },
            { month: 'Jul', price: 20, crop: 'cabbages', unit: 'per head' }, { month: 'Aug', price: 18, crop: 'cabbages', unit: 'per head' }, { month: 'Sep', price: 16, crop: 'cabbages', unit: 'per head' },
            { month: 'Oct', price: 14, crop: 'cabbages', unit: 'per head' }, { month: 'Nov', price: 15, crop: 'cabbages', unit: 'per head' }, { month: 'Dec', price: 16, crop: 'cabbages', unit: 'per head' },
            { month: 'Jan', price: 25, crop: 'onions', unit: 'per kg' }, { month: 'Feb', price: 28, crop: 'onions', unit: 'per kg' }, { month: 'Mar', price: 30, crop: 'onions', unit: 'per kg' },
            { month: 'Apr', price: 32, crop: 'onions', unit: 'per kg' }, { month: 'May', price: 35, crop: 'onions', unit: 'per kg' }, { month: 'Jun', price: 33, crop: 'onions', unit: 'per kg' },
            { month: 'Jul', price: 30, crop: 'onions', unit: 'per kg' }, { month: 'Aug', price: 28, crop: 'onions', unit: 'per kg' }, { month: 'Sep', price: 26, crop: 'onions', unit: 'per kg' },
            { month: 'Oct', price: 24, crop: 'onions', unit: 'per kg' }, { month: 'Nov', price: 25, crop: 'onions', unit: 'per kg' }, { month: 'Dec', price: 26, crop: 'onions', unit: 'per kg' },
            { month: 'Jan', price: 150, crop: 'strawberries', unit: 'per punnet' }, { month: 'Feb', price: 160, crop: 'strawberries', unit: 'per punnet' }, { month: 'Mar', price: 170, crop: 'strawberries', unit: 'per punnet' },
            { month: 'Apr', price: 180, crop: 'strawberries', unit: 'per punnet' }, { month: 'May', price: 200, crop: 'strawberries', unit: 'per punnet' }, { month: 'Jun', price: 190, crop: 'strawberries', unit: 'per punnet' },
            { month: 'Jul', price: 170, crop: 'strawberries', unit: 'per punnet' }, { month: 'Aug', price: 150, crop: 'strawberries', unit: 'per punnet' }, { month: 'Sep', price: 140, crop: 'strawberries', unit: 'per punnet' },
            { month: 'Oct', price: 130, crop: 'strawberries', unit: 'per punnet' }, { month: 'Nov', price: 140, crop: 'strawberries', unit: 'per punnet' }, { month: 'Dec', price: 150, crop: 'strawberries', unit: 'per punnet' }
        ],
        pestDiagnoses: {
            "yellow spots": "This could be a sign of a fungal infection like **Rust** (check for orange-brown pustules on underside of leaves) or a **nutrient deficiency** (Nitrogen or Magnesium). Consider a soil test. Rust management includes resistant varieties, proper spacing, and fungicides (e.g., Mancozeb). It could also be a symptom of a viral disease if accompanied by stunting or distortion.",
            "holes in leaves": "Holes are often caused by chewing pests like the **Fall Armyworm** (in maize), **Cabbage Worms**, **African Bollworm**, **cutworms**, or **slugs**. Look for caterpillars, their droppings, or slimy trails, especially on new leaves. Consider biological controls (e.g., Bt), hand-picking, or appropriate insecticides. Physical barriers like netting can also prevent damage.",
            "wilting": "Wilting can be caused by lack of water, **root diseases** like Bacterial Wilt or Fusarium Wilt, or **pests attacking the roots** (e.g., nematodes, cutworms, grubs). Check the soil moisture first. If soil is moist, inspect roots for damage or signs of rot. Bacterial wilt is soil-borne and managed through crop rotation and resistant varieties. Excessive heat or wind can also cause temporary wilting.",
            "white flies": "Whiteflies are tiny, white, sap-sucking insects that cluster on the underside of leaves and fly up when disturbed. They weaken the plant and transmit diseases like **Tomato Yellow Leaf Curl Virus** or **Cassava Mosaic Disease**. Consider using yellow sticky traps, insecticidal soaps, neem oil, or introducing natural predators like ladybugs. Good greenhouse ventilation can help prevent infestations.",
            "aphids": "Aphids are small, soft-bodied insects that cluster on new growth and the underside of leaves, sucking plant sap. This causes stunted growth, curled leaves, and honeydew (sticky residue) which can lead to sooty mold. They can also transmit viruses. Use insecticidal soap, neem oil, or encourage beneficial insects like ladybirds and hoverflies. Strong water sprays can dislodge them.",
            "powdery mildew": "This is a common fungal disease appearing as white, powdery spots on leaves, stems, and sometimes fruits. It thrives in humid conditions with poor air circulation. Common on cucurbits, peas, and tomatoes. Ensure good air circulation, prune affected parts, and consider fungicides (e.g., sulfur-based) if severe. Resistant varieties are also available. Avoid overhead watering.",
            "stunted growth": "Stunted growth can be due to severe **nutrient deficiency** (e.g., lack of N, P, K), **poor soil drainage**, **soil compaction**, **pest infestation** (e.g., nematodes, root-feeding insects), **root damage**, **water stress** (too much or too little), or **viral diseases** (e.g., maize lethal necrosis disease). A soil test and inspecting roots for abnormalities would be good next steps. Ensure proper fertilization and irrigation.",
            "leaf curling": "Leaf curling can indicate **viral infections** (like Mosaic Virus), **sap-sucking pests** (aphids, whiteflies, thrips, mites), **herbicide damage**, or **environmental stress** (e.g., heat, cold, drought). Check for pest presence on the underside of leaves and use disease-free planting material. Remove severely infected plants. Ensure plants are not exposed to herbicide drift.",
            "discoloration": "Leaf discoloration (other than yellow spots) can be a sign of various **nutrient deficiencies** (e.g., purpling for phosphorus, general paling for nitrogen, yellowing between veins for magnesium, pale green for sulfur) or certain **fungal diseases** (e.g., early blight, downy mildew). A soil test is highly recommended to pinpoint deficiencies. For fungal issues, ensure good air circulation and consider fungicides. It could also be due to water stress or extreme temperatures.",
            "fruit rot": "Fruit rot is often caused by **fungal or bacterial infections**, especially in humid conditions or due to fruit fly damage. Ensure good air circulation, proper pruning, and remove infected fruits immediately. Some types like **Anthracnose** cause sunken spots. **Blight** can also cause fruit rot. Preventing fruit damage and keeping fruits off the ground reduces incidence.",
            "borers": "Borers, like **stem borers** (in maize, sugarcane, sorghum), **fruit borers** (in tomatoes, cotton), or **pod borers** (in legumes), tunnel into stems, fruits, or pods, causing wilting, stunted growth, or direct damage to the produce. Look for entry holes and frass (sawdust-like excrement). Management often involves resistant varieties, proper residue management, or targeted insecticides. Pheromone traps can monitor populations.",
            "weevils": "Weevils are common pests of stored grains (e.g., **maize weevils**, **bean weevils**, **rice weevils**) and root crops (e.g., **sweet potato weevils**). They cause significant post-harvest losses. For grains, proper drying and airtight storage (e.g., hermetic bags) are crucial; for sweet potatoes, early harvest and resistant varieties help. Field weevils can also cause leaf damage. Good storage hygiene is essential.",
            "spider mites": "Tiny arachnid pests that suck sap, causing yellowing, stippling (tiny dots), and fine webbing on the underside of leaves. They thrive in hot, dry conditions. Use horticultural oils, insecticidal soaps, or miticides. Good hydration of plants can also deter them. Introduce predatory mites as biological control.",
            "blight": "Common fungal diseases (**Early Blight**, **Late Blight**) affecting potatoes and tomatoes, causing dark spots with concentric rings (early blight) or water-soaked lesions that rapidly blacken foliage (late blight). Late blight is highly destructive in cool, wet weather. Manage with resistant varieties, crop rotation, and timely fungicide application (e.g., Ridomil, Dithane M45). Good sanitation reduces inoculum.",
            "downy mildew": "A fungal disease causing yellow spots on the upper leaf surface and fuzzy grey or purplish growth on the underside. Thrives in cool, wet conditions, often confused with powdery mildew. Affects cucurbits, onions, and maize. Ensure good air circulation and apply appropriate fungicides. Avoid overhead watering, especially in the evening.",
            "leaf miner": "Pests that tunnel within leaf tissues, creating winding trails or blotches. They reduce photosynthetic capacity and can affect aesthetic value of leafy greens. Common on leafy greens, tomatoes, and citrus. Remove affected leaves, use yellow sticky traps, or consider systemic insecticides for severe infestations. Natural enemies often provide good control.",
            "cutworms": "Larvae that cut young seedlings at the soil line, often at night. They hide in the soil during the day. Protect young plants with collars (e.g., from plastic bottles) or use bait formulations. Cultivating the soil before planting can expose and kill larvae. Good field hygiene helps.",
            "termites": "Social insects that can damage roots and stems of various crops, especially in dry areas. They can also infest wooden structures. Management includes proper land preparation, removing crop residues, bait stations, and barrier treatments. Soil drenching with insecticides may be necessary for severe cases.",
            "nematodes": "Microscopic roundworms that live in the soil and attack plant roots, causing swellings (galls), stunted growth, and wilting. They can reduce nutrient uptake. Manage through crop rotation (using non-host crops), soil solarization, resistant varieties, and adding organic matter to improve soil health. Chemical nematicides are also available but should be used cautiously.",
            "gummosis": "A plant disease characterized by the oozing of gummy exudates from bark, often associated with cankers or wounds. Common in citrus and stone fruit trees. Can be caused by fungal infections (e.g., Phytophthora) or environmental stress. Management involves proper sanitation, avoiding bark injuries, and fungicidal applications.",
            "sooty mold": "A black, velvety fungal growth that covers plant surfaces. It grows on honeydew excreted by sap-sucking insects like aphids, whiteflies, and mealybugs. While not directly damaging to the plant tissue, it blocks sunlight, reducing photosynthesis. Control the underlying insect pest to eliminate the honeydew.",
            "damping off": "A fungal disease affecting seedlings, causing them to rot at the soil line and fall over. Often due to overly wet conditions, poor air circulation, and unsterilized soil. Use sterile potting mix and ensure good drainage. Fungicides can be used as seed treatments. Avoid overcrowding seedlings."
        },
        diseaseInformation: {
            "rust": "Rust is a fungal disease appearing as reddish-brown spots or pustules on leaves and stems. It thrives in humid conditions and can significantly reduce photosynthesis and yield. Affects maize, beans, wheat, coffee, and sunflowers. Management includes resistant varieties, proper spacing for air circulation, and timely application of fungicides (e.g., Mancozeb, Azoxystrobin).",
            "bacterial wilt": "Bacterial wilt causes sudden wilting and yellowing of plants, often without yellowing of lower leaves. It's soil-borne and can affect potatoes, tomatoes, bananas, and other solanaceous crops. Managed through crop rotation with non-host crops, resistant varieties, proper sanitation (cleaning tools, destroying infected plants), and avoiding movement of contaminated soil. No chemical cure, so prevention and removal of infected plants are key.",
            "mosaic virus": "Mosaic viruses cause mottled or distorted leaves, stunted growth, and reduced yields. They are often spread by insects like aphids, whiteflies, or thrips, and also by contaminated tools or seeds. Affects cassava, beans, maize, tomatoes, and sweet potatoes. Control insect vectors, use disease-free planting material, and remove severely infected plants to prevent spread.",
            "early blight": "Early blight is a fungal disease common in tomatoes and potatoes, characterized by dark, concentric spots (target spots) on older leaves. It can also affect stems and fruits. Crop rotation, resistant varieties, good field sanitation (removing crop debris), and fungicides help manage it. Adequate nutrition and water reduce plant stress.",
            "late blight": "Late blight is a highly destructive fungal disease, especially for potatoes and tomatoes, causing rapid wilting and blackening of foliage and tubers. It spreads quickly in cool, wet weather, leading to significant yield losses. Requires aggressive fungicide application, resistant varieties, and good sanitation. Historically responsible for the Irish potato famine.",
            "anthracnose": "A fungal disease causing sunken, dark lesions on fruits, leaves, and stems, particularly in humid conditions. Common on mangoes, beans, and cucurbits. Improve air circulation, prune infected parts, and use fungicides. Can cause significant post-harvest losses, so proper handling is crucial. Overhead irrigation can worsen it.",
            "damping-off": "A fungal disease affecting seedlings, causing them to rot at the soil line and fall over, often appearing as if they've been 'nipped off'. Often due to overly wet conditions, poor air circulation, and unsterilized soil. Use sterile potting mix, ensure good drainage, and avoid overwatering. Fungicides can be used as seed treatments, and ensuring proper seed spacing helps air circulation.",
            "fusarium wilt": "A soil-borne fungal disease that causes wilting and yellowing of leaves, often starting on one side of the plant. It can block water uptake in the plant's vascular system. Affects tomatoes, bananas, legumes, and cucurbits. Managed through resistant varieties, crop rotation with non-host crops, and good soil drainage. Fumigation can be an option in severe cases for high-value crops.",
            "black rot": "A bacterial disease affecting cruciferous crops (cabbages, kales, broccoli) causing V-shaped yellow lesions on leaves and blackening of veins. Spread by rain splash, contaminated seeds, and infected crop debris. Use disease-free seeds and practice good sanitation. Avoid overhead irrigation and rotate crops away from crucifers.",
            "maize lethal necrosis disease (MLND)": "A devastating viral disease of maize caused by co-infection of two viruses. Leads to severe stunting, leaf yellowing, drying (necrosis), and eventual plant death. No chemical cure. Control insect vectors (thrips, aphids), practice crop rotation, and use resistant maize varieties. Early removal of infected plants is vital to prevent spread.",
            "banana bacterial wilt (BBW)": "A highly destructive bacterial disease of bananas, causing sudden wilting, yellowing, and rotting of the plant, eventually leading to death of the entire mat. Spread by insects, contaminated farm tools, and infected suckers. Infected plants must be destroyed immediately (uprooting, burying, or burning) to prevent further spread. Use disease-free planting material.",
            "coffee berry disease (CBD)": "A major fungal disease affecting coffee berries, causing black, sunken lesions and premature berry drop, leading to significant yield losses. Thrives in cool, wet conditions, especially during the flowering and fruiting stages. Managed through resistant varieties, proper pruning for air circulation, and timely fungicide sprays. Good nutrition helps trees resist the disease.",
            "potato virus y (PVY)": "A common viral disease in potatoes causing mosaic patterns, leaf distortion, necrosis (tissue death), and reduced yields. Spread primarily by aphids and also mechanically through tools. Use certified seed potatoes that are virus-free, and control aphid populations. Remove infected plants promptly.",
            "sweet potato virus disease (SPVD)": "A complex of viral diseases causing stunted growth, leaf deformation, chlorosis (yellowing), and reduced root size in sweet potatoes. Transmitted by whiteflies and infected planting material. Use certified virus-free cuttings and control whiteflies. Resistant varieties are also available and recommended.",
            "bacterial blight (cotton)": "A bacterial disease of cotton that causes angular leaf spots, boll rot, and stem cankers. Favored by warm, humid conditions. Management involves using resistant varieties, acid delinting of seeds, and crop rotation. Good field hygiene helps reduce inoculum.",
            "anthracnose (mango)": "A widespread fungal disease on mangoes causing dark, sunken spots on leaves, flowers, and fruits, leading to flower blight and fruit rot. Worse in humid conditions. Managed by regular fungicide sprays, proper pruning for air circulation, and good sanitation (removing infected plant parts). Post-harvest dips can reduce fruit spoilage.",
            "citrus greening disease (HLB)": "A devastating bacterial disease of citrus, spread by the citrus psyllid. Causes yellow shoots, blotchy mottled leaves, stunted growth, and small, misshapen, bitter fruit. No cure once infected. Management focuses on controlling the psyllid vector, removing infected trees, and using certified disease-free nursery stock. A major threat to citrus production globally."
        },
        farmingPractices: {
            "conservation agriculture": "Conservation agriculture (CA) minimizes soil disturbance (no-tillage), maintains soil cover (mulching with crop residues), and promotes crop rotations. It significantly improves soil health, conserves moisture, reduces erosion, enhances biodiversity, and reduces labor and fuel costs. Highly recommended for sustainable farming in Kenya, especially in rain-fed areas.",
            "crop rotation": "Crop rotation involves alternating different types of crops in the same area across seasons. This helps manage pests and diseases by breaking their life cycles, improves soil fertility by balancing nutrient uptake, and reduces the need for synthetic fertilizers. For example, rotate maize with beans or sweet potatoes. It also improves soil structure and reduces weed pressure.",
            "intercropping": "Growing two or more crops simultaneously on the same piece of land. It can enhance land utilization, suppress weeds, reduce pest incidence (e.g., by attracting beneficial insects or providing a trap crop), improve overall yield, and diversify income. Common Kenyan examples include maize with beans or pigeon peas. Offers risk diversification against crop failure.",
            "organic farming": "A system that avoids synthetic fertilizers, pesticides, GMOs, and growth regulators. Relies on natural processes like composting, green manures, crop rotation, biological pest control, and companion planting to maintain soil fertility and plant health. Promotes environmental sustainability and produces healthy food. Requires strong understanding of ecological principles and can be labor-intensive but offers premium market access.",
            "agroforestry": "Integrating trees and shrubs into agricultural landscapes. Provides multiple benefits like soil conservation, improved biodiversity, shade for crops and livestock, and additional income from tree products (fruits, timber, fodder, fuelwood, medicinal plants). Examples: Grevillea robusta in maize fields, fruit trees on farm boundaries. Enhances ecosystem services and farm resilience.",
            "precision agriculture": "Uses data-driven techniques and technology (GPS, sensors, drones, satellite imagery, variable rate technology) to optimize crop health, soil conditions, and water use. Allows for precise application of inputs (fertilizers, water, pesticides) exactly where and when needed, leading to increased productivity, reduced waste, and resource efficiency. Requires initial investment but offers long-term benefits in terms of cost savings and environmental impact.",
            "drip irrigation": "An efficient irrigation method that delivers water directly to the plant roots in small, controlled amounts, minimizing water wastage and maximizing water use efficiency. Ideal for areas with water scarcity and high-value crops. Reduces weed growth and disease spread compared to overhead irrigation, and conserves nutrients. Can be installed as a simple system for small plots or as complex automated systems.",
            "rainwater harvesting": "Collecting and storing rainwater from rooftops, roads, or land surfaces for later use in agriculture. Essential for supplementing water supply, especially during dry spells and in ASALs. Techniques include farm ponds, tanks, contour trenches, and terracing. Improves water availability and reduces reliance on external water sources.",
            "soil testing": "Analyzing soil samples to determine nutrient levels (N, P, K, micronutrients), pH, organic matter content, soil texture, and salinity. Crucial for understanding soil health and making informed decisions about fertilizer application, lime requirements, and crop suitability. Regular testing (every 2-3 years) is recommended to track changes and optimize inputs.",
            "mulching": "Applying a layer of organic material (e.g., crop residues, straw, dried grass, wood chips, shredded leaves) or inorganic material (e.g., plastic sheeting) on the soil surface. Helps retain soil moisture, suppress weeds, regulate soil temperature, reduce erosion, and improve soil health (organic mulches contribute organic matter). Reduces evaporation and conserves water.",
            "composting": "Process of decomposing organic matter (plant residues, kitchen waste, animal manure, yard trimmings) into nutrient-rich compost under controlled conditions. Improves soil structure, fertility, water retention capacity, and provides beneficial microorganisms. An essential part of organic farming and waste management. Reduces the need for synthetic fertilizers.",
            "integrated pest management (IPM)": "A holistic approach to pest control that combines various strategies, including cultural (crop rotation, resistant varieties, sanitation), biological (natural enemies, beneficial insects), physical (traps, hand-picking, barriers), and judicious chemical methods (pesticides as a last resort, targeted and selective), to manage pests in an environmentally sound and economically viable way. Minimizes pesticide use and builds ecological resilience. Focuses on prevention and monitoring.",
            "value addition": "Processing raw agricultural produce into higher-value products (e.g., milling maize into flour, making juice from fruits, drying vegetables, packaging, branding). Increases shelf-life, market appeal, and farmer income. Requires investment in processing equipment, knowledge of food safety, and market linkages. Creates off-farm employment opportunities.",
            "seed selection": "Choosing the right seed variety is fundamental. Opt for certified seeds that are disease-free, high-yielding, and adapted to your local climate, soil conditions, and pest/disease pressures. Hybrid seeds often offer higher yields but require annual repurchase. Open-pollinated varieties can be saved for future planting. Consider drought-tolerant or early-maturing varieties in specific zones.",
            "farm record keeping": "Maintaining detailed records of all farm activities (planting dates, inputs used, costs, yields, sales, pest/disease outbreaks, weather data, labor costs). Essential for monitoring profitability, making informed decisions, identifying challenges and opportunities, and applying for loans or grants. Can be done using simple notebooks or digital apps/software.",
            "cover cropping": "Planting non-cash crops (e.g., legumes like desmodium or vetch, grasses like oats or rye) primarily to improve soil health, suppress weeds, control erosion, and enhance biodiversity. They are typically incorporated into the soil (green manure) or left as mulch. Benefits include increased organic matter, nitrogen fixation, reduced nutrient leaching, and improved soil structure.",
            "crop diversification": "Growing a variety of crops on the farm rather than a single crop (monoculture). Reduces risks associated with market fluctuations, pest/disease outbreaks affecting a single crop, and climate variability. Promotes biodiversity, improves soil health, and can create more stable and varied income streams throughout the year.",
            "no-till farming": "A conservation agriculture practice that involves growing crops without disturbing the soil through plowing or harrowing. Helps maintain soil structure, increases organic matter, conserves moisture, reduces erosion, and protects soil microorganisms. Requires specialized planting equipment and good residue and weed management strategies. Reduces fuel consumption.",
            "soil solarization": "A natural, non-chemical method for controlling soil-borne pests, diseases (fungi, bacteria, nematodes), and weeds by heating the soil. Involves covering moist soil with clear plastic sheeting for several weeks during hot weather. The sun's energy heats the soil to temperatures lethal to many pathogens and weed seeds. Environmentally friendly.",
            "raised beds": "Constructing elevated planting areas, often with borders. Improves soil drainage and aeration, warms the soil earlier in spring, and allows for more intensive planting in smaller spaces. Ideal for areas with poor soil, heavy clay, or drainage issues. Can be permanent or temporary structures, and are good for urban farming.",
            "contour farming": "Plowing and planting across a slope following its contours, rather than up and down. This practice helps to reduce water runoff, prevent soil erosion, and conserve moisture by creating small ridges that trap water. Highly effective on gently sloping lands.",
            "terracing": "Creating level steps or platforms on steep slopes for cultivation. This practice significantly reduces soil erosion and allows farming on otherwise unusable land. Common in high-rainfall, hilly areas for crops like rice, tea, and vegetables. Requires significant labor or machinery for construction.",
            "hydroponics": "A method of growing plants without soil, using mineral nutrient solutions dissolved in water. Plants are supported in an inert medium (like rockwool or coco coir) or directly in the nutrient solution. Offers benefits like faster growth, higher yields, and efficient water and nutrient use. Ideal for urban farming and areas with poor soil.",
            "aquaponics": "A sustainable food production system that combines aquaculture (raising aquatic animals like fish) with hydroponics (growing plants in water). The waste products from the fish provide nutrients for the plants, and the plants filter the water for the fish. Creates a symbiotic relationship, minimizing waste and maximizing resource use. Excellent for integrated food production."
        },
        commonQuestions: [
            "Who made you?",
            "How were you made?",
            "How did he develop you?",
            "What is Machine learning algorithms?",
            "How were you trained?",
            "Was is difficult to train you?",
            "Did he take a lot of time to develop you?",
            "Tell me about livestock production?",
            "Tell me more about keeping hens?",
            "Tell me more about dairy production?",
            "Tell me more about sheep production?",
            "Tell me more about pig production?",
            "Tell me more about layers?",
            "Tell me more about boilers?",
            "Tell me more about goats production?",
            "What's the weather like in Kiambu today?",
            "Which crops grow well in Machakos?",
            "Tell me about maize farming in Kenya.",
            "What are the current market prices for tea?",
            "My plants have yellow spots on their leaves, what could it be?",
            "How can I improve my soil health naturally?",
            "What is drip irrigation and how does it work?",
            "Who developed you?",
            "What are the common challenges for small-scale farmers in Kenya?",
            "What is a cash crop?",
            "Tell me about the main staple foods in Kenya.",
            "How do I manage pests without using chemicals?",
            "What is the best planting season for beans in Kenya?",
            "Tell me more about organic farming practices.",
            "Which areas are good for coffee farming in Kenya?",
            "What's the best way to store harvested maize to prevent losses?",
            "How does climate change affect farming in Kenya?",
            "What is the role of the Kenyan government in agriculture?",
            "Are there any agricultural grants or loans available for small-scale farmers?",
            "Explain precision agriculture.",
            "What is conservation agriculture?",
            "What are the benefits of intercropping?",
            "Tell me about growing avocados.",
            "What are the symptoms of Fall Armyworm in maize?",
            "How to identify potato late blight?",
            "Where can I sell my pyrethrum?",
            "What are some drought-resistant crops for Kitui?",
            "Tell me about milk production in dairy farming.",
            "What is the value of mangoes as an export crop?",
            "How can I get certified seeds?",
            "Tell me about the benefits of soil testing.",
            "What is agroforestry?",
            "How can I do urban farming in Nairobi?",
            "What is value addition in agriculture?",
            "What are the best practices for controlling fruit flies in mangoes?",
            "Describe Cassava Mosaic Disease.",
            "What is the optimal soil pH for tea?",
            "How can I manage aphids on my vegetables?",
            "What are the key steps in composting?",
            "Where can I find market prices for green grams?",
            "What is the importance of farm record keeping?",
            "Tell me about raising camels for milk.",
            "What is the recommended spacing for planting maize?",
            "What crops are good for dry areas?",
            "How to protect crops from birds?",
            "Explain the common pests for sugarcane.",
            "What are the benefits of growing soya beans?",
            "Where is the main rice growing area in Kenya?",
            "What is the future of agriculture in Kenya?",
            "What are some government initiatives for youth in agriculture?",
            "What is cover cropping?",
            "Tell me about crop diversification.",
            "What is no-till farming?",
            "How does soil solarization work?",
            "What are the advantages of raised beds in farming?",
            "Tell me about organic matter in soil.",
            "What is Phytophthora root rot?",
            "How to prevent aflatoxin contamination?",
            "What is crucial for water quality in fish farming?",
            "How can I control soil erosion?",
            "Explain farm mechanization.",
            "What is greenhouse farming?",
            "How do I manage pests organically?",
            "What is contour farming?",
            "Tell me about terracing.",
            "What is hydroponics?",
            "Explain aquaponics."
        ],
        farmingChallenges: [
            "Climate change and adverse weather conditions (prolonged droughts, unpredictable rainfall, floods, extreme temperatures) leading to crop failures and livestock losses. This includes increased frequency and intensity of extreme weather events.",
            "High cost and inconsistent availability of quality farm inputs (certified seeds, fertilizers, pesticides, animal feeds), making farming expensive and risky for smallholder farmers.",
            "Prevalence of devastating pest and disease outbreaks (e.g., Fall Armyworm, Maize Lethal Necrosis Disease, Coffee Berry Disease, Potato Blight, Fruit Flies), causing significant yield losses and increasing production costs.",
            "Poor infrastructure, including inadequate rural roads, limited cold storage facilities, lack of reliable energy, and insufficient processing units, leading to high post-harvest losses (up to 40% for some perishable crops) and increased transportation costs.",
            "Limited access to reliable and fair markets, exploitation by middlemen, lack of timely and accurate market information, and limited access to formal value chains, which significantly affects farmers' profitability and incentivizes them to grow less.",
            "Soil fertility degradation due to continuous cultivation, overgrazing, unsustainable farming practices, erosion, and insufficient use of organic matter and balanced fertilizers. This results in declining yields over time.",
            "Land fragmentation and subdivision into smaller, uneconomical portions, particularly in high-potential agricultural areas, reducing the scale of production and making mechanization difficult.",
            "Limited access to affordable credit and finance, particularly for smallholder farmers and youth, hindering investment in modern farming technologies, improved inputs, and value addition initiatives.",
            "Outdated farming technologies and low adoption of modern, sustainable agricultural practices due to lack of knowledge, access to technology, or financial constraints.",
            "Inadequate agricultural extension services and limited access to timely, relevant agricultural information and training. The ratio of extension officers to farmers is often too low.",
            "Water scarcity and inefficient water management practices in many regions, despite significant irrigation potential. Over-reliance on rain-fed agriculture makes farmers vulnerable to rainfall variability.",
            "Insecurity and conflict in some agricultural areas, particularly pastoralist regions, disrupting farming activities, leading to displacement, and loss of livestock and assets.",
            "Youth disinterest in agriculture due to perception of it as a low-return, laborious, and outdated activity, leading to an aging farming population and lack of succession planning.",
            "Policy inconsistencies and inadequate enforcement of agricultural policies, which can create uncertainty for farmers and investors.",
            "Limited capacity for value addition and agro-processing, which means a large portion of agricultural produce is sold raw, reducing potential income and job creation."
        ],
        governmentPolicies: [
            "The Agricultural Sector Transformation and Growth Strategy (ASTGS) 2019-2029: Aims to increase small-scale farmer incomes, boost agricultural output and value addition, and enhance household food resilience. It includes initiatives like increasing access to improved inputs, promoting market access, and utilizing data/ICT, and promoting public-private partnerships.",
            "Food and Nutrition Security Policy: Focuses on ensuring stable food supply and improving dietary diversity through increased production of staple and traditional food crops, promoting healthy diets, improving food safety, and managing strategic food reserves.",
            "Subsidies on farm inputs: Government sometimes offers subsidies on fertilizers and certified seeds to reduce costs for farmers, though consistency and reach have been challenges. Aims to make inputs more accessible and affordable.",
            "Irrigation development: Major initiatives (e.g., Galana Kulalu Food Security Project, small-scale community irrigation schemes, promotion of dams and water pans) to expand irrigated land and promote water harvesting to reduce reliance on rain-fed agriculture, especially in ASALs.",
            "Agricultural research and extension services: Support to institutions like Kenya Agricultural and Livestock Research Organization (KALRO) and Kenya Plant Health Inspectorate Service (KEPHIS) to develop and disseminate improved crop varieties, livestock breeds, and farming practices. Efforts to digitize extension services are ongoing to reach more farmers.",
            "Market reforms and value chain development: Policies aimed at reducing market distortions, improving price transparency, linking farmers directly to markets (e.g., through cooperatives, commodity exchanges), and promoting value addition through processing and branding. Encourages better organization of agricultural value chains.",
            "Livestock development programs: Initiatives for breed improvement (e.g., through artificial insemination), animal health services (vaccination campaigns, disease surveillance), and improved pasture and fodder management to enhance dairy, beef, and other livestock productivity.",
            "Climate-Smart Agriculture (CSA) strategies: Promoting practices that sustainably increase productivity and incomes, adapt and build resilience to climate change, and reduce greenhouse gas emissions where possible. Includes adoption of drought-tolerant crops, water harvesting, conservation agriculture, and agroforestry.",
            "Youth in Agriculture initiatives: Programs aimed at attracting and empowering young people to engage in agriculture through training, access to finance (e.g., AGPO, youth funds), land allocation, and mentorship. Recognizes youth as critical for the future of the sector.",
            "Fisheries development: Policies to promote aquaculture (fish farming) and sustainable management of marine and freshwater fisheries to increase fish production and contribute to food security and income.",
            "Coffee and Tea reforms: Ongoing efforts to reform the coffee and tea sectors to improve governance, reduce farmer exploitation, and increase farmer earnings through better marketing and value addition."
        ],
        stapleFoods: [
            "Maize: The primary staple food, widely consumed as 'ugali' (a stiff porridge made from maize flour). It forms the core of many Kenyan meals.",
            "Beans: The most important legume, often consumed with maize ('githeri') or as a standalone stew. A vital source of protein.",
            "Irish Potatoes: A key tuber crop, especially in cooler highland areas, consumed boiled, fried (chips), or in stews. Increasingly important in urban diets.",
            "Rice: Gaining popularity, especially in irrigation schemes like Mwea, consumed as a main dish, often with stews or curries.",
            "Sorghum and Millet: Important traditional food crops, especially in arid and semi-arid regions due to their drought resistance. Used to make porridge, traditional brews, and sometimes flatbreads. Highly nutritious.",
            "Sweet Potatoes and Cassava: Important root crops, providing carbohydrates and increasingly promoted for nutritional value (especially orange-fleshed sweet potatoes) and food security, particularly in drought-prone areas. Can be boiled, fried, or mashed.",
            "Kales (Sukuma Wiki): The most widely consumed leafy green vegetable, a daily staple for many households, usually stir-fried and eaten with ugali.",
            "Bananas: A significant fruit that also serves as a staple in some regions, especially Western and Central Kenya (cooking bananas). Can be boiled, mashed, or used in stews.",
            "Wheat: Primarily consumed as bread, chapati, and other baked goods, especially in urban areas. Flour is widely available."
        ],
        cashCrops: [
            "Tea: Kenya is a leading global producer and exporter of black tea, contributing significantly to foreign exchange earnings and rural livelihoods.",
            "Coffee: High-quality Arabica coffee is a significant export, particularly from Central and Eastern Kenya, renowned for its distinct flavor profile.",
            "Horticulture (Cut Flowers, Vegetables, Fruits): A rapidly growing and high-value export sector. Fresh produce (e.g., French beans, snow peas, garden peas, herbs) and cut flowers are major foreign exchange earners. Avocado and mangoes are increasingly important fruits for export.",
            "Sugarcane: Important for domestic sugar production, primarily grown in Western Kenya, though the industry faces challenges.",
            "Tobacco: While cultivation is declining due to health campaigns and changing policies, it remains a cash crop in some regions like Migori and Meru, grown under contract.",
            "Macadamia and Cashew nuts: High-value nut crops with strong export markets, particularly from Central/Eastern (macadamia) and Coastal (cashew) regions respectively. Offers good long-term income.",
            "Pyrethrum: A natural insecticide crop, grown in highland areas, experiencing a revival with increasing global demand for natural products. Provides stable income for farmers in designated zones.",
            "Sisal: Grown for its strong fibers, used in ropes, twine, carpets, and handicrafts, especially in dryer areas. A long-term perennial crop.",
            "Miraa (Khat): A significant cash crop in Meru and Tharaka-Nithi, providing substantial income, though its legal status and markets are often debated.",
            "Cotton: Historically a major cash crop, it's undergoing revival efforts for the textile industry, particularly in Western and Coastal regions.",
            "Simsim (Sesame): An oilseed crop with growing demand for its edible oil and use in confectionery, particularly in Western and Coastal Kenya.",
            "Dairy Products: While not a crop, milk and dairy products are a significant cash earner for farmers in high-potential areas, contributing substantially to agricultural GDP.",
            "Fish (Aquaculture): Fish farming, particularly Tilapia and Catfish, is an emerging cash earner, providing protein and income, especially in Western Kenya."
        ],
        generalFarmingAdvice: {
            "planting season": "Kenya typically has two main growing seasons: the Long Rains season (March to May) and the Short Rains season (October to November). Planting times vary by crop and region, but generally align with the onset of these rains. Always consider local weather patterns, specific crop requirements, and soil moisture levels. For dryland farming, planting early with the first reliable rains is crucial to maximize moisture utilization. Accessing localized weather forecasts is highly recommended.",
            "post-harvest storage": "Proper post-harvest handling and storage are crucial to minimize losses, which can be significant (up to 40% for some crops). For grains like maize and beans, ensure they are thoroughly dried to appropriate moisture levels (e.g., 13.5% for maize, 12% for beans) before storing in airtight containers (e.g., hermetic bags like Purdue Improved Crop Storage - PICS bags, or specialized silos) or well-ventilated granaries. Use appropriate pest control measures during storage (e.g., solarization, use of approved dusts). For perishable crops (fruits, vegetables), cool, dry, and well-ventilated storage is essential; consider cold storage, evaporative coolers, or processing for value addition to extend shelf life.",
            "climate change impacts": "Climate change in Kenya is characterized by unpredictable rainfall patterns (both prolonged droughts and excessive rains/floods), increased temperatures, and more frequent extreme weather events. This leads to crop failures, reduced yields, increased pest and disease pressure, water scarcity, soil degradation, and impacts on livestock. Farmers are advised to adopt drought-resistant crop varieties, efficient irrigation methods, conservation agriculture, and climate-smart practices like agroforestry, water harvesting, and diversification to build resilience.",
            "government role in agriculture": "The Kenyan government, primarily through the Ministry of Agriculture and Livestock Development, aims to ensure food security, increase agricultural productivity, promote value addition, and enhance farmer incomes. They implement policies (like ASTGS), support agricultural research and extension services (KALRO, KEPHIS), offer input subsidies, regulate markets, develop irrigation projects, and support farmer cooperatives. They also focus on livestock development, fisheries, and attracting youth to the sector.",
            "agricultural grants": "Several organizations, government initiatives, and international partners offer grants or concessional loans to small-scale farmers and farmer groups in Kenya. These often target specific value chains, sustainable practices, youth/women in agriculture, adoption of climate-smart technologies, or value addition. It's advisable to check with local agricultural offices (County Agricultural Departments), NGOs (e.g., One Acre Fund, FAO, USAID programs, AGRA), financial institutions (e.g., Agricultural Finance Corporation - AFC, microfinance banks), and commercial banks for current opportunities. Look for calls for proposals or specific program announcements, as these opportunities are often time-bound.",
            "food security": "Food security in Kenya means ensuring all people, at all times, have physical and economic access to sufficient, safe, and nutritious food to meet their dietary needs for an active and healthy life. It is a major focus of government policies and agricultural development efforts, emphasizing increased domestic production, diversification of food sources (including traditional crops), reduced post-harvest losses, strengthening food value chains, and establishment of strategic food reserves.",
            "sustainable agriculture": "Sustainable agriculture involves farming methods that are environmentally sound, economically viable, and socially responsible. It aims to protect the environment, conserve natural resources (soil, water, biodiversity), improve soil health, reduce pollution, and ensure long-term productivity and profitability for farmers. Practices include conservation agriculture, organic farming, agroforestry, integrated pest management, efficient water use, and crop diversification. It's about meeting present food needs without compromising the ability of future generations to meet their own needs.",
            "soil pH": "Soil pH measures the acidity or alkalinity of the soil and is crucial for nutrient availability. Most crops prefer a slightly acidic to neutral pH (6.0-7.0). If your soil is too acidic (below 5.5), nutrients like phosphorus become less available; you can add agricultural lime to raise the pH. If it's too alkaline (above 7.5), micronutrients may become deficient; you might add sulfur or organic matter to lower the pH. A soil test will tell you your soil's exact pH and recommended amendments.",
            "market access": "Improving market access for farmers involves several strategies: joining farmer cooperatives to aggregate produce and negotiate better prices collectively, utilizing digital platforms and mobile apps for timely market information (prices, demand), improving post-harvest handling and storage to maintain quality and reduce spoilage, and exploring value addition to make products more attractive and fetch better prices from buyers. Direct sales to consumers, institutions (schools, hospitals), or local aggregators can also bypass middlemen and increase farmer margins. Understanding market dynamics and consumer preferences is key.",
            "nutrient deficiency": "Nutrient deficiencies occur when plants lack essential elements for healthy growth. Symptoms vary: Nitrogen deficiency causes general yellowing of older leaves; Phosphorus deficiency leads to purpling of leaves, especially on undersides; Potassium deficiency results in yellowing or browning along leaf margins; Iron or Magnesium deficiencies cause yellowing between veins (chlorosis). A soil test is the best way to diagnose specific deficiencies, followed by applying appropriate fertilizers (organic or synthetic) or micronutrient sprays.",
            "organic matter in soil": "Organic matter refers to decomposing plant and animal residues in the soil. It is vital for soil health, improving soil structure, water retention, nutrient availability, and fostering beneficial microbial activity. Practices like composting, mulching, incorporating crop residues, and using green manures increase soil organic matter. It acts like a sponge, holding water and nutrients, and provides food for soil microorganisms, essential for nutrient cycling. Reduces soil erosion and compaction. Long-term accumulation of organic matter enhances overall soil fertility and resilience. It's a cornerstone of sustainable agriculture.",
            "climate-smart agriculture": "Climate-smart agriculture (CSA) is an approach that helps guide actions required to transform and reorient agricultural systems to effectively support development and ensure food security in a changing climate. CSA aims to achieve three main objectives: sustainably increasing agricultural productivity and incomes; adapting and building resilience to climate change; and reducing greenhouse gas emissions where possible. Practices include drought-tolerant crops, efficient water management, conservation agriculture, and agroforestry.",
            "youth in agriculture": "Initiatives to attract and empower young people to engage in agriculture are crucial given the aging farming population. These programs often include training in modern farming techniques, access to affordable land, provision of start-up capital or concessional loans, mentorship, and support for value addition and market linkages. The aim is to make agriculture attractive, profitable, and technologically advanced for the youth, creating employment and ensuring future food security."
        }
    };
    
    let currentLocationIndex = 29;

    const cropSuggestionsList = document.getElementById('crop-suggestions');
    const weatherReportEl = document.getElementById('weather-report');
    const modal = document.getElementById('guide-modal');
    const modalBody = document.getElementById('modal-body');
    const closeButton = document.querySelector('.close-button');
    const countySelector = document.getElementById('county-selector');
    const chatbotToggler = document.getElementById('chatbot-toggler');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatbotBtn = document.getElementById('close-chatbot');
    const sendBtn = document.getElementById('send-btn');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotBody = document.getElementById('chatbot-body');

    function updateLocationUI() {
        const location = MOCK_DATA.locations[currentLocationIndex];
        if (weatherReportEl) weatherReportEl.textContent = location.weather;
        
        if (cropSuggestionsList) {
            cropSuggestionsList.innerHTML = '';
            location.crops.forEach(cropId => {
                const crop = MOCK_DATA.cropDetails[cropId];
                if (!crop) return;
                const li = document.createElement('li');
                li.textContent = crop.name;
                li.dataset.cropId = crop.id;
                li.addEventListener('click', () => displayCropGuide(crop.id));
                cropSuggestionsList.appendChild(li);
            });
        }
        const currentCountyNameEl = document.getElementById('current-county-name');
        if (currentCountyNameEl) {
            currentCountyNameEl.textContent = MOCK_DATA.locations[currentLocationIndex].name;
        }
    }
    
    function populateCountySelector() {
        if (countySelector) {
            MOCK_DATA.locations.forEach((location, index) => {
                const option = document.createElement('option');
                option.value = index;
                option.textContent = location.name;
                countySelector.appendChild(option);
            });
            countySelector.value = currentLocationIndex;
        }
    }
    
    if (countySelector) {
        countySelector.addEventListener('change', (e) => {
            currentLocationIndex = parseInt(e.target.value); 
            updateLocationUI();
        });
    }
    
    function displayCropGuide(cropId) {
        const crop = MOCK_DATA.cropDetails[cropId];
        if (crop && modal && modalBody) {
            modalBody.innerHTML = crop.guide;
            modal.style.display = 'block';
        }
    }
    
    if (closeButton) {
        closeButton.onclick = () => { if (modal) modal.style.display = 'none'; };
    }
    window.onclick = (event) => { 
        if (event.target == modal && modal) modal.style.display = 'none'; 
    };
    
    const communityForm = document.getElementById('community-form');
    if (communityForm) {
        communityForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const message = document.getElementById('message').value;
            if (username && message) {
                const feed = document.getElementById('community-feed');
                if (feed) {
                    const postDiv = document.createElement('div');
                    postDiv.className = 'post';
                    postDiv.innerHTML = `<p><strong>${username}:</strong> ${message}</p><small>${new Date().toLocaleString()}</small>`;
                    feed.insertBefore(postDiv, feed.firstChild);
                    this.reset();
                }
            }
        });
    }
    
    const marketChart = document.getElementById('market-chart');
    if (marketChart) {
        const allPrices = MOCK_DATA.marketTrends.map(d => d.price);
        const maxPrice = Math.max(...allPrices);

        MOCK_DATA.marketTrends.forEach(data => {
            const bar = document.createElement('div');
            bar.className = 'chart-bar';
            
            const barHeight = (data.price / maxPrice) * 90; 
            bar.style.height = `${barHeight}%`;
            bar.innerHTML = `<div class="bar-value">KES ${data.price.toLocaleString()}${data.unit ? `/${data.unit.split(' ')[0]}` : ''}</div><div class="bar-label">${data.month}<br>${data.crop}</div>`;
            marketChart.appendChild(bar);
        });
    }
    
    const pestForm = document.getElementById('pest-form');
    if (pestForm) {
        pestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const symptomInput = document.getElementById('symptom-input');
            const symptoms = symptomInput ? symptomInput.value.toLowerCase() : '';
            const resultDiv = document.getElementById('diagnosis-result');
            let diagnosis = "Diagnosis not found. Please describe the symptoms more clearly (e.g., 'yellow spots', 'wilting', 'holes in leaves') or consult a local agricultural expert.";
            
            if (symptoms) {
                let foundMatch = false;
                for (const key in MOCK_DATA.pestDiagnoses) {
                    if (symptoms.includes(key)) {
                        diagnosis = MOCK_DATA.pestDiagnoses[key];
                        foundMatch = true;
                        break;
                    }
                }
                if (!foundMatch) { 
                    for (const key in MOCK_DATA.diseaseInformation) {
                        if (symptoms.includes(key)) {
                            diagnosis = MOCK_DATA.diseaseInformation[key];
                            foundMatch = true;
                            break;
                        }
                    }
                }
            }
            if (resultDiv) {
                resultDiv.innerHTML = `<strong>Possible Diagnosis:</strong><p>${diagnosis}</p>`;
            }
        });
    }
    
    const hamburger = document.getElementById('hamburger-menu');
    const nav = document.getElementById('navbar');
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
    
    if (chatbotToggler) {
        chatbotToggler.addEventListener('click', () => { 
            if (chatbotContainer) chatbotContainer.style.display = 'flex'; 
            chatbotToggler.style.display = 'none'; 
        });
    }
    if (closeChatbotBtn) {
        closeChatbotBtn.addEventListener('click', () => { 
            if (chatbotContainer) chatbotContainer.style.display = 'none'; 
            if (chatbotToggler) chatbotToggler.style.display = 'block'; 
        });
    }
    
    if (sendBtn && chatbotInput && chatbotBody) {
        sendBtn.addEventListener('click', handleChat);
        chatbotInput.addEventListener('keypress', (e) => { 
            if (e.key === 'Enter') handleChat(); 
        });
    }

    function handleChat() {
        const messageText = chatbotInput.value.trim();
        if (!messageText) return;

        appendMessage(messageText, 'user-message');
        chatbotInput.value = '';

        setTimeout(() => {
            const botResponse = generateBotResponse(messageText);
            appendMessage(botResponse, 'bot-message');
        }, 600);
    }
    
    function appendMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.className = className;
        messageDiv.innerHTML = text;
        chatbotBody.appendChild(messageDiv);
        chatbotBody.scrollTop = chatbotBody.scrollHeight; 
    }
    
    function generateBotResponse(userText) {
        const text = userText.toLowerCase();

        if (text.includes('developer') || text.includes('creator') || text.includes('who made you') || text.includes('joe kamau') || text.includes('who developed you') || text.includes('your developer') || text.includes ('Your creator') || text.includes ('Who created you')){
            return "I was developed by Joe Kamau, a brilliant computer scientist from Nakuru who studies at the University of Embu. He is passionate about machine learning algorithms and cybersecurity, and he poured that expertise into creating me.";
        }
        if (text.includes('development') || text.includes('how were you made') || text.includes('how are you made') || text.includes ('creation') || text.includes('how were you created') || text.includes('how did he manage to create you') || text.includes ('how did he manage to develop you') || text.includes('how did he manage to make you'))  {
            return "My development was a complex and time-intensive process. Joe Kamau utilized the best machine learning algorithms and principles of artificial intelligence to build my core logic, ensuring I am both effective and responsive.";
        }
        if (text.includes('about joe kamau') || text.includes('about your developer') || text.includes('about who made you')) {
            return "Joe Kamau is a talented computer scientist from Nakuru, currently pursuing his studies at the University of Embu. He has a strong passion for machine learning and cybersecurity, which were instrumental in my creation.";
        }
        if (text.includes('where is university of embu')) {
            return "The University of Embu is located in Embu County, Kenya. It's where my developer, Joe Kamau, is currently studying.";
        }
        if (text.includes('what is your purpose') || text.includes('what are you for') || text.includes('why were you created')) {
            return "My purpose is to be a helpful agricultural assistant, providing farmers with valuable information on weather, crops, market trends, pest and disease management, and farming practices to optimize their farming practices and improve yields in Kenya. I aim to empower farmers with knowledge!";
        }
        if (text.includes('what can you do') || text.includes('your features') || text.includes('help me') || text.includes('what is your function')) {
            return "I can provide expert advice on crops suitable for different Kenyan counties, current weather conditions, and market price trends for various crops. I can also help you diagnose common pest and disease issues, offer general farming advice, explain different farming practices, and tell you a bit about my developer, Joe Kamau. Just ask me anything related to agriculture in Kenya!";
        }
        if (text.includes('how to use this app') || text.includes('how does this work')) {
            return "This app helps you with farming decisions. You can check weather and crop suggestions by selecting your county, find detailed guides for specific crops, see market trends, diagnose pest and disease issues, and interact with fellow farmers in the community forum. Just ask me if you have a specific question!";
        }

        if (text.includes('hello') || text.includes('hi') || text.includes ('hey') || text.includes ('heyyy') || text.includes('hiii') || text.includes ('hello there')) {
            return "Hello! I am FarmBot, a highly advanced agricultural AI. How can I assist you today?";
            return "Hi there! What farming wisdom can I share with you?";
        }     
        if (text.includes('how are you?') || text.includes ('you good?') ||text.includes ('how have you been?') ) {
            return "I'm functioning at optimal parameters, ready to assist with any agricultural queries you have!";
        }
        if (text.includes('thank you') || text.includes('thanks') || text.includes('good job') ||text.includes ('pleasure') || text.includes ('it is my pleasure')) {
            return "You're most welcome! Is there anything else I can help you with?";
        }
        if (text.includes('bye') || text.includes('goodbye') || text.includes('see you') || text.includes ('take care') || text.includes ('adios')) {
            return "Goodbye! Happy farming, and feel free to reach out anytime.";
        }
        if (text.includes('good morning') || text.includes('good afternoon') || text.includes('good evening') || text,includes ('morning') ||text.includes ('evening') ||text.includes('afternoon')) {
            return `A very good ${userText.split('good ')[1].trim()} to you! How can I help you grow your success today?`;
        }

        if (text.includes('weather in') || text.includes('weather like in')) {
            const countyName = userText.split(' in ')[1]?.trim();
            if (countyName) {
                const location = MOCK_DATA.locations.find(loc => countyName.includes(loc.name.toLowerCase()));
                if (location) {
                    return `The weather in ${location.name} is: ${location.weather}.`;
                } else {
                    return `I don't have weather information for "${countyName}". Please try a recognized county in Kenya.`;
                }
            } else {
                const location = MOCK_DATA.locations[currentLocationIndex];
                return `You asked about weather in general. The weather in your currently selected county, ${location.name}, is: ${location.weather}.`;
            }
        }
        if (text.includes('what is current location') || text.includes('where am i')) {
            const location = MOCK_DATA.locations[currentLocationIndex];
            return `You are currently viewing information for ${location.name}.`;
        }
        if (text.includes('change location to')) {
            const desiredLocation = userText.replace('change location to', '').trim().toLowerCase();
            const foundLocation = MOCK_DATA.locations.find(loc => loc.name.toLowerCase() === desiredLocation);
            if (foundLocation) {
                currentLocationIndex = MOCK_DATA.locations.indexOf(foundLocation);
                updateLocationUI(); 
                return `Location updated to ${foundLocation.name}. The weather there is ${foundLocation.weather}.`;
            } else {
                return `Sorry, I couldn't find information for "${desiredLocation}". Please specify a county in Kenya.`;
            }
        }
        if (text.includes('weather')) {
            const location = MOCK_DATA.locations[currentLocationIndex];
            return `The current weather in ${location.name} is: ${location.weather}.`;
        }

        if (text.includes('farming tips') || text.includes('advice on farming') || text.includes('how to farm')) {
            return "To give you the best tips, could you tell me what crop you're interested in or which county you're farming in? Or perhaps you have a specific farming practice in mind?";
        }
        if (text.includes('what crops grow in')) {
            const countyName = userText.split(' in ')[1]?.trim();
            if (countyName) {
                const location = MOCK_DATA.locations.find(loc => countyName.includes(loc.name.toLowerCase()));
                if (location) {
                    const crops = location.crops.map(cropId => MOCK_DATA.cropDetails[cropId]?.name || cropId).join(', ');
                    return `In ${location.name}, common crops include: ${crops}.`;
                } else {
                    return `I don't have specific crop information for a county named "${countyName}". Please try a recognized county in Kenya.`;
                }
            } else {
                return "Please specify a county for me to list suitable crops.";
            }
        }
        if (text.includes('crop guide for') || text.includes('tell me about growing')) {
            const cropName = userText.replace(/crop guide for|tell me about growing/i, '').trim().toLowerCase();
            const crop = MOCK_DATA.cropDetails[cropName];
            if (crop) {
                return `Here is the growing guide for ${crop.name}: ${crop.guide}`;
            } else {
                return `I don't have a detailed guide for "${cropName}". Please try a different crop or check the list of suggested crops for your county.`;
            }
        }
        for (const key in MOCK_DATA.cropDetails) {
            if (text.includes(key) && (text.includes('guide') || text.includes('farming') || text.includes('grow'))) {
                return `Here is information on ${MOCK_DATA.cropDetails[key].name} farming: ${MOCK_DATA.cropDetails[key].guide}`;
            }
        }
        if (text.includes('how to plant') || text.includes('planting')) {
            const cropMatch = Object.keys(MOCK_DATA.cropDetails).find(crop => text.includes(crop));
            if (cropMatch) {
                return `For ${MOCK_DATA.cropDetails[cropMatch].name}, you should refer to its specific growing guide for detailed planting instructions. Generally, ensure proper seed depth, spacing, and favorable soil conditions. You can also ask about the 'planting season' in general.`;
            } else {
                return "To advise on planting, please specify the crop you're interested in.";
            }
        }
        if (text.includes('harvesting')) {
            const cropMatch = Object.keys(MOCK_DATA.cropDetails).find(crop => text.includes(crop));
            if (cropMatch) {
                return `Harvesting time for ${MOCK_DATA.cropDetails[cropMatch].name} is typically mentioned in its specific growing guide. It's important to harvest at the optimal time for the best yield and quality.`;
            } else {
                return "Harvesting time depends on the crop and variety. It's important to harvest at the optimal time for the best yield and quality. Do you have a specific crop in mind?";
            }
        }
        if (text.includes('storage') || text.includes('store crops') || text.includes('post-harvest')) {
            return MOCK_DATA.generalFarmingAdvice["post-harvest storage"];
        }
        if (text.includes('what is a crop') || text.includes('define crop')) {
            return "A crop is any plant or plant product that is grown and harvested for profit or subsistence. It typically refers to plants cultivated on a large scale.";
        }
        if (text.includes('better yields') || text.includes('increase yield') || text.includes('high yield')) {
            return "To get better yields, focus on soil health, optimal planting times, appropriate fertilization, effective pest and disease management, and sufficient irrigation. Using certified seeds also helps. Consider adopting practices like conservation agriculture and crop rotation.";
        }
        if (text.includes('hybrid seed') || text.includes('what are hybrid seeds')) {
            return "Hybrid seeds are produced by cross-pollinating two different parent plants. They often exhibit 'hybrid vigor,' leading to increased yield, disease resistance, and uniformity, but they don't breed true from their own seeds, meaning you generally have to buy new seeds each season.";
        }
        if (text.includes('planting season')) {
            return MOCK_DATA.generalFarmingAdvice["planting season"];
        }
        if (text.includes('main staple foods')) {
            const staples = MOCK_DATA.stapleFoods.map(s => s.replace(/\*\*/g, '')).join(', ');
            return `The main staple foods in Kenya include: ${staples}.`;
        }
        if (text.includes('cash crop')) {
            const cashCrops = MOCK_DATA.cashCrops.map(c => c.replace(/\*\*/g, '')).join(', ');
            return `Some of the important cash crops in Kenya are: ${cashCrops}. These are grown primarily for sale rather than direct consumption.`;
        }
        if (text.includes('food security')) {
            return MOCK_DATA.generalFarmingAdvice["food security"];
        }
        if (text.includes('certified seeds') || text.includes('how to get certified seeds')) {
            return MOCK_DATA.farmingPractices["seed selection"] + " You can source certified seeds from agricultural suppliers, reputable seed companies (e.g., Kenya Seed Company), or through farmer cooperatives and government agricultural programs. Always look for KEPHIS (Kenya Plant Health Inspectorate Service) certification.";
        }
        if (text.includes('best crops for dry areas') || text.includes('drought tolerant crops')) {
            const dryCrops = MOCK_DATA.locations.filter(loc => loc.weather.includes('Dry') || loc.weather.includes('Hot')).flatMap(loc => loc.crops).filter((value, index, self) => self.indexOf(value) === index)
                .filter(cropId => ['sorghum', 'millet', 'green grams', 'pigeon peas', 'cowpeas', 'cassava', 'livestock', 'watermelon', 'mangoes', 'simsim', 'drought-resistant vegetables'].includes(cropId))
                .map(cropId => MOCK_DATA.cropDetails[cropId]?.name || cropId);
            return `For dry areas, consider drought-tolerant crops like: ${dryCrops.join(', ')}. Efficient water management practices are also key.`;
        }
        if (text.includes('protect crops from birds') || text.includes('bird damage')) {
            return "To protect crops, especially cereals like sorghum and millet, from bird damage, you can use netting, bird scarecrows, reflective tapes, or employ bird scaring tactics. Some farmers use traditional methods like stringing up old CDs.";
        }

        if (text.includes('soil health') || text.includes('improve soil') || text.includes('healthy soil')) {
            return "Good soil health is key! Consider crop rotation, adding organic matter like compost and manure, getting a soil test to understand specific nutrient deficiencies, and ensuring proper pH balance. Mulching also greatly helps retain moisture and improve soil structure. Practices like conservation agriculture are excellent for long-term soil health.";
        }
        if (text.includes('fertilizer') || text.includes('nutrients')) {
            return "The best fertilizer depends on your soil and crop. A soil test will tell you exactly what nutrients your soil is lacking. Generally, NPK (Nitrogen, Phosphorus, Potassium) fertilizers are used, but organic options like manure and compost are also beneficial. Balanced fertilization is key for optimal growth.";
        }
        if (text.includes('organic fertilizer') || text.includes('natural fertilizer')) {
            return "Organic fertilizers are derived from plant or animal matter, such as compost, manure, bone meal, and green manures. They improve soil structure, enhance microbial activity, and release nutrients slowly. They are a core component of 'organic farming'.";
        }
        if (text.includes('soil type')) {
            return "Different crops thrive in different soil types. Do you want to know about a specific soil type, like sandy, clay, or loamy soil? Each has distinct properties affecting water retention and nutrient availability. Knowing your soil type helps in choosing the right crops.";
        }
        if (text.includes('soil test') || text.includes('soil testing')) {
            return MOCK_DATA.farmingPractices["soil testing"];
        }
        if (text.includes('compost') || text.includes('composting')) {
            return MOCK_DATA.farmingPractices["composting"];
        }
        if (text.includes('soil ph')) {
            return MOCK_DATA.generalFarmingAdvice["soil pH"];
        }
        if (text.includes('nutrient deficiency') || text.includes('lack of nutrients')) {
            return MOCK_DATA.generalFarmingAdvice["nutrient deficiency"];
        }
        if (text.includes('organic matter in soil')) {
            return MOCK_DATA.cropDetails["organic matter"].guide;
        }

        if (text.includes('irrigation') || text.includes('water crops')) {
            return "Efficient irrigation is crucial, especially in dry seasons. Drip irrigation and mulching are excellent ways to conserve water and deliver it directly to plant roots. Consider the crop's water requirements and explore rainwater harvesting techniques.";
        }
        if (text.includes('deal with drought') || text.includes('drought management') || text.includes('drought farming')) {
            return MOCK_DATA.generalFarmingAdvice["climate change impacts"];
        }
        if (text.includes('rainfall')) {
            return "Rainfall patterns are critical for rain-fed agriculture. You can check the 'weather report' for your selected county for current conditions, but for long-term planning, consider historical rainfall data for your area and adopt drought-resistant crops.";
        }
        if (text.includes('temperature for crops') || text.includes('optimal temperature')) {
            return "Optimal temperature ranges vary greatly by crop. For instance, maize prefers 20-30°C, while tea thrives in cooler conditions (18-30°C). Refer to the specific crop guide for details. Extreme temperatures (too hot or too cold) can stress plants and reduce yields.";
        }
        if (text.includes('drip irrigation')) {
            return MOCK_DATA.farmingPractices["drip irrigation"];
        }
        if (text.includes('rainwater harvesting')) {
            return MOCK_DATA.farmingPractices["rainwater harvesting"];
        }

        if (text.includes('pest management') || text.includes('deal with pests') || text.includes('control pests')) {
            return "For effective pest management, I highly recommend Integrated Pest Management (IPM). This involves a combination of strategies. Could you describe the symptoms you're seeing or the specific pest you're dealing with?";
        }
        for (const key in MOCK_DATA.pestDiagnoses) {
            if (text.includes(key)) {
                return `Based on '${key}', ${MOCK_DATA.pestDiagnoses[key]}`;
            }
        }
        if (text.includes('disease management') || text.includes('deal with diseases') || text.includes('control diseases')) {
            return "Disease management often involves using resistant varieties, practicing good sanitation, proper spacing, and sometimes fungicides. Could you describe the symptoms you're seeing or the specific disease you're concerned about?";
        }
        for (const key in MOCK_DATA.diseaseInformation) {
            if (text.includes(key)) {
                return `Based on '${key}', ${MOCK_DATA.diseaseInformation[key]}`;
            }
        }
        if (text.includes('integrated pest management') || text.includes('ipm')) {
            return MOCK_DATA.farmingPractices["integrated pest management (ipm)"];
        }
        if (text.includes('without chemicals') || text.includes('natural pest control') || text.includes('organic pest control')) {
            return MOCK_DATA.cropDetails["organic pest control"].guide;
        }
        if (text.includes('maize stem borer')) {
            return "The Maize Stem Borer is a common pest that bores into maize stems, causing wilting and reduced yields. Control measures include using resistant varieties, proper crop rotation, good field sanitation (destroying crop residues), and biological control agents. Insecticides can be used for severe infestations.";
        }
        if (text.includes('african bollworm')) {
            return "The African Bollworm is a polyphagous pest (feeds on many plants) that damages fruits (e.g., tomatoes, cotton bolls) and pods (e.g., beans). Larvae bore into the produce, causing direct loss. Control involves hand-picking, biological insecticides (Bt), and targeted chemical sprays.";
        }
        if (text.includes('fruit flies')) {
            return "Fruit flies are a major pest for fruits like mangoes, citrus, and passion fruit. They lay eggs in ripening fruit, causing rot. Control measures include bait sprays, trapping (pheromone traps), good orchard sanitation (collecting fallen fruits), and early harvesting.";
        }
        if (text.includes('mlnd') || text.includes('maize lethal necrosis disease')) {
            return MOCK_DATA.diseaseInformation["maize lethal necrosis disease (MLND)"];
        }
        if (text.includes('coffee berry disease') || text.includes('cbd')) {
            return MOCK_DATA.diseaseInformation["coffee berry disease (CBD)"];
        }
        if (text.includes('phytophthora root rot')) {
            return MOCK_DATA.cropDetails["phytophthora root rot"].guide;
        }
        if (text.includes('aflatoxin contamination')) {
            return MOCK_DATA.cropDetails["aflatoxin contamination"].guide;
        }
        if (text.includes('water quality for fish farming')) {
            return MOCK_DATA.cropDetails["water quality"].guide;
        }
        if (text.includes('soil erosion')) {
            return MOCK_DATA.cropDetails["soil erosion"].guide;
        }
        if (text.includes('farm mechanization')) {
            return MOCK_DATA.cropDetails["farm mechanization"].guide;
        }
        if (text.includes('greenhouse farming')) {
            return MOCK_DATA.cropDetails["greenhouse farming"].guide;
        }
        if (text.includes('drought-resistant vegetables')) {
            return MOCK_DATA.cropDetails["drought-resistant vegetables"].guide;
        }
        if (text.includes('camel milk')) {
            return MOCK_DATA.cropDetails["camel milk"].guide;
        }
        if (text.includes('urban farming')) {
            return MOCK_DATA.cropDetails["urban farming"].guide;
        }
        if (text.includes('forest products')) {
            return MOCK_DATA.cropDetails["forest products"].guide;
        }
        if (text.includes('fodder')) {
            return MOCK_DATA.cropDetails["fodder"].guide;
        }
        if (text.includes('spices')) {
            return MOCK_DATA.cropDetails["spices"].guide;
        }

        if (text.includes('market trends for') || text.includes('price of') || text.includes('market prices for')) {
            const cropName = userText.replace(/market trends for|price of|market prices for/i, '').trim().toLowerCase();
            const trends = MOCK_DATA.marketTrends.filter(trend => cropName.includes(trend.crop));
            if (trends.length > 0) {
                let response = `Here are some recent market trends for ${trends[0].crop} (prices in KES per ${trends[0].unit || 'unit'}) from my data:\n`;
                trends.forEach(trend => {
                    response += `${trend.month}: KES ${trend.price.toLocaleString()}${trend.unit ? ` per ${trend.unit}` : ''}. `;
                });
                return response + "Please note, these are mock data and actual prices may vary. Always check local market boards and reliable market information sources for the most current prices.";
            } else {
                return `I don't have specific market trend data for "${cropName}". I currently have data for maize, tea, coffee, beans, potatoes, avocado, milk, green grams, mangoes, cabbages, onions, and strawberries. Which one would you like to know about?`;
            }
        }
        if (text.includes('market prices')) {
            return "I have market trend data for maize, tea, coffee, beans, potatoes, avocado, milk, green grams, mangoes, cabbages, onions, and strawberries. Which crop are you interested in?";
        }
        if (text.includes('market access')) {
            return MOCK_DATA.generalFarmingAdvice["market access"];
        }

        if (text.includes('common challenges') || text.includes('challenges facing farmers')) {
            return "Farmers in Kenya face several challenges, including: " + MOCK_DATA.farmingChallenges.join('; ') + ".";
        }
        if (text.includes('government policies on agriculture') || text.includes('government support for farmers') || text.includes('government role')) {
            return MOCK_DATA.generalFarmingAdvice["government role in agriculture"];
        }
        if (text.includes('sustainable farming') || text.includes('eco-friendly farming') || text.includes('sustainable agriculture')) {
            return MOCK_DATA.generalFarmingAdvice["sustainable agriculture"];
        }
        if (text.includes('conservation agriculture')) {
            return MOCK_DATA.farmingPractices["conservation agriculture"];
        }
        if (text.includes('crop rotation')) {
            return MOCK_DATA.farmingPractices["crop rotation"];
        }
        if (text.includes('intercropping')) {
            return MOCK_DATA.farmingPractices["intercropping"];
        }
        if (text.includes('organic farming')) {
            return MOCK_DATA.farmingPractices["organic farming"];
        }
        if (text.includes('agroforestry')) {
            return MOCK_DATA.farmingPractices["agroforestry"];
        }
        if (text.includes('precision agriculture')) {
            return MOCK_DATA.farmingPractices["precision agriculture"];
        }
        if (text.includes('mulching')) {
            return MOCK_DATA.farmingPractices["mulching"];
        }
        if (text.includes('value addition')) {
            return MOCK_DATA.farmingPractices["value addition"];
        }
        if (text.includes('farm record keeping') || text.includes('keeping records')) {
            return MOCK_DATA.farmingPractices["farm record keeping"];
        }
        if (text.includes('youth in agriculture') || text.includes('youth programs')) {
            return MOCK_DATA.generalFarmingAdvice["youth in agriculture"];
        }
        if (text.includes('future of agriculture in kenya')) {
            return "The future of agriculture in Kenya is trending towards climate-smart agriculture, technology adoption (precision agriculture), value addition, diversification of crops, and strengthening market linkages. There's also a growing focus on youth involvement and sustainable practices to ensure food security.";
        }
        if (text.includes('what is the role of agriculture in kenya economy')) {
            return "Agriculture is the backbone of Kenya's economy, accounting for over 25% of the GDP and employing over 70% of the rural population. It's crucial for food security, poverty reduction, and foreign exchange earnings (especially from tea, coffee, and horticulture exports).";
        }
        if (text.includes('cover cropping')) {
            return MOCK_DATA.farmingPractices["cover cropping"];
        }
        if (text.includes('crop diversification')) {
            return MOCK_DATA.farmingPractices["crop diversification"];
        }
        if (text.includes('no-till farming')) {
            return MOCK_DATA.farmingPractices["no-till farming"];
        }
        if (text.includes('soil solarization')) {
            return MOCK_DATA.farmingPractices["soil solarization"];
        }
        if (text.includes('raised beds')) {
            return MOCK_DATA.farmingPractices["raised beds"];
        }
        if (text.includes('contour farming')) {
            return MOCK_DATA.farmingPractices["contour farming"];
        }
        if (text.includes('terracing')) {
            return MOCK_DATA.farmingPractices["terracing"];
        }
        if (text.includes('hydroponics')) {
            return MOCK_DATA.farmingPractices["hydroponics"];
        }
        if (text.includes('aquaponics')) {
            return MOCK_DATA.farmingPractices["aquaponics"];
        }
        if (text.includes('climate-smart agriculture')) {
            return MOCK_DATA.generalFarmingAdvice["climate-smart agriculture"];
        }

        const suggestedQuestions = MOCK_DATA.commonQuestions.sort(() => 0.5 - Math.random()).slice(0, 3);
        return `I'm sorry, I don't have information on that specific query. Perhaps you'd like to ask about: <ul>${suggestedQuestions.map(q => `<li>"${q}"</li>`).join('')}</ul>`;
    }

    populateCountySelector();
    updateLocationUI();
}));
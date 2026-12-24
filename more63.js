/* ===== v63: città vere per tutti i Paesi + leggi comunali reali ===== */
(function(){
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const TY={A:{cet:1.4,imp:1.3,pen:1.05,pre:.8,rur:.2,agr:.1},U:{gio:1.4,stu:1.9,pre:1.3,cet:1.1,pen:.8},P:{lav:1.25,pre:1.25,pen:1.15,dip:1.1,cet:.8,imp:.8},I:{lav:1.35,imp:1.1,pre:1.1,cet:.8},R:{cet:1.2,imp:1.15,pen:1.2,gio:.9},S:{}};
const LEANV={L:1,R:-1,C:0,M:.4,X:0};
const sc=p=>{const a=p.pos||[0];return a.reduce((x,y)=>x+y,0)/a.length};
/* nome|abitanti(k)|tipo|orientamento — ; separa i distretti */
const D=s=>s.split(';').map(x=>{const a=x.split('|');return [a[0].trim(),+a[1],a[2]||'S',a[3]||'C']});
const CITY=[
/* FRANCIA */
{id:'PAR',cc:'FR',name:'Parigi',pop:2.1,gs:.17,N:163,head:'pres',elaw:'comu',unit:['Arrondissement','arrondissement'],govt:'maire d’arrondissement',civ:6,lp:2,
 d:'1° · Louvre|16|A|C;2° · Bourse|21|A|L;3° · Temple|34|A|L;4° · Hôtel-de-Ville|27|A|C;5° · Panthéon|57|U|L;6° · Luxembourg|40|A|C;7° · Palais-Bourbon|51|A|R;8° · Élysée|36|A|R;9° · Opéra|59|A|C;10° · Entrepôt|92|S|L;11° · Popincourt|148|S|L;12° · Reuilly|142|S|L;13° · Gobelins|182|S|L;14° · Observatoire|137|S|L;15° · Vaugirard|228|S|C;16° · Passy|165|A|R;17° · Batignolles-Monceau|167|A|C;18° · Butte-Montmartre|195|P|L;19° · Buttes-Chaumont|186|P|L;20° · Ménilmontant|197|P|L'},
{id:'MRS',cc:'FR',name:'Marsiglia',pop:.87,gs:.025,N:101,head:'pres',elaw:'comu',unit:['Settore','settori'],govt:'maire de secteur',civ:6,lp:0,
 d:'1° settore · Vieux-Port, Panier|80|A|L;2° settore · Joliette, Belle-de-Mai|97|P|L;3° settore · Chartreux, Saint-Pierre|90|S|L;4° settore · Castellane, Prado|150|A|R;5° settore · Saint-Loup, Mazargues|130|R|R;6° settore · Saint-Barnabé, Les Caillols|120|S|R;7° settore · Saint-Just, Malpassé|210|P|M;8° settore · Nord: L’Estaque, Saint-Louis|90|P|M'},
{id:'LYO',cc:'FR',name:'Lione',pop:.52,gs:.03,N:73,head:'pres',elaw:'comu',unit:['Arrondissement','arrondissement'],govt:'maire d’arrondissement',civ:5,lp:1,
 d:'1° · Pentes de la Croix-Rousse|30|U|L;2° · Presqu’île, Confluence|31|A|C;3° · Part-Dieu, Montchat|103|S|L;4° · Croix-Rousse|36|A|L;5° · Vieux-Lyon, Saint-Just|50|S|C;6° · Brotteaux, Masséna|52|A|R;7° · Gerland, Guillotière|85|U|L;8° · Monplaisir, Mermoz|85|P|L;9° · Vaise, La Duchère|52|S|L'},
/* GERMANIA */
{id:'BER',cc:'DE',name:'Berlino',pop:3.7,gs:.045,N:159,head:'parl',elaw:'pr5',unit:['Bezirk','distretti'],govt:'Bezirksbürgermeister',civ:3,lp:1.5,
 d:'Mitte|385|S|L;Friedrichshain-Kreuzberg|290|U|L;Pankow|410|S|L;Charlottenburg-Wilmersdorf|340|A|C;Spandau|245|R|R;Steglitz-Zehlendorf|310|R|R;Tempelhof-Schöneberg|350|S|L;Neukölln|330|P|L;Treptow-Köpenick|275|R|M;Marzahn-Hellersdorf|290|P|M;Lichtenberg|300|P|L;Reinickendorf|270|R|R'},
{id:'HAM',cc:'DE',name:'Amburgo',pop:1.85,gs:.04,N:121,head:'parl',elaw:'pr5',unit:['Bezirk','distretti'],govt:'Bezirksamtsleiter',civ:2,lp:1.2,
 d:'Hamburg-Mitte|300|P|L;Altona|275|U|L;Eimsbüttel|270|U|L;Hamburg-Nord|320|S|L;Wandsbek|440|R|C;Bergedorf|130|R|R;Harburg|170|I|M'},
{id:'KOL',cc:'DE',name:'Colonia',pop:1.1,gs:.025,N:90,head:'pres',elaw:'pr5',unit:['Stadtbezirk','distretti'],govt:'Bezirksbürgermeister',civ:3,lp:1,
 d:'Innenstadt|130|U|L;Rodenkirchen|110|A|C;Lindenthal|150|A|C;Ehrenfeld|110|U|L;Nippes|120|S|L;Chorweiler|85|P|M;Porz|115|I|R;Kalk|120|P|L;Mülheim|150|I|L'},
/* SPAGNA */
{id:'MAD',cc:'ES',name:'Madrid',pop:3.4,gs:.19,N:57,head:'parl',elaw:'dhondt',unit:['Distrito','distretti'],govt:'concejal presidente',civ:4,lp:-.5,
 d:'Centro|140|A|C;Arganzuela|155|S|L;Retiro|118|A|R;Salamanca|145|A|R;Chamartín|145|A|R;Tetuán|160|P|L;Chamberí|140|A|R;Fuencarral-El Pardo|250|R|R;Moncloa-Aravaca|120|A|R;Latina|245|P|L;Carabanchel|245|P|L;Usera|140|P|L;Puente de Vallecas|240|P|L;Moratalaz|95|S|C;Ciudad Lineal|215|S|C;Hortaleza|190|R|R;Villaverde|150|I|L;Villa de Vallecas|115|R|R;Vicálvaro|75|R|R;San Blas-Canillejas|160|S|C;Barajas|50|R|R'},
{id:'BCN',cc:'ES',name:'Barcellona',pop:1.65,gs:.1,N:41,head:'parl',elaw:'dhondt',unit:['Distrito','distretti'],govt:'regidor de distrito',civ:8,lp:1.2,reg:['CT'],
 d:'Ciutat Vella|105|A|L;Eixample|270|A|C;Sants-Montjuïc|185|S|L;Les Corts|85|A|R;Sarrià-Sant Gervasi|150|A|R;Gràcia|120|U|L;Horta-Guinardó|170|S|L;Nou Barris|170|P|L;Sant Andreu|150|S|L;Sant Martí|240|S|L'},
{id:'SVQ',cc:'ES',name:'Siviglia',pop:.68,gs:.03,N:31,head:'parl',elaw:'dhondt',unit:['Distrito','distretti'],govt:'delegado de distrito',civ:4,lp:0,
 d:'Casco Antiguo|57|A|C;Macarena|70|P|L;Nervión|52|A|R;Cerro-Amate|85|P|L;Sur|70|S|C;Triana|48|U|L;Norte|72|P|L;San Pablo-Santa Justa|70|S|C;Este-Alcosa-Torreblanca|100|S|R;Bellavista-La Palmera|50|R|R;Los Remedios|30|A|R'},
/* REGNO UNITO */
{id:'LON',cc:'UK',name:'Londra',pop:9,gs:.22,N:25,head:'pres',elaw:'misto',unit:['Collegio dell’Assemblea','collegi'],govt:'leader di borough',civ:2,lp:1.8,
 d:'Barnet e Camden|640|A|L;Bexley e Bromley|600|R|R;Brent e Harrow|640|S|L;City e East|700|U|L;Croydon e Sutton|600|S|C;Ealing e Hillingdon|640|S|L;Enfield e Haringey|640|P|L;Greenwich e Lewisham|640|S|L;Havering e Redbridge|600|R|R;Lambeth e Southwark|650|U|L;Merton e Wandsworth|640|A|C;North East · Hackney, Islington, Waltham Forest|640|U|L;South West · Kingston, Richmond, Hounslow|640|R|C;West Central · Westminster, Kensington, Hammersmith|640|A|C'},
{id:'MAN',cc:'UK',name:'Manchester',pop:.57,gs:.015,N:96,head:'parl',elaw:'fptp',unit:['Zona','zone'],govt:'ward councillor leader',civ:3,lp:2,
 d:'City Centre e Ancoats|70|U|L;Moss Side e Hulme|55|U|L;Wythenshawe|80|P|L;Cheetham e Harpurhey|90|P|L;Didsbury e Withington|75|A|C;Chorlton|50|U|L;Gorton e Levenshulme|85|P|L;Longsight e Rusholme|70|U|L;Fallowfield e Whalley Range|30|U|L'},
/* PAESI BASSI */
{id:'AMS',cc:'NL',name:'Amsterdam',pop:.92,gs:.1,N:45,head:'parl',elaw:'pr3',unit:['Stadsdeel','stadsdelen'],govt:'stadsdeelvoorzitter',civ:5,lp:1.8,
 d:'Centrum|90|A|C;Noord|95|S|L;Oost|140|U|L;Zuid|145|A|C;West|145|U|L;Nieuw-West|160|P|L;Zuidoost|90|P|L;Weesp|20|R|C'},
{id:'RTM',cc:'NL',name:'Rotterdam',pop:.66,gs:.06,N:45,head:'parl',elaw:'pr3',unit:['Gebied','zone'],govt:'gebiedscommissie',civ:8,lp:.8,
 d:'Centrum|40|U|C;Delfshaven|76|P|L;Overschie|18|R|C;Noord|52|S|L;Hillegersberg-Schiebroek|40|R|R;Kralingen-Crooswijk|52|S|C;Feijenoord|75|P|L;IJsselmonde|55|R|M;Prins Alexander|90|R|R;Charlois|75|P|L;Hoogvliet|33|P|M'},
{id:'DHG',cc:'NL',name:'L’Aia',pop:.56,gs:.04,N:45,head:'parl',elaw:'pr3',unit:['Stadsdeel','stadsdelen'],govt:'stadsdeelvoorzitter',civ:5,lp:.3,
 d:'Centrum|50|A|C;Escamp|130|P|M;Haagse Hout|40|R|R;Laak|55|P|L;Leidschenveen-Ypenburg|55|R|R;Loosduinen|50|R|R;Scheveningen|70|S|R;Segbroek|75|S|L'},
/* POLONIA */
{id:'WAW',cc:'PL',name:'Varsavia',pop:1.86,gs:.13,N:60,head:'pres',elaw:'pr3',unit:['Dzielnica','distretti'],govt:'burmistrz dzielnicy',civ:6,lp:1.5,
 d:'Śródmieście|135|A|L;Mokotów|220|A|C;Żoliborz|50|U|L;Ochota|90|U|L;Wola|150|S|L;Praga-Północ|70|P|L;Praga-Południe|180|S|L;Targówek|125|P|R;Bielany|130|S|L;Bemowo|125|R|R;Białołęka|140|R|R;Ursynów|150|R|L;Ursus|60|R|R;Włochy|40|R|R;Wilanów|40|A|R;Wawer|75|R|R;Rembertów|25|R|R;Wesoła|25|R|R'},
{id:'WRO',cc:'PL',name:'Breslavia',pop:.67,gs:.035,N:38,head:'pres',elaw:'pr3',unit:['Osiedle','distretti'],govt:'przewodniczący osiedla',civ:15,lp:1,
 d:'Stare Miasto|85|U|L;Śródmieście|120|A|C;Fabryczna|150|S|C;Krzyki|190|R|R;Psie Pole|90|R|R'},
/* GRECIA */
{id:'ATH',cc:'GR',name:'Atene',pop:.64,gs:.15,N:45,head:'pres',elaw:'comu',unit:['Quartiere','quartieri'],govt:'presidente di comunità',civ:8,lp:.2,
 d:'Plaka e Syntagma|40|A|C;Kolonaki e Licabetto|30|A|R;Exarchia|30|U|L;Kypseli e Patissia|190|P|L;Pangrati e Mets|65|S|C;Koukaki e Petralona|70|S|L;Ampelokipi e Goudi|80|S|C;Kolonos e Votanikos|90|P|M'},
{id:'SKG',cc:'GR',name:'Salonicco',pop:.32,gs:.05,N:49,head:'pres',elaw:'comu',unit:['Quartiere','quartieri'],govt:'presidente di comunità',civ:10,lp:-.2,
 d:'Kentro|60|A|C;Ano Poli|25|S|R;Ampelokipi-Menemeni|60|P|L;Charilaou-Toumba|55|S|R;Efkarpia-Stavroupoli|45|P|L;Sykies|35|S|R'},
/* PORTOGALLO */
{id:'LIS',cc:'PT',name:'Lisbona',pop:.55,gs:.2,N:75,head:'pres',elaw:'pr3',unit:['Freguesia','freguesias'],govt:'presidente da junta',civ:8,lp:1,
 d:'Ajuda|15|S|C;Alcântara|14|S|L;Alvalade|32|A|C;Areeiro|21|A|R;Arroios|33|U|L;Avenidas Novas|22|A|C;Beato|12|P|L;Belém|17|A|C;Benfica|36|S|C;Campo de Ourique|21|A|C;Campolide|16|S|L;Carnide|20|S|L;Estrela|18|A|C;Lumiar|46|S|C;Marvila|36|P|L;Misericórdia|14|A|L;Olivais|33|S|L;Parque das Nações|22|A|R;Penha de França|28|S|L;Santa Clara|22|R|L;Santa Maria Maior|11|A|C;Santo António|11|A|R;São Domingos de Benfica|35|A|R;São Vicente|12|S|L'},
{id:'OPO',cc:'PT',name:'Porto',pop:.24,gs:.1,N:51,head:'pres',elaw:'pr3',unit:['Freguesia','freguesias'],govt:'presidente da junta',civ:10,lp:.2,
 d:'Aldoar, Foz do Douro e Nevogilde|38|A|R;Bonfim|38|S|L;Campanhã|38|P|L;Cedofeita, Sé e Miragaia|38|U|C;Lordelo do Ouro e Massarelos|38|S|L;Paranhos|52|S|C;Ramalde|40|R|R'},
/* AUSTRIA */
{id:'VIE',cc:'AT',name:'Vienna',pop:2,gs:.27,N:100,head:'parl',elaw:'pr5',unit:['Bezirk','distretti'],govt:'Bezirksvorsteher',civ:2,lp:1.2,
 d:'1 · Innere Stadt|16|A|R;2 · Leopoldstadt|107|S|L;3 · Landstraße|93|S|L;4 · Wieden|33|U|L;5 · Margareten|56|U|L;6 · Mariahilf|32|U|L;7 · Neubau|32|U|L;8 · Josefstadt|25|A|L;9 · Alsergrund|42|U|L;10 · Favoriten|215|P|L;11 · Simmering|100|I|L;12 · Meidling|98|P|L;13 · Hietzing|54|A|C;14 · Penzing|94|S|L;15 · Rudolfsheim-Fünfhaus|80|P|L;16 · Ottakring|100|S|L;17 · Hernals|57|S|L;18 · Währing|51|A|C;19 · Döbling|76|A|R;20 · Brigittenau|87|P|L;21 · Floridsdorf|175|R|L;22 · Donaustadt|200|R|L;23 · Liesing|106|R|C'},
{id:'GRZ',cc:'AT',name:'Graz',pop:.3,gs:.09,N:48,head:'parl',elaw:'pr3',unit:['Bezirk','distretti'],govt:'Bezirksvorsteher',civ:3,lp:0,
 d:'Innere Stadt|4|A|C;St. Leonhard|12|U|L;Geidorf|25|U|L;Lend|32|P|L;Gries|30|P|L;Jakomini|33|S|L;Liebenau|15|R|R;St. Peter|16|R|R;Waltendorf|15|R|R;Ries|6|R|R;Mariatrost|5|R|R;Andritz|30|S|C;Gösting|13|S|L;Eggenberg|20|S|L;Wetzelsdorf|14|S|L;Straßgang|17|R|R;Puntigam|6|I|C'},
/* CANADA */
{id:'YYZ',cc:'CA',name:'Toronto',pop:2.8,gs:.2,N:25,head:'pres',elaw:'fptp',unit:['Ex comune','ex comuni'],govt:'councillor',civ:5,lp:1,
 d:'Old Toronto|700|A|L;East York|120|S|L;York|100|P|L;Etobicoke|400|R|R;North York|700|S|C;Scarborough|630|P|R'},
{id:'YUL',cc:'CA',name:'Montréal',pop:1.77,gs:.18,N:65,head:'pres',elaw:'fptp',unit:['Arrondissement','arrondissement'],govt:'maire d’arrondissement',civ:6,lp:1.2,reg:['QC'],
 d:'Ahuntsic-Cartierville|135|S|L;Anjou|43|R|R;Côte-des-Neiges–Notre-Dame-de-Grâce|170|S|L;Lachine|45|R|L;LaSalle|78|S|L;Le Plateau-Mont-Royal|105|U|L;Le Sud-Ouest|75|U|L;L’Île-Bizard–Sainte-Geneviève|19|R|R;Mercier–Hochelaga-Maisonneuve|138|P|L;Montréal-Nord|85|P|L;Outremont|25|A|C;Pierrefonds-Roxboro|70|R|R;Rivière-des-Prairies–Pointe-aux-Trembles|110|R|R;Rosemont–La Petite-Patrie|140|U|L;Saint-Laurent|100|S|L;Saint-Léonard|80|S|C;Verdun|70|S|L;Ville-Marie|90|A|L;Villeray–Saint-Michel–Parc-Extension|145|P|L'},
{id:'YVR',cc:'CA',name:'Vancouver',pop:.66,gs:.1,N:22,head:'pres',elaw:'fptp',unit:['Quartiere','quartieri'],govt:'councillor',civ:6,lp:1,
 d:'Arbutus Ridge|15|A|C;Downtown|63|A|L;Dunbar-Southlands|22|A|R;Fairview|32|U|L;Grandview-Woodland|31|U|L;Hastings-Sunrise|34|S|L;Kensington-Cedar Cottage|51|S|L;Kerrisdale|15|A|R;Killarney|31|S|C;Kitsilano|44|U|L;Marpole|25|S|C;Mount Pleasant|33|U|L;Oakridge|28|R|C;Renfrew-Collingwood|52|S|L;Riley Park|22|U|L;Shaughnessy|9|A|R;South Cambie|8|A|C;Strathcona|12|P|L;Sunset|36|S|C;Victoria-Fraserview|31|S|C;West End|47|A|L;West Point Grey|13|A|R'},
/* GIAPPONE */
{id:'TYO',cc:'JP',name:'Tokyo',pop:14,gs:.18,N:127,head:'pres',elaw:'pr3',unit:['Ward','ward'],govt:'ku mayor',civ:8,lp:0,
 d:'Chiyoda|67|A|R;Chūō|170|A|C;Minato|260|A|R;Shinjuku|350|S|C;Bunkyō|240|U|L;Taitō|210|S|L;Sumida|275|I|L;Kōtō|530|S|C;Shinagawa|410|S|C;Meguro|285|A|C;Ōta|740|S|C;Setagaya|940|A|L;Shibuya|240|A|C;Nakano|340|S|L;Suginami|580|A|L;Toshima|290|U|L;Kita|350|S|L;Arakawa|220|P|L;Itabashi|570|S|C;Nerima|740|R|C;Adachi|690|P|M;Katsushika|460|P|M;Edogawa|690|S|C'},
{id:'OSA',cc:'JP',name:'Osaka',pop:2.75,gs:.12,N:81,head:'pres',elaw:'pr3',unit:['Ward','ward'],govt:'ku mayor',civ:10,lp:-.5,
 d:'Kita|130|A|R;Miyakojima|108|S|C;Fukushima|74|A|C;Konohana|66|S|C;Chūō|70|A|R;Nishi|100|A|C;Minato|80|S|L;Taishō|60|I|L;Tennōji|80|S|L;Naniwa|60|P|L;Nishiyodogawa|100|S|C;Yodogawa|180|S|C;Higashiyodogawa|170|S|C;Higashinari|80|S|L;Ikuno|120|P|M;Asahi|90|S|C;Jōtō|80|S|C;Tsurumi|110|R|R;Abeno|108|S|C;Suminoe|120|I|R;Sumiyoshi|150|S|C;Higashisumiyoshi|130|S|R;Hirano|190|R|R;Nishinari|110|P|M'},
{id:'NGO',cc:'JP',name:'Nagoya',pop:2.3,gs:.08,N:68,head:'pres',elaw:'pr3',unit:['Ward','ward'],govt:'ku mayor',civ:5,lp:-.3,
 d:'Chikusa|165|U|L;Higashi|80|A|C;Kita|163|P|R;Nishi|150|S|R;Nakamura|135|S|C;Naka|95|A|C;Shōwa|105|U|L;Mizuho|105|S|C;Atsuta|65|I|C;Nakagawa|220|I|R;Minato|145|I|R;Minami|130|I|R;Moriyama|175|R|R;Midori|245|R|R;Meitō|165|U|L;Tempaku|165|U|C'},
/* STATI UNITI */
{id:'NYC',cc:'US',name:'New York',pop:8.3,gs:.09,N:51,head:'pres',elaw:'fptp',unit:['Borough','borough'],govt:'borough president',civ:2,lp:1.8,
 d:'Manhattan|1630|A|L;Brooklyn|2640|S|L;Queens|2400|S|L;The Bronx|1470|P|L;Staten Island|490|R|R'},
{id:'LAX',cc:'US',name:'Los Angeles',pop:3.9,gs:.08,N:15,head:'pres',elaw:'fptp',unit:['Area','aree'],govt:'council member',civ:2,lp:1.5,
 d:'Downtown e Central LA|400|U|L;Hollywood e Silver Lake|430|U|L;Westside|500|A|L;San Fernando Valley|1100|R|C;South Los Angeles|700|P|L;East Los Angeles e Boyle Heights|350|P|L;Harbor|220|I|C;Northeast LA|280|S|L'},
{id:'CHI',cc:'US',name:'Chicago',pop:2.7,gs:.07,N:50,head:'pres',elaw:'fptp',unit:['Zona','zone'],govt:'alderman',civ:2,lp:1.8,
 d:'Far North Side|300|S|L;Northwest Side|400|R|C;North Side|350|A|L;Central e Loop|250|A|L;West Side|450|P|L;South Side|600|P|L;Southwest Side|250|R|M;Far Southeast Side|100|P|L'},
/* SVEZIA */
{id:'STO',cc:'SE',name:'Stoccolma',pop:.98,gs:.25,N:101,head:'parl',elaw:'pr3',unit:['Stadsdelsområde','stadsdelsområden'],govt:'stadsdelsnämndens ordförande',civ:2,lp:.5,
 d:'Älvsjö|45|R|R;Bromma|75|A|R;Enskede-Årsta-Vantör|105|S|L;Farsta|60|S|L;Hägersten-Liljeholmen|130|S|L;Hässelby-Vällingby|80|R|C;Kungsholmen|70|A|C;Norrmalm|70|A|C;Rinkeby-Kista|55|P|L;Skarpnäck|50|R|C;Skärholmen|35|P|L;Södermalm|130|U|L;Spånga-Tensta|40|P|L;Östermalm|75|A|R'},
{id:'GOT',cc:'SE',name:'Göteborg',pop:.6,gs:.2,N:81,head:'parl',elaw:'pr3',unit:['Stadsdel','stadsdelar'],govt:'stadsdelsnämndens ordförande',civ:2,lp:1,
 d:'Angered|55|P|L;Askim-Frölunda-Högsbo|85|R|C;Centrum|85|A|L;Lundby|80|S|C;Majorna-Linné|65|U|L;Norra Hisingen|65|R|R;Västra Göteborg|75|R|C;Västra Hisingen|55|I|L;Örgryte-Härlanda|85|S|C;Östra Göteborg|50|P|L'},
{id:'MMA',cc:'SE',name:'Malmö',pop:.35,gs:.12,N:61,head:'parl',elaw:'pr3',unit:['Stadsområde','stadsområden'],govt:'områdesnämndens ordförande',civ:2,lp:.8,
 d:'Centrum|40|A|L;Fosie|70|P|L;Hyllie|70|R|R;Husie|45|S|C;Limhamn-Bunkeflo|50|R|R;Kirseberg|15|S|L;Oxie|20|R|R;Södra Innerstaden|50|U|L;Västra Innerstaden|40|A|C;Rosengård|25|P|M'},
/* BELGIO */
{id:'BRU',cc:'BE',name:'Bruxelles',pop:1.2,gs:.2,N:89,head:'parl',elaw:'pr5',unit:['Comune','comuni'],govt:'bourgmestre',civ:4,lp:1.2,reg:['BR'],
 d:'Anderlecht|120|P|L;Auderghem|33|R|R;Berchem-Sainte-Agathe|25|R|C;Bruxelles-Ville|190|A|C;Etterbeek|48|U|L;Evere|42|S|C;Forest|56|S|L;Ganshoren|25|R|C;Ixelles|87|U|L;Jette|53|S|L;Koekelberg|22|S|L;Molenbeek-Saint-Jean|98|P|L;Saint-Gilles|50|U|L;Saint-Josse-ten-Noode|27|P|L;Schaerbeek|133|P|L;Uccle|84|A|R;Watermael-Boitsfort|25|R|L;Woluwe-Saint-Lambert|56|A|R;Woluwe-Saint-Pierre|42|A|R'},
{id:'ANR',cc:'BE',name:'Anversa',pop:.53,gs:.15,N:55,head:'parl',elaw:'pr5',unit:['Distretto','distretti'],govt:'districtsburgemeester',civ:5,lp:-.5,reg:['FL'],
 d:'Antwerpen|170|A|C;Berchem|43|S|L;Berendrecht-Zandvliet-Lillo|15|I|R;Borgerhout|46|P|L;Deurne|80|S|R;Ekeren|25|R|R;Hoboken|40|S|L;Merksem|45|S|R;Wilrijk|40|R|C'},
/* IRLANDA */
{id:'DUB',cc:'IE',name:'Dublino',pop:.59,gs:.35,N:63,head:'parl',elaw:'pr3',unit:['Area elettorale locale','aree elettorali'],govt:'councillor',civ:6,lp:1,
 d:'Artane-Whitehall|60|S|C;Ballyfermot-Drimnagh|63|P|L;Ballymun-Finglas|62|P|L;Cabra-Glasnevin|62|S|L;Clontarf|62|R|C;Kimmage-Rathmines|62|S|L;North Inner City|62|U|L;Pembroke|62|A|C;South East Inner City|62|A|L;South West Inner City|62|S|L'},
{id:'ORK',cc:'IE',name:'Cork',pop:.22,gs:.1,N:31,head:'parl',elaw:'pr3',unit:['Area elettorale locale','aree elettorali'],govt:'councillor',civ:6,lp:.6,
 d:'Cork City North East|45|S|C;Cork City North West|45|P|L;Cork City South Central|45|S|C;Cork City South East|45|A|R;Cork City South West|45|R|C'}
];
window.CITYX=CITY;
window.CITYMK=function(d){return mk3(d)};
const exp=Math.exp;
function mk3(d){
 const cc=d.cc,Cc=C[cc];if(!Cc)return;
 const rg=mulberry(hash(d.id));let used=new Set();const NP=NAMES[cc]||NAMES.IT;
 const nm=()=>{let n;do{n=NP[0][Math.floor(rg()*NP[0].length)]+' '+NP[1][Math.floor(rg()*NP[1].length)]}while(used.has(n));used.add(n);return n};
 const regsOk=d.reg||[];
 let parties=JSON.parse(JSON.stringify(Cc.parties)).filter(p=>!p.fixed&&(!p.only||(Array.isArray(p.only)?p.only:String(p.only).split(',')).some(x=>regsOk.includes(x))));
 parties.forEach(p=>{delete p.only});
 const real=parties.filter(p=>!p.np);
 /* quote locali: quelle nazionali spostate verso sinistra o destra dalla città */
 const mn=real.reduce((a,p)=>a+sc(p)*p.tgt,0)/real.reduce((a,p)=>a+p.tgt,0);const w={};real.forEach(p=>{const r=(hash(d.id+p.id)%1000)/1000-.5;w[p.id]=Math.max(.2,p.tgt)*exp(-.075*d.lp*(sc(p)-mn)+.25*r)});
 const CQ=(window.CITYQ||{})[d.id],CW=(window.CITYW||{})[cc],CX=(window.CITYX2||{})[d.id]||{};
 /* risultati comunali veri dove li abbiamo; altrimenti i pesi del voto locale */
 if(CQ)real.forEach(p=>w[p.id]=Math.max(.2,CQ[p.id]||.2));else if(CW)real.forEach(p=>w[p.id]*=CX[p.id]??CW[p.id]??1);
 const civ=CQ&&CQ.CIV!=null?CQ.CIV:d.civ;const tot=Object.values(w).reduce((a,b)=>a+b,0);const tgt={};real.forEach(p=>tgt[p.id]=+(w[p.id]/tot*(100-civ-2)).toFixed(2));
 const hasCiv=civ>0;
 /* lista civica collocata dal lato della città */
 const base=real.slice().sort((a,b)=>Math.abs(sc(a)-mn+d.lp*1.5)-Math.abs(sc(b)-mn+d.lp*1.5))[0];
 const civ0=JSON.parse(JSON.stringify(base));Object.assign(civ0,{id:'CIV',name:'Liste Civiche',fam:'Liste civiche del sindaco',color:'#2a9d8f',leader:nm(),ch:4.2,tgt:civ,seats:0});
 const parts=real.map(p=>{p.tgt=tgt[p.id];p.leader=nm();return p});
 if(hasCiv)parts.push(civ0);
 const alt=parties.find(p=>p.np&&p.id==='ALT');const altp=alt||{id:'ALT',name:'Altre liste',fam:'Liste minori',color:'#888',pos:[0,0,0],ch:2,np:true,tgt:2,seats:0};altp.tgt=2;altp.seats=0;altp.name='Altre liste';altp.fam='Liste minori';parts.push(altp);
 const N=Math.max(d.N,d.d.split(';').length);
 const sh={};parts.forEach(p=>{if(p.id!=='ALT')sh[p.id]=p.tgt});
 const thr=.03;const elig=Object.keys(sh).filter(p=>sh[p]>=thr*100);
 /* governo: il primo partito più i più vicini finché si supera la metà dei seggi */
 const pmId=elig.slice().sort((a,b)=>sh[b]-sh[a])[0];const P0=parts.find(p=>p.id===pmId);
 const dist=p=>Math.abs(sc(p)-sc(P0))+(p.id===pmId?-99:0);
 const order=elig.map(id=>parts.find(p=>p.id===id)).sort((a,b)=>dist(a)-dist(b));
 const G=[];let s=0;const sumE=elig.reduce((a,p)=>a+sh[p],0);order.forEach(p=>{if(s/sumE<=.5+(d.elaw==='comu'?-.12:.0)){G.push(p.id);s+=sh[p.id]}});
 const prem=d.elaw==='comu';const nWin=Math.round(.6*N);const wts={},ots={};elig.forEach(p=>(G.includes(p)?wts:ots)[p]=sh[p]);
 const seats={};if(prem){const a=largestRem(wts,nWin),b=largestRem(ots,N-nWin);elig.forEach(p=>seats[p]=(a[p]||0)+(b[p]||0))}else{const a=largestRem(Object.fromEntries(elig.map(p=>[p,sh[p]])),N);elig.forEach(p=>seats[p]=a[p]||0)}
 parts.forEach(p=>p.seats=seats[p.id]||0);
 const gs=elig.filter(p=>G.includes(p)&&seats[p]>0);
 const gov={pm:pmId,cab:gs.filter(p=>p!==pmId).slice(0,3),sup:gs.filter(p=>p!==pmId).slice(3),sat:50};
 if(!prem){const sm=gs.reduce((a,p)=>a+seats[p],0);if(sm*2<=N){/* aggiungi finché maggioranza */const rest=elig.filter(p=>!gs.includes(p)).sort((a,b)=>dist(parts.find(x=>x.id===a))-dist(parts.find(x=>x.id===b)));let t=sm;rest.forEach(p=>{if(t*2<=N){gov.sup.push(p);t+=seats[p]}})}}
 const rids=d.d.split(';').map((x,i)=>d.id[0]+(i+1));const dl=D(d.d);
 const rs=largestRem(Object.fromEntries(dl.map((r,i)=>[rids[i],r[1]])),N);
 const regions=dl.map((r,i)=>{const mix={};r[2].split('').forEach(t=>Object.entries(TY[t]||{}).forEach(([k,v])=>mix[k]=(mix[k]||1)*v));
  const b={};parts.forEach(p=>{if(p.np)return;const s0=sc(p);const s1=s0-mn;let v=-(LEANV[r[3]]||0)*.09*s1;r[2].split('').forEach(t=>{if(t==='A')v+=.03*s1;if(t==='U')v-=.04*s1;if(t==='P')v+=.03*Math.abs(s1);if(t==='I')v+=.02*s1});b[p.id]=+v.toFixed(3)});
  return {id:rids[i],name:r[0],seats:rs[rids[i]],mix,b}});
 const regColor={};regions.forEach(r=>{let best=null,bv=-1e9;parts.forEach(p=>{if(p.np)return;const v=Math.log(p.tgt+.1)+(r.b[p.id]||0)*3;if(v>bv){bv=v;best=p.id}});regColor[r.id]=best});
 const cols=Math.ceil(Math.sqrt(regions.length));const map={};regions.forEach((r,i)=>map[r.id]=[i%cols,Math.floor(i/cols)]);
 const pids=parts.map(p=>p.id);
 const rel={...(REL0[cc]||{})};if(hasCiv)parts.filter(p=>!p.np&&p.id!=='CIV').forEach(p=>{const dd=Math.abs(sc(p)-sc(civ0));rel['CIV-'+p.id]=Math.round(Math.max(-55,Math.min(55,48-14*dd)))});
 const popm={};const P0pop=Cc.pop;Object.keys(P0pop).forEach(k=>popm[k]=P0pop[k]);
 Object.assign(popm,{gio:popm.gio*1.3,stu:popm.stu*1.5,cet:popm.cet*1.25,imp:popm.imp*1.1,pre:popm.pre*1.2,pen:popm.pen*.85,rur:popm.rur*.15,agr:popm.agr*.1});{const s2=Object.values(popm).reduce((a,b)=>a+b,0);Object.keys(popm).forEach(k=>popm[k]/=s2)}
 const natPop=(CAL2[cc]&&CAL2[cc].pop)||60;
 const cdef={...(CONST_DEF[cc]||{}),head:d.head,premier:'parl',sen:'none',constr:false,quorum:true};
 const key='cc'+d.id;
 if(prem)ELAWS[key]={name:'Legge comunale con premio di maggioranza',desc:'Soglia del 3%. Alla lista o coalizione del sindaco va il 60% dei seggi del consiglio.',uni:0,thr:.03,method:'dhondt',pr:'national',prem:{thr:.4,b:[Math.round(N*.3),0],cap:[Math.round(N*.6),0]}};
 const elaw=prem?key:d.elaw;
 const T={rel,map,cities:null,lagg:[],names:NAMES[cc],papers:[[d.name+' Oggi',0],['Il Giornale di '+d.name,5],[d.name+' Libera',-5],['Economia '+d.name,2,1]],poll:PNAMES[cc],union:UNION[cc],indus:INDUS[cc],fp:FPBASE[cc],turn:TURN[cc],ep:0,tax:TAXS[cc],prison:PRISON[cc],defb:DEFB[cc],
  ccn:{a:'Il',n:'Tribunale amministrativo'},ccp:CCP[cc],ret:RET_AGE[cc],topr:TOPR[cc],unit:d.unit,cdef,cproc:'Lo statuto della città si modifica con la maggioranza assoluta del consiglio. Nel gioco: la maggioranza dei consiglieri.',
  size:[Math.round(N*.7),Math.round(N*1.3)],salmin:PAR.salmin[cc],k:d.pop/natPop,pAvg:CALD[cc].pAvg,medNet:CALD[cc].medNet,cons:CALD[cc].cons,pop:d.pop,elopt:[elaw,'pr3','pr5','dhondt']};
 const coal=[gov.pm?[gov.pm,...gov.cab,...gov.sup]:[]];const restIds=pids.filter(p=>!coal[0].includes(p));restIds.forEach(p=>coal.push([p]));
 const eb=Cc.econ;
 mkCountry(d.id,{core:{name:d.name,short:'Consiglio comunale',chamber:'Consiglio comunale di '+d.name,seats:N,gdp:Math.round(Cc.gdp*d.gs),instab:1,rating:0,elaw,thr:.03,term:5,elecT:[5,6,7,9,11,13][hash(d.id)%6],pmTitle:'Sindaco',sys:'Città di '+d.name+': consiglio di '+N+' seggi, '+(d.head==='pres'?'sindaco eletto direttamente':'sindaco scelto dalla maggioranza consiliare')+', '+regions.length+' '+d.unit[1]+' con i loro nomi reali.',bicam:false,city:true,cc,pop:popm,
  econ:{...eb,debt:4,gpot:eb.gpot,u:eb.u},
  spend:{san:.45,ist:.35,pen:.1,wel:.65,inf:.55,dif:.13,alt:.8},tax:{tl:.8,ti:.35,iva:.5,pat:1.2,tal:.4}},
  regions,parties:parts,regColor,rcal:[{t:[5,6,7,9,11,13][hash(d.id)%6],r:rids}],rcyc:20,gov,veto:{},t:T,
  ld:(()=>{const o={};parts.forEach(p=>{const s=(LD[cc]||{})[p.id]||Object.values(LD[cc]||{})[0]||{};o[p.id]={...s,home:rids[hash(d.id+p.id)%rids.length],bio:'Capogruppo e candidato di punta in consiglio comunale a '+d.name+'.'}});return o})()},cc);
 const c=C[d.id];['chamber2','seats2','sva','est','edp','semi','landGov'].forEach(k=>delete c[k]);c.coal=coal;
 delete CITIES[d.id];const ix=BASEC.indexOf(d.id);if(ix>=0)BASEC.splice(ix,1);
 GOVT[d.id]=d.govt;COURT[d.id]='tribunale amministrativo';UNIT[d.id]=d.unit;
}
const bad=[];CITY.forEach(d=>{try{mk3(d)}catch(e){bad.push(d.id+':'+e.message)}});
window.CITYBAD=bad;
const ALLC=['MIL','ROM','NAP','TOR','BOL','FIR','GEN'].concat(CITY.map(d=>d.id)).filter(k=>C[k]);
window.CITYIDS=ALLC;
const BYCC={};ALLC.forEach(k=>{const cc=C[k].cc||'IT';(BYCC[cc]=BYCC[cc]||[]).push(k)});
window.cityButtons=()=>Object.keys(BYCC).map(cc=>`<div class="lbl" style="margin-top:8px;opacity:.8">${C[cc].name}</div><div class="opts">${BYCC[cc].map(k=>{const c=C[k];return `<button class="btn ${SETUP.cid===k?'on':''}" data-a="setc" data-v="${k}"><b>${c.name}</b><span>${c.seats} seggi · ${c.regions.length} ${UNIT[k][1]}</span></button>`}).join('')}</div>`).join('');
Object.keys(BYCC).forEach(cc=>C[cc].cityIds=BYCC[cc]);
/* Italia: il campo cc c'è già nelle sette città di more62 */
['MIL','ROM','NAP','TOR','BOL','FIR','GEN'].forEach(k=>{if(C[k])C[k].cc='IT'});

/* ---- leggi comunali: tante e reali ---- */
const G={g:'gio',l:'lav',c:'cet',p:'pen',i:'imp',r:'rur',s:'stu',e:'pre',d:'dip',a:'agr'};
const gx=s=>{const o={};s.split(' ').forEach(t=>{if(t)o[G[t[0]]]=+t.slice(1)});return o};
const LAW=[];
/* L(cc, id, nome, categoria, descrizione, e, v, effetti, costo|-ricavo) */
const L=(cc,id,name,cat,d,e,v,g,c)=>LAW.push({id:'c'+(cc||'x')+'_'+id,cc:cc?[cc]:null,name,cat,d,pos:{e,v},g:gx(g),loc:1,...(c<0?{rev:-c}:{cost:c})});
/* generiche (tutte le città) */
const A=(id,name,cat,d,e,v,g,c)=>L(null,id,name,cat,d,e,v,g,c);
A('ricarica','Colonnine di ricarica per auto elettriche','amb','Rete pubblica di ricarica nei parcheggi e nelle strade.',0,-2,'g2 c2 i2 s1 p-1',.012);
A('carsh','Car sharing elettrico comunale','amb','Flotta di auto condivise a emissioni zero.',0,-2,'g3 s2 c1 i-1',.008);
A('bigl','Biglietto unico integrato per tutti i mezzi','inf','Un solo titolo per bus, tram, metro e treni locali.',-1,-1,'g3 l3 s3 p2 c1',.014);
A('abbgr','Trasporto pubblico gratuito per giovani e anziani','soc','Abbonamento a costo zero per under 14 e over 70.',-2,-1,'g3 p4 s3 l2 e3',.025);
A('ztlnot','Limitazioni del traffico nelle ore notturne','amb','Accesso regolato al centro dopo l’ora di cena.',0,-1,'c2 p1 i-1 g-1',.002);
A('led','Illuminazione a led e risparmio energetico','amb','Lampioni intelligenti, bollette più leggere.',-1,-2,'c2 i1 g1',.012);
A('orti','Orti urbani e giardini condivisi','amb','Aree comunali affidate ai cittadini.',-1,-2,'g2 p3 c2 s2',.004);
A('agri','Mercati contadini e filiera corta','eco','Spazi comunali per vendere direttamente dai produttori.',0,-1,'c2 a3 r2 p1',.004);
A('acqpub','Fontanelle e acqua pubblica gratuita','amb','Casette dell’acqua e fontane in ogni quartiere.',-1,-2,'g2 c2 p2 l2',.006);
A('cani','Aree cani e anagrafe canina','amb','Aree recintate, regole e controlli sui microchip.',0,-1,'p3 c2 r1',.003);
A('ludopatia','Stretta sulle slot machine vicino alle scuole','sic','Distanza minima e orari ridotti per sale giochi.',-1,3,'p3 c2 l2 e1 d-1',.001);
A('unioni','Registro comunale delle unioni civili e dei testamenti biologici','dir','Registri aperti agli sportelli anagrafici.',-1,-4,'g3 s3 c2 p-3 r-3',.001);
A('antiviol','Centri antiviolenza e case rifugio','soc','Finanziamento a rete di accoglienza e sportelli.',-2,-3,'g2 l2 c2 s2 p1',.01);
A('centriest','Centri estivi comunali a prezzo calmierato','ist','Posti per i bambini nelle settimane senza scuola.',-2,0,'l4 g3 c2 e3',.012);
A('biblio','Biblioteche aperte fino a tardi','ist','Orari lunghi e spazi per lo studio.',-1,-2,'g3 s4 c2 p1',.006);
A('wifi','Wi-Fi gratuito nelle piazze e nei mezzi pubblici','inf','Connessione libera nei luoghi pubblici.',0,0,'g3 s3 c1 l1',.006);
A('videoai','Videosorveglianza intelligente con analisi automatica','sic','Telecamere collegate alla centrale operativa.',1,4,'p3 c2 i1 g-3 s-3',.012);
A('parchirosa','Parcheggi per donne in gravidanza e disabili','soc','Più posti riservati e controllati.',-1,0,'p3 c2 l1',.002);
A('taxi','Nuove licenze taxi e regole per le app di trasporto','eco','Più licenze, regole per Uber e simili.',1,0,'g2 c2 l-2 i1',.003);
A('monop','Regole per i monopattini in sharing','inf','Parcheggi obbligatori, targa e limite di velocità.',0,0,'g1 c1 p2 s-1',.002);
A('orari','Orari degli uffici comunali allargati e prenotazione online','eco','Sportelli aperti la sera e il sabato.',1,0,'l2 i2 c2 g2 d-1',.006);
A('sportcasa','Sportello casa e antisfratto','soc','Consulenza legale e mediazione per inquilini e proprietari.',-2,-1,'l3 e3 g3 i-1',.005);
A('alstud','Alloggi comunali per studenti fuori sede','soc','Residenze universitarie e canoni agevolati.',-2,-1,'g3 s5 e2 p-1',.018);
A('alloggifo','Alloggi comunali per forze dell’ordine e infermieri','soc','Case a prezzo calmierato per chi presta servizio.',-1,0,'p2 c2 l3 d3',.015);
A('efficient','Efficientamento energetico di scuole e uffici comunali','amb','Cappotti termici, pompe di calore e riduzione dei consumi.',-1,-2,'c2 i1 g2 d1',.025);
A('teleris','Teleriscaldamento di quartiere','inf','Rete di calore per nuovi quartieri e condomini.',0,-1,'c2 p1 i1',.03);
A('tariffapunt','Tariffa puntuale sui rifiuti: paga chi produce','amb','Si paga in base ai rifiuti indifferenziati.',1,-1,'c2 g1 p-1 l-1 r-1',-.003);
A('repair','Repair café, mercatini dell’usato e riuso','amb','Spazi comunali per riparare e scambiare.',-1,-2,'g2 s2 p2 c1',.003);
A('tettiverdi','Tetti verdi e pareti vegetali obbligatori per i nuovi edifici','amb','Contro le isole di calore.',-1,-3,'g2 s2 c2 i-2',.002);
A('zanzara','Piano contro zanzara tigre e disinfestazione','sic','Interventi pubblici e controllo dei focolai.',0,0,'p3 c2 l1 r1',.004);
A('cremaz','Più forni crematori e cimiteri','soc','Servizi cimiteriali ampliati.',0,0,'p3 c1 l1',.008);
A('bagni','Bagni pubblici gratuiti nelle zone turistiche','soc','Servizi igienici aperti e puliti.',0,0,'p2 c2 i2 g1',.004);
A('notte','Sindaco della notte e piano della vita notturna','eco','Regole condivise tra locali, residenti e trasporti notturni.',1,-1,'g3 s2 i2 p-2 c0',.003);
A('playgr','Parchi giochi inclusivi','soc','Giochi accessibili ai bambini con disabilità.',-1,-1,'g1 c2 p2 l2',.006);
A('scuoleapt','Scuole aperte il pomeriggio per attività e sport','ist','Palestre e aule a disposizione di famiglie e associazioni.',-1,-1,'g3 l3 c2 e3',.01);
A('piedibus','Piedibus e percorsi sicuri casa-scuola','ist','Genitori e volontari accompagnano i bambini a piedi.',-1,-2,'g2 c3 l2',.002);
A('mensebio','Mense scolastiche biologiche e a chilometro zero','ist','Più prodotti locali nei refettori.',-1,-2,'g2 c3 a2 r2 l1',.01);
A('doposcu','Doposcuola gratuito per le famiglie con redditi bassi','ist','Aule, educatori e aiuto compiti.',-2,-1,'l4 e5 g2 p1',.012);
A('portier','Portierato di quartiere e custodi sociali','soc','Figure di riferimento per i condomini popolari.',-2,-1,'p4 l2 e3 c1',.008);
A('coopcom','Cooperative di comunità e botteghe sociali','eco','Sostegno ai servizi locali gestiti dagli abitanti.',-1,-1,'p2 r3 l2 c1',.004);
A('exarea','Rigenerazione di ex caserme e aree dismesse','inf','Recupero di grandi spazi per case, uffici e parchi.',0,-1,'g2 i3 l2 c2',.05);
A('sportinf','Palestre di quartiere e piscine comunali','ist','Strutture sportive aperte a tutti.',-1,0,'g3 l2 p2 c1 s2',.02);
A('muniapp','App del comune per segnalazioni e servizi','eco','Buche, rifiuti e pratiche da telefono.',1,0,'g3 i2 c2 d-1',.005);
A('pnrr','Cantieri accelerati con i fondi di ripresa','inf','Gare più rapide e controlli sui tempi.',1,0,'i3 l3 c1 d-1',.01);
A('pedibici','Corsie preferenziali e semafori intelligenti','inf','Più fluidità per bus e taxi.',1,0,'l2 i2 c1 g1',.008);
A('sosta','Strisce blu: più posti a pagamento e tariffa per residenti','eco','Sosta regolata nei quartieri centrali.',1,0,'c1 i-2 g-1 p-1 r-2',-.01);
A('multe','Più controlli e autovelox contro le infrazioni','sic','Telecamere e pattuglie sulle strade a rischio.',1,2,'p2 c2 l-1 i-1',-.006);
A('anagrcitt','Cittadinanza onoraria e corsi civici per i nuovi residenti','dir','Cerimonie e percorsi di integrazione.',-1,-2,'g2 s2 c1 p-1 r-1',.002);
A('consulta','Consulta giovanile e dei bambini','dir','Spazi di partecipazione per i minorenni.',-1,-2,'g3 s3 p1',.001);
A('seconde','Imposta più alta sugli immobili sfitti','eco','Sovrattassa sulle case vuote.',-1,-1,'l2 g2 e2 c-1 i-2',-.012);
/* ITALIA */
L('IT','areab','Area B: stop ai diesel più vecchi nella città','amb','Divieto di circolazione per auto vecchie e inquinanti su tutto il territorio comunale.',0,-2,'g2 s2 c1 l-3 i-3 r-3',.004);
L('IT','ordzona','Ordinanza zone rosse e Daspo urbano','sic','Allontanamento di chi crea disordine in stazioni e piazze.',1,4,'p4 c2 r2 i2 g-3 s-3',.002);
L('IT','bonusbebe','Bonus bebè comunale','soc','Contributo per ogni nuovo nato residente.',-1,2,'g2 l3 e3 p1',.008);
L('IT','tosap','Esenzione Cosap per negozi di vicinato','eco','Niente canone di suolo pubblico per i piccoli esercizi.',1,0,'i3 c1 l1',-.006);
L('IT','trasparea','Albo dei beni confiscati affidati al terzo settore','dir','Case e locali sottratti alle mafie restituiti alla comunità.',-1,-1,'g2 s3 c2 p2',.004);
L('IT','pedonlung','Pedonalizzazione dei lungomare e dei lungofiume','amb','Passeggiate libere dalle auto.',-1,-2,'g2 c2 s2 i-1 p-1',.01);
L('IT','mattei','Tavolo con le partecipate per tariffe e investimenti','eco','Patto con le multiutility su acqua, gas e rifiuti.',0,0,'c2 i2 l1',.003);
/* FRANCIA */
L('FR','zfe','Zone à faibles émissions (ZFE)','amb','Accesso limitato ai veicoli più inquinanti secondo l’adesivo Crit’Air.',0,-2,'g2 s2 c1 l-3 i-3 r-3',.004);
L('FR','velib','Piano bici: Vélib’ e piste ciclabili protette','amb','Reti ciclabili e bike sharing comunale.',-1,-3,'g4 s4 c3 i-1 r-1 p-1',.02);
L('FR','cours','Cortili scolastici verdi e “oasi” fresche','amb','Scuole trasformate in rifugi dal caldo.',-1,-3,'g2 c3 l2 s1',.012);
L('FR','encadr','Encadrement des loyers: tetto agli affitti','soc','Canoni massimi per quartiere e per tipo di alloggio.',-3,-1,'g3 l4 s4 e4 i-3',.003);
L('FR','requis','Requisizione di alloggi vuoti per emergenza','soc','Uso temporaneo di edifici abbandonati per chi non ha casa.',-3,-2,'l3 e4 g2 i-4',.006);
L('FR','polmuni','Polizia municipale armata e rafforzata','sic','Più agenti con armi letali e telecamere.',1,4,'p4 c2 i2 r2 g-3 s-3',.015);
L('FR','cantbio','Mense scolastiche bio e menù vegetariano','ist','Cibo locale e un piatto vegetariano a settimana.',-1,-3,'g2 c3 a2 p-1',.01);
L('FR','berges','Piétonnisation delle rive e delle strade centrali','amb','Chiusura al traffico di strade lungo la Senna.',-1,-3,'g3 s3 c2 i-2 p-1 r-2',.008);
L('FR','budgetpart','Budget participatif: i cittadini scelgono i progetti','dir','Quota del bilancio decisa con voto online.',-1,-2,'g3 s3 c2 p1',.006);
L('FR','regie','Régie publique de l’eau','eco','Gestione pubblica dell’acquedotto cittadino.',-2,-1,'l3 c2 p3 i-2',.012);
L('FR','sejour','Aumento della taxe de séjour','eco','Gli ospiti pagano di più, gettito ai servizi.',-1,0,'l1 c1 i-3',-.012);
L('FR','gratj','Trasporti gratuiti per i giovani','soc','Abbonamenti a costo zero per i minori di 26 anni.',-2,-1,'g4 s4 l2 p-1',.02);
/* GERMANIA */
L('DE','mietendeckel','Mietendeckel: congelamento degli affitti','soc','Tetto e blocco dei canoni nelle abitazioni esistenti.',-4,-1,'g3 l4 s4 e4 i-4 c-1',.004);
L('DE','enteign','Esproprio dei grandi gruppi immobiliari','soc','Socializzazione di appartamenti di società con oltre 3.000 alloggi.',-5,-2,'l3 e4 g3 i-5 c-3',.05);
L('DE','kita','Asilo nido gratuito e posto garantito','ist','Nessuna retta e posto assicurato in ogni quartiere.',-2,-1,'g4 l4 c2 e3',.04);
L('DE','dticket','Sconto sul Deutschlandticket e abbonamento sociale','soc','Biglietto a 29 euro per i redditi bassi.',-2,-1,'g3 l3 s3 e4 p2',.015);
L('DE','umwelt','Umweltzone: zona ambientale con bollino','amb','Accesso solo ai veicoli con bollino verde.',0,-2,'g2 s2 c1 l-3 i-3',.003);
L('DE','radent','Referendum ciclabile (Radentscheid): piste protette','amb','Pista ciclabile su ogni strada principale.',-1,-3,'g4 s4 c3 l-1 i-2',.02);
L('DE','videoue','Videosorveglianza nei luoghi a rischio','sic','Telecamere nelle stazioni e nelle piazze.',1,3,'p3 c2 i2 g-3 s-3',.008);
L('DE','verpack','Tassa sugli imballaggi monouso','amb','Contributo sui contenitori da asporto.',0,-2,'g2 c2 i-2 l-1',-.004);
L('DE','sozti','Biglietto sociale per il trasporto locale','soc','Tariffa ridotta per beneficiari di sussidi.',-2,-1,'l3 e4 p2 g2',.01);
L('DE','autofrei','Strade senza auto nel centro (Friedrichstraße)','amb','Pedonalizzazione di assi commerciali.',-1,-3,'g3 s3 c2 i-2 p-1',.006);
/* SPAGNA */
L('ES','zbe','Zonas de Bajas Emisiones e Madrid Central','amb','Limitazioni per i veicoli senza etichetta ambientale.',0,-2,'g2 s2 c1 l-3 i-3 r-3',.005);
L('ES','superilles','Superilles: isolati senza traffico','amb','Gruppi di nove isolati chiusi al traffico di attraversamento.',-1,-3,'g3 s3 c2 i-2 p-1 r-2',.02);
L('ES','vut','Regolazione degli appartamenti turistici','soc','Stop a nuove licenze e quote massime per zona.',-3,-1,'g3 l3 s3 e3 i-4',.002);
L('ES','tasturis','Tassa turistica comunale','eco','Supplemento per i pernottamenti.',-1,0,'l1 c1 i-3',-.012);
L('ES','bonotrans','Bono social di trasporto','soc','Abbonamenti agevolati per redditi bassi, giovani e anziani.',-2,-1,'g3 l3 p4 s3',.014);
L('ES','plazas','Plan Barrios: rigenerazione dei quartieri popolari','inf','Interventi su piazze, case e servizi.',-2,-1,'l4 e4 p3 g2 c1',.04);
L('ES','sinhogar','Piano contro il sinhogarismo','soc','Centri di accoglienza e accompagnamento sociale.',-2,-2,'l1 e3 g2 c-1',.01);
L('ES','policia','Più agenti di polizia locale','sic','Assunzioni e pattuglie di quartiere.',1,3,'p3 c2 i2 g-2',.015);
L('ES','cheque','Cheque guardería: aiuti per asili e scuole infantili','ist','Sostegno economico alle famiglie.',-1,0,'g3 l3 c2 e2',.01);
/* REGNO UNITO */
L('UK','ulez','Ultra Low Emission Zone (ULEZ)','amb','Tassa giornaliera per i veicoli più inquinanti.',0,-3,'g2 s2 c1 l-3 i-3 r-3',-.015);
L('UK','congcharge','Congestion Charge più esteso','amb','Pedaggio per entrare con l’auto nell’area centrale.',0,-2,'g2 s2 c1 i-3 l-1 r-2',-.02);
L('UK','freemeals','Pasti scolastici gratuiti per tutti gli alunni delle elementari','ist','Mensa gratuita universale.',-3,-1,'l4 e5 g2 p1',.012);
L('UK','selective','Licenze obbligatorie per i proprietari di case in affitto','soc','Standard minimi per gli alloggi privati.',-3,-1,'g3 l3 s3 e4 i-3',.004);
L('UK','ltn','Low Traffic Neighbourhoods','amb','Strade residenziali chiuse al traffico di scorciatoia.',-1,-2,'g2 c2 p-1 r-2 i-2',.006);
L('UK','night','Night Czar e metropolitana notturna','eco','Servizio di trasporto e regole per la vita notturna.',1,-1,'g4 s3 i2 l2 p-2',.012);
L('UK','cil','Community Infrastructure Levy ampliata','eco','Contributo degli sviluppatori per i servizi locali.',-1,0,'l1 c1 i-3',-.01);
L('UK','rates','Sgravi sulle business rates per i negozi di quartiere','eco','Meno tasse locali per i piccoli esercizi.',2,0,'i3 c1 l1',.008);
L('UK','bee','Franchising dei bus (Bee Network)','inf','Rete di autobus a gestione pubblica.',-2,-1,'l4 g3 s3 p2 c1 i-1',.03);
L('UK','housefirst','Housing First contro i senzatetto','soc','Casa prima di tutto, poi i servizi.',-2,-2,'l1 e3 g2 c-1',.012);
/* PAESI BASSI */
L('NL','toerist','Aumento della toeristenbelasting','eco','Imposta di soggiorno più alta.',-1,0,'l1 c1 i-3',-.014);
L('NL','airbnb','Limite di 30 notti per gli affitti turistici','soc','Tetto alle notti all’anno per appartamento.',-2,-1,'g3 l3 s3 e3 i-3',.002);
L('NL','zeroe','Zero-emissiezone nel centro','amb','Solo veicoli senza emissioni nel centro storico.',0,-3,'g2 s2 c2 l-3 i-3 r-3',.006);
L('NL','fiets','Fietsstad: corsie e parcheggi per biciclette','amb','Parcheggi bici e strade ciclabili.',-1,-3,'g3 s3 c3 i-1 r-1',.02);
L('NL','sociaal','40% di edilizia sociale nei nuovi quartieri','soc','Quota obbligatoria nei nuovi progetti.',-3,-1,'l4 g3 s3 e4 i-4',.006);
L('NL','parkeer','Tariffe di sosta più alte e permessi ai residenti','eco','Sosta più cara in centro.',1,0,'c1 i-2 g-1 r-2',-.01);
L('NL','kindpak','Pacchetto per i bambini in povertà','soc','Aiuti per scuola, sport e cultura.',-2,-1,'l3 e5 g2',.008);
L('NL','coffee','Regolamentazione dei coffeeshop e sperimentazione','sic','Licenze, orari e zone.',-1,-3,'g3 s3 p-2 c-1',.001);
/* POLONIA */
L('PL','sct','Strefa Czystego Transportu: zona a trasporti puliti','amb','Divieto per i veicoli più vecchi nel centro.',0,-2,'g2 s2 c1 l-3 i-3 r-3',.005);
L('PL','budobyw','Budżet obywatelski','dir','Quota del bilancio scelta dai residenti.',-1,-2,'g3 s3 c2 p1',.006);
L('PL','kartam','Karta Mieszkańca con sconti e trasporti gratuiti ai residenti','soc','Tessera per chi paga le tasse in città.',-1,0,'g3 l3 p3 s3 c1',.012);
L('PL','zlobki','Asili nido gratuiti','ist','Più posti e zero rette.',-2,-1,'g4 l4 c2 e3',.025);
L('PL','smog','Sostituzione delle caldaie a carbone contro lo smog','amb','Contributi per passare a pompe di calore e gas.',-1,-2,'g2 p3 c1 l2 r-1',.03);
L('PL','invitro','Programma comunale di fecondazione assistita','soc','Rimborsi per le coppie in difficoltà.',-1,-4,'g2 c2 p-3 r-3 l2',.004);
L('PL','podworka','Rinnovo dei cortili e delle corti dei palazzi','inf','Restauro e verde nei cortili.',-1,-1,'p3 c2 l3 g2',.018);
L('PL','metro3','Terza linea della metropolitana (M3)','inf','Linea M3 e prolungamenti.',0,0,'g3 l3 i3 s3 c2',.09);
/* GRECIA */
L('GR','megaper','Grande passeggiata: pedonalizzazione del centro storico','amb','Collegamento pedonale dei siti storici.',0,-2,'g2 c2 i2 s2 p-1',.012);
L('GR','dimastin','Polizia municipale potenziata','sic','Più agenti per sicurezza e decoro.',1,3,'p3 c2 i2 r1 g-2',.01);
L('GR','omonia','Riqualificazione di piazza Omonia e del centro','inf','Rigenerazione del cuore commerciale.',1,0,'i4 c2 g2 l2 p1',.03);
L('GR','parop','Rilancio dei mercati del centro e del turismo','eco','Bandi per negozi storici e itinerari.',1,0,'i3 c2 l1 p1',.01);
L('GR','paidik','Asili comunali gratuiti per le famiglie','ist','Posti negli asili del comune.',-2,0,'g3 l4 c2 e3',.015);
L('GR','sosioko','Emporio sociale e mense per i poveri','soc','Distribuzione di cibo e beni di prima necessità.',-2,-1,'l2 e5 p3 g1',.008);
/* PORTOGALLO */
L('PT','juntas','Più poteri alle juntas de freguesia','dir','Deleghe su manutenzioni e servizi di prossimità.',0,0,'p2 r2 c1 l1',.005);
L('PT','alojam','Stretta sugli alojamentos locais nel centro','soc','Stop a nuove licenze turistiche nelle zone più cariche.',-2,-1,'g3 l3 s3 e3 i-4',.002);
L('PT','rendac','Habitação a Custos Controlados: case a canone calmierato','soc','Alloggi comunali per la classe media.',-2,-1,'g4 l3 s3 e3 i-1',.03);
L('PT','passe','Passe gratuito per i giovani e abbonamenti agevolati','soc','Trasporti a costo ridotto o zero.',-2,-1,'g4 s4 l2 p3',.02);
L('PT','tuk','Regolamentazione di tuk-tuk e traffico turistico','eco','Limiti e licenze nel centro storico.',0,0,'c2 p1 i-1 l1',.002);
/* AUSTRIA */
L('AT','wohnb','Wiener Wohnbau: nuove case comunali (Gemeindebau)','soc','Costruzione di alloggi pubblici.',-3,-1,'l4 g3 e4 s3 i-2',.04);
L('AT','jahres','Abbonamento annuale ai mezzi a 365 euro','soc','Un euro al giorno per tutti i mezzi urbani.',-2,-1,'g3 l4 s3 p3 c2',.025);
L('AT','kinderg','Asilo gratuito (Gratis-Kindergarten)','ist','Niente rette nelle strutture comunali.',-2,-1,'g4 l4 c2 e3',.025);
L('AT','coolst','Strade fresche, ombra e fontane (Coole Zonen)','amb','Misure contro il caldo estremo.',-1,-2,'g2 p3 c2 l1',.012);
L('AT','parkpick','Parkpickerl esteso: sosta regolata in tutta la città','eco','Parcheggio a pagamento in tutti i quartieri.',0,0,'c1 i-2 r-2 g-1',-.008);
L('AT','bauordn','Nuove regole edilizie per i quartieri dismessi','inf','Piani per i quartieri in sviluppo.',0,-1,'i3 g2 l2 c1',.02);
/* CANADA */
L('CA','transit','Più bus e tram: finanziamento delle linee','inf','Frequenze maggiori e corsie riservate.',-2,-1,'l4 g3 s3 p2 c1',.04);
L('CA','rentctl','Controllo degli affitti e tetto agli sfratti','soc','Limiti agli aumenti dei canoni.',-3,-1,'g3 l4 s4 e4 i-4',.003);
L('CA','hous','Piano alloggi accessibili e affordable housing','soc','Nuove case a prezzo calmierato.',-2,-1,'g3 l4 e4 i-1',.04);
L('CA','vacancy','Tassa sulle case vuote (Vacancy Tax)','eco','Imposta sugli immobili lasciati sfitti.',-2,-1,'l2 g2 e2 i-3 c-1',-.012);
L('CA','bike','Piste ciclabili protette','amb','Rete ciclabile sicura.',-1,-3,'g3 s3 c3 i-1 r-1',.02);
L('CA','safe','Piano per la sicurezza di strade e quartieri (Vision Zero)','sic','Limiti di velocità e interventi su incroci pericolosi.',0,0,'g1 c2 p3 l2',.012);
L('CA','hom','Alloggi per i senzatetto e rifugi invernali','soc','Posti letto e servizi.',-2,-2,'l1 e4 g2 c-1',.015);
/* GIAPPONE */
L('JP','kodo','Sussidi per la cura dei bambini e per gli asili (taiki jido)','ist','Più posti negli asili e contributi alle famiglie.',-1,0,'g4 l4 c2 e3',.03);
L('JP','bousai','Piano antisismico e per le alluvioni','inf','Edifici più sicuri e rifugi.',0,0,'p4 c3 l2 g1 i1',.05);
L('JP','koreika','Servizi per gli anziani (kaigo) e comunità locali','soc','Assistenza e centri di quartiere.',-1,0,'p5 c2 l2',.03);
L('JP','jyutaku','Riqualificazione dei quartieri di legno (mokumitsu)','inf','Strade più larghe e case più sicure.',0,0,'p3 c2 l3 i2',.025);
L('JP','tourism','Accoglienza turistica e Olimpiadi dei quartieri','eco','Servizi di accoglienza e promozione.',1,0,'i3 c2 g1 l1',.012);
L('JP','jizokumirai','Piano per la natalità (shōshika taisaku)','soc','Contributi per famiglie con più figli.',-1,2,'g3 l3 e2 p1',.02);
/* STATI UNITI */
L('US','policing','Piano di sicurezza: assunzioni nel dipartimento di polizia','sic','Più agenti e pattuglie a piedi.',1,3,'p4 c2 i2 r1 g-2 s-2',.025);
L('US','defund','Riallocazione di fondi dalla polizia ai servizi sociali','sic','Interventi con operatori sociali al posto degli agenti.',-3,-3,'g3 s3 l1 e3 p-3 i-2',.008);
L('US','congpr','Congestion pricing: pedaggio per entrare nel centro','amb','Tariffa per i veicoli nelle ore di punta.',0,-2,'g2 s2 c1 i-3 l-1 r-2',-.03);
L('US','rentstab','Rent stabilization: stabilizzazione degli affitti','soc','Limiti agli aumenti per gli appartamenti regolamentati.',-4,-1,'g3 l4 s4 e5 i-4',.004);
L('US','buspri','Corsie preferenziali per autobus e metropolitana più frequente','inf','Più servizio e mezzi più veloci.',-1,-1,'l4 g3 s3 e2 c1 i-1',.04);
L('US','cityid','Documento d’identità municipale per tutti i residenti','dir','Carta comunale accessibile a chiunque viva in città.',-2,-3,'g2 s2 e3 p-2 r-3',.002);
L('US','sanct','Città santuario: limiti alla collaborazione con le autorità federali','dir','I servizi locali non verificano lo status migratorio.',-2,-5,'g2 s3 e3 p-3 r-4 i-1',.001);
L('US','busgv','Mense gratuite e programmi estivi per i giovani','ist','Pasti e attività per tutti gli studenti.',-2,-1,'g3 l4 e5 c1',.02);
/* SVEZIA */
L('SE','bil','Trängselskatt: tassa di congestione','amb','Tariffa variabile per entrare in centro.',0,-2,'g2 s2 c1 i-3 l-1 r-2',-.02);
L('SE','forskola','Asilo infantile comunale con posti garantiti','ist','Posti garantiti entro quattro mesi.',-2,0,'g4 l4 c2 e3',.03);
L('SE','allm','Alloggi pubblici (allmännyttan) e nuove costruzioni','soc','Più case di proprietà comunale.',-3,-1,'l4 g3 s3 e4 i-3',.04);
L('SE','trygg','Piano per la sicurezza contro bande e armi','sic','Prevenzione e controlli nei quartieri più a rischio.',1,3,'p3 c2 e2 i2 g-2 s-2',.02);
L('SE','kolltr','Trasporto pubblico a tariffa ridotta per giovani e pensionati','soc','Abbonamenti agevolati.',-2,-1,'g3 p4 l2 s3',.015);
L('SE','kommuns','Aliquota comunale sul reddito (kommunalskatt)','eco','Modifica dell’imposta municipale sul reddito.',-2,0,'l-2 c-3 i-2 e1 p1',-.03);
/* BELGIO */
L('BE','lez','Low Emission Zone di Bruxelles','amb','Divieto per i veicoli più inquinanti.',0,-2,'g2 s2 c1 l-3 i-3 r-3',.004);
L('BE','goodmove','Good Move: quartieri senza traffico di attraversamento','amb','Circolazione limitata nelle zone residenziali.',-1,-3,'g3 s3 c2 i-2 r-2',.015);
L('BE','sociaal','Alloggi sociali e agenzie immobiliari sociali','soc','Più case per chi non riesce a pagare l’affitto.',-3,-1,'l4 g3 e4 i-2',.03);
L('BE','taxes','Imposta comunale addizionale (opcentiemen)','eco','Aliquote locali sull’imposta sul reddito.',-2,0,'l-2 c-3 i-2',-.025);
L('BE','vigilance','Piano di sicurezza per quartieri e zone di polizia','sic','Più presidio nelle zone più delicate.',1,3,'p3 c2 i2 g-2',.015);
/* IRLANDA */
L('IE','dublin','Piano per la casa a Dublino: housing sociale e affordable','soc','Costruzione di case pubbliche e a prezzo calmierato.',-3,-1,'g4 l4 e4 s3 i-2',.04);
L('IE','homeless','Piano per i senzatetto: accoglienza e alloggi','soc','Più posti e servizi per chi vive in strada.',-2,-2,'l1 e4 g2 c-1',.012);
L('IE','busconn','Bus Connects: rete di autobus riorganizzata','inf','Corsie dedicate e nuovi percorsi.',-1,-1,'g3 l3 s3 p2 c1',.04);
L('IE','vacprop','Tassa sulle proprietà abbandonate','eco','Imposta sugli edifici vuoti.',-2,-1,'l2 g2 e2 i-2',-.01);
L('IE','cycl','Piste ciclabili e pedonalizzazioni','amb','Rete ciclabile sicura.',-1,-3,'g3 s3 c3 i-1 r-1',.015);
window.LOCLAWS=LAW;
LAW.forEach(l=>{if(LAWS.some(x=>x.id===l.id))return;LAWS.push(l)});
const _la2=lawAvail;lawAvail=function(l){const c=C[CID()];if(c&&c.city&&l.loc&&l.cc&&!l.cc.includes(c.cc||'IT'))return false;return _la2.apply(this,arguments)};
})();

# Lo stesso partito del gioco ha avuto nomi veri diversi negli anni: Paese -> (nome nel gioco, dal, al, nome vero, sigla vera).
# Valgono nella storia lunga e quando si comincia da un anno a scelta. Finiscono nel foglio «Nomi per epoca» dell'Excel.
Z=2099
EPOCHE={
'RO':[('Democrazia Sociale Romena',1992,1992,'Frontul Democrat al Salvării Naționale','FDSN'),('Democrazia Sociale Romena',1993,2000,'Partidul Democrației Sociale din România','PDSR'),('Fronte Riformatore',1992,1992,'Frontul Salvării Naționale (Petre Roman)','FSN'),('Fronte Riformatore',1993,1995,'Partidul Democrat (FSN)','PD'),('Rinnova la Romania',2016,2016,'Uniunea Salvați Bucureștiul / România','USR')],
'IT':[('Forza Popolare',2008,2013,'Il Popolo della Libertà','PdL'),('Forza Popolare',2014,Z,'Forza Italia','FI'),
 ('Centro Riformista',2012,2016,'Scelta Civica','SC'),('Centro Riformista',2017,2018,'Civica Popolare','CP'),('Centro Riformista',2019,Z,'Azione','Az'),
 ('Sinistra Ecologista',2008,2008,'La Sinistra – L’Arcobaleno','SA'),('Sinistra Ecologista',2009,2017,'Sinistra Ecologia Libertà','SEL'),('Sinistra Ecologista',2019,Z,'Alleanza Verdi e Sinistra','AVS'),
 ('Patria e Libertà',2007,2011,'La Destra','LD'),('Patria e Libertà',2012,Z,'Fratelli d’Italia','FdI'),('Lega Autonomista',2017,Z,'Lega','Lega'),
 ('Moderati per l’Italia',2002,2016,'UDC','UDC'),('Moderati per l’Italia',2017,2021,'Noi con l’Italia','NcI'),('Moderati per l’Italia',2022,Z,'Noi Moderati','NM'),
 ('Socialisti Italiani',1994,1997,'Socialisti Italiani','SI'),('Socialisti Italiani',1998,Z,'Socialisti Democratici Italiani','SDI'),('Partito Popolare Cristiano',2001,2005,'La Margherita','DL'),
 ('Partito Socialista Unitario',1967,1969,'PSI-PSDI Unificati','PSU')],
'ES':[('Unitat Catalana',1976,1978,'Pacte Democràtic per Catalunya','PDC'),('Unitat Catalana',1979,2015,'Convergència i Unió','CiU'),('Unitat Catalana',2016,2017,'Convergència Democràtica de Catalunya','CDC'),('Unitat Catalana',2018,Z,'Junts per Catalunya','Junts'),
 ('Aurrera Euskadi',1978,1997,'Herri Batasuna','HB'),('Aurrera Euskadi',1998,2010,'Euskal Herritarrok','EH'),('Aurrera Euskadi',2011,2014,'Amaiur','Amaiur'),('Aurrera Euskadi',2015,Z,'EH Bildu','Bildu'),
 ('Esquerra Catalana',1976,1977,'Esquerra de Catalunya','EC'),('Esquerra Catalana',1978,Z,'Esquerra Republicana de Catalunya','ERC'),
 ('Ahora Común',2014,2015,'Podemos','Podemos'),('Ahora Común',2016,2018,'Unidos Podemos','UP'),('Ahora Común',2019,2022,'Unidas Podemos','UP'),('Plataforma Común',2022,Z,'Sumar','Sumar'),
 ('Partido Andaluz',1984,Z,'Partido Andalucista','PA'),('Partido Nacionalista de Euskadi',1945,Z,'Partido Nacionalista Vasco','PNV')],
'PT':[('Aliança Social',1976,2014,'Partido Social Democrata','PSD'),('Aliança Social',2015,2018,'Portugal à Frente (PSD-CDS)','PàF'),('Aliança Social',2019,2023,'Partido Social Democrata','PSD'),('Aliança Social',2024,Z,'Aliança Democrática (PSD-CDS)','AD')],
'GR':[('Kinima Dimokratias',1974,2017,'PASOK','PASOK'),('Kinima Dimokratias',2018,2021,'Kinima Allagis','KINAL'),('Kinima Dimokratias',2022,Z,'PASOK-KINAL','PASOK')],
'FR':[('Rassemblement Républicain',1976,2001,'Rassemblement pour la République','RPR'),('Rassemblement Républicain',2002,Z,'Union pour un mouvement populaire','UMP'),
 ('Union pour la République',1967,1970,'Union pour la défense de la République','UDR'),('Union pour la République',1971,1976,'Union des démocrates pour la République','UDR'),
 ('Mouvement Démocrate',2007,Z,'MoDem','MoDem'),('Extrême Gauche',2002,2008,'Ligue communiste révolutionnaire','LCR'),('Extrême Gauche',2009,Z,'Nouveau Parti anticapitaliste','NPA'),
 ('Rassemblement Patriote',2018,Z,'Rassemblement national','RN'),('Les Verts Unis',2010,2022,'Europe Écologie Les Verts','EELV'),('Les Verts Unis',2023,Z,'Les Écologistes','LÉ'),
 ('Renouveau',2016,2021,'La République en marche','LREM'),('Renouveau',2022,Z,'Renaissance','RE')],
'DE':[('Linksbund',1990,2004,'PDS','PDS'),('Linksbund',2005,2006,'Die Linkspartei.PDS','Linke'),('Linksbund',2007,Z,'Die Linke','Linke'),('Nationale Rechte',1950,1964,'Deutsche Reichspartei','DRP'),('Nationale Volksliste',2023,Z,'Die Heimat','Heimat')],
'UK':[('Liberal Alliance',1945,1987,'Liberal Party','Lib'),('Liberal Alliance',1988,Z,'Liberal Democrats','LibDem'),('National Liberals',1948,Z,'National Liberal Party','NatLib'),('Renewal UK',2019,2020,'Brexit Party','Brexit'),('Renewal UK',2021,Z,'Reform UK','Reform'),('Sovereignty Party',2006,2018,'UKIP','UKIP')],
'BE':[('Partito Sociale Cristiano',1969,2001,'Parti social-chrétien','PSC'),('Partito Riformatore Liberale',1974,1975,'Parti de la Liberté et du Progrès','PLP'),('Partito Riformatore Liberale',1976,1978,'Parti des réformes et de la liberté en Wallonie','PRLW'),
 ('Liberali Fiamminghi',1992,2006,'Vlaamse Liberalen en Democraten','VLD'),('Liberali Fiamminghi',2007,2024,'Open VLD','VLD'),('Partito Socialista Fiammingo',2001,2020,'sp.a','sp.a'),('Avanti Insieme',2001,2020,'sp.a','sp.a'),('Avanti Insieme',2021,Z,'Vooruit','Vooruit'),
 ('Impegno Centrista',2002,2021,'cdH','cdH'),('Impegno Centrista',2022,Z,'Les Engagés','LE'),('Verdi Fiamminghi',2003,2011,'Groen!','Groen!'),('Verdi Fiamminghi',2012,Z,'Groen','Groen')],
'CA':[('Unione dei Creditisti',1971,Z,'Social Credit Party of Canada','SC')],
'CH':[('Liberali Radicali',1945,2008,'PLR – Partito Liberale Radicale','PLR'),('Liberali Radicali',2009,Z,'PLR – I Liberali Radicali','PLR'),('Alleanza di Centro',1999,2020,'PPD – Partito Popolare Democratico','PPD'),('Alleanza di Centro',2021,Z,'Alleanza del Centro','Centro'),
 ('Azione per la Nazione',1990,Z,'Democratici Svizzeri','DS'),('Partito degli Automobilisti',1994,Z,'Partito Svizzero della Libertà','PSL')],
'CZ':[('Unione Cristiana Popolare Ceca',1990,1991,'KDU','KDU'),('Unione Cristiana Popolare Ceca',1992,Z,'KDU-ČSL','KDU-ČSL'),('Unione per la Libertà',1998,2001,'Unie svobody','US'),('Unione per la Libertà',2002,Z,'Unie svobody – Demokratická unie','US-DEU')],
'DK':[('Alleanza Liberale',2007,2007,'Ny Alliance','NA')],
'FI':[('Movimento Verde',1987,Z,'Vihreä liitto','Vihr')],
'IE':[('Partito dei Lavoratori d’Irlanda',1970,1976,'Official Sinn Féin','OSF'),('Partito dei Lavoratori d’Irlanda',1977,1981,'Sinn Féin The Workers’ Party','SFWP'),('Solidarietà Popolare',2011,2014,'United Left Alliance','ULA'),('Solidarietà Popolare',2015,2016,'Anti-Austerity Alliance–People Before Profit','AAA-PBP'),('Solidarietà Popolare',2017,Z,'People Before Profit–Solidarity','PBP')],
'JP':[('Alleanza Centrista di Riforma',1996,2016,'Partito Democratico del Giappone','DPJ'),('Alleanza Centrista di Riforma',2017,2025,'Partito Democratico Costituzionale','CDP'),('Partito Democratico del Sol Levante',1954,1955,'Partito Democratico del Giappone','PD'),('Partito Liberale del Giappone',1945,1955,'Partito Liberale','PL')],
'NL':[('Nederlandse Arbeidersunie',1946,Z,'Partij van de Arbeid','PvdA')],
'NO':[('Fronte Rosso',1973,2006,'Rød Valgallianse','RV'),('Fronte Rosso',2007,Z,'Rødt','R'),('Socialisti di Sinistra',1973,1974,'Sosialistisk Valgforbund','SV')],
'PL':[('Koalicja Otwarta',2001,2017,'Platforma Obywatelska','PO'),('Koalicja Otwarta',2018,Z,'Koalicja Obywatelska','KO'),('Nowa Lewica Demokratyczna',2015,2018,'Zjednoczona Lewica','ZL'),('Nowa Lewica Demokratyczna',2019,2020,'Lewica (SLD)','SLD'),('Nowa Lewica Demokratyczna',2021,Z,'Nowa Lewica','NL'),
 ('Konfederacja Wolności',2015,2018,'KORWiN','KORWiN'),('Konfederacja Wolności',2019,Z,'Konfederacja Wolność i Niepodległość','Konf'),('Polska Jutra',2013,2018,'Twój Ruch','TR'),('Polska Jutra',2020,Z,'Polska 2050','PL2050')],
}

# I leader: lo stesso personaggio del gioco copre anni in cui il partito vero aveva guide diverse. (nome nel gioco, dal, al, nome vero, '')
# Un decimale indica il trimestre: 1987.0 = solo l'inverno 1987.
CAPI={
'IT':[('Alvise Mori',1964,1968,'Mariano Rumor'),('Ugo Ferrandi',1979,1981,'Oddo Biasini'),('Bruno Cassani',1976,1976,'Francesco De Martino'),('Bruno Cassani',1993,1994,'Ottaviano Del Turco'),('Giacomo Orlandini',1976,1976,'Giuseppe Saragat'),('Carlo Sforzini',1949,1954,'Bruno Villabruna'),
 ('Carlo Ripa',1999,2001,'Grazia Francescato'),('Carlo Ripa',2002,2008,'Alfonso Pecoraro Scanio'),('Achille Montanari',1995,1998,'Massimo D’Alema'),('Achille Montanari',1999,2001,'Walter Veltroni'),('Massimo Dallari',1999,2001,'Walter Veltroni'),
 ('Mino Lazzari',1995,1996,'Gerardo Bianco'),('Mino Lazzari',1997,1998,'Franco Marini'),('Mino Lazzari',1999,2000,'Pierluigi Castagnetti'),('Mino Lazzari',2001,2005,'Francesco Rutelli'),('Ottaviano Del Bue',1995,2007,'Enrico Boselli'),
 ('Florian Hofer',1957,1991,'Silvius Magnago'),('Florian Hofer',1993,2004,'Siegfried Brugger')],
'ES':[('Julio Anguía',2000,2000,'Francisco Frutos'),('Cayo Larrea',2015,2022,'Alberto Garzón'),('Miquel Rovira',1996,1999,'Joaquim Molins'),('Miquel Rovira',2000,2003,'Xavier Trias'),('Francesc Homet',2018,2022,'Laura Borràs'),('Francesc Homet',2023,2025,'Míriam Nogueras'),
 ('Heribert Barreda',1987,1989,'Joan Hortalà'),('Heribert Barreda',1990,1996,'Àngel Colom'),('Joan Ritort',2011,2015,'Oriol Junqueras'),('Adolfo Suárdiz',1992,1999,'Rafael Calvo Ortega'),('Rosa Dorado',2015,2016,'Andrés Herzog')],
'PT':[('António José Segurado',2011,2011.1,'José Sócrates'),('Francisco Pinto Bandeira',1983,1984,'Carlos Mota Pinto'),('Adriano Moreirinha',1985,1985,'Francisco Lucas Pires'),('Acácio Barroca',1979,1998,'Mário Tomé'),('André Silvano',2009,2014,'Paulo Borges'),('André Silvano',2021,2025,'Inês Sousa Real'),
 ('Tiago Rocha',2014,2025,'Rui Tavares'),('Joana Pires',2018,2019,'Carlos Guimarães Pinto'),('Joana Pires',2020,2022,'João Cotrim de Figueiredo'),('Joana Pires',2023,2025.1,'Rui Rocha')],
'GR':[('Evangelos Averoglou',1981,1981,'Georgios Rallis'),('Miltiadis Everis',1993,1993,'Konstantinos Mitsotakis'),('Antonis Samarakis',2009,2009,'Kostas Karamanlis'),('Antonios Sakellariou',2015,2015.1,'Antonis Samaras'),('Vangelis Theodorou',2015,2015.1,'Evangelos Venizelos')],
'UK':[('William Hagley',1997,1997.1,'John Major'),('Daniel Ashworth',2020,2025,'Keir Starmer'),('Edward Lyle',2019,2019,'Jo Swinson'),('Edward Lyle',2020,2025,'Ed Davey'),('Ernest Browning',1947,1955,'John Maclay'),('Ernest Browning',1956,1958,'James Duncan'),('Ernest Browning',1959,1960,'James Henderson-Stewart'),('Ernest Browning',1961,1963,'Colin Thornton-Kemsley'),('Ernest Browning',1964,1968,'David Renton'),
 ('William Wolverton',1980,1989,'Gordon Wilson'),('Alexander Salmon',2001,2003,'John Swinney'),('Dafydd Wyn',1984,1990,'Dafydd Elis-Thomas'),('Ieuan Wyn',2012,2016,'Leanne Wood'),('Rhys Davies',2018,2022,'Adam Price'),('Rhys Davies',2023,2025,'Rhun ap Iorwerth'),
 ('Caroline Lucan',2012,2016,'Natalie Bennett'),('Natalie Hart',2018,2020,'Siân Berry'),('Natalie Hart',2021,2025,'Carla Denyer'),('Alan Skedding',2000,2001,'Jeffrey Titford'),('Alan Skedding',2002,2005,'Roger Knapman'),('John Gollard',1975,1990,'Gordon McLennan'),('David Owens',1981,1983.1,'Roy Jenkins')],
'FR':[('Félix Gaillon',1961,1965,'Maurice Faure'),('Félix Gaillon',1966,1968,'René Billères'),('Robert Fabrègue',1978.1,1981.1,'Michel Crépeau'),('Robert Fabrègue',1981.2,1983,'Roger-Gérard Schwartzenberg'),('Robert Fabrègue',1984,1985,'Jean-Michel Baylet'),('Robert Fabrègue',1986,1988,'François Doubin'),('Robert Fabrègue',1989,1992,'Émile Zuccarelli'),('Robert Fabrègue',1993,1995,'Jean-François Hory'),('Robert Fabrègue',1996,2015,'Jean-Michel Baylet'),('Robert Fabrègue',2016,2019,'Sylvia Pinel'),
 ('Michel Roquard',1979,1983,'Huguette Bouchardeau'),('Anne Hidalgot',2023,2025,'Olivier Faure'),('Olivier Besancenet',2011,2025,'Philippe Poutou'),('Yannick Jadet',2023,2025,'Marine Tondelier'),('Jean Saint-Josue',2007,2012,'Frédéric Nihous'),('Jean-Louis Borlet',2015,2022,'Jean-Christophe Lagarde')],
'DE':[('Hans-Jochen Vogler',1987,1987.0,'Johannes Rau'),('Wolfgang Gerber',1988,1992,'Otto Graf Lambsdorff'),('Kurt Bachler',1973,1989,'Herbert Mies'),('Kurt Bachler',1990,2009,'Heinz Stehr'),('Kurt Bachler',2013,2025,'Patrik Köbele'),('Martin Mussgruber',1991,1995,'Günter Deckert'),('Martin Mussgruber',1996,2010,'Udo Voigt'),('Martin Mussgruber',2011,2013,'Holger Apfel'),('Martin Mussgruber',2014,2022,'Frank Franz'),
 ('Joachim Weller',2009,2013,'Jürgen Trittin'),('Joachim Weller',2014,2017,'Cem Özdemir'),('Annalena Beck',2025,2025,'Robert Habeck'),('Franz Schönberg',1995,2014,'Rolf Schlierer'),('Gregor Lamprecht',1990,1992,'Gregor Gysi'),('Gregor Lamprecht',2001,2002,'Gabi Zimmer'),('Werner Lange',2012,2020,'Katja Kipping'),('Janine Weiss',2024,2025,'Ines Schwerdtner'),('Dagmar Voss',2024,2025,'Sahra Wagenknecht')],
'AT':[('Franz Muhrer',1994,2005,'Walter Baier'),('Franz Muhrer',2006,2020,'Mirko Messner'),('Franz Muhrer',2022,2025,'Tobias Schweiger')],
'BE':[('Frank Swaelens',1989,1993,'Herman Van Rompuy'),('Frank Swaelens',1994,1996,'Johan Van Hecke'),('Julien Lahaye',1951,1954,'Edgard Lalmand'),('Ernest Burnel',1969,1971,'Marc Drumaux'),('Ernest Burnel',1972,1989,'Louis Van Geyt'),('Egbert Lachaert-Dejonghe',2023,2024,'Tom Ongena'),('Paul Bronte',1977,1982,'Antoinette Spaak'),('Paul Bronte',1984,1995,'Georges Clerfayt'),
 ('Gérard Desprez',1999,1999,'Philippe Maystadt'),('Benoît Lutgens-Rivière',2019,2021,'Maxime Prévot'),('Patrick Janssen',2006,2007,'Johan Vande Lanotte'),('Bruno Valckenaer',2013,2014,'Gerolf Annemans'),('Luc Versteegen',1998,2003,'Jos Geysels'),('Meyrem Almazi',2022,2024,'Jeremie Vaneeckhout'),('Jean-Michel Javeau',2012,2014,'Olivier Deleuze'),('Jean-Michel Javeau',2018,2024,'Jean-Marc Nollet'),('Olivier Mainguet',2020,2024,'François De Smet')],
'CA':[('Michael Ignatiev',2007,2008,'Stéphane Dion'),('Trevor Hanson',1997,2001,'Joan Russow'),('Trevor Hanson',2003,2006,'Jim Harris'),('Annamie Pauling',2022,2025,'Elizabeth May')],
'CH':[('Christoph Blochmann',1995,1995,'Hans Uhlmann'),('Carlo Schmidt-Sutter',1994,1996,'Anton Cottier'),('Laurent Rebetez',1987,1989,'Peter Schmid'),('Laurent Rebetez',1990,1992,'Irène Gardiol'),('Walter Bielmann',1985,1991,'Franz Jaeger')],
'DK':[('Jakob Ellemose',2019,2019.1,'Lars Løkke Rasmussen'),('Henning Dyrlund',1998,1998,'Per Stig Møller'),('Jacob Christiansen-Bro',1973,1978,'Jens Møller')],
'CZ':[('Petr Nečasek',2013,2013,'Miroslava Němcová'),('Jiří Čunát',2009.1,2010.1,'Cyril Svoboda'),('Bohuslav Sobotník',2017,2017,'Lubomír Zaorálek')],
'IE':[('Alan Duker',1987,1987.0,'Garret FitzGerald')],
'JP':[('Seiji Maehata',2005,2005,'Katsuya Okada'),('Banri Kaietani',2012,2012,'Yoshihiko Noda'),('Takeo Fukushiro',1976,1976,'Takeo Miki'),('Yohei Konoda',1993,1993.2,'Kiichi Miyazawa'),('Sadakazu Tanigawa',2009,2009.2,'Taro Aso'),('Takako Doigawa',1986,1986.2,'Masashi Ishibashi'),('Tomiichi Murakami',1993,1993.2,'Sadao Yamahana'),('Saburo Tsukahara',1989,1992,'Keizo Okuchi'),('Toru Hashimura',2013,2015,'Toru Hashimoto'),('Mizue Fukumoto',2003,2003,'Takako Doi')],
'NL':[('Carl Rommers',1961,1963,'Willem de Kort'),('Emiel Rooijers',2018,2023,'Lilian Marijnissen'),('Emiel Rooijers',2024,2025,'Jimmy Dijk'),('Ria Beckman',1994,1994,'Ina Brouwer'),('Maarten Engwerda',1982,1982.2,'Jan Terlouw'),('Farid Azarkani',2023,2025,'Stephan van Baarle'),('Thierry Baudon',2025,2025,'Lidewij de Vos')],
'PL':[('Leszek Millerski',2011,2011,'Grzegorz Napieralski')]}
CAPI['JP']=[x for x in CAPI['JP'] if x[0]!='Saburo Tsukahara']

# v181: correzioni dopo il confronto con le fonti (elenchi di segretari e presidenti nelle pagine dei partiti e nelle schede personali di
# Wikipedia, tabelle delle elezioni, Wikidata; letti il 28/12/2026). Dove due nomi si sovrappongono vale questo.
# «*» in fondo = nessun elenco trovato: esponente vero del partito in quegli anni (deputato o ricordo), non è certo che lo guidasse.
GIUSTI={
'SE':[('Birger Schlyter',1991,1991,'Jan Axelsson'),('Per Garborn',1981,1982,'Per Gahrton','*'),('Vivianne Frantzén',1998,1998,'Per Anders Gustavsson')],
'RO':[('Valeriu Tabărescu',2002,2006,'Mircea Chelaru'),('Toma Maiorean',1992,1996,'Toma George Maiorescu','*')],
'US':[('George Wallingford',1972,1973,'John G. Schmitz'),('Ross Peyton',2000,2001,'Pat Buchanan')],
'AT':[('Peter Pils',1988,1991,'Johannes Voggenhuber'),('Heide Schmied',2001,2008,'Alexander Zach'),('Jörg Haidinger',2006.2,2008.1,'Peter Westenthaler')],
'BE':[('Paul Vanden Boeynen',1966.1,1970,'Robert Houben','*'),('Paul Vanden Boeynen',1971,1972,'Robert Vandekerckhove'),('Charles-Ferdinand Nothin',1979.3,1981,'Paul Vanden Boeynants'),('Maurice Destenaert',1958.1,1961.1,'Roger Motz'),
 ('Willy De Klerck',1973,1977.1,'Frans Grootjans'),('Guy Verhoeven',1985.3,1988,'Annemie Neyts'),('Guy Verhoeven',1995.2,1997.1,'Herman De Croo'),('Karel De Gught',2004.2,2009,'Bart Somers'),
 ('Jean Golaux',1973,1979,'André Damseaux','*'),('Jean Golaux',1982,1989,'Louis Michel','*'),('Jean Golaux',1990,1992.1,'Antoine Duquesne','*'),('Louis Michaux',1999.3,2003.1,'Daniel Ducarme'),('Louis Michaux',2003.2,2004,'Antoine Duquesne'),('Charles Michaux',2014.3,2018,'Olivier Chastel'),
 ('Bert Ancieux',1998,2000,'Patrik Vankrunkelsven'),('Louis Tobbeck',1998.3,1999.2,'Fred Erdman'),('Luc Versteegen',1982,1988,'Leo Cox'),('Luc Versteegen',1989,1995.1,'Johan Malcorps'),('Luc Versteegen',1995.2,1997,'Wilfried Bervoets'),
 ('Paul Lanoye-Dubois',1994,1999,'Jacky Morael','*'),('Paul Lanoye-Dubois',2000,2003.2,'Philippe Defeyt','*'),('Paul Lanoye-Dubois',2003.3,2009,'Jean-Michel Javaux','*'),
 ('Paul Bronte',1967,1971,'Albert Peeters'),('Paul Bronte',1972,1974,'André Lagasse'),('Paul Bronte',1975,1977.1,'Léon Defosset'),('Paul Bronte',1977.2,1982,'Antoinette Spaak'),('François Perron',1974.2,1979.1,'Paul-Henry Gendebien','*'),('François Perron',1979.2,1981,'Henri Mordant','*')],
'CA':[('Jean Charette',1993.2,1993,'Kim Campbell'),('Robert Thomason',1967,1970,'Alexander Bell Patterson'),('Trevor Hanson',1984,1987,'Seymour Trieger'),('Trevor Hanson',1988,1989,'Kathryn Cholette'),('Trevor Hanson',1990,1995,'Chris Lea')],
'CH':[('Nello Celioni',1964.2,1968,'Pierre Glasson','*'),('Josef Eschler',1950.2,1955,'Max Rohr'),('Josef Eschler',1956,1959,'Jean Bourgknecht'),('Albert Picoz',1958,1966,'Gaston Clottu','*'),('Albert Picoz',1967,1974,'Louis Guisan','*'),('Albert Picoz',1975,1980,'Claude Bonnard','*'),('Albert Picoz',1981,1984,'Lukas Burckhardt'),
 ('Gilbert Coutin',1989,1992,'Claude Bonnard'),('François Jeannin',1997.2,2001,'Jacques-Simon Eggly'),('Rudolf Suterli',1973,1977,'Claudius Alder'),('Valentin Oehling',1980,1985,'Hans Zwicky'),
 ('Paul Zingerli',1957,1967,'Otto Zwygart','*'),('Paul Zingerli',1968,1983.2,'Heinrich Schalcher','*'),('Paul Zingerli',1983.3,1991,'Max Dünki'),('Paul Zingerli',1992,1999,'Otto Zwygart'),('Paul Zingerli',2000,2004,'Ruedi Aeschbacher'),('Ruedi Aeschbach',2008.2,2014,'Heiner Studer'),
 ('Max Wahlen',1979,1988,'Peter Rüst'),('Max Wahlen',1989,1994,'Werner Scherrer'),('Max Wahlen',1995,2000,'Christian Waber'),('Hans Moosmann',2020,2025,'Daniel Frischknecht'),('Michael Dreyfuss',1987,1994,'Jürg Scherrer'),('Michael Dreyfuss',1995,1998,'Roland Borer'),
 ('Jean Vincentin',1980,1986,'Armand Magnin','*'),('Jean Vincentin',1987,1998,'Jean Spielmann','*'),('Jean Vincentin',1999,2010,'Josef Zisyadis','*'),('Verena Dienerin',1995.2,1997,'Hanspeter Thür')],
'CZ':[('Boleslav Bártek',1991.2,1992,'Jan Kryčer'),('Jiří Pospíchal',2015.3,2017,'Miroslav Kalousek'),('Vít Rakovec',2014,2018,'Petr Gazdík'),('Jan Gregorek',2024.3,2025,'Marek Výborný')],
'DE':[('Joschka Fendt',1987,1988,'Jutta Ditfurth','*'),('Joschka Fendt',1989,1990,'Hans-Christian Ströbele','*'),('Joschka Fendt',1991,1994,'Ludger Volmer'),('Adolf von Thalen',1953,1960,'Wilhelm Meinberg'),('Adolf von Thalen',1964,1967.2,'Friedrich Thielen'),('Martin Mussgruber',2023,2025,'Peter Schreiber'),
 ('Waldemar Kranich',1955,1958,'Friedrich von Kessel'),('Josef Baumgarten',1960,1962,'Joseph Panholzer'),('Josef Baumgarten',1963,1966,'Robert Wehgartner'),('Helene Wessling',1952,1960,'Johannes Brockmann','*')],
'DK':[('Knud Christiansen',1962.3,1968,'Iver Poulsen','*'),('Poul Sørholm',1970,1970,'Poul Møller'),('Poul Sørholm',1971,1974,'Erik Ninn-Hansen'),('Hilmar Baunsholt',1975.2,1977,'Svend Haugaard'),('Alex Vandersloot',2019,2019.1,'Anders Samuelsen'),('Erik Sigsgård-Holm',1975,1978,'Steen Folke','*'),('Erik Sigsgård-Holm',1979,1988,'Preben Wilhjelm','*'),('Keld Albrektholm',2007,2008,'Johanne Schmidt-Nielsen','*')],
'ES':[('Juan Ajuriaga',1977,1979,'Carlos Garaikoetxea'),('Íñigo Aguirrezabal',1980,1983,'Xabier Arzalluz'),('Íñigo Aguirrezabal',1984,1984,'Román Sudupe'),('Íñigo Aguirrezabal',1985,1986,'Jesús Insausti'),('Íñigo Aguirrezabal',1987,2003,'Xabier Arzalluz'),('Iñigo Urcullu',2013,2015,'Andoni Ortuzar'),('Aitor Esnal',2016,2025.01,'Andoni Ortuzar'),
 ('Iñaki Esnal',1982,1997,'Jon Idigoras','*'),('Iñaki Esnal',1998,2009,'Arnaldo Otegi','*'),('Mikel Urrutia',2011,2015,'Iñaki Antigüedad','*'),('Alejandro Rosas',1997,2003,'Antonio Ortega'),('Alejandro Rosas',2004,2008.1,'Julián Álvarez'),('Gerardo Iglesuela',1982,1982,'Santiago Carrillo')],
'FI':[('Viljami Kalliola',1945.2,1963,'V. J. Sukselainen','*'),('Cay Sundholm',1946,1948,'Kusti Kulo'),('Ernst von Bornholm',1945.2,1954,'Ralf Törngren'),('Harras Kyttälä',1951,1957,'Eino Saari'),('Esa Kaitala',1961,1964,'Harras Kyttä'),('Emil Skogström',1964,1969,'Aarre Simonen'),
 ('Kristian Gestrén',1974.2,1976,'Carl Olof Tallgren'),('Heidi Hautamäki',1983,1986,'Ville Komsi','*'),('Heidi Hautamäki',1987,1987.1,'Kalle Könkkölä'),('Raino Westerlund',1970,1972,'Olavi Majlander')],
'FR':[('Pierre Pflimmel',1959.1,1963.1,'André Colin','*'),('Michel Roquard',1974,1978,'Michel Mousel'),('Michel Roquard',1984,1988,'Jean-Claude Le Scornet'),('Jean Saint-Josue',1989,1997,'André Goustat')],
'IE':[('Liam Cosgrove-Hart',1959.3,1965.1,'James Dillon'),('Tomás Mac Giollagh',1992,1995,'Marian Donnelly')],
'IT':[('Ugo Ferrandi',1975.3,1979,'Oddo Biasini'),('Giorgio Malvezzi',2001,2016,'Francesco Nucara'),('Giorgio Malvezzi',2017,2025,'Corrado De Rinaldis Saponaro','*'),('Umberto Riva',2012.2,2013,'Roberto Maroni'),('Leopoldo Piccini',1963,1974,'Marco Pannella'),
 ('Florian Hofer',1948.2,1950,'Josef Menz-Popp'),('Florian Hofer',1951,1951,'Toni Ebner'),('Florian Hofer',1952,1953,'Otto von Guggenberg'),('Florian Hofer',1954,1955,'Karl Tinzl'),('Florian Hofer',1956,1956,'Toni Ebner'),('Florian Hofer',1957,1991.01,'Silvius Magnago'),('Florian Hofer',1991.1,1991,'Roland Riz'),('Florian Hofer',1992,1992.1,'Roland Riz'),('Florian Hofer',1992.2,2004.01,'Siegfried Brugger'),
 ('Florian Hofer',2004.1,2008,'Elmar Pichler Rolle'),('Florian Hofer',2009,2013,'Richard Theiner'),('Florian Hofer',2014,2023,'Philipp Achammer'),('Florian Hofer',2024,2025,'Dieter Steger')],
'JP':[('Tetsuzo Fujiwara',1970.2,1982.1,'Kenji Miyamoto'),('Yohei Konoda',1979.3,1984.1,'Seiichi Tagawa'),('Saburo Tsukahara',1989,1990.01,'Eiichi Nagasue'),('Saburo Tsukahara',1990.1,1992,'Keigo Ouchi'),('Mizue Fukumoto',2013.3,2017,'Tadatomo Yoshida'),('Masayoshi Takemoto',1996.2,1998,'Shōichi Ide'),
 ('Kenta Izumida',2021,2021,'Yukio Edano'),('Nobuyuki Babata',2021,2022.1,'Ichirō Matsui'),('Hirofumi Yoshihara',2022.2,2024,'Nobuyuki Baba'),('Tetsuo Saitani',2024,2024,'Keiichi Ishii')],
'NL':[('Steven Bieremans',1946,1947,'Dirk Stikker'),('Sieuwert Bruinsma',1956,1959,'Jelle Zijlstra'),('Hendrik Tilander',1958.2,1965,'Henk Beernink'),('Berend Jan Udinga',1972,1973,'Arnold Tilanus'),('Paul de Grootveld',1967,1970,'Marcus Bakker'),('Norbert Schmelter',1971,1971,'Gerard Veringa'),('Hans Wiegman',1970,1971.1,'Molly Geertsema'),
 ('Cor van Dissel',1971,1980,'Hette Abma'),('Ruud Nijhuis',1977,1977.1,'Willem Drees jr.'),('Mat Herbers',2006.2,2007,'Olaf Stuger','*'),('Thom de Graaff',1998,1998.1,'Els Borst'),('Boris Dittmar',2003,2003.01,'Thom de Graaf')],
'NO':[('Sigurd Allernes',1975,1978,'Pål Steigan'),('Sigurd Allernes',1979,1980,'Hilde Haugsgjerd'),('Sigurd Allernes',1981,1982,'Finn Sjue'),('Sigurd Allernes',1983,1986,'Jahn Arne Olsen'),('Sigurd Allernes',1987,1992,'Aksel Nærstad'),('Lars Korvik',1979,1982,'Kåre Kristiansen'),('Hans Hammond Rossvoll',1982,1986.1,'Odd Einar Dørum'),
 ('Rasmus Hansholm',1993,1994,'Jan Bojer Vindheim'),('Rasmus Hansholm',2008,2011,'Hanna E. Marcussen','*')],
'PL':[('Jan Krzysztof Bielak',1991,1994,'Donald Tusk'),('Janusz Korwin-Mirowski',2002,2004,'Stanisław Wojtera'),('Janusz Korwin-Mirowski',2005,2007,'Wojciech Popiela'),('Janusz Korwin-Mirowski',2008,2010,'Bolesław Witczak'),('Janusz Korwin-Mirowski',2011,2014,'Bartosz Józwiak'),('Roman Gierczak',2001,2001,'Marek Kotlinowski'),('Marian Krzaklewicz',2001,2001,'Jerzy Buzek','*')],
'PT':[('Hermínio Marinho',1986.2,1987.2,'Ramalho Eanes')],
'UK':[('Natalie Hart',2000,2003,'Margaret Wright'),('Natalie Hart',2004,2007,'Caroline Lucas')],
}
def _q(v,fine): # trimestri interi: 1965 = tutto l'anno, 1965.1 = primavera, 1965.01 = inverno
    y=int(v);d=round((v-y)*10);return y*4+(d if v!=y else (3 if fine else 0))
def _da(q): return q//4+(q%4)/10
def _a(q): return q//4 if q%4==3 else (q//4+.01 if q%4==0 else q//4+(q%4)/10)
for _c,_L in GIUSTI.items():
    for _r in _L:
        n,a,b=_r[0],_q(_r[1],0),_q(_r[2],1);assert a<=b,_r;new=[]
        for r in CAPI.get(_c,[]):
            x,y=_q(r[1],0),(_q(r[2],1) if not (r[1]==1987 and r[2]==1987 and type(r[2]) is float) else 1987*4)
            if r[0]!=n or y<a or x>b: new.append(r);continue
            if x<a: new.append((n,round(_da(x),2),round(_a(a-1),2),r[3]))
            if y>b: new.append((n,round(_da(b+1),2),round(_a(y),2),r[3]))
        CAPI[_c]=new+[(n,_r[1],_r[2],_r[3])]

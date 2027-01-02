import json,sys
sys.path.insert(0,'.')
from nomi_reali import L as LEAD,SCR,SIG,SSIG,ALT,SALT,COG,NOMI,TECN,LUNGA
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
d=json.load(open('pdata.json'))
R={
'IT':{'PL':'Fratelli d’Italia','LEGA':'Lega','FN':'Futuro Nazionale','FP':'Forza Italia','NM':'Noi Moderati','PDP':'Partito Democratico','MC':'Movimento 5 Stelle','AVS':'Alleanza Verdi e Sinistra','IR':'Italia Viva','PE':'+Europa','CR':'Azione','AUT':'Südtiroler Volkspartei (SVP)','ALT':'Union Valdôtaine e liste minori'},
'DE':{'CU':'CDU/CSU','HP':'AfD','SDA':'SPD','GRU':'Bündnis 90/Die Grünen','LINKE':'Die Linke','BSW':'Bündnis Sahra Wagenknecht','LFP':'FDP','ALT':'Liste minori'},
'ES':{'UP':'Partido Popular','PSE':'PSOE','AVZ':'Vox','PC':'Sumar / Podemos','EC':'Esquerra Republicana de Catalunya','UC':'Junts per Catalunya','PNE':'PNV','AE':'EH Bildu','ALT':'Liste minori e regionali'},
'UK':{'LAB':'Labour Party','CON':'Conservative Party','REN':'Reform UK','LIB':'Liberal Democrats','GRN':'Green Party','SIP':'Scottish National Party','CYM':'Plaid Cymru','ALT':'Indipendenti e altri'},
'GR':{'ND':'Nea Dimokratia','TS':'ELAS – Alleanza della Sinistra greca','PA':'PASOK-KINAL','KA':'Speranza per la Democrazia','EL':'Elliniki Lysi','KK':'KKE','PL':'Plefsi Eleftherias','SY':'SYRIZA','FL':'Foni Logikis','NI':'Niki','NL':'Nea Aristera','ALT':'Liste minori'},
'PT':{'AS':'PSD-CDS (Aliança Democrática)','PP':'Partido Socialista','CH':'Chega','LM':'Iniciativa Liberal','FV':'LIVRE','PN':'PAN','CD':'CDU (PCP-PEV)','BR':'Bloco de Esquerda','MA':'Juntos pelo Povo','ALT':'Liste minori'},
'FR':{'RP':'Rassemblement National','UD':'Union des droites pour la République','REN':'Renaissance','PSD':'Parti socialiste','FRB':'La France insoumise','LRU':'Les Républicains','VU':'Les Écologistes','HOR':'Horizons','MDC':'MoDem','GC':'Parti communiste français','ALT':'Divers, regionalisti, oltremare'},
'NL':{'DP':'D66','PVN':'PVV','LVP':'VVD','GLA':'GroenLinks-PvdA','CDV':'CDA','RV':'JA21','FN':'Forum voor Democratie','CP':'ChristenUnie / SGP','BBP':'BoerBurgerBeweging','SVP':'SP','PDN':'Partij voor de Dieren','SV':'DENK','ALT':'50PLUS e altri'},
'PL':{'KOE':'Koalicja Obywatelska','PIO':'Prawo i Sprawiedliwość','KW':'Konfederacja Wolność i Niepodległość','KN':'Konfederacja Korony Polskiej','NLD':'Nowa Lewica (SLD)','LS':'Razem','SL':'PSL','PJ':'Polska 2050','ALT':'Minoranza tedesca e altri'},
'AT':{'CU':'ÖVP','HP':'FPÖ','SDA':'SPÖ','GRU':'Die Grünen','LFP':'NEOS','ALT':'Liste minori'},
'SE':{'S':'Socialdemokraterna','SD':'Sverigedemokraterna','M':'Moderaterna','V':'Vänsterpartiet','C':'Centerpartiet','KD':'Kristdemokraterna','MP':'Miljöpartiet','L':'Liberalerna','ALT':'Liste minori'},
'BE':{'NVA':'N-VA','VB':'Vlaams Belang','CDV':'CD&V','VLD':'Anders','VRU':'Vooruit','GRN':'Groen','PVDA':'PVDA-PTB','PS':'Parti Socialiste','MR':'Mouvement Réformateur','EN':'Les Engagés','ECO':'Ecolo','ALT':'Liste minori'},
'IE':{'FF':'Fianna Fáil','SF':'Sinn Féin','FG':'Fine Gael','LAB':'Labour Party','SD':'Social Democrats','GRN':'Green Party','PBP':'People Before Profit–Solidarity','AON':'Aontú','IND':'Indipendenti','ALT':'Liste minori'},
'CA':{'LIB':'Liberal Party of Canada','CON':'Conservative Party of Canada','BQ':'Bloc Québécois','NDP':'New Democratic Party','GRN':'Green Party of Canada','ALT':'Indipendenti e altri'},
'JP':{'LDP':'Jiyū-Minshutō (LDP)','CDP':'Minshu Kaikaku no Kai','DPP':'Kokumin Minshutō (DPFP)','ISH':'Nippon Ishin no Kai','MIR':'Team Mirai','SAN':'Sanseitō','REW':'Inochi no Tō','JCP':'Partito Comunista Giapponese','ALT':'Indipendenti e altri'},
'DK':{'SU':'Socialdemokratiet','VE':'Venstre','MO':'Moderaterne','DD':'Danmarksdemokraterne','VG':'SF – Socialistisk Folkeparti','LA':'Liberal Alliance','KF':'Det Konservative Folkeparti','EL':'Enhedslisten','RV':'Radikale Venstre','NB':'Nye Borgerlige','AL':'Alternativet','DF':'Dansk Folkeparti'},
'FI':{'NK':'Kansallinen Kokoomus','PF':'Perussuomalaiset','SDF':'Suomen Sosialidemokraattinen Puolue','CE':'Suomen Keskusta','SV':'Vasemmistoliitto','VL':'Vihreä liitto','SW':'Svenska folkpartiet i Finland','KR':'Kristillisdemokraatit'},
'US':{'PCN':'Republican Party','ADA':'Democratic Party','LBR':'Libertarian Party','GRN':'Green Party','ALT':'Indipendenti e altri'}}
R['BR']={'PTB':'Partido dos Trabalhadores – Federação Brasil da Esperança','PLI':'Partido Liberal','UPR':'Federação União Progressista','PSD':'Partido Social Democrático','REB':'Republicanos','MDB':'Movimento Democrático Brasileiro','POD':'Podemos','PSB':'Partido Socialista Brasileiro e PDT','PSO':'Federação PSOL Rede','NOV':'Partido Novo','ALT':'PSDB, Avante, PRD, Solidariedade, Missão e altri'}
R['KR']={'DPK':'Partito Democratico di Corea (Deobureo Minju-dang)','PPP':'Partito del Potere Popolare (Gungmin-ui Him)','RKP':'Partito per la Ricostruzione della Corea (Joguk Hyeoksin-dang)','REF':'Partito della Riforma (Gaehyeok Sin-dang)','PRG':'Partito Progressista (Jinbo-dang)','ALT':'Indipendenti e altri'}
R['AR']={'LLA':'La Libertad Avanza','PJU':'Unión por la Patria (Partido Justicialista)','PRV':'Provincias Unidas','PRO':'Propuesta Republicana (PRO)','UCR':'Unión Cívica Radical','FED':'Innovación Federal e partiti provinciali','FIT':'Frente de Izquierda y de Trabajadores – Unidad','ALT':'Coalición Cívica, MID e altri'}
R['AU']={'ALP':'Australian Labor Party','COA':'Liberal–National Coalition','ONP':'Pauline Hanson’s One Nation','GRN':'Australian Greens','IND':'Indipendenti (Community Independents)','ALT':'Katter’s Australian Party, Centre Alliance e altri'}
R['NZ']={'NNP':'New Zealand National Party','NLP':'New Zealand Labour Party','GRN':'Green Party of Aotearoa New Zealand','ACT':'ACT New Zealand','NZF':'New Zealand First','OPP':'Opportunity','MAO':'Te Pāti Māori'}
R['AL']={'PSA':'Partia Socialiste','PDA':'Partia Demokratike – Aleanca për Shqipërinë Madhështore','AGR':'Partia Mundësia','SHB':'Shqipëria Bëhet','BAS':'Lëvizja Bashkë','PSD':'Partia Socialdemokrate'}
R['SM']={'DCS':'Partito Democratico Cristiano Sammarinese','LIB':'Libera – Partito Socialista','PSD':'Partito dei Socialisti e dei Democratici','RFU':'Repubblica Futura','DML':'Domani Motus Liberi','ARI':'Alleanza Riformista','REE':'Movimento RETE'}
R['LU']={'LCS':'Chrëschtlech-Sozial Vollekspartei (CSV)','LDP':'Demokratesch Partei','LSA':'Lëtzebuerger Sozialistesch Aarbechterpartei (LSAP)','LAD':'Alternativ Demokratesch Reformpartei (ADR)','LGR':'déi Gréng','LLE':'déi Lénk','LPI':'Piratepartei Lëtzebuerg','ALT':'Fokus, KPL, Volt e altri'}
R['IS']={'ISF':'Samfylkingin','ISJ':'Sjálfstæðisflokkurinn','IVI':'Viðreisn','IFF':'Flokkur fólksins','IMI':'Miðflokkurinn','IFR':'Framsóknarflokkurinn','IVG':'Vinstrihreyfingin – grænt framboð','ISO':'Sósíalistaflokkur Íslands','IPI':'Píratar'}
R['AD']={'ADA':'Demòcrates per Andorra','ACO':'Concòrdia','AEN':'Andorra Endavant','APS':'Partit Socialdemòcrata','AAC':'Acció per Andorra'}
R['MT']={'MPL':'Partit Laburista','MPN':'Partit Nazzjonalista','MMO':'Momentum','MAD':'AD+PD','MAM':'Aħwa Maltin'}
R['RO']={'RAU':'Alianța pentru Unirea Românilor (AUR)','RPS':'Partidul Social Democrat','RPN':'Partidul Național Liberal','RUS':'Uniunea Salvați România','RUD':'Uniunea Democrată Maghiară din România (UDMR)','RSO':'S.O.S. România','RPO':'Partidul Oamenilor Tineri'}
R['CZ']={'CAN':'ANO 2011','CST':'Starostové a nezávislí (STAN)','COD':'Občanská demokratická strana','CSP':'Svoboda a přímá demokracie','CPI':'Česká pirátská strana','CKD':'KDU-ČSL','CMO':'Motoristé sobě','CTO':'TOP 09','CSC':'Stačilo!'}
R['NO']={'NAP':'Arbeiderpartiet','NFP':'Fremskrittspartiet','NHO':'Høyre','NRO':'Rødt','NSV':'Sosialistisk Venstreparti','NSP':'Senterpartiet','NMG':'Miljøpartiet De Grønne','NKF':'Kristelig Folkeparti','NVE':'Venstre'}
R['CH']={'UDC':'UDC – Unione Democratica di Centro','PSS':'Partito Socialista Svizzero','PLR':'PLR – I Liberali Radicali','CEN':'Alleanza del Centro','VER':'Verdi Svizzeri','VLB':'Verdi Liberali Svizzeri','PEV':'Partito Evangelico Svizzero','UDF':'Unione Democratica Federale'}
SIG={k:dict(x.split('=') for x in v.split()) for k,v in SIG.items()}
wb=Workbook();ws=wb.active;ws.title='Partiti'
H=['Paese','Sigla','Partito (nel gioco)','Leader (di fantasia)','Famiglia politica','Economia (-10 sx … +10 dx)','Sociale (-10 lib … +10 cons)','Europa/Nazione (-10 pro-UE … +10 sovranista)','Carisma (0-10)','Sondaggi di partenza %','Seggi di partenza','Seggi 2ª camera','Solo nelle regioni','Fisso','Equivalente reale (ispirazione)','Colore','Leader reale','Sigla reale']
ws.append(H)
for r in d['P']:
    cc=r[0];row=[r[1],r[2],r[3],r[4],r[5],r[6],r[7],r[8],r[9],r[10],r[11],r[12],', '.join(r[13]) if isinstance(r[13],list) else r[13],r[14],R.get(cc,{}).get(r[2],''),r[15]]
    row.append(LEAD.get(r[0],{}).get(r[2],''));row.append(SIG.get(r[0],{}).get(r[2],''));ws.append(row)
def style(ws,widths):
    for c in ws[1]:c.font=Font(bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='2B3A55');c.alignment=Alignment(wrap_text=True,vertical='center')
    ws.freeze_panes='A2';ws.auto_filter.ref=ws.dimensions
    for i,w in enumerate(widths,1):ws.column_dimensions[get_column_letter(i)].width=w
    ws.row_dimensions[1].height=45
style(ws,[16,8,34,22,34,12,12,14,10,11,10,10,12,6,40,10,26,12])
w2=wb.create_sheet('Città');w2.append(['Sigla','Città','Paese','Seggi consiglio','N. distretti','Partito di governo (inizio)','Distretti (nomi reali)'])
for r in d['CI']:w2.append(r)
style(w2,[8,26,16,10,10,14,120])
w3=wb.create_sheet('Scenari storici');w3.append(['Sigla','Scenario','Inizio','Seggi','Partiti'])
for r in sorted(d['SC'],key=lambda x:x[0]):w3.append(r)
style(w3,[10,22,14,8,140])
w4=wb.create_sheet('Scenari - partiti e leader');w4.append(['Scenario','Paese','Sigla','Partito (nel gioco)','Leader (di fantasia)','Partito reale','Leader reale','Sigla reale'])
for r in d['SP']:
    pr,ld=SCR.get(r[0],{}).get(r[2],('',''))
    w4.append([r[0],r[1],r[2],r[3],r[4],pr,ld,SSIG.get(pr,pr if len(pr)<=8 else '')])
for k,L in LUNGA.items():
    for sg,p,l,rp,rl,rs in L: w4.append([k+'LUNGA','La storia lunga',sg,p,l,rp,rl,rs])
for k,n in d.get('LG',[]):
    noti={x for r in w4.iter_rows(min_row=2,values_only=True) if r[0][:2]==k for x in (r[3],r[4]) if x}|{x for r in d['P'] if r[0]==k for x in (r[3],r[4])}
    if n not in noti: print('SENZA NOME VERO nella storia lunga',k,n)
style(w4,[10,16,8,34,26,34,26,12])
# esponenti che possono succedere al leader: nome nel gioco (di fantasia, sempre lo stesso) e persona reale
from nomi_epoche import EPOCHE,CAPI
w6=wb.create_sheet('Nomi per epoca');w6.append(['Paese','Partito (nel gioco)','Dal','Al','Nome reale','Sigla reale (o «leader»)'])
for k,L in EPOCHE.items():
    for r in L: w6.append([k,*r])
for k,L in CAPI.items():
    for r in L: w6.append([k,*r,'leader'])
w5=wb.create_sheet('Altri esponenti');w5.append(['Paese o scenario','Sigla','Nome nel gioco','Nome reale'])
fin={r[0]:r[1] for r in d['P']};ln=lambda n:n.split()[-1].lower()
for k,T in list(ALT.items())+sorted(SALT.items()):
    cc=k[:2];cg=COG[cc].split();nm=NOMI[cc].split();i=0
    taken={ln(r[4]) for r in d['P'] if r[0]==cc and r[4]}|{ln(r[4]) for r in d['SP'] if r[0]==k}
    cg=[c for c in cg if c.lower() not in taken]
    ids={r[2] for r in d['P'] if r[0]==k} if len(k)==2 else {r[2] for r in d['SP'] if r[0]==k}
    for p,L in T.items():
        assert p=='IND' or p in ids,(k,p,ids)
        for n in L.split('|'):
            assert '*' not in n and i<len(cg),(k,p,n,i,len(cg))
            w5.append([k,p,nm[(i*7+len(k)*3+i//10)%10]+' '+cg[i],n]);i+=1
# i nomi del gioco devono essere di fantasia: mai uguali a quelli reali
for w,f,r,l,g in ((ws,2,14,3,16),(w4,3,5,4,6)):
    for row in w.iter_rows(min_row=2,values_only=True):
        for x,y in ((f,r),(l,g)):
            if row[x] and row[x]!='—' and row[x]==row[y] and row[x]!='Indipendenti': print('NOME VERO NEL GIOCO',row[:3],row[x])
# nessuna persona due volte nello stesso gioco
for k,T in list(ALT.items())+list(SALT.items()):
    ld={(x if isinstance(x,str) else x[1]) for x in (LEAD if len(k)==2 else SCR)[k].values()}
    al=[n for L in T.values() for n in L.split('|')]+([TECN[k][1]] if k in TECN else [])
    dp=[n for n in al if n in ld or al.count(n)>1]
    if dp: print('DOPPIONI',k,dp)
for k,(a,b) in TECN.items(): w5.append([k,'TEC',a,b])
style(w5,[16,8,30,30])
wb.save('partiti-palazzo-e-piazza.xlsx');print('ok')

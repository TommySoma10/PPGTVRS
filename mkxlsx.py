import json,sys
sys.path.insert(0,'.')
from nomi_reali import L as LEAD,SCR
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.utils import get_column_letter
d=json.load(open('pdata.json'))
R={
'IT':{'PL':'Fratelli d’Italia','LEGA':'Lega','FN':'Futuro Nazionale (destra sovranista radicale)','FP':'Forza Italia','NM':'Noi Moderati','PDP':'Partito Democratico','MC':'Movimento 5 Stelle','AVS':'Alleanza Verdi e Sinistra','IR':'Italia Viva','PE':'+Europa','CR':'Azione','AUT':'Südtiroler Volkspartei (SVP)','ALT':'Union Valdôtaine e liste minori'},
'DE':{'CU':'CDU/CSU','HP':'AfD','SDA':'SPD','GRU':'Bündnis 90/Die Grünen','LINKE':'Die Linke','BSW':'Bündnis Sahra Wagenknecht','LFP':'FDP','ALT':'Liste minori'},
'ES':{'UP':'Partido Popular','PSE':'PSOE','AVZ':'Vox','PC':'Sumar / Podemos','EC':'Esquerra Republicana de Catalunya','UC':'Junts per Catalunya','PNE':'PNV','AE':'EH Bildu','ALT':'Liste minori e regionali'},
'UK':{'LAB':'Labour Party','CON':'Conservative Party','REN':'Reform UK','LIB':'Liberal Democrats','GRN':'Green Party','SIP':'Scottish National Party','CYM':'Plaid Cymru','ALT':'Indipendenti e altri'},
'GR':{'ND':'Nea Dimokratia','TS':'SYRIZA (Alleanza Progressista), analogo approssimativo','PA':'PASOK-KINAL','KA':'Analogo approssimativo: movimento civico di centrosinistra','EL':'Elliniki Lysi','KK':'KKE','PL':'Plefsi Eleftherias','SY':'Analogo approssimativo: sinistra radicale (SYRIZA 2015 / MeRA25)','FL':'Foni Logikis','NI':'Niki','NL':'Nea Aristera','ALT':'Liste minori'},
'PT':{'AS':'PSD-CDS (Aliança Democrática)','PP':'Partido Socialista','CH':'Chega','LM':'Iniciativa Liberal','FV':'LIVRE','PN':'PAN','CD':'CDU (PCP-PEV)','BR':'Bloco de Esquerda','MA':'Forze regionali di Madeira','ALT':'Liste minori'},
'FR':{'RP':'Rassemblement National','UD':'UDR (Ciotti)','REN':'Renaissance','PSD':'Parti socialiste','FRB':'La France insoumise','LRU':'Les Républicains','VU':'Les Écologistes','HOR':'Horizons','MDC':'MoDem','GC':'Parti communiste français','ALT':'Divers, regionalisti, oltremare'},
'NL':{'DP':'D66','PVN':'PVV','LVP':'VVD','GLA':'GroenLinks-PvdA','CDV':'CDA','RV':'JA21','FN':'Forum voor Democratie','CP':'ChristenUnie / SGP','BBP':'BoerBurgerBeweging','SVP':'SP','PDN':'Partij voor de Dieren','SV':'DENK','ALT':'50PLUS e altri'},
'PL':{'KOE':'Koalicja Obywatelska','PIO':'Prawo i Sprawiedliwość','KW':'Konfederacja Wolność i Niepodległość','KN':'Konfederacja Korony Polskiej','NLD':'Nowa Lewica (SLD)','LS':'Razem','SL':'PSL','PJ':'Polska 2050','ALT':'Minoranza tedesca e altri'},
'AT':{'CU':'ÖVP','HP':'FPÖ','SDA':'SPÖ','GRU':'Die Grünen','LFP':'NEOS','ALT':'Liste minori'},
'SE':{'S':'Socialdemokraterna','SD':'Sverigedemokraterna','M':'Moderaterna','V':'Vänsterpartiet','C':'Centerpartiet','KD':'Kristdemokraterna','MP':'Miljöpartiet','L':'Liberalerna','ALT':'Liste minori'},
'BE':{'NVA':'N-VA','VB':'Vlaams Belang','CDV':'CD&V','VLD':'Open VLD','VRU':'Vooruit','GRN':'Groen','PVDA':'PVDA-PTB','PS':'Parti Socialiste','MR':'Mouvement Réformateur','EN':'Les Engagés','ECO':'Ecolo','ALT':'Liste minori'},
'IE':{'FF':'Fianna Fáil','SF':'Sinn Féin','FG':'Fine Gael','LAB':'Labour Party','SD':'Social Democrats','GRN':'Green Party','PBP':'People Before Profit–Solidarity','AON':'Aontú','IND':'Indipendenti','ALT':'Liste minori'},
'CA':{'LIB':'Liberal Party of Canada','CON':'Conservative Party of Canada','BQ':'Bloc Québécois','NDP':'New Democratic Party','GRN':'Green Party of Canada','ALT':'Indipendenti e altri'},
'JP':{'LDP':'Jiyū-Minshutō (LDP)','CDP':'Rikken Minshutō (CDP), area del centrosinistra e Kōmeitō','DPP':'Kokumin Minshutō (DPFP)','ISH':'Nippon Ishin no Kai','MIR':'Team Mirai (analogo approssimativo)','SAN':'Sanseitō','REW':'Reiwa Shinsengumi','JCP':'Partito Comunista Giapponese','ALT':'Indipendenti e altri'},
'DK':{'SU':'Socialdemokratiet','VE':'Venstre','MO':'Moderaterne','DD':'Danmarksdemokraterne','VG':'SF – Socialistisk Folkeparti','LA':'Liberal Alliance','KF':'Det Konservative Folkeparti','EL':'Enhedslisten','RV':'Radikale Venstre','NB':'Nye Borgerlige','AL':'Alternativet','DF':'Dansk Folkeparti'},
'FI':{'NK':'Kansallinen Kokoomus','PF':'Perussuomalaiset','SDF':'Suomen Sosialidemokraattinen Puolue','CE':'Suomen Keskusta','SV':'Vasemmistoliitto','VL':'Vihreä liitto','SW':'Svenska folkpartiet i Finland','KR':'Kristillisdemokraatit'},
'US':{'PCN':'Republican Party','ADA':'Democratic Party','LBR':'Libertarian Party','GRN':'Green Party','ALT':'Indipendenti e altri'}}
wb=Workbook();ws=wb.active;ws.title='Partiti'
H=['Paese','Sigla','Partito (nel gioco)','Leader (di fantasia)','Famiglia politica','Economia (-10 sx … +10 dx)','Sociale (-10 lib … +10 cons)','Europa/Nazione (-10 pro-UE … +10 sovranista)','Carisma (0-10)','Sondaggi di partenza %','Seggi di partenza','Seggi 2ª camera','Solo nelle regioni','Fisso','Equivalente reale (ispirazione)','Colore','Leader reale']
ws.append(H)
for r in d['P']:
    cc=r[0];row=[r[1],r[2],r[3],r[4],r[5],r[6],r[7],r[8],r[9],r[10],r[11],r[12],', '.join(r[13]) if isinstance(r[13],list) else r[13],r[14],R.get(cc,{}).get(r[2],''),r[15]]
    row.append(LEAD.get(r[0],{}).get(r[2],''));ws.append(row)
def style(ws,widths):
    for c in ws[1]:c.font=Font(bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='2B3A55');c.alignment=Alignment(wrap_text=True,vertical='center')
    ws.freeze_panes='A2';ws.auto_filter.ref=ws.dimensions
    for i,w in enumerate(widths,1):ws.column_dimensions[get_column_letter(i)].width=w
    ws.row_dimensions[1].height=45
style(ws,[16,8,34,22,34,12,12,14,10,11,10,10,12,6,40,10,26])
w2=wb.create_sheet('Città');w2.append(['Sigla','Città','Paese','Seggi consiglio','N. distretti','Partito di governo (inizio)','Distretti (nomi reali)'])
for r in d['CI']:w2.append(r)
style(w2,[8,26,16,10,10,14,120])
w3=wb.create_sheet('Scenari storici');w3.append(['Sigla','Scenario','Inizio','Seggi','Partiti'])
for r in sorted(d['SC'],key=lambda x:x[0]):w3.append(r)
style(w3,[10,22,14,8,140])
w4=wb.create_sheet('Scenari - partiti e leader');w4.append(['Scenario','Paese','Sigla','Partito (nel gioco)','Leader (di fantasia)','Partito reale','Leader reale'])
for r in d['SP']:
    pr,ld=SCR.get(r[0],{}).get(r[2],('',''))
    w4.append([r[0],r[1],r[2],r[3],r[4],pr,ld])
style(w4,[10,16,8,34,26,34,26])
wb.save('partiti-palazzo-e-piazza.xlsx');print('ok')

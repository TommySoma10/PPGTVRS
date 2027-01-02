/* ===== v116: conti pubblici iniziali calibrati sul deficit storico ===== */
(function(){
/* deficit/PIL delle amministrazioni pubbliche (positivo = deficit), valori arrotondati */
const DEF={IT:3.1,DE:3.5,FR:5.2,ES:2.7,UK:4.3,US:6.8,GR:-0.6,PT:-0.3,NL:2.3,PL:6.5,AT:4.5,SE:1.8,BE:5.3,IE:-2,DK:-2,NO:0,BR:8.1,KR:1.1,AR:.3,AU:2.6,NZ:3.2,AL:2.4,SM:.6,LU:.8,IS:1.6,AD:-1.6,MT:2.7,CZ:2.8,RO:6,FI:4,CA:2,JP:2.5,
IT1994:9,IT2013:2.9,IT2018:2.2,IT1948:5,IT1976:9,IT2008:2.6,IT2022:8,
DE1998:2.5,DE2005:3.3,DE2021:3.2,ES2011:9.7,ES2016:4.3,GR2012:9,GR2015:5.6,UK1997:3.5,UK2010:9.5,UK2017:2.5,
PT2011:7.7,PT2015:4.4,NL2012:3.9,NL2017:-1.3,PL2015:2.6,AT2017:0.8,AT2019:-0.6,SE2018:-0.8,SE2022:-1.1,BE2010:4.1,IE2011:12,IE2020:-0.5,
CA2015:0.1,CA2019:0,JP2009:9.8,JP2012:8.6,US1992:5.8,US2000:-1.5,US2008:6.6,US2016:4.4,US2020:6,US2024:7.3,
IT1992:10.4,UK1945:9,AT1945:4,BE1946:8,CA1945:11,NL1946:6,NO1945:4,SE1948:-1,RO1990:1,US1948:-1,PL1991:6.5,FI1945:7,IE1948:2,JP1955:1,CH1947:-1,DK1945:4,CZ1990:1,CA1993:8.7,DE1972:.5,UK1979:3.3,ES1982:5.6,ES1977:.6,FR1958:2.4,DE1949:.5,PT1976:5.5,GR1974:1.8,DK2011:2.1,DK2019:-4.1,FI2011:1,NO1993:1.4,NO2021:0,CZ1998:4.1,CZ2006:2.2,RO1996:3.6,RO2020:9.3,FI2019:.9,CH2003:1.7,CH2019:-1.3,
FR2002:3.2,FR2007:2.6,FR2012:5.2,FR2017:3,FR2022:4.7};
window.DEFSTART=DEF;
/* tasso «normale» dove è lontano dal 3,25% usato per gli altri Paesi con moneta propria */
const RN={JP:1.75,SE:2.25,DK:2.25,CH:.75,PL:4};
Object.entries(C).forEach(([k,c])=>{const b=c.base||(c.scen?k.slice(0,2):k);if(!c.city&&c.econ&&c.econ.rn==null&&RN[b]!=null){const p=c.econ.pol;c.econ.rn=c.scen&&p>RN[b]+3?Math.round((p-1)*4)/4:RN[b]}});
const sum=o=>Object.values(o).reduce((a,v)=>a+v,0);
/* entrate totali vere dell'anno (Eurostat, % del PIL): le imposte dello scenario si scalano di conseguenza */
const ENT={CZ1998:37.5,CZ2006:39.3,RO1996:29.6,RO2020:32.7};
Object.entries(ENT).forEach(([k,v])=>{const c=C[k];if(!c||!c.tax)return;const f=v/sum(c.tax);c.tax=Object.fromEntries(Object.entries(c.tax).map(([a,x])=>[a,Math.round(x*f*100)/100]))});
Object.entries(DEF).forEach(([k,target])=>{const c=C[k];if(!c||!c.spend||!c.tax||!c.econ)return;
 const spend=sum(c.spend),now=c.econ.avgR*c.econ.debt/100+spend-sum(c.tax),gap=now-target;
 if(Math.abs(gap)<.25)return;
 const f=(spend-gap)/spend;c.spend=Object.fromEntries(Object.entries(c.spend).map(([a,v])=>[a,Math.round(v*f*100)/100]))});
})();

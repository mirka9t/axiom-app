/* =====================================================================
   AXIOM — prices, in one place.
   These are the starting values. Prices, lengths and promo codes changed in
   the admin panel (Settings) are kept in the database and win over them.
     price             in so'm
     days              how long AXIOM stays open
     promo             CODE: percent off
     welcome           Ganymedes given with every confirmed payment
     old               earlier prices: receipts sent before the change
                       are still shown as correct to the admin
   After changing this file, redeploy (and raise CACHE in sw.js).
   ===================================================================== */
var AXPLANS=(function(){
var P={
  plans:{
    w:{id:"w",price:6000,days:7},
    m:{id:"m",price:19000,days:30},
    q:{id:"q",price:45000,days:90},
    y:{id:"y",price:129000,days:365,best:1}
  },
  order:["w","m","q","y"],
  promo:{SAMARKAND:20,AXIOM50:50,STUDENT:30},
  welcome:300,
  old:{m:[39000],y:[299000]}
};
/* what a plan costs with a promo code */
P.total=function(kind,promo){var x=P.plans[kind];return x?Math.round(x.price*(1-(P.promo[promo]||0)/100)):null};
/* is this amount right for the plan — at today's price or an earlier one? */
P.matches=function(kind,promo,amount){if(!P.plans[kind])return true;var k=1-(P.promo[promo]||0)/100;return [P.plans[kind].price].concat(P.old[kind]||[]).some(function(p){return Math.round(p*k)===+amount})};
P.perDay=function(kind){var x=P.plans[kind];return Math.round(x.price/x.days/10)*10};
/* percent cheaper than paying month by month */
P.save=function(kind){var x=P.plans[kind],m=P.plans.m;return Math.max(0,Math.round(100*(1-(x.price/x.days)/(m.price/m.days))))};
P.cheapest=function(){return P.order.map(function(k){return P.plans[k]}).sort(function(a,b){return a.price-b.price})[0]};
P.fmt=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")};
return P})();

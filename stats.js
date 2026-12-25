'use strict';
// Đếm lượt chơi bằng Google Analytics, nạp qua Google Tag Manager.
// Chỉ chạy trên trang web chính thức: mở từ máy hoặc từ bản sao thì không gọi ra mạng.
const Stat=(()=>{
 const GTM='GTM-N5SD8TDM',HOST='evilcoder13.github.io',OFF='dong-dao-khong-do';
 const live=location.hostname===HOST;let off=false,on=false;
 try{off=localStorage.getItem(OFF)==='1'}catch(e){}
 function gtag(){window.dataLayer.push(arguments)}
 function start(){
  if(on)return;on=true;window.dataLayer=window.dataLayer||[];
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('set','allow_google_signals',false);
  gtag('js',new Date());
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM;document.head.append(s);
 }
 if(live){
  if(!off)start();
  const p=document.getElementById('stat'),b=document.getElementById('bStat'),t=document.getElementById('tStat');p.hidden=false;
  const draw=()=>{t.textContent=off?'Lượt chơi của bạn không được đếm.':'Trang này đếm lượt chơi bằng Google Analytics.';b.textContent=off?'Cho đếm lại':'Đừng đếm tôi'};draw();
  // Nạp lại trang để thay đổi có hiệu lực trọn vẹn.
  b.onclick=()=>{try{off?localStorage.removeItem(OFF):localStorage.setItem(OFF,'1')}catch(e){return}location.reload()};
 }
 return(name,data)=>{if(on)gtag('event',name,data)};
})();

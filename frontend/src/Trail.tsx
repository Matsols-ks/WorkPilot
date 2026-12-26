import React from "react";

function grove(x:number,y:number,end:number,rise:number,count:number,size:number,color:string) {
  return Array.from({length: count},(_,i)=>{
    const s=size*(.36+.64*Math.abs(Math.sin(i*73.7+5)));
    return <use key={i} href="#fir" fill={color} transform={`translate(${x+(end-x)*i/count} ${y+rise*i/count+3*Math.cos(i*55)}) scale(${s})`}/>;
  });
}

export default function Trail(){
 return <svg className="trail" aria-hidden="true" viewBox="0 0 1440 620" preserveAspectRatio="none">
  <defs>
   <linearGradient id="sky" x2=".2" y2="1"><stop stopColor="#c2e6fc"/><stop offset=".72" stopColor="#fff7df"/></linearGradient>
   <linearGradient id="mist"><stop stopColor="#f1f9ff"/><stop offset=".29" stopColor="#eff9ff" stopOpacity=".96"/><stop offset=".62" stopColor="#ecf9ff" stopOpacity="0"/></linearGradient>
   <linearGradient id="rock" x2=".1" y2="1"><stop stopColor="#508abe"/><stop offset="1" stopColor="#bbdfeb"/></linearGradient>
   <linearGradient id="hill" x2="0" y2="1"><stop stopColor="#69c4a9"/><stop offset="1" stopColor="#147575"/></linearGradient>
   <radialGradient id="sunlight"><stop stopColor="#fff3b4"/><stop offset="1" stopColor="#fff7ca" stopOpacity="0"/></radialGradient>
   <path id="fir" d="M0 0l-1-9-14 2 7-11-5 1 8-13-5 2 7-14-4 1 7-26 7 26-4-1 7 14-5-2 8 13-5-1 7 11-14-2L1 0Z"/>
   <path id="cloud" d="M0 0q5-10 35-9 18-26 52-14 30-46 70-1 20-4 35 11 37 0 50 13Z"/>
  </defs>
  <path fill="url(#sky)" d="M0 0H1440V620H0Z"/>
  <circle cx="1150" cy="177" r="237" fill="url(#sunlight)"/>
  <circle cx="1150" cy="177" r="79" fill="#ffda89"/>
  <g fill="white" opacity=".72"><use href="#cloud" transform="translate(647 165) scale(.77 .67)"/><use href="#cloud" transform="translate(1250 112) scale(1.18 .85)"/><use href="#cloud" transform="translate(1042 213) scale(1.4 .5)"/><use href="#cloud" transform="translate(322 93) scale(.55 .38)"/></g>
  <path fill="#b0d6e6" d="M0 359l305-151 92 55 102-41 108 72 59-30 84 34 123-96 76 57 60-28 130 51 129-93 50 28 122-82v485H0Z"/>
  <path fill="url(#rock)" d="M390 460L755 232 818 270 886 216 915 207 983 128 1034 181 1066 193 1109 253 1154 270 1216 323 1320 385 1440 443V620H390Z"/>
  <path fill="#447fb0" d="M983 128l51 53 32 12 43 60 45 17 62 53 104 62-247-64-73-89-33-16Z"/>
  <path fill="#f8fcff" d="M808 282l78-66 29-9 68-79 51 53 32 12 43 60-57-40-8 14-43-43 12 33-31-26-35 58 3-36-48 52 21-42-42 26 12-18Z"/>
  <path fill="#cbe4f4" d="M983 128l51 53 32 12 43 60-57-40-8 14-43-43 12 33-31-26 9-15Z"/>
  <path fill="#fff" d="M666 286l89-54 63 38-57-15-22 16 4-13Z"/>
  <path fill="#79b1cc" d="M0 372L336 260 547 338 678 302 766 346 880 307 973 351 1142 293 1262 236 1342 261 1440 208V620H0Z"/>
  <path fill="#478eaa" d="M0 476L322 312 501 351 605 337 779 398 914 373 1002 402 1210 338 1440 264V620H0Z"/>
  <path fill="#286e87" d="M600 486L924 428 1118 376 1262 343 1440 292V620H600Z"/>
  {grove(925,432,1445,-136,124,.54,"#286e87")}
  <path fill="#96d7dd" d="M0 431Q425 390 764 426L942 442 799 488 0 525Z"/>
  <path fill="#e7faf7" d="M612 440l264 3-146 3 74 11-253 3 199-6Z"/>
  <path fill="#328d8d" d="M0 342Q353 321 616 443L876 549V620H0Z"/>
  {grove(518,415,868,137,88,.7,"#328d8d")}
  <path fill="url(#hill)" d="M381 620Q697 475 951 456C1084 440 1134 355 1236 351Q1343 345 1440 403V620Z"/>
  <path fill="#258d82" d="M644 620Q1099 517 1294 401L1198 508 1440 408V620Z"/>
  <path fill="#ffe1a6" d="M1208 354C1091 393 1316 405 1103 461C910 512 1194 533 931 620H721C1107 537 895 501 1089 452C1284 403 1072 392 1208 354Z"/>
  <path fill="#ffd28c" d="M721 620C1107 537 895 501 1089 452C951 498 1126 552 837 620Z"/>
  <path fill="#146364" d="M1013 620Q1242 496 1440 468V620Z"/>
  {grove(1215,536,1450,-80,35,1.55,"#146364")}
  <path fill="#0b424f" d="M1126 620L1440 507V620Z"/>
  {grove(1268,579,1460,-54,18,2.46,"#0b424f")}
  <use href="#fir" transform="translate(1391 554) scale(4)" fill="#0b424f"/>
  <path fill="#18596a" d="M0 434Q410 398 742 620H0Z"/>
  {grove(369,466,723,156,51,1.45,"#18596a")}
  <path fill="url(#mist)" d="M0 0H1440V620H0Z"/>
  <g stroke="#153952" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M1209 354v-88"/><path d="M826 129q10-1 14 6 3-10 14-12M873 102q6 0 10 5 3-7 11-8M792 107q7-1 10 4 3-6 9-7"/></g>
  <path fill="#ff633f" d="M1210 266c19-12 38 12 66 0l-13 15 12 12c-25 11-43-10-65 0Z"/>
  <g transform="translate(1040 495)">
    <ellipse rx="32" ry="5" fill="#996e44" opacity=".35"/>
    <path stroke="#132d48" strokeWidth="10" d="M-6-39L-10-2M4-39L10-5"/>
    <path stroke="#10263a" strokeWidth="6" strokeLinecap="round" d="M-14-2h9M8-4h9"/>
    <circle cy="-79" r="11" fill="#bf7044"/><path fill="#162d40" d="M-10-73Q-19-97 8-90L13-82 4-83 2-71Z"/>
    <path fill="#ff6b32" d="M-14-67Q-2-76 13-67L23-42 15-39 11-50 11-33H-14L-13-50-20-35-26-39Z"/>
    <rect x="-18" y="-67" width="26" height="33" rx="8" fill="#183855"/><rect x="-16" y="-54" width="19" height="15" rx="4" fill="#325b74"/><rect x="-20" y="-68" width="30" height="8" rx="4" fill="#ffb84c"/>
    <path stroke="#17394b" strokeWidth="2" d="M22-47L28 0"/>
  </g>
 </svg>
}

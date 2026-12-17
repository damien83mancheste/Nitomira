function light(){
 const c=document.querySelector('.light')
 if(!c)return
 const g=c.getContext('2d'),d=Math.min(devicePixelRatio,2),w=c.clientWidth,h=c.clientHeight
 c.width=w*d;c.height=h*d
 g.scale(w*d/1000,h*d/700)
 let seed=317
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 g.globalCompositeOperation='lighter'
 for(let i=0;i<700;i++){
   let x=rand()*1000,y=rand()*700,r=rand()**5*1.6+.15
   g.fillStyle='rgba(255,45,38,'+rand()*.65+')'
   g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
 }
 function strand(a,b,k){
   let p=a*55,q=b*50,t=k*20
   g.beginPath()
   g.moveTo(-80,605+p*1.9)
   g.bezierCurveTo(320,480-q*3,245+p*1.45,610+q,320+p,325+t)
   g.bezierCurveTo(395+p,40+q,355-p*.3,50+q,545+t,346+p)
   g.bezierCurveTo(735-t,642+p,702+q,640-p,770+q,326+t)
   g.bezierCurveTo(838+q,12+p,925-p,245+q*3,1150,40-p*3)
 }
 for(let i=0;i<670;i++){
   let angle=i*.029,rad=i<85?1.1+rand()*1.25:rand()**.48
   let a=Math.sin(angle)*rad,b=Math.cos(angle)*rad
   strand(a,b,rand()-.5)
   let hot=rand()**6
   g.strokeStyle='rgba(255,'+(12+hot*65)+','+(9+hot*45)+','+((i<85?.14:.18)+hot*.58)+')'
   g.lineWidth=i<85?.6:.32+rand()*.85
   if(i%90===0){g.shadowColor='#ff0018';g.shadowBlur=7*d}
   g.stroke();g.shadowBlur=0
 }
}
let timer
addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(light,100)})

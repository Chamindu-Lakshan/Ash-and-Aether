const fs=require('fs'),{createCanvas,Image,loadImage}=require('@napi-rs/canvas')
const html=fs.readFileSync(process.argv[2],'utf8')
let innerWidth=1280,innerHeight=720,devicePixelRatio=1,window={addEventListener(){}},requestAnimationFrame=()=>{},values={},localStorage={getItem:k=>values[k],setItem:(k,v)=>values[k]=v,removeItem:k=>delete values[k]}
const stub=()=>({insertAdjacentHTML(k,v){this.innerHTML+=v},animate(){},innerHTML:'',textContent:'',classList:{toggle(){},add(){},remove(){}},append(){},prepend(){},after(){},replaceWith(){},addEventListener(){},querySelector:()=>stub(),style:{},setAttribute(){}})
let can=createCanvas(innerWidth,innerHeight),orig=can.getContext.bind(can)
can.getContext=k=>k==='webgl'?null:orig(k)
Object.assign(can,{clientWidth:innerWidth,clientHeight:innerHeight,addEventListener(){}})
const els={world:can, debug11:createCanvas(800,450),chart:createCanvas(1100,700),mini:createCanvas(160,160)}
const document={getElementById:id=>els[id]??=stub(),querySelectorAll:()=>[],querySelector:()=>stub(),createElement:k=>k==='canvas'?createCanvas(100,100):stub(),body:stub(),documentElement:stub()}
const skyURL=html.match(/data:image\/webp;base64,[a-zA-Z0-9+\/=]+/)[0];
const test=(process.argv[3].endsWith('relationships183.js')?'':'answer183(true);')+fs.readFileSync(process.argv[3],'utf8')
eval(html.split('<script>')[1].split('</script>')[0]+'\n;(async()=>{const bg=await loadImage(skyURL);await atlasImage.decode();if(typeof faceSheet!=="undefined"){await faceSheet.decode();if(typeof silkSheet13!=="undefined")await silkSheet13.decode();await gearSheet.decode();if(typeof plantImage!=="undefined")await plantImage.decode()};'+test+'})().catch(e=>{console.error(e);process.exit(1)})')

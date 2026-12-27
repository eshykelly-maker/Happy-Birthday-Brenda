import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const cards = [
  { name:'Pikachu', type:'ELÉTRICO', number:'025', hp:'120', stage:'BÁSICO', rarity:'ULTRA RARA', qualities:['Alegria','Energia contagiante','Espontaneidade'], ability:'Sorriso que ilumina', attack:'Circuito da Alegria', damage:'90+', message:'Que seu novo ciclo venha cheio de energia, alegria e motivos para sorrir. Que essa luz bonita que você transmite continue iluminando tudo ao seu redor. Feliz aniversário, Brenda!', color:'#f7cf43', symbol:'⚡', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' },
  { name:'Eevee', type:'NORMAL', number:'133', hp:'90', stage:'BÁSICO', rarity:'RARA', qualities:['Versatilidade','Carinho','Novas possibilidades'], ability:'Mil caminhos bonitos', attack:'Evolução dos Sonhos', damage:'60', message:'Assim como Eevee, você tem um mundo inteiro de possibilidades pela frente. Que a vida te surpreenda com caminhos lindos, novas descobertas e muito carinho.', color:'#b98252', symbol:'♡', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png' },
  { name:'Sylveon', type:'FADA', number:'700', hp:'110', stage:'ESTÁGIO 1', rarity:'HOLO RARA', qualities:['Delicadeza','Afeto','Doçura'], ability:'Laços de carinho', attack:'Encanto do Coração', damage:'80', message:'Que nunca faltem amor, delicadeza e pessoas que façam seu coração feliz. Que você receba todo o carinho bonito que merece!', color:'#f49ac2', symbol:'✧', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png' },
  { name:'Bulbasaur', type:'PLANTA', number:'001', hp:'70', stage:'BÁSICO', rarity:'RARA', qualities:['Crescimento','Esperança','Cuidado'], ability:'Florescer sempre', attack:'Raízes da Esperança', damage:'50', message:'Que seus sonhos cresçam fortes e floresçam no tempo certo. Que cada novo dia traga motivos para evoluir, sorrir e acreditar em coisas lindas.', color:'#75b98b', symbol:'❀', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' },
  { name:'Charmander', type:'FOGO', number:'004', hp:'80', stage:'BÁSICO', rarity:'HOLO RARA', qualities:['Coragem','Determinação','Brilho próprio'], ability:'Chama da coragem', attack:'Brilho Interior', damage:'70+', message:'Que sua luz continue brilhando e que a chama da felicidade te acompanhe em cada aventura. Nunca deixe de acreditar na força que existe em você!', color:'#f28d55', symbol:'🔥', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' },
  { name:'Squirtle', type:'ÁGUA', number:'007', hp:'70', stage:'BÁSICO', rarity:'RARA', qualities:['Leveza','Calma','Amizade'], ability:'Serenidade', attack:'Onda de Bons Momentos', damage:'50', message:'Que seu caminho seja leve, tranquilo e cheio de momentos que aqueçam o coração. Que você encontre beleza até nas pequenas coisas da vida.', color:'#70b8df', symbol:'✦', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' },
  { name:'Jigglypuff', type:'FADA', number:'039', hp:'80', stage:'BÁSICO', rarity:'HOLO RARA', qualities:['Alegria','Doçura','Criatividade'], ability:'Melodia da felicidade', attack:'Canção dos Sonhos', damage:'60', message:'Que a sua vida tenha uma trilha sonora bonita, muitas risadas e sonhos que virem realidade. Que nunca faltem motivos para cantar e celebrar!', color:'#e99ac5', symbol:'♫', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png' },
  { name:'Mew', type:'PSÍQUICO', number:'151', hp:'110', stage:'BÁSICO', rarity:'ILUSTRAÇÃO ESPECIAL', qualities:['Singularidade','Imaginação','Encanto'], ability:'Magia de ser única', attack:'Desejo de Aniversário', damage:'100', message:'Uma pessoa especial merece um dia especial. Que esse novo capítulo seja cheio de descobertas mágicas, sonhos realizados e momentos inesquecíveis!', color:'#d8a4dc', symbol:'☆', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png' }
];

const splashBackground = '/pokemon-birthday-intro.webp';

function IntroScreen({onStart}){
  return <div className="intro-screen" style={{backgroundImage:`url(${splashBackground})`}}>
    <div className="intro-brand"><b>POKÉMON<br/>BIRTHDAY</b></div>
    <button className="intro-start" onClick={onStart} aria-label="Press Start para entrar no mundo Pokémon"><span className="start-prompt"><i>▶</i> PRESS START</span></button>
  </div>;
}

function World({ onOpen, opened }) {
  const mount = useRef(null);
  const callback = useRef(onOpen);
  callback.current = onOpen;

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#bfe8f5');
    scene.fog = new THREE.Fog('#bfe8f5', 18, 38);
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, .1, 100);
    camera.position.set(0, 5.2, 13.5);
    camera.lookAt(0, 2.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x6a986f, 2.1));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-5, 10, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048,2048);
    scene.add(sun);

    const mat = (color, roughness=.8) => new THREE.MeshStandardMaterial({color, roughness});
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(10,10,.45,64), mat('#77bd78'));
    ground.position.y = -.35; ground.receiveShadow = true; scene.add(ground);
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(5.3,5.5,.28,48), mat('#d7b58a'));
    platform.position.set(0,.02,0); platform.receiveShadow=true; scene.add(platform);
    // Cenário de rota Pokémon: céu, montanhas, nuvens, árvores e vegetação.
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(18,10), new THREE.MeshBasicMaterial({color:'#48b9f2'}));
    sky.position.set(0,3.1,-4.2); scene.add(sky);
    const mountainMat = new THREE.MeshStandardMaterial({color:'#477fae',roughness:1,flatShading:true});
    const mountainBack = new THREE.MeshStandardMaterial({color:'#315f91',roughness:1,flatShading:true});
    const snowMat = new THREE.MeshStandardMaterial({color:'#d9efff',roughness:1,flatShading:true});
    const addMountain=(x,z,scale,mat)=>{
      const m=new THREE.Mesh(new THREE.ConeGeometry(1.8,3.2,5,1),mat);
      m.position.set(x,1.45,z);m.scale.set(scale,scale,scale*.22);scene.add(m);
      const cap=new THREE.Mesh(new THREE.ConeGeometry(.68,.92,5),snowMat);
      cap.position.set(x,2.55*scale,z+.015);cap.scale.set(scale,scale,scale*.23);scene.add(cap);
    };
    addMountain(-4.6,-3.65,1.12,mountainBack);
    addMountain(-1.7,-3.9,1.45,mountainMat);
    addMountain(1.25,-3.8,1.75,mountainBack);
    addMountain(4.5,-3.65,1.25,mountainMat);
    const cloudMat=new THREE.MeshBasicMaterial({color:'#f2fbff'});
    const addCloud=(x,y,z,scale)=>{
      const g=new THREE.Group();
      [[0,0,0,.62],[.48,.12,0,.48],[-.48,.08,0,.42],[.05,.3,0,.42]].forEach(([cx,cy,cz,r])=>{
        const p=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),cloudMat);p.position.set(cx,cy,cz);g.add(p);
      });
      g.position.set(x,y,z);g.scale.setScalar(scale);scene.add(g);
    };
    addCloud(-4.6,4.4,-3.25,1.05);addCloud(3.8,4.5,-3.2,1.12);addCloud(.1,5.1,-3.3,.72);
    const treeTrunk=new THREE.MeshStandardMaterial({color:'#80502d',roughness:1});
    const treeLeaves=[0x248c4d,0x35a94e,0x58bd55].map(color=>new THREE.MeshStandardMaterial({color,roughness:1,flatShading:true}));
    const addTree=(x,z,size=1)=>{
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,.95,7),treeTrunk);
      trunk.position.set(x,.35*size,z);trunk.scale.setScalar(size);scene.add(trunk);
      [[0,1.05,0,.78],[.34,1.35,.02,.58],[-.34,1.35,.02,.58],[0,1.65,0,.48]].forEach(([tx,ty,tz,r],i)=>{
        const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),treeLeaves[i%treeLeaves.length]);
        crown.position.set(x+tx*size,ty*size,z+tz);crown.scale.set(1,1,.62);scene.add(crown);
      });
    };
    addTree(-5.35,-2.35,1.12);addTree(5.35,-2.35,1.12);
    addTree(-4.35,-2.8,.66);addTree(4.35,-2.8,.66);
    const rockMat=new THREE.MeshStandardMaterial({color:'#8c9da5',roughness:1,flatShading:true});
    [-4.3,4.25].forEach((x,i)=>{
      const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.48,0),rockMat);
      rock.position.set(x,.12,-1.95);rock.scale.set(1,.7,.55);scene.add(rock);
    });
    const flowerColors=[0xffd45d,0xff7b62,0xffffff];
    for(let i=0;i<14;i++){
      const x=-5.6+(i%7)*1.85,z=-1.85+(i%2)*.2;
      const stem=new THREE.Mesh(new THREE.CylinderGeometry(.018,.025,.22,5),treeTrunk);
      stem.position.set(x,.12,z);scene.add(stem);
      const bloom=new THREE.Mesh(new THREE.SphereGeometry(.12,8,6),new THREE.MeshBasicMaterial({color:flowerColors[i%3]}));
      bloom.position.set(x,.25,z);scene.add(bloom);
    }
    const distantGrass=new THREE.Mesh(new THREE.PlaneGeometry(15,2.1),new THREE.MeshBasicMaterial({color:'#65c85d'}));
    distantGrass.position.set(0,-.15,-2.5);scene.add(distantGrass);
    // Expositor: madeira, duas prateleiras e suportes individuais.
    const wood = new THREE.MeshStandardMaterial({color:'#87512f',roughness:.42}), trim = new THREE.MeshStandardMaterial({color:'#f2d3a0',roughness:.3,metalness:.12}), dark = mat('#49301f',.5);
    const shelf = (y) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(8.8,.22,1.35), wood);
      s.position.set(0,y,-.25); s.castShadow=true; s.receiveShadow=true; scene.add(s);
      const edge = new THREE.Mesh(new THREE.BoxGeometry(8.9,.12,.12), trim);
      edge.position.set(0,y-.03,.44); scene.add(edge);
      for (let x of [-4.25,4.25]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(.18,1.25,.18), dark);
        leg.position.set(x,y-.65,-.2); scene.add(leg);
      }
    };
    shelf(3.35); shelf(1.65);
    const top = new THREE.Mesh(new THREE.BoxGeometry(9.15,.2,1.5), dark);
    top.position.set(0,4.45,-.25); scene.add(top);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(3.8,.65,.18), trim);
    sign.position.set(0,4.95,-.3); scene.add(sign);

    // Bolas tridimensionais com clique individual.
    const balls = [];
    const ballGroup = new THREE.Group(); scene.add(ballGroup);
    cards.forEach((card,i) => {
      const row = i < 4 ? 0 : 1;
      const col = i % 4;
      const x = -3.15 + col*2.1;
      const y = row === 0 ? 2.38 : .68;
      const z = .1;
      const group = new THREE.Group(); group.position.set(x,y,z); ballGroup.add(group);
      const red = new THREE.Mesh(new THREE.SphereGeometry(.46,48,32,0,Math.PI*2,0,Math.PI/2), new THREE.MeshPhysicalMaterial({color:'#e92832',roughness:.22,metalness:.08,clearcoat:1,clearcoatRoughness:.12}));
      const white = new THREE.Mesh(new THREE.SphereGeometry(.46,48,32,0,Math.PI*2,Math.PI/2,Math.PI/2), new THREE.MeshPhysicalMaterial({color:'#fffdf7',roughness:.22,metalness:.04,clearcoat:1,clearcoatRoughness:.12}));
      group.add(red,white);
      const band = new THREE.Mesh(new THREE.TorusGeometry(.455,.052,16,64), new THREE.MeshPhysicalMaterial({color:'#171b20',roughness:.28,metalness:.35,clearcoat:.8}));
      band.rotation.x=Math.PI/2; group.add(band);
      const button = new THREE.Mesh(new THREE.CylinderGeometry(.145,.145,.09,40), new THREE.MeshPhysicalMaterial({color:'#1e252b',roughness:.22,metalness:.35,clearcoat:1}));
      button.rotation.x=Math.PI/2; button.position.z=.42; group.add(button);
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(.083,.083,.095,40), new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.12,metalness:.05,clearcoat:1}));
      inner.rotation.x=Math.PI/2; inner.position.z=.47; group.add(inner);
      group.userData.index=i;
      group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
      balls.push(group);
    });

    // Árvores e arbustos simples para dar profundidade ao cenário.
    const green = mat('#3f995f'), trunk = mat('#80583c'), flower = mat('#fff3d5');
    for (let i=0;i<9;i++) {
      const x = -8.1 + i*2.0;
      if (Math.abs(x)<4.3) continue;
      const t = new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1.15,8),trunk);
      t.position.set(x,.25,-1.6); scene.add(t);
      const crown = new THREE.Mesh(new THREE.SphereGeometry(.72,16,12),green);
      crown.position.set(x,1.15,-1.6); crown.castShadow=true; scene.add(crown);
    }
    for(let i=0;i<24;i++){
      const a = i/24*Math.PI*2, r=7.2;
      const f = new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),flower);
      f.position.set(Math.cos(a)*r,.05,Math.sin(a)*r); scene.add(f);
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const clickable = balls.flatMap(g=>g.children);
    const onClick = (event) => {
      const rect=renderer.domElement.getBoundingClientRect();
      pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
      pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
      raycaster.setFromCamera(pointer,camera);
      const hits=raycaster.intersectObjects(clickable,false);
      if(hits.length){
        let obj=hits[0].object;
        while(obj.parent && obj.userData.index===undefined) obj=obj.parent;
        if(obj.userData.index!==undefined) callback.current(obj.userData.index);
      }
    };
    renderer.domElement.addEventListener('click',onClick);
    renderer.domElement.style.cursor='pointer';

    let frame=0, raf;
    const animate=()=>{
      raf=requestAnimationFrame(animate); frame+=.012;
      balls.forEach((b,i)=>{b.position.y += Math.sin(frame*1.5+i)*.0009;});
      renderer.render(scene,camera);
    }; animate();

    const resize=()=>{
      const w=host.clientWidth,h=host.clientHeight;
      camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);
    };
    window.addEventListener('resize',resize);
    return ()=>{
      cancelAnimationFrame(raf); window.removeEventListener('resize',resize);
      renderer.domElement.removeEventListener('click',onClick);
      renderer.dispose(); host.removeChild(renderer.domElement);
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose(); if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose();});}});
    };
  },[]);
  return <div className="world" ref={mount} aria-label="Expositor tridimensional de Pokébolas"><div className="world-hint">✦ Clique em uma Pokébola para revelar sua carta ✦</div></div>;
}

function CardModal({card,onClose}) {
  if(!card) return null;
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="card-modal" onClick={e=>e.stopPropagation()}>
      <div className="pokemon-orbit" aria-hidden="true">
        <img src={card.image} alt="" />
      </div>
      <button className="close" onClick={onClose} aria-label="Fechar">×</button>
      <div className={`collect-card tcg-card ${card.type.toLowerCase()}`} style={{'--card-color':card.color}}>
        <div className="tcg-inner">
          <div className="tcg-topline"><span>{card.stage} · CARTA DE ANIVERSÁRIO</span><span>#{card.number}</span></div>
          <div className="tcg-name-row"><strong>{card.name}</strong><span>HP {card.hp} <i>{card.symbol}</i></span></div>
          <div className="pokemon-art holo-art"><div className="art-glow"></div><img className="pokemon-image" src={card.image} alt={card.name} /><span className="art-caption">BRENDA SPECIAL COLLECTION</span></div>
          <div className="tcg-rarity-row"><span>{card.type} · {card.rarity}</span><span>✦ ✦ ✦</span></div>
          <div className="tcg-ability"><small>HABILIDADE ESPECIAL</small><strong>{card.ability}</strong></div>
          <div className="tcg-attack"><span className="energy-orbs">{card.symbol} {card.symbol} ◇</span><strong>{card.attack}</strong><b>{card.damage}</b></div>
          <div className="quality-panel">
            <div className="quality-label">QUALIDADES QUE ESTA CARTA REPRESENTA</div>
            <div className="quality-tags">{card.qualities.map(q=><span key={q}>{q}</span>)}</div>
            <div className="birthday-message-label">✦ MENSAGEM DE ANIVERSÁRIO ✦</div>
            <div className="card-message">{card.message}</div>
          </div>
          <div className="tcg-footer"><span>POKÉMON BIRTHDAY · BRENDA EDITION</span><span>★ {card.rarity}</span></div>
        </div>
      </div>
      <p className="modal-caption">Uma lembrança especial para guardar no coração. ❤️</p>
      <button className="primary-btn" onClick={onClose}>Guardar na coleção</button>
    </div>
  </div>;
}


function MusicPlayer(){
  const [playing,setPlaying]=useState(false);
  const audioRef=useRef(null);
  const timerRef=useRef(null);
  const stepRef=useRef(0);
  const melody=[659,784,880,784,659,523,587,659,784,880,784,659,587,523,587,659,784,988,880,784,659,587,523,587,659,784,880,784,659,523,587,659];
  const bass=[131,131,165,165,147,147,110,110];
  const chords=[[262,330,392],[220,262,330],[196,247,294],[220,262,330]];
  const stop=()=>{
    if(timerRef.current){clearInterval(timerRef.current);timerRef.current=null;}
    if(audioRef.current){audioRef.current.close().catch(()=>{});audioRef.current=null;}
    stepRef.current=0;setPlaying(false);
  };
  const tone=(ctx,freq,duration,type='square',volume=.035)=>{
    if(!freq)return;
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,ctx.currentTime);
    gain.gain.setValueAtTime(.0001,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);
    osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration+.02);
  };
  const drum=(ctx,kind)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=kind==='kick'?'sine':'triangle';
    osc.frequency.setValueAtTime(kind==='kick'?125:kind==='snare'?190:900,ctx.currentTime);
    if(kind==='kick')osc.frequency.exponentialRampToValueAtTime(42,ctx.currentTime+.13);
    gain.gain.setValueAtTime(kind==='hat'?.012:.04,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+(kind==='hat'?.035:.14));
    osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.16);
  };
  const toggle=async()=>{
    if(playing){stop();return;}
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextClass)return;
    const ctx=new AudioContextClass();audioRef.current=ctx;await ctx.resume();
    const tick=()=>{
      const s=stepRef.current%32;
      tone(ctx,melody[s],.19,'square',.025);
      if(s%4===0)tone(ctx,bass[(s/4)%bass.length],.36,'triangle',.04);
      if(s%8===0)chords[(s/8)%chords.length].forEach((n,i)=>tone(ctx,n,.7,'triangle',.012));
      if(s%8===0)drum(ctx,'kick');
      if(s%8===4)drum(ctx,'snare');
      if(s%2===0)drum(ctx,'hat');
      stepRef.current++;
    };
    tick();timerRef.current=setInterval(tick,225);setPlaying(true);
  };
  useEffect(()=>()=>{if(timerRef.current)clearInterval(timerRef.current);if(audioRef.current)audioRef.current.close().catch(()=>{});},[]);
  return <button className={`music-toggle ${playing?'is-playing':''}`} onClick={toggle} aria-label={playing?'Pausar trilha':'Tocar trilha'}><span>{playing?'♫':'♪'}</span>{playing?'Pausar trilha':'Tocar trilha 8-bit'}</button>;
}
function SlotMachine(){
  const pokemon=[
    {name:'Bulbasaur',id:1,gen:'Kanto'},
    {name:'Charmander',id:4,gen:'Kanto'},
    {name:'Squirtle',id:7,gen:'Kanto'},
    {name:'Pikachu',id:25,gen:'Kanto'},
    {name:'Chikorita',id:152,gen:'Johto'},
    {name:'Cyndaquil',id:155,gen:'Johto'},
    {name:'Totodile',id:158,gen:'Johto'},
    {name:'Treecko',id:252,gen:'Hoenn'},
    {name:'Torchic',id:255,gen:'Hoenn'},
    {name:'Mudkip',id:258,gen:'Hoenn'},
    {name:'Turtwig',id:387,gen:'Sinnoh'},
    {name:'Chimchar',id:390,gen:'Sinnoh'},
    {name:'Piplup',id:393,gen:'Sinnoh'},
    {name:'Snivy',id:495,gen:'Unova'},
    {name:'Tepig',id:498,gen:'Unova'},
    {name:'Oshawott',id:501,gen:'Unova'},
    {name:'Chespin',id:650,gen:'Kalos'},
    {name:'Fennekin',id:653,gen:'Kalos'},
    {name:'Froakie',id:656,gen:'Kalos'},
    {name:'Rowlet',id:722,gen:'Alola'},
    {name:'Litten',id:725,gen:'Alola'},
    {name:'Popplio',id:728,gen:'Alola'},
    {name:'Grookey',id:810,gen:'Galar'},
    {name:'Scorbunny',id:813,gen:'Galar'},
    {name:'Sobble',id:816,gen:'Galar'},
    {name:'Sprigatito',id:906,gen:'Paldea'},
    {name:'Fuecoco',id:909,gen:'Paldea'},
    {name:'Quaxly',id:912,gen:'Paldea'}
  ];
  const [reels,setReels]=useState([pokemon[3],pokemon[8],pokemon[20]]);
  const [spinning,setSpinning]=useState(false);
  const [message,setMessage]=useState('Puxe a alavanca e encontre Pokémon de várias regiões!');
  const [lastWon,setLastWon]=useState([]);
  const spin=()=>{
    if(spinning)return;
    setSpinning(true);setLastWon([]);
    setMessage('Os Pokémon estão chegando de várias regiões...');
    let ticks=0;
    const timer=setInterval(()=>{
      setReels([0,1,2].map(()=>pokemon[Math.floor(Math.random()*pokemon.length)]));
      ticks++;
      if(ticks>=16){
        clearInterval(timer);
        const result=[0,1,2].map(()=>pokemon[Math.floor(Math.random()*pokemon.length)]);
        setReels(result);setLastWon(result);
        setMessage(result.every(x=>x.name===result[0].name)?'✨ TRIO PERFEITO! Os Pokémon vieram comemorar com a Brenda!':'Que encontro incrível! Você encontrou Pokémon de '+[...new Set(result.map(x=>x.gen))].join(', ')+'.');
        setSpinning(false);
      }
    },110);
  };
  return <section className="mini-game">
    <div className="mini-game-heading"><div><span className="eyebrow">BÔNUS RETRÔ</span><h2>Mini jogo Pokémon</h2><p>Encontre Pokémon de várias gerações, de Kanto a Paldea!</p></div><span className="game-pixel-icon">★</span></div>
    <div className="slot-cabinet">
      <div className="slot-top"><span>POKÉMON SLOT</span><span>★ TODAS AS REGIÕES ★</span></div>
      <div className="slot-score"><span>POKÉDEX</span><b>001–912</b><span>PRÊMIO</span><b>888</b></div>
      <div className="slot-reels">{reels.map((p,i)=><div className={`slot-reel ${spinning?'rolling':''}`} key={i}>
        <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`} alt={p.name} title={p.name}/>
        <span>{p.name}</span>
      </div>)}</div>
      <button className="slot-spin" onClick={spin} disabled={spinning}>{spinning?'GIRANDO...':'▶ GIRAR'}</button>
      <p className="slot-message">{message}</p>
    </div>
  </section>;
}

export default function App(){
  const [showIntro,setShowIntro]=useState(true);
  const [active,setActive]=useState(null);
  const [found,setFound]=useState([]);
  const [showFinal,setShowFinal]=useState(false);
  const [finalSeen,setFinalSeen]=useState(false);
  const [showMiniGame,setShowMiniGame]=useState(false);
  const openCard=(i)=>{setActive(i);setFound(prev=>prev.includes(i)?prev:[...prev,i]);};
  useEffect(()=>{if(found.length===cards.length && active===null && !finalSeen)setShowFinal(true);},[found,active,finalSeen]);
  return <main>
    {showIntro && <IntroScreen onStart={()=>setShowIntro(false)}/>}
    <header className="hero">
      <div className="eyebrow">✦ UMA SURPRESA FOI PREPARADA PARA VOCÊ ✦</div>
      <h1>Pokémon Birthday</h1>
      <div className="subtitle">Um mundo especial para <strong>Brenda</strong> <span>♥</span></div>
      <MusicPlayer/>
      <p>Escolha uma Pokébola e descubra a surpresa que existe dentro dela.</p>
      <button className="mini-game-link" onClick={()=>setShowMiniGame(v=>!v)}>{showMiniGame?"Fechar mini jogo":"✦ Abrir mini jogo retrô"}</button>
    </header>
    {showMiniGame && <SlotMachine/>}
    <section className="scene-wrap">
      <div className="scene-label"><span>✧</span> SALA DE COLECIONADOR <span>✧</span></div>
      <World onOpen={openCard} opened={found}/>
    </section>
    <section className="collection">
      <div><span className="eyebrow">SUA JORNADA DE CARINHO</span><h2>Cartas descobertas</h2></div>
      <div className="progress"><strong>{found.length}</strong><span> / 8 cartas</span></div>
      <div className="mini-cards">
        {cards.map((c,i)=><button key={c.name} className={`mini-card ${found.includes(i)?'revealed':''}`} onClick={()=>found.includes(i)&&setActive(i)} disabled={!found.includes(i)}>
          <span className="mini-icon">{found.includes(i)?<img src={c.image} alt="" />:'?'}</span><b>{found.includes(i)?c.name:'Carta misteriosa'}</b>
        </button>)}
      </div>
      {found.length===8 && finalSeen && <button className="primary-btn final-btn" onClick={()=>setShowFinal(true)}>Rever carta especial ❤️</button>}
    </section>
    {showFinal && <div className="modal-backdrop birthday-final-backdrop" onClick={()=>{setShowFinal(false);setFinalSeen(true);}}><div className="birthday-final-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>{setShowFinal(false);setFinalSeen(true);}}>×</button><div className="birthday-final-card"><div className="final-card-top"><span>✦ POKÉMON BIRTHDAY ✦</span><span>★ 001/001</span></div><div className="final-card-banner">MISSÃO COMPLETA!</div><div className="final-pokemon-art"><div className="final-sparkles">✦　✧　★　✧　✦</div><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" alt="Pikachu comemorando"/><div className="final-pokeball">●</div></div><div className="final-card-title">FELIZZZ ANIVERSÁRIOOOOO<br/>BRENDAAAAA!!!</div><div className="final-card-message">VOCÊ DESBLOQUEOU TODAS AS CARTAS!<br/>Que seu dia seja cheio de alegria, aventuras, carinho e momentos tão especiais quanto você! Que essa nova jornada seja lendária! ❤️</div><div className="final-card-footer">TREINADORA BRENDA · NÍVEL LENDÁRIO ✦</div></div><p className="final-card-caption">Parabéns, treinadora! Você completou sua coleção! ✨</p><button className="primary-btn" onClick={()=>{setShowFinal(false);setFinalSeen(true);}}>Continuar aventura ❤️</button></div></div>}
    <CardModal card={active===null?null:cards[active]} onClose={()=>setActive(null)}/>
    <footer>Feito com carinho para Brenda <span>♥</span></footer>
  </main>;
}
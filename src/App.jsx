import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const cards = [
  { name:'Pikachu', type:'ELÉTRICO', number:'025', qualities:['Alegria','Energia contagiante',' espontaneidade'], message:'Que seu novo ciclo venha cheio de energia, alegria e motivos para sorrir. Que essa luz bonita que você transmite continue iluminando tudo ao seu redor. Feliz aniversário, Brenda!', color:'#f7cf43', symbol:'⚡', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png' },
  { name:'Eevee', type:'NORMAL', number:'133', qualities:['Versatilidade','Carinho','Novas possibilidades'], message:'Assim como Eevee, você tem um mundo inteiro de possibilidades pela frente. Que a vida te surpreenda com caminhos lindos, novas descobertas e muito carinho.', color:'#b98252', symbol:'♡', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png' },
  { name:'Sylveon', type:'FADA', number:'700', qualities:['Delicadeza','Afeto','Doçura'], message:'Que nunca faltem amor, delicadeza e pessoas que façam seu coração feliz. Que você receba todo o carinho bonito que merece!', color:'#f49ac2', symbol:'✧', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/700.png' },
  { name:'Bulbasaur', type:'PLANTA', number:'001', qualities:['Crescimento','Esperança','Cuidado'], message:'Que seus sonhos cresçam fortes e floresçam no tempo certo. Que cada novo dia traga motivos para evoluir, sorrir e acreditar em coisas lindas.', color:'#75b98b', symbol:'❀', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png' },
  { name:'Charmander', type:'FOGO', number:'004', qualities:['Coragem','Determinação','Brilho próprio'], message:'Que sua luz continue brilhando e que a chama da felicidade te acompanhe em cada aventura. Nunca deixe de acreditar na força que existe em você!', color:'#f28d55', symbol:'🔥', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png' },
  { name:'Squirtle', type:'ÁGUA', number:'007', qualities:['Leveza','Calma','Amizade'], message:'Que seu caminho seja leve, tranquilo e cheio de momentos que aqueçam o coração. Que você encontre beleza até nas pequenas coisas da vida.', color:'#70b8df', symbol:'✦', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png' },
  { name:'Jigglypuff', type:'FADA', number:'039', qualities:['Alegria','Doçura','Criatividade'], message:'Que a sua vida tenha uma trilha sonora bonita, muitas risadas e sonhos que virem realidade. Que nunca faltem motivos para cantar e celebrar!', color:'#e99ac5', symbol:'♫', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png' },
  { name:'Mew', type:'PSÍQUICO', number:'151', qualities:['Singularidade','Imaginação','Encanto'], message:'Uma pessoa especial merece um dia especial. Que esse novo capítulo seja cheio de descobertas mágicas, sonhos realizados e momentos inesquecíveis!', color:'#d8a4dc', symbol:'☆', image:'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png' }
];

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
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(12,5,.35), mat('#eaf6d9'));
    backWall.position.set(0,2.5,-3.1); scene.add(backWall);

    // Expositor: madeira, duas prateleiras e suportes individuais.
    const wood = mat('#98643f'), trim = mat('#e9c99b'), dark = mat('#65452f');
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
      const red = new THREE.Mesh(new THREE.SphereGeometry(.43,32,24,0,Math.PI*2,0,Math.PI/2), mat('#e64245',.35));
      const white = new THREE.Mesh(new THREE.SphereGeometry(.43,32,24,0,Math.PI*2,Math.PI/2,Math.PI/2), mat('#f8f7ef',.35));
      group.add(red,white);
      const band = new THREE.Mesh(new THREE.TorusGeometry(.425,.045,10,48), mat('#30343a'));
      band.rotation.x=Math.PI/2; group.add(band);
      const button = new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.08,32), mat('#30343a'));
      button.rotation.x=Math.PI/2; button.position.z=.42; group.add(button);
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.09,32), mat('#ffffff'));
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
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose(); if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});
    };
  },[]);
  return <div className="world" ref={mount} aria-label="Expositor tridimensional de Pokébolas"><div className="world-hint">✦ Clique em uma Pokébola para revelar sua carta ✦</div></div>;
}

function CardModal({card,onClose}) {
  if(!card) return null;
  return <div className="modal-backdrop" onClick={onClose}>
    <div className="card-modal" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={onClose} aria-label="Fechar">×</button>
      <div className="collect-card" style={{'--card-color':card.color}}>
        <div className="card-top"><span>{card.name}</span><b>#{card.number}</b></div>
        <div className="pokemon-art"><div className="art-glow"></div><img className="pokemon-image" src={card.image} alt={card.name} /><span className="art-caption">UMA SURPRESA PARA BRENDA</span></div>
        <div className="card-type">{card.type} · CARTA ESPECIAL</div>
        <div className="quality-label">O QUE ESTA CARTA REPRESENTA</div>
        <div className="quality-tags">{card.qualities.map(q=><span key={q}>{q}</span>)}</div>
        <div className="card-message">{card.message}</div>
        <div className="card-bottom">POKÉMON BIRTHDAY · BRENDA EDITION <span>✦</span></div>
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
  const melody=[659,784,880,784,659,523,587,659,523,587,659,784,880,988,880,784,659,587,523,587,659,784,659,523];
  const stop=()=>{
    if(timerRef.current){clearInterval(timerRef.current);timerRef.current=null;}
    if(audioRef.current){audioRef.current.close().catch(()=>{});audioRef.current=null;}
    setPlaying(false);
  };
  const toggle=async()=>{
    if(playing){stop();return;}
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    if(!AudioContextClass)return;
    const ctx=new AudioContextClass();
    audioRef.current=ctx;
    await ctx.resume();
    const playNote=()=>{
      const freq=melody[stepRef.current%melody.length];
      stepRef.current++;
      const osc=ctx.createOscillator();
      const gain=ctx.createGain();
      osc.type='square';
      osc.frequency.value=freq;
      gain.gain.setValueAtTime(0.0001,ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.045,ctx.currentTime+0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+0.19);
      osc.connect(gain);gain.connect(ctx.destination);
      osc.start();osc.stop(ctx.currentTime+0.2);
    };
    playNote();
    timerRef.current=setInterval(playNote,230);
    setPlaying(true);
  };
  useEffect(()=>()=>{if(timerRef.current)clearInterval(timerRef.current);if(audioRef.current)audioRef.current.close().catch(()=>{});},[]);
  return <button className={`music-toggle ${playing?'is-playing':''}`} onClick={toggle} aria-label={playing?'Pausar música':'Tocar música'}><span>{playing?'♫':'♪'}</span>{playing?'Pausar musiquinha':'Tocar musiquinha Pokémon'}</button>;
}

export default function App(){
  const [active,setActive]=useState(null);
  const [found,setFound]=useState([]);
  const [showFinal,setShowFinal]=useState(false);
  const openCard=(i)=>{setActive(i);setFound(prev=>prev.includes(i)?prev:[...prev,i]);};
  return <main>
    <header className="hero">
      <div className="eyebrow">✦ UMA SURPRESA FOI PREPARADA PARA VOCÊ ✦</div>
      <h1>Pokémon Birthday</h1>
      <div className="subtitle">Um mundo especial para <strong>Brenda</strong> <span>♥</span></div>
      <MusicPlayer/>
      <p>Escolha uma Pokébola e descubra a surpresa que existe dentro dela.</p>
    </header>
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
      {found.length===8 && <button className="primary-btn final-btn" onClick={()=>setShowFinal(true)}>Abrir surpresa final ❤️</button>}
    </section>
    {showFinal && <div className="modal-backdrop" onClick={()=>setShowFinal(false)}><div className="final-note" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setShowFinal(false)}>×</button><div className="eyebrow">UMA CARTA SÓ SUA</div><div className="big-heart">♥</div><h2>Feliz aniversário, Brenda!</h2><p>Que seu novo ciclo seja repleto de momentos felizes, sonhos realizados e motivos para sorrir. Espero que esse pequeno mundo tenha deixado seu dia um pouquinho mais especial. Você merece tudo de mais bonito! ❤️</p><small>Com carinho, alguém que preparou este mundinho para você.</small></div></div>}
    <CardModal card={active===null?null:cards[active]} onClose={()=>setActive(null)}/>
    <footer>Feito com carinho para Brenda <span>♥</span></footer>
  </main>;
}
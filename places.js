(() => {
  const places = [
    // City, country, longitude, latitude, work, case, logos, region.
    ['Budapest','Hungary',19.04,47.5,'I hosted the English-language Data Stage at Compass AI & Tech Summit and ran the first in-person Data Café.','data-cafe','data'],
    ['London','United Kingdom',-.13,51.51,'I led the Tezos side of a 36-hour EasyA hackathon, from challenge design to post-event follow-up.','tezos','easya-tezos'],
    ['Lisbon','Portugal',-9.14,38.72,'I represented Tezos at Web Summit, worked on H.E.R. DAO’s hackathon and ecosystem programme and attended Non Fungible Conference.','tezos','web-summit herdao nfc'],
    ['Berlin','Germany',13.4,52.52,'I ran developer programmes at TZ Connect, represented Tezos at WeAreDevelopers and attended Berlin Blockchain Week.','tezos','wearedevelopers'],
    ['Paris','France',2.35,48.86,'I represented Tezos at ETH Paris and Paris Blockchain Week.','tezos','ethparis paris'],
    ['Prague','Czechia',14.42,50.08,'At Prague Blockchain Week in 2023 I collected 100+ event leads for Circles Entropy and managed CRM follow-up.','','prague'],
    ['Vienna','Austria',16.37,48.21,'I pitched Beachegg at Pioneers and worked on partner outreach for Servo Movement.','tomorrowpeople','pioneers'],
    ['Hannover','Germany',9.73,52.37,'I represented Beachegg at CeBIT, explaining the product and making business contacts.','tomorrowpeople','cebit'],
    ['Eisenstadt','Austria',16.52,47.85,'I pitched Plan@, the project behind Climate Game On. We won Startup Live Pannonia.','climate-game-on'],
    ['Kővágóörs','Hungary',17.6,46.85,'In summer 2017 I co-created SummerOffice, a three-month rural coliving programme for around 100 people from five continents.','summeroffice'],
    ['Veszprém','Hungary',17.91,47.09,'I built Elefánt’s market dashboard and recovered its Facebook Page for reopening.','elefant'],
    ['Belgrade','Serbia',20.46,44.81,'I designed and facilitated a week-long hybrid strategy retreat for Hacker Paradise.','hacker-paradise'],
    ['Palermo','Italy',13.36,38.12,'I took over an established Hacker Paradise group midway through its stay.','hacker-paradise'],
    ['Bansko','Bulgaria',23.49,41.84,'I worked here with Hacker Paradise and trained in the Art of Hosting.','hacker-paradise'],
    ['Tel Aviv','Israel',34.78,32.08,'I represented Drone IQ and SaveSarah at DLD Tel Aviv and followed up with business contacts.','','','world'],
    ['Seoul','South Korea',126.98,37.57,'I hosted a TEDxDanubia Conversation on learning across generations and co-hosted a gathering with Hive Arena.','hacker-paradise','','world'],
    ['Marrakesh','Morocco',-8,31.63,'I co-hosted a World Café with a local school on skills for international work and travel.','hacker-paradise','','world'],
    ['Cape Town','South Africa',18.42,-33.92,'I brought remote workers and local chefs together for a shared Thanksgiving with Hacker Paradise.','hacker-paradise','','world'],
    ['Medellín','Colombia',-75.58,6.24,'I facilitated a Hacker Paradise community and worked with Remote Year.','hacker-paradise','','world'],
    ['Playa del Carmen','Mexico',-87.07,20.63,'I hosted four TED Circles at Selina in early 2021.','','','world']
  ];
  const box=document.querySelector('#places'), select=box.querySelector('select'), plot=box.querySelector('.plot');
  const logos={data:'Data Café', 'easya-tezos':'EasyA × Tezos','web-summit':'Web Summit',herdao:'H.E.R. DAO',nfc:'Non Fungible Conference',wearedevelopers:'WeAreDevelopers',ethparis:'ETH Paris',paris:'Paris Blockchain Week',prague:'Prague Blockchain Week',pioneers:'Pioneers',cebit:'CeBIT'};
  const regions=box.querySelectorAll('[data-region]');
  places.forEach(([city,country],i)=>select.add(new Option(city+' · '+country,i)));
  let current=0;
  function show(i,focus=false){
    current=(i+places.length)%places.length;
    const [city,country,lon,lat,story,slug,brands='',region='europe']=places[current];
    select.value=current;
    const world=region==='world';
    regions.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.region===region)));
    plot.dataset.view=region;
    plot.replaceChildren();
    function pin(x,y,label,idx,cluster=false){
      const b=document.createElement('button');
      b.type='button'; b.title=label; b.setAttribute('aria-label',label);
      b.className=cluster?'pin cluster':'pin';
      b.style.left=x+'%'; b.style.top=y+'%';
      b.textContent=cluster?label:'';
      b.setAttribute('aria-pressed',String(idx===current));
      b.dataset.index=idx;
      b.onclick=event=>{
        // On small maps hit boxes overlap. Prefer the closest visible dot.
        if (!event.detail || cluster) return show(idx,true);
        let nearest=idx, distance=Infinity;
        for (const dot of plot.querySelectorAll('.pin:not(.cluster)')) {
          const rect=dot.getBoundingClientRect();
          const dx=Math.abs(event.clientX-rect.left-rect.width/2);
          const dy=Math.abs(event.clientY-rect.top-rect.height/2);
          if (dx<=rect.width/2 && dy<=rect.height/2 && Math.hypot(dx,dy)<distance) {
            nearest=Number(dot.dataset.index);
            distance=Math.hypot(dx,dy);
          }
        }
        show(nearest,true);
      };
      plot.append(b);
    }
    if(world)pin(52.5,31,'Europe +',0,true);
    // Keep nearby locations in a single target. Selecting a town moves the marker to its exact position.
    const groups=[[0,9,10],[6,8]];
    places.forEach(([name,,x,y,,,,area='europe'],j)=>{
      if(area!==region)return;
      const group=groups.find(g=>g.includes(j));
      if(group&&j!==group[0])return;
      const idx=group?(group.includes(current)?current:group[0]):j;
      const point=places[idx],scale=world?360:56;
      const label=group?group.map(n=>places[n][0]).join(' / '):name;
      pin(50+(point[2]-(world?0:11))*100/scale,50-(point[3]-(world?14:46))*100/scale/0.52,label,idx);
    });
    box.querySelector('.location').textContent=city;
    box.querySelector('.where').textContent=country+'  /  '+String(current+1).padStart(2,'0')+' of '+places.length;
    box.querySelector('.story').textContent=story;
    const gallery=box.querySelector('.brands');gallery.replaceChildren();
    for(const id of brands.split(' ').filter(Boolean)){
      const img=new Image();img.src='./assets/portfolio/tech-events/'+id+'.webp';img.alt=logos[id];gallery.append(img);
    }
    const link=box.querySelector('.place-link');
    link.href=slug?'./work/'+slug+'/':'./career/';
    link.textContent=slug?'Read the case study':'See the career record';
    if(focus)plot.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  }
  select.onchange=()=>show(+select.value);
  box.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>show(current+Number(b.dataset.dir)));
  regions.forEach(b=>b.onclick=()=>show(b.dataset.region==='world'?15:0));
  show(0);box.hidden=false;
})();

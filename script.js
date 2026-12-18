(function(){
  // ---------- Storage helpers: localStorage can be blocked, so every call is guarded ----------
  function load(k,fallback){try{var v=localStorage.getItem(k);return v?JSON.parse(v):fallback}catch(e){return fallback}}
  function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
  var $=function(id){return document.getElementById(id)};

  // ---------- Summary strip ----------
  function stat(id,n){$(id).textContent=n}

  // ---------- Tasks ----------
  var todos=load('cc-todos',[
    {id:1,text:'Send brand audit to client',done:false},
    {id:2,text:'Review homepage wireframes',done:false},
    {id:3,text:'Book Friday studio sync',done:true}
  ]);
  if(!Array.isArray(todos))todos=[];
  todos=todos.filter(function(t){return t&&('number'===typeof t.id||'string'===typeof t.id)&&'string'===typeof t.text&&'boolean'===typeof t.done});
  var filter='all';
  var tList=$('t-list');

  function persistTodos(){
    $('t-note').textContent=save('cc-todos',todos)?'':'Changes are only saved for this session; browser storage is unavailable.';
  }

  function renderTodos(){
    var shown=todos.filter(function(t){return filter==='all'||(filter==='done'?t.done:!t.done)});
    tList.textContent='';
    shown.forEach(function(t){
      var li=document.createElement('li');
      li.className='todo'+(t.done?' done':'');
      li.dataset.id=t.id;
      var label=document.createElement('label');
      var cb=document.createElement('input');cb.type='checkbox';cb.checked=t.done;
      var sp=document.createElement('span');sp.textContent=t.text; // textContent prevents HTML injection
      label.append(cb,sp);
      var del=document.createElement('button');
      del.className='del';del.type='button';del.textContent='\u00d7';
      del.setAttribute('aria-label','Delete task: '+t.text);
      li.append(label,del);
      tList.append(li);
    });
    if(!shown.length){
      var p=document.createElement('li');p.className='empty';
      p.textContent=todos.length?'No tasks in this view.':'No tasks yet. Add your first one above.';
      tList.append(p);
    }
    var open=todos.filter(function(t){return !t.done}).length;
    $('t-count').textContent=open+(open===1?' task':' tasks')+' left';
    $('t-clear').hidden=!todos.some(function(t){return t.done});
    stat('s-open',open);
  }

  function addTodo(){
    var input=$('t-in'),text=input.value.trim();
    if(!text){input.focus();return}
    var id=Date.now();
    while(todos.some(function(t){return String(t.id)===String(id)}))id++;
    todos.unshift({id:id,text:text,done:false});
    input.value='';
    renderTodos();
    persistTodos();
    input.focus();
  }
  $('t-add').addEventListener('click',addTodo);
  $('t-in').addEventListener('keydown',function(e){if(e.key==='Enter')addTodo()});

  // One delegated listener handles every checkbox and delete button
  tList.addEventListener('click',function(e){
    var li=e.target.closest('.todo');if(!li)return;
    var id=li.dataset.id;
    if(e.target.closest('.del')){
      todos=todos.filter(function(t){return String(t.id)!==id});renderTodos();persistTodos();
    }else if(e.target.type==='checkbox'){
      todos.forEach(function(t){if(String(t.id)===id)t.done=e.target.checked});renderTodos();persistTodos();
    }
  });
  $('t-clear').addEventListener('click',function(){todos=todos.filter(function(t){return !t.done});renderTodos();persistTodos()});
  document.querySelectorAll('[data-f]').forEach(function(b){
    b.addEventListener('click',function(){
      filter=b.dataset.f;
      document.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
      renderTodos();
    });
  });

  // ---------- Resource finder ----------
  var RES=[
    {t:'Client kickoff checklist',type:'Template',tags:['onboarding','client'],d:'Agenda, questions and next steps for the first client call.'},
    {t:'Brand audit template',type:'Template',tags:['brand','research'],d:'Score a client brand across voice, visuals and consistency.'},
    {t:'Project brief template',type:'Template',tags:['planning','scope'],d:'One page covering goals, deliverables, budget and deadlines.'},
    {t:'Giving design feedback',type:'Guide',tags:['review','design'],d:'How to write feedback that designers can act on straight away.'},
    {t:'Naming files and folders',type:'Guide',tags:['handoff','organisation'],d:'The agency convention for shared drives and handoff packages.'},
    {t:'Writing a creative brief',type:'Guide',tags:['planning','copy'],d:'Turn a vague request into a brief the whole team can follow.'},
    {t:'Weekly status update recipe',type:'Recipe',tags:['reporting','client'],d:'Five steps and a ten minute routine for a clear client update.'},
    {t:'Moodboard in an hour recipe',type:'Recipe',tags:['design','brand'],d:'Collect, cluster and present visual direction in one sitting.'},
    {t:'Scope change recipe',type:'Recipe',tags:['scope','budget'],d:'Log it, price it and get written approval before work starts.'},
    {t:'Launch day runbook',type:'Recipe',tags:['launch','checklist'],d:'Who does what in the hours before and after go-live.'}
  ];
  var q='',type='all';
  var rList=$('r-list');

  function renderRes(){
    var term=q.trim().toLowerCase();
    var out=RES.filter(function(r){
      if(type!=='all'&&r.type!==type)return false;
      if(!term)return true;
      return (r.t+' '+r.d+' '+r.tags.join(' ')).toLowerCase().indexOf(term)>-1;
    });
    rList.textContent='';
    out.forEach(function(r){
      var li=document.createElement('li');
      var h=document.createElement('h3');
      var ty=document.createElement('span');ty.className='type';ty.textContent=r.type;
      h.append(ty,document.createTextNode(' '+r.t));
      var p=document.createElement('p');p.textContent=r.d;
      li.append(h,p);
      r.tags.forEach(function(g){var s=document.createElement('span');s.className='tag';s.textContent=g;li.append(s)});
      rList.append(li);
    });
    var msg=out.length?out.length+(out.length===1?' resource':' resources')+' shown':'No matches. Try a shorter word or clear the type filter.';
    $('r-count').textContent=msg;
    stat('s-res',out.length);
  }
  $('r-q').addEventListener('input',function(e){q=e.target.value;renderRes()}); // runs on every keystroke, all in memory
  document.querySelectorAll('[data-t]').forEach(function(b){
    b.addEventListener('click',function(){
      type=b.dataset.t;
      document.querySelectorAll('[data-t]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
      renderRes();
    });
  });
  document.addEventListener('keydown',function(e){
    var tag=(document.activeElement||{}).tagName;
    if(e.key==='/'&&tag!=='INPUT'&&tag!=='TEXTAREA'){e.preventDefault();$('r-q').focus()}
  });

  // ---------- Newsletter ----------
  var storedSubs=load('cc-subs',[]);
  var subs=Array.isArray(storedSubs)?storedSubs.filter(function(s){return typeof s==='string'}):[];
  var email=$('n-email'),ok=$('n-ok');
  var EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var emailTouched=false,consentTouched=false;

  function emailError(){
    var v=email.value.trim();
    if(!v)return 'Enter your email address.';
    if(v.length>254||!EMAIL_RE.test(v))return 'Check the format, for example name@company.com.';
    if(subs.indexOf(v.toLowerCase())>-1)return 'This address is already subscribed.';
    return '';
  }
  function consentError(){return ok.checked?'':'Confirm you agree to receive the newsletter.'}
  function show(input,msgEl,err){
    msgEl.textContent=err;
    input.setAttribute('aria-invalid',String(!!err));
    if(input===email)input.classList.toggle('ok',!err&&!!input.value);
  }
  function setNewsletterStatus(text,isError){
    var status=$('n-status');
    status.textContent=text;
    status.classList.toggle('error',!!isError);
  }
  email.addEventListener('blur',function(){emailTouched=true;if(email.value)show(email,$('n-email-m'),emailError())});
  email.addEventListener('input',function(){
    setNewsletterStatus('');
    if(emailTouched)show(email,$('n-email-m'),emailError());
  });
  ok.addEventListener('change',function(){
    setNewsletterStatus('');
    if(consentTouched)show(ok,$('n-ok-m'),consentError());
  });

  $('n-form').addEventListener('submit',function(e){
    e.preventDefault();
    emailTouched=true;consentTouched=true;
    var e1=emailError(),e2=consentError();
    show(email,$('n-email-m'),e1);show(ok,$('n-ok-m'),e2);
    if(e1||e2){(e1?email:ok).focus();return} // move focus to the first problem
    var v=email.value.trim().toLowerCase();
    if(!save('cc-subs',subs.concat(v))){
      setNewsletterStatus('Could not save your sign-up. Check browser storage settings and try again.',true);
      return;
    }
    subs.push(v);
    stat('s-subs',subs.length);
    setNewsletterStatus('Subscribed: '+v);
    email.value='';ok.checked=false;email.classList.remove('ok');
    emailTouched=false;consentTouched=false;
    show(email,$('n-email-m'),'');show(ok,$('n-ok-m'),'');
  });

  // ---------- First render ----------
  stat('s-subs',subs.length);
  renderTodos();
  renderRes();
})();
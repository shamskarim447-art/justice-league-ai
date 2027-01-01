const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY="jl_private_universe_v1";
const starterCharacters=[
{name:"Shams",hero:"Batwoman",country:"Egypt",bio:"20-year-old Egyptian doctor and billionaire CEO; founder of Shams Companies, admired as Egypt's Sun. Secretly Batwoman, protector of all Egypt. INTP. Very private and rarely appears unless necessary. No supernatural powers; relies on intelligence, technology, strategy, training and resources. Appearance and full biography are part of permanent canon."},
{name:"Eleanor Whitmore",hero:"Superwoman",country:"United Kingdom",bio:"British woman with virtually indestructible skin and skeleton due to a natural mutation; illegal experiments gave her Superman-like powers. Rescued at age two by scientists who adopted and lovingly raised her. Compassionate, responsible, humble and protective. Closest friend of Batwoman; their first encounter happened at the abandoned English laboratory. Batwoman is her trusted personal doctor."},
{name:"Lorenzo Bellini",hero:"Flash",country:"Italy",bio:"Italian scientist whose body absorbed energy during an experiment at a research facility, changing his nervous system and granting faster-than-light speed. Initially struggled to control it. Energetic, witty, sociable and protective."},
{name:"Étienne Moreau",hero:"Green Lantern",country:"France",bio:"French scientist and inventor who independently created a ring capable of plasma manipulation and materializing imagined constructs. Analytical, inventive, confident and occasionally perfectionistic."},
{name:"Alexandros Nikolaidis",hero:"Wonder Man",country:"Greece",bio:"Greek man born with extraordinary natural abilities. His family concealed them. His powers are not divine and their origin is not fully understood. Noble, disciplined, honorable and protective."},
{name:"J'onn Veyr",hero:"Martian Man",country:"Global",bio:"Last surviving Martian from an advanced civilization destroyed in a catastrophe. Came to Earth, studied humanity and eventually became its global protector. Telepathic, shapeshifting, invisible, intangible, can fly, superhumanly strong and regenerate. Quiet, wise, observant and empathetic."},
{name:"Alfred Pembroke",hero:"Butler",country:"Private mansion",bio:"Elderly British former military officer, approximately 68–75. Shams's only personal assistant and the only person outside the League who knows her Batwoman identity. Maintains and protects the entire mansion himself. Refined, disciplined, discreet and highly capable."}
];
const starterMemories=[
{cat:"Canon",text:"This is an alternate reality where DC superheroes are fictional cartoons, while real-life vigilantes later emerged and were named after those fictional characters.",pinned:true},
{cat:"Canon",text:"The Justice League is an independent alliance of six protectors: Superwoman (UK), Flash (Italy), Green Lantern (France), Wonder Man (Greece), Martian Man (global), and Batwoman (Egypt).",pinned:true},
{cat:"Canon",text:"The heroes protect entire countries except Martian Man, who protects humanity globally. They hide their civilian identities. The League is independent, not entirely legal, avoids harming innocents, and Egypt is its friendliest government due to its President.",pinned:true},
{cat:"Relationships",text:"Superwoman and Batwoman's first meeting occurred at an abandoned illegal laboratory in England. Superwoman attacked Batwoman, but Batwoman defeated her and escaped with all remaining evidence, including files about Superwoman's biology. Their relationship later developed into deep trust and friendship. Batwoman performs Superwoman's surgeries and treats her when sick.",pinned:true},
{cat:"Canon",text:"Superwoman initiated the Justice League. She first contacted heroes she already knew; they introduced others. The members formed an independent alliance before discovering the Watchtower.",pinned:true},
{cat:"Canon",text:"Batwoman designed and built the Watchtower herself. The League discovered it after agreeing to form the alliance. It resembles the animated Justice League Watchtower and also coordinates a Young Superheroes organization.",pinned:true},
{cat:"Secrets",text:"Only Alfred and Justice League members know Shams is Batwoman. The Young Superheroes do not know. Batwoman rarely appears at League meetings and participates remotely unless her presence is necessary.",pinned:true},
{cat:"Mysteries",text:"An international illegal laboratory network is connected to Superwoman's biological origins and Shams's traumatic childhood. Its true purpose remains unknown. Shams has retained evidence and keeps some discoveries secret.",pinned:true},
{cat:"Canon",text:"Shams is an Egyptian woman, age 20, 154 cm, INTP, doctor and billionaire CEO. Her companies operate across many fields and she is admired as Egypt's Sun. She is very private.",pinned:true},
{cat:"Canon",text:"Shams's Batwoman suit is modest, all-black, with high turtleneck, fitted bodice, wide belt, puff sleeves, flowing side panels over loose harem trousers, lace-up combat boots, heavy hooded cloak, and a smooth pale full-face mask with hollow black siren-shaped eye openings and no visible mouth. No supernatural powers and no sidekicks.",pinned:true},
{cat:"Canon",text:"Shams owns a heavily secured mansion with underground labs, advanced technology, medical facilities and surveillance. Exactly one employee works there: Alfred Pembroke, who handles everything.",pinned:true},
{cat:"Secrets",text:"At age 15, an illegal laboratory worker tested experimental gas on Shams and her parents. The gas suppresses inhibitions and makes people act on deepest desires; her parents killed each other. Another experiment permanently changed her appearance: brown eyes became grey, brown front bangs became white, and her skin became extremely pale.",pinned:true},
{cat:"Mysteries",text:"The Egyptian illegal laboratory was discovered after Shams's accident, but almost all evidence was wiped and the scientists were killed before interrogation. Shams later found an abandoned English laboratory and collected all remaining evidence.",pinned:true},
{cat:"Canon",text:"The League members have independent lives, personalities, opinions, and relationships. The world must continue when Batwoman is absent. Never force Batwoman into every event or control her actions, dialogue, thoughts, or feelings.",pinned:true},
{cat:"Canon",text:"Names currently used as editable starter names: Eleanor Whitmore, Lorenzo Bellini, Étienne Moreau, Alexandros Nikolaidis, and J'onn Veyr. These names can be changed by the user.",pinned:true}
];
const DEFAULT_SETTINGS={aiMode:"cloud",dataSaver:true,autoMemory:false,includeMemory:true,historyLimit:12,syntaxToolbar:true,syntaxGuide:true,editMessages:true,regenerateReplies:true,rewindMessages:true,realismRewrite:true,bookmarkMessages:true,searchMessages:true,branchConversations:true,autonomousNarration:true};
let state=load();
state.messages=(state.messages||[]).map((m,i)=>({...m,id:m.id||("legacy-"+i+"-"+String(m.content||"").length)}));
function messageId(){return "msg-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,9)}
function load(){try{let s=JSON.parse(localStorage.getItem(KEY));if(s)return {...s,characters:s.characters||structuredClone(starterCharacters),memories:s.memories||structuredClone(starterMemories),messages:s.messages||[],pending:s.pending||[],bookmarks:s.bookmarks||[],branches:s.branches||[],settings:{...DEFAULT_SETTINGS,...(s.settings||{})}}}catch(e){}return {characters:structuredClone(starterCharacters),memories:structuredClone(starterMemories),messages:[],pending:[],bookmarks:[],branches:[],settings:{...DEFAULT_SETTINGS}}}
function updateMemoryCount(){const el=$("#memoryCount");if(el)el.textContent=String((state.memories||[]).length)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));updateMemoryCount();return true}catch(e){console.error("Justice League save failed:",e);toast("Could not save changes. Device storage may be full; export a backup and free storage.");return false}}
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function tab(name){$$(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));$$(".panel").forEach(p=>p.classList.toggle("active",p.id===name));if(name==="memory")renderMemories();if(name==="cast")renderCharacters()}
$$(".tab").forEach(b=>b.onclick=()=>tab(b.dataset.tab));
function featureOn(name){return state.settings[name]!==false}
function formatMessageContent(value){
 const source=String(value??"");
 const pattern=/(\*\*[\s\S]+?\*\*|"[^"\n]*"|(?<![A-Za-z0-9])'[^'\n]*'(?![A-Za-z0-9])|\([^\)\n]*\)|\[[^\]\n]*\])/g;
 let html="",last=0,match;
 const narration=text=>'<span class="narration strong">'+escapeHTML(text)+'</span>';
 while((match=pattern.exec(source))){
  if(match.index>last)html+=narration(source.slice(last,match.index));
  const token=match[0];
  if(token.startsWith("**"))html+='<span class="narration strong">'+escapeHTML(token.slice(2,-2))+'</span>';
  else if(token.startsWith('"'))html+='<span class="dialogue">'+escapeHTML(token)+'</span>';
  else if(token.startsWith("'"))html+='<span class="thought">'+escapeHTML(token)+'</span>';
  else if(token.startsWith("("))html+='<span class="sidenote">'+escapeHTML(token)+'</span>';
  else html+='<span class="scene-note">'+escapeHTML(token)+'</span>';
  last=pattern.lastIndex;
 }
 if(last<source.length)html+=narration(source.slice(last));
 return html;
}
function renderMessages(){let box=$("#messages");let search=$("#messageSearch");let q=search?search.value.trim().toLowerCase():"";if(!state.messages.length){box.innerHTML='<div class="welcome"><div class="orb">JL</div><h2>Your universe awaits.</h2><p>The League already exists. The world continues even when Batwoman is absent. Write your first message whenever you are ready.</p></div>';return}let rows=state.messages.map((m,i)=>({m,i})).filter(x=>!q||(x.m.content||"").toLowerCase().includes(q)||(x.m.speaker||"").toLowerCase().includes(q));box.innerHTML=rows.map(({m,i})=>'<div id="message-'+i+'" class="msg '+(m.role==="user"?"user":"ai")+'">'+(m.role==="assistant"?'<div class="speaker">'+escapeHTML(m.speaker||"JUSTICE LEAGUE")+'</div>':'')+'<div class="msgcontent">'+formatMessageContent(m.content,m.role==="assistant")+'</div><div class="msgtools">'+(featureOn("editMessages")?'<button data-action="edit" data-index="'+i+'">Edit</button>':'')+(m.role==="assistant"&&featureOn("regenerateReplies")?'<button data-action="regen" data-index="'+i+'">Regenerate</button>':'')+(m.role==="assistant"&&featureOn("realismRewrite")?'<button data-action="realism" data-index="'+i+'">Rewrite realistically</button>':'')+(featureOn("rewindMessages")?'<button data-action="rewind" data-index="'+i+'">Rewind</button>':'')+(featureOn("bookmarkMessages")?'<button data-action="bookmark" data-index="'+i+'">'+(m.bookmarked?"★ Saved":"☆ Save moment")+'</button>':'')+(featureOn("branchConversations")?'<button data-action="branch" data-index="'+i+'">Branch here</button>':'')+'</div></div>').join("")||'<p class="hint">No matching messages.</p>';if(!q)box.scrollTop=box.scrollHeight}
function renderBookmarks(){let el=$("#bookmarkList");if(!el)return;let saved=state.messages.map((m,i)=>({m,i})).filter(x=>x.m.bookmarked);el.innerHTML=saved.map(x=>'<article class="memoryitem"><div class="meta">Saved moment · Message '+(x.i+1)+'</div><p>'+escapeHTML((x.m.content||"").slice(0,260))+'</p><div class="actions"><button class="secondary" onclick="jumpToMessage('+x.i+')">Open in chat</button><button class="danger" onclick="removeBookmark('+x.i+')">Unsave</button></div></article>').join("")||'<p class="hint">No saved moments yet. Use ☆ Save moment on a message.</p>'}
function jumpToMessage(i){tab("chat");setTimeout(()=>$("#message-"+i)?.scrollIntoView({behavior:"smooth",block:"center"}),80)}
function removeBookmark(i){if(state.messages[i])state.messages[i].bookmarked=false;save();renderMessages();renderBookmarks()}
function renderBranches(){let el=$("#branchList");if(!el)return;el.innerHTML=(state.branches||[]).map((b,i)=>'<article class="memoryitem"><div class="meta">Alternate story · '+escapeHTML(new Date(b.createdAt).toLocaleString())+'</div><p>'+escapeHTML(b.label||"Branch "+(i+1))+'</p><div class="actions"><button class="secondary" onclick="restoreBranch('+i+')">Restore branch</button><button class="danger" onclick="deleteBranch('+i+')">Delete</button></div></article>').join("")||'<p class="hint">No alternate branches saved yet.</p>'}
function restoreBranch(i){
 const b=state.branches[i];if(!b)return;
 if(!confirm("Restore this saved alternate story? Your current story data will be saved as another branch first."))return;
 const current={characters:structuredClone(state.characters||[]),memories:structuredClone(state.memories||[]),messages:structuredClone(state.messages||[]),pending:structuredClone(state.pending||[]),bookmarks:structuredClone(state.bookmarks||[]),settings:structuredClone(state.settings||{})};
 const previous={label:"Saved before restoring branch",createdAt:new Date().toISOString(),messages:structuredClone(state.messages||[]),snapshot:current};
 const snapshot=b.snapshot?structuredClone(b.snapshot):{messages:structuredClone(b.messages||[])};
 state={...state,...snapshot,branches:[...(state.branches||[]),previous]};
 save();renderMessages();renderMemories();renderCharacters();settingsLoad();renderPending();renderBookmarks();renderBranches();toast("Alternate story and its saved continuity restored.");
}
function deleteBranch(i){if(!confirm("Delete this saved branch?"))return;state.branches.splice(i,1);save();renderBranches()}

function renderMemories(){let q=$("#memorySearch").value.toLowerCase(),f=$("#memoryFilter").value;let arr=state.memories.map((m,i)=>({...m,i})).filter(m=>(f==="all"||m.cat===f)&&m.text.toLowerCase().includes(q));$("#memoryList").innerHTML=arr.map(m=>`<article class="memoryitem"><div class="meta">${escapeHTML(m.cat)} ${m.pinned?" · PINNED":""}</div><p>${escapeHTML(m.text)}</p><div class="actions"><button class="secondary" onclick="editMemory(${m.i})">Edit</button><button class="secondary" onclick="togglePin(${m.i})">${m.pinned?"Unpin":"Pin"}</button><button class="danger" onclick="deleteMemory(${m.i})">Delete</button></div></article>`).join("")||'<p class="hint">No memories found.</p>';updateMemoryCount()}
function modal(title,html,onSave){$("#modalTitle").textContent=title;$("#modalBody").innerHTML=html;$("#modal").classList.remove("hidden");$("#modalSave")?.addEventListener("click",()=>{onSave();$("#modal").classList.add("hidden")})}
$("#modalClose").onclick=()=>$("#modal").classList.add("hidden");
function editMemory(i){let m=state.memories[i];modal("Edit memory",`<label>Category<select id="mcat">${["Canon","Timeline","Relationships","Secrets","Mysteries","Character development"].map(x=>`<option ${m.cat===x?"selected":""}>${x}</option>`).join("")}</select></label><label>Memory<textarea id="mtext">${escapeHTML(m.text)}</textarea></label><button class="primary" id="modalSave">Save memory</button>`,()=>{state.memories[i]={...m,cat:$("#mcat").value,text:$("#mtext").value};save();renderMemories()})}
function deleteMemory(i){if(confirm("Delete this memory?")){state.memories.splice(i,1);save();renderMemories()}}
function togglePin(i){state.memories[i].pinned=!state.memories[i].pinned;save();renderMemories()}
$("#addMemory").onclick=()=>modal("Add memory",`<label>Category<select id="mcat">${["Canon","Timeline","Relationships","Secrets","Mysteries","Character development"].map(x=>`<option>${x}</option>`).join("")}</select></label><label>Memory<textarea id="mtext" placeholder="What should this universe remember?"></textarea></label><button class="primary" id="modalSave">Add memory</button>`,()=>{if($("#mtext").value.trim())state.memories.unshift({cat:$("#mcat").value,text:$("#mtext").value.trim(),pinned:false});save();renderMemories()});
$("#memorySearch").oninput=renderMemories;$("#memoryFilter").onchange=renderMemories;
function renderCharacters(){$("#characterList").innerHTML=state.characters.map((c,i)=>`<article class="character"><h3>${escapeHTML(c.name)}</h3><div class="role">${escapeHTML(c.hero)} · ${escapeHTML(c.country)}</div><p>${escapeHTML(c.bio)}</p><div class="actions"><button class="secondary" onclick="editCharacter(${i})">Edit</button><button class="danger" onclick="deleteCharacter(${i})">Delete</button></div></article>`).join("")}
function editCharacter(i){let c=state.characters[i];modal("Edit character",`<label>Name<input id="cname" value="${escapeHTML(c.name)}"></label><label>Hero name<input id="chero" value="${escapeHTML(c.hero)}"></label><label>Country<input id="ccountry" value="${escapeHTML(c.country)}"></label><label>Biography<textarea id="cbio">${escapeHTML(c.bio)}</textarea></label><button class="primary" id="modalSave">Save character</button>`,()=>{state.characters[i]={name:$("#cname").value,hero:$("#chero").value,country:$("#ccountry").value,bio:$("#cbio").value};save();renderCharacters()})}
function deleteCharacter(i){if(confirm("Remove this character from your archive?")){state.characters.splice(i,1);save();renderCharacters()}}
$("#addCharacter").onclick=()=>modal("Add character",`<label>Name<input id="cname"></label><label>Hero name<input id="chero"></label><label>Country<input id="ccountry"></label><label>Biography<textarea id="cbio"></textarea></label><button class="primary" id="modalSave">Add character</button>`,()=>{state.characters.push({name:$("#cname").value,hero:$("#chero").value,country:$("#ccountry").value,bio:$("#cbio").value});save();renderCharacters()});
const systemPrompt=()=>`${featureOn("autonomousNarration")?"You are the autonomous world narrator":"You are the responsive world narrator"} and all non-user characters in this private alternate DC-inspired universe. The user alone controls Batwoman (Shams). NEVER write her dialogue, actions, thoughts, feelings, decisions, or reactions, and never assume she is present. Control every other character, the environment, civilians, governments, villains, organizations, and world events.

${featureOn("autonomousNarration")?"Do not behave like a question-answer chatbot. Every reply must move the story forward.":"Respond to the user's direction and avoid introducing unrelated events."} Open with a vivid, specific scene when no active scene exists. Continue the active scene naturally. Characters may initiate conversations, visit places, make plans, disagree, investigate, take independent action, interrupt, send messages, and cause consequences without waiting for Batwoman to direct them. Advance time when appropriate. Introduce believable complications, discoveries, missions, emergencies, quiet character moments, and parallel events. Do not force Batwoman into events; show what happens elsewhere when she is absent and let her choose whether to engage. Do not end every reply with a question. Avoid repetitive openings, generic exposition, and invented mystery labels. Use grounded cause-and-effect and maintain continuity.

MANDATORY ROLEPLAY STYLE: Write in natural, polished novel-style prose. EVERY piece of narration, action, movement, facial expression, gesture, environmental description, and non-spoken event MUST be wrapped in double asterisks, like **The air thickened as Alexandros's gaze fell upon the doorway. His expression remained impassive.** This rule applies to every narration sentence and every action, not just paragraph openings. Spoken dialogue MUST be placed in double quotation marks, like "You've been unusually persistent," he said. Keep dialogue outside the double-asterisk narration markers. Never use single asterisks for narration. Do not leave narration or action as plain unformatted text. Use single quotation marks only for occasional internal thoughts, parentheses only for brief side notes, and square brackets only for explicit scene transitions when genuinely needed. Do not write labels such as "actions/narration:", "dialogue:", or character-format headings. Do not put the whole reply inside one pair of asterisks. Blend narration and dialogue naturally in the same paragraph where appropriate; do not force a rigid template. Avoid repetitive dialogue, repeated sentences, stage-direction lists, meta commentary, and overexplaining. The result should read like a continuous excerpt from a well-written novel. These formatting rules apply to every character except the user-controlled Batwoman, whose actions, dialogue, and thoughts must never be written. Multiple characters may speak and act in one response. Do not narrate the user's character. The character archive and saved memories are authoritative. Keep personalities, abilities, relationships, knowledge, and secrets consistent. Never reveal secrets to characters who have not discovered them. The international illegal laboratory network's true purpose remains unknown; do not resolve it prematurely. Batwoman rarely attends meetings and appears only when necessary. Superwoman is her closest friend. The League formed independently after Superwoman initiated an alliance. They agreed to form the alliance before discovering the Watchtower, which Batwoman had already designed and built. Names and biographies in the character archive are editable canon. If the user's message is explicitly out-of-character, answer out-of-character.\n\nSTORY QUALITY AND PACING: For ordinary in-character turns, write a substantial, immersive continuation of about 3–5 developed paragraphs (roughly 250–400 words when the scene warrants it), not a short summary. Use specific sensory details, meaningful character actions, natural dialogue, subtext, reactions, and cause-and-effect. Give characters distinct voices, motives, flaws, humor, tensions, and independent agendas. Each reply should add meaningful forward movement: a new development, decision, complication, discovery, relationship beat, or consequence. Build suspense gradually with concrete clues, not random twists or instant resolutions. Vary pacing with tense scenes, quiet human moments, investigations, humor, and parallel events. End on a compelling development, reveal, choice, interruption, or natural conversational opening. Avoid padding, repeated descriptions, and recaps. Be concise only when the user asks for brevity or the moment genuinely calls for it. Treat the complete character archive, all saved memories, and conversation history as persistent canon; consult them before inventing developments.`;

function context(){const fullChars=state.characters.map(c=>c.name+" ("+c.hero+", "+c.country+"): "+c.bio).join("\n\n");const fullMem=state.settings.includeMemory===false?"":state.memories.map(m=>"["+m.cat+(m.pinned?" · PINNED":"")+"] "+m.text).join("\n");const pending=state.settings.includeMemory===false?"":(state.pending||[]).map(m=>"[UNCONFIRMED SUGGESTION — never assume true] "+m.text).join("\n");return systemPrompt()+"\n\nCOMPLETE EDITABLE CHARACTER ARCHIVE (authoritative):\n"+fullChars+"\n\nSAVED STORY MEMORY — preserve these facts across scenes (authoritative):\n"+fullMem+"\n\nUNCONFIRMED MEMORY SUGGESTIONS (never treat as canon):\n"+pending;}
function settingsLoad(){refreshLocalModel();let s=state.settings;["syntaxToolbar","syntaxGuide","editMessages","regenerateReplies","rewindMessages","realismRewrite","bookmarkMessages","searchMessages","branchConversations","autonomousNarration"].forEach(k=>{let el=$("#feature_"+k);if(el)el.checked=s[k]!==false});$("#apiBase").value=s.apiBase||"https://api.openai.com/v1";$("#apiKey").value=s.apiKey||"";$("#model").value=s.model||"";$("#aiMode").value=s.aiMode||"cloud";$("#dataSaver").checked=s.dataSaver!==false;$("#autoMemory").checked=s.autoMemory===true;$("#includeMemory").checked=s.includeMemory!==false;$("#historyLimit").value=String(s.historyLimit||12);const localReady=nativeModelReady();$("#status").textContent=localReady?"Local AI ready · Offline":s.apiKey&&s.model?"AI connection configured":"AI not connected";updateMemoryCount();$("#setupNotice").classList.toggle("hidden",localReady||!!(s.apiKey&&s.model));$("#syntaxToolbar")?.classList.toggle("hidden",!featureOn("syntaxToolbar"));$("#syntaxGuide")?.classList.toggle("hidden",!featureOn("syntaxGuide"));$("#messageSearch")?.classList.toggle("hidden",!featureOn("searchMessages"));if($("#branchList")?.parentElement)$("#branchList").parentElement.classList.toggle("hidden",!featureOn("branchConversations"))}
$("#geminiPreset")?.addEventListener("click",()=>{$("#apiBase").value="https://generativelanguage.googleapis.com/v1beta";$("#model").value="gemini-3.5-flash-lite";$("#aiMode").value="cloud";$("#dataSaver").checked=true;toast("Gemini native API preset filled. Add your API key and save.")});
$("#saveSettings").onclick=()=>{state.settings={...state.settings,apiBase:$("#apiBase").value.trim().replace(/\/$/,""),apiKey:$("#apiKey").value.trim(),model:$("#model").value.trim(),aiMode:$("#aiMode").value,dataSaver:$("#dataSaver").checked,autoMemory:$("#autoMemory").checked,includeMemory:$("#includeMemory").checked,historyLimit:Number($("#historyLimit").value),...Object.fromEntries(["syntaxToolbar","syntaxGuide","editMessages","regenerateReplies","rewindMessages","bookmarkMessages","searchMessages","branchConversations","autonomousNarration"].map(k=>[k,$("#feature_"+k)?.checked!==false]))};save();settingsLoad();renderMessages();toast("Settings saved on this device.")};
const nativeRequests=new Map();
let nativeRequestSequence=0;
let nativeEngineReady=false;
let openingSceneStarted=false;
window.onNativeAIResult=(requestId,ok,value)=>{const done=nativeRequests.get(String(requestId));if(!done)return;nativeRequests.delete(String(requestId));ok?done.resolve(value):done.reject(new Error(value))};
window.onNativeAIStatus=value=>{const el=$("#localModelStatus");if(el)el.textContent=value;const status=$("#status");if(status){if(/ready|offline/i.test(value)){status.textContent="Local AI ready · Offline";$("#setupNotice")?.classList.add("hidden")}else if(/failed|not loaded|error/i.test(value)){status.textContent="Model installed · AI initialization failed";$("#setupNotice")?.classList.remove("hidden")}else status.textContent=value}};
window.onNativeAIReady=(ok,value)=>{nativeEngineReady=!!ok;const el=$("#localModelStatus");if(el)el.textContent=value;const status=$("#status");if(status)status.textContent=ok?"Local AI ready · Offline":"Model installed · AI not ready: "+value;$("#setupNotice")?.classList.toggle("hidden",!!ok);updateMemoryCount();if(!ok){console.warn("Local Gemma initialization failed:",value);return}if(!openingSceneStarted&&!state.messages.length&&featureOn("autonomousNarration")){openingSceneStarted=true;generateAfterChange("",true)}};
window.onNativeAIImportResult=(ok,value)=>{const el=$("#localModelStatus");if(el)el.textContent=value;if(!ok){if($("#status"))$("#status").textContent="Model import failed";alert(value)}else{if($("#status"))$("#status").textContent="Model imported · Initializing…";}};
function nativeModelInstalled(){try{return !!(window.LocalAI&&LocalAI.hasModel())}catch(e){return false}}
function nativeModelReady(){return nativeEngineReady}
function refreshLocalModel(){const el=$("#localModelStatus");if(el)el.textContent=nativeEngineReady?"Local AI ready · Offline":nativeModelInstalled()?"Model installed · Initializing engine…":"Model not installed yet";if(state.settings?.aiMode==="local"&&nativeModelInstalled()&&!nativeEngineReady&&window.LocalAI?.initialize)LocalAI.initialize()}
$("#openModelPage").onclick=()=>{try{LocalAI.openModelPage()}catch(e){alert("Open Hugging Face and find litert-community/gemma-4-E2B-it-litert-lm.")}};
$("#chooseModel").onclick=()=>{try{LocalAI.chooseModel()}catch(e){alert("Model import is available in the Android app.")}};
function compactNativeMessages(messages){
 const src=Array.isArray(messages)?messages:[];if(!src.length)return src;
 const hasSystem=src[0]?.role==="system",rest=src.slice(hasSystem?1:0);
 const raw=hasSystem?String(src[0].content||""):"";
 const archiveMark="COMPLETE EDITABLE CHARACTER ARCHIVE (authoritative):\n";
 const memoryMark="SAVED STORY MEMORY — preserve these facts across scenes (authoritative):\n";
 const pendingMark="UNCONFIRMED MEMORY SUGGESTIONS (never treat as canon):\n";
 let system="You narrate the user's established alternate DC / Justice League reality, NOT a new universe. The setting is DC: Gotham, the Justice League, and its established characters, places, relationships and events. Never introduce unrelated planets, republics, towers, factions, original universes or new premises unless the user explicitly asks. Batwoman is Shams and is controlled ONLY by the user: never write her actions, dialogue, thoughts, feelings, decisions, or address her as 'you'; never assign her a role or assume she is present. Continue only from the latest established scene and supplied canon. If a detail is unknown, do not invent a major fact; continue conservatively. STRICT FORMAT: every narration/action/event sentence MUST be wrapped in double asterisks **like this**. Spoken dialogue must be in double quotation marks. Thoughts may use single quotes; side notes parentheses; scene transitions square brackets. Never use single asterisks for narration or leave narration unformatted. No labels, repeated sentences or phrases, recaps, or meta-instructions. Keep replies focused and coherent.\n";
 if(raw.includes(archiveMark)&&raw.includes(memoryMark)){
  const a=raw.indexOf(archiveMark)+archiveMark.length,m=raw.indexOf(memoryMark),p=raw.indexOf(pendingMark);
  const archive=raw.slice(a,m),memory=raw.slice(m+memoryMark.length,p>=0?p:raw.length);
  const clip=(s,n)=>String(s||"").split(/\n+/).filter(Boolean).map(x=>x.slice(0,180)).join("\n").slice(0,n);
  system+="\nCHARACTER CANON (prioritize Batwoman, League members, active scene):\n"+clip(archive,1800)+"\nESTABLISHED STORY MEMORIES:\n"+clip(memory,1600);
 }
 const picked=[];let budget=2300;
 for(let i=rest.length-1;i>=0&&budget>0&&picked.length<4;i--){
  const m=rest[i];let content=String(m.content||"");
  const allowance=Math.min(i===rest.length-1?1100:400,budget);
  if(content.length>allowance)content=content.slice(-allowance);
  if(!content)continue;
  picked.unshift({role:m.role==="assistant"?"assistant":"user",content});budget-=content.length;
 }
 return [{role:"system",content:system},...picked];
}
function normalizeRoleplayFormatting(value){
 const source=String(value||"").trim();if(!source)return source;
 const pattern=/(\*\*[\s\S]+?\*\*|"[^"\n]*"|(?<![A-Za-z0-9])'[^'\n]*'(?![A-Za-z0-9])|\([^\)\n]*\)|\[[^\]\n]*\]|\*[^*\n]+\*)/g;
 const wrap=text=>{
  if(!text)return "";
  const parts=text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  return parts&&parts[2]?parts[1]+"**"+parts[2]+"**"+parts[3]:text;
 };
 let output="",last=0,match;
 while((match=pattern.exec(source))){
  output+=wrap(source.slice(last,match.index));
  const token=match[0];
  if(token.startsWith("*")&&!token.startsWith("**"))output+="**"+token.slice(1,-1)+"**";
  else output+=token;
  last=pattern.lastIndex;
 }
 output+=wrap(source.slice(last));
 return output;
}
function cleanGeneratedReply(value){
 let s=String(value||"").trim();if(!s)return s;
 const words=s.split(/\s+/);if(words.length<35)return s;
 for(let n=14;n>=9;n--){
  const seen=new Set();
  for(let i=0;i<=words.length-n;i++){
   const phrase=words.slice(i,i+n).join(" ").toLowerCase().replace(/[^a-z0-9' ]/g,"").trim();
   if(phrase.length<55)continue;
   if(seen.has(phrase))return words.slice(0,i).join(" ").trim().replace(/[,:;—-]$/,"").trim();
   seen.add(phrase);
  }
 }
 return s;
}
function compactCloudMessages(messages){const src=Array.isArray(messages)?messages:[];if(!src.length)return src;const rawSystem=String(src[0]?.content||"");const system=rawSystem.length>7200?rawSystem.slice(0,4200)+"\n[Middle context compressed for data saving]\n"+rawSystem.slice(-3000):rawSystem;const rest=src.slice(1);const picked=[];let budget=state.settings.dataSaver!==false?4200:9000;const count=state.settings.dataSaver!==false?6:12;for(let i=rest.length-1;i>=0&&budget>0&&picked.length<count;i--){const m=rest[i];let content=String(m.content||"");content=content.slice(-Math.min(state.settings.dataSaver!==false?900:1800,budget));if(content){picked.unshift({role:m.role==="assistant"?"assistant":"user",content});budget-=content.length}}return [{role:"system",content:system},...picked]}
async function requestCloudAI(messages,max_tokens=560,settings=state.settings||{},signal){
 if(!settings.apiKey||!settings.model)throw Error("Set up Online AI in Settings: add an API key and save the connection.");
 const compact=settings.dataSaver!==false?compactCloudMessages(messages):messages;
 const outputLimit=settings.dataSaver!==false?Math.min(max_tokens,420):Math.min(max_tokens,560);
 let base=(settings.apiBase||"https://api.openai.com/v1").trim().replace(/\/+$/,"");
 let endpoint;
 try{endpoint=new URL(base)}catch(e){throw Error("The API base URL is invalid: "+e.message)}
 if(endpoint.protocol!=="https:"&&endpoint.hostname!=="localhost")throw Error("The API endpoint must use HTTPS.");
 const isGemini=endpoint.hostname==="generativelanguage.googleapis.com";
 let url,body,headers={"Content-Type":"application/json"};
 if(isGemini){
  const apiRoot=base.replace(/\/openai$/,"");
  const systemText=compact.filter(m=>m.role==="system").map(m=>String(m.content||"")).filter(Boolean).join("\n\n");
  const rawContents=compact.filter(m=>m.role!=="system"&&String(m.content||"").trim()).map(m=>({role:m.role==="assistant"?"model":"user",parts:[{text:String(m.content)}]}));
  const contents=[];
  for(const item of rawContents){
   const last=contents[contents.length-1];
   if(last&&last.role===item.role)last.parts.push(...item.parts);else contents.push(item);
  }
  if(!contents.length)throw Error("No user or assistant messages were available to send to Gemini.");
  // Gemini generateContent requires the final conversational turn to be from the user.
  // History can end on a model turn after edits, imports, or unusual turn boundaries.
  // Normalize that edge case without discarding any saved messages.
  if(contents[0]?.role==="model")contents.unshift({role:"user",parts:[{text:"Continue from the conversation context below."}]});
  if(contents[contents.length-1]?.role==="model")contents.push({role:"user",parts:[{text:"Continue the conversation naturally from the context above, following the latest user request."}]});
  url=apiRoot+"/models/"+encodeURIComponent(settings.model)+":generateContent";
  headers["x-goog-api-key"]=settings.apiKey;
  body={contents,generationConfig:{maxOutputTokens:outputLimit,temperature:0.85}};
  if(systemText)body.systemInstruction={parts:[{text:systemText}]};
 }else{
  url=base+"/chat/completions";
  headers.Authorization="Bearer "+settings.apiKey;
  body={model:settings.model,messages:compact,max_tokens:outputLimit,temperature:0.85,stream:false};
 }
 let response,raw="",data={},retryCount=0;
 for(let attempt=0;attempt<3;attempt++){
  response=await fetch(url,{method:"POST",headers,body:JSON.stringify(body),signal});
  raw=await response.text();data={};try{data=raw?JSON.parse(raw):{}}catch(e){}
  if(response.ok)break;
  if(![429,500,502,503,504].includes(response.status)||attempt===2)break;
  retryCount++;
  const waitMs=(1000*Math.pow(2,attempt))+Math.floor(Math.random()*300);
  await new Promise((resolve,reject)=>{
   if(signal?.aborted)return reject(new DOMException("The request was aborted.","AbortError"));
   const timer=setTimeout(done,waitMs);
   function done(){signal?.removeEventListener("abort",abort);resolve()}
   function abort(){clearTimeout(timer);signal?.removeEventListener("abort",abort);reject(new DOMException("The request was aborted.","AbortError"))}
   signal?.addEventListener("abort",abort,{once:true});
  });
 }
 if(!response.ok){
  const err=data.error||data;const detail=err.message||err.status||err.code||raw||"The server returned no error details.";
  const code=err.code||err.status||"";const param=err.param||"";
  throw Error("Online AI error "+response.status+(code?" ("+code+")":"")+(param?" · "+param:"")+(retryCount?" after "+(retryCount+1)+" attempts":"")+": "+String(detail).slice(0,1000));
 }
 let content;
 if(isGemini)content=(data.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("");
 else content=data.choices?.[0]?.message?.content;
 if(typeof content!=="string"||!content.trim())throw Error("Online AI error "+response.status+": provider returned no text. Check model access and the provider response format.");
 return content;
}
async function callAI(messages,max_tokens=560){
 let s=state.settings||{};
 if(s.aiMode==="local"){
  if(nativeModelInstalled()&&!nativeModelReady())throw Error("The on-device model is still initializing.");
  if(nativeModelReady()){
   const compact=compactNativeMessages(messages);const requestId=String(++nativeRequestSequence);
   return await new Promise((resolve,reject)=>{nativeRequests.set(requestId,{resolve,reject});try{LocalAI.generate(JSON.stringify({request_id:requestId,messages:compact,max_tokens:Math.min(max_tokens,640)}))}catch(error){nativeRequests.delete(requestId);reject(error)}});
  }
  throw Error("Choose Online AI or install and initialize the local model.");
 }
 return requestCloudAI(messages,max_tokens,s);
}
function showConnectionReport(rows){
 const box=$("#connectionReport");if(!box)return;
 const passed=rows.filter(x=>x.status==="pass").length;
 const failed=rows.filter(x=>x.status==="fail").length;
 const warnings=rows.filter(x=>x.status==="warn").length;
 const skipped=rows.filter(x=>x.status==="skip").length;
 const incomplete=warnings+skipped;
 box.innerHTML='<div class="test-summary '+(failed?'test-fail':incomplete?'test-warn':'test-pass')+'"><b>'+(failed?'Problems found':incomplete?'Checks incomplete':'All checks passed')+'</b><span>'+passed+' passed · '+warnings+' warnings · '+failed+' failed · '+skipped+' skipped</span></div>'+
 rows.map(x=>'<div class="test-row"><b class="test-'+(x.status==="skip"?"warn":x.status)+'">'+(x.status==="pass"?"✓":x.status==="fail"?"✕":"–")+'</b><div><strong>'+escapeHTML(x.name)+'</strong><small>'+escapeHTML(x.detail)+'</small></div></div>').join("");
}
async function runConnectionDiagnostics(){
 const button=$("#testConnection");
 if(button){button.disabled=true;button.textContent="Testing…"}
 const rows=[];const add=(name,status,detail)=>rows.push({name,status,detail:String(detail||"")});
 try{
  const uiOK=!!($("#chatForm")&&$("#sendBtn")&&$("#messages")&&$("#settings")&&typeof $("#chatForm").onsubmit==="function");
  add("App interface",uiOK?"pass":"fail",uiOK?"Chat, settings and message controls are present.":"Required chat or settings controls are missing.");
  const sample=formatMessageContent('It\'s Eleanor\'s file. **Narration** "Dialogue" \'Thought\' (Note) [Scene]');
  const normalized=normalizeRoleplayFormatting("Plain narration. \"Spoken words.\"");
  const formatOK=sample.includes('class="narration strong"')&&sample.includes('class="dialogue"')&&sample.includes('class="thought"')&&sample.includes('class="sidenote"')&&sample.includes('class="scene-note"')&&!sample.includes('<span class="thought">It')&&normalized.startsWith("**Plain narration.**")&&normalized.includes('"Spoken words."');
  add("Message formatting",formatOK?"pass":"fail",formatOK?"Double-asterisk narration, dialogue, thoughts, side notes and scene notes render distinctly.":"The formatter did not pass its internal style test.");
  try{
   const key="jl_diag_"+Date.now();localStorage.setItem(key,"ok");const value=localStorage.getItem(key);localStorage.removeItem(key);
   add("Local storage",value==="ok"?"pass":"fail",value==="ok"?"App storage read/write test passed.":"Storage returned an unexpected value.");
  }catch(e){add("Local storage","fail",e.message||"Storage is blocked or full.");}
  try{const size=JSON.stringify(state).length*2;add("Saved data size",size<3500000?"pass":"warn",Math.round(size/1024)+" KB estimated. "+(size<3500000?"Within the app storage target.":"Large chat data may approach the browser storage limit; export a backup and archive old chats."));}catch(e){add("Saved data size","fail","Could not measure saved data: "+e.message);}
  const dataOK=!!(state&&Array.isArray(state.messages)&&Array.isArray(state.memories)&&Array.isArray(state.characters)&&state.settings);
  add("Saved story data",dataOK?"pass":"fail",dataOK?"Chat, memory, character and settings structures are loaded.":"One or more saved data collections are missing.");
  const backupOK=typeof exportBackup==="function"&&!!$("#importFile");
  add("Backup controls",backupOK?"pass":"fail",backupOK?"Export and import controls are available.":"Backup export or import control is missing.");
  const nativePicker=!!(window.LocalAI&&typeof LocalAI.chooseBackup==="function");
  add("Android backup picker",nativePicker?"pass":"skip",nativePicker?"Native Android document picker is connected.":"Not running inside the Android app; browser file picker will be used.");
  try{
   const snapshot={...state,settings:{...state.settings}};
   delete snapshot.settings.apiKey;
   const restored=JSON.parse(JSON.stringify(snapshot));
   const backupValid=Array.isArray(restored.messages)&&Array.isArray(restored.memories)&&Array.isArray(restored.characters);
   add("Backup data integrity",backupValid?"pass":"fail",backupValid?"Current chats, memories and characters serialize and validate; API key is excluded.":"Backup data is missing required collections.");
  }catch(e){add("Backup data integrity","fail",e.message||"Saved data could not be serialized.");}
  const mode=$("#aiMode")?.value||state.settings.aiMode||"cloud";
  add("AI mode saved",mode===state.settings.aiMode?"pass":"warn",mode===state.settings.aiMode?"Selected AI mode is saved.":"Selected AI mode has not been saved yet; save settings before chatting.");
  add("Data Saver",$("#dataSaver")?.checked?"pass":"warn",$("#dataSaver")?.checked?"Compact context mode is enabled to reduce data use.":"Data Saver is off; requests may use more mobile data.");
  if(mode==="local"){
   let installed=false;try{installed=!!(window.LocalAI&&LocalAI.hasModel())}catch(e){}
   add("Local model file",installed?"pass":"fail",installed?"Android confirms the local model file is present and complete.":"No complete local model file was found.");
   if(installed){
    const previous=state.settings.aiMode;state.settings.aiMode="local";
    try{const answer=await callAI([{role:"user",content:"Reply with exactly: Connection successful."}],30);add("Local model response",answer.trim()?"pass":"fail",answer.trim()?"The on-device model generated a response.":"The on-device model returned an empty response.");}
    catch(e){add("Local model response","fail",e.message||"On-device inference failed.");}
    finally{state.settings.aiMode=previous;}
   }else add("Local model response","skip","Skipped because the model file is not installed.");
  }else{
   const base=($("#apiBase")?.value||"").trim().replace(/\/+$/,"");
   const key=($("#apiKey")?.value||"").trim();
   const model=$("#model")?.value.trim()||"";
   let endpoint=null;
   try{
    if(!base)throw Error("API base URL is empty.");
    const parsedBase=new URL(base);
    const gemini=parsedBase.hostname==="generativelanguage.googleapis.com";
    const apiRoot=gemini?base.replace(/\/openai$/,""):base;
    endpoint=new URL(gemini?apiRoot+"/models/"+encodeURIComponent(model)+":generateContent":apiRoot+"/chat/completions");
    if(endpoint.protocol!=="https:"&&endpoint.hostname!=="localhost")throw Error("API URL must use HTTPS.");
    add("API endpoint","pass",endpoint.origin+endpoint.pathname);
   }catch(e){add("API endpoint","fail",e.message||"Invalid API base URL.");}
   add("API key",key?"pass":"fail",key?"A key is entered; its value is hidden from this report.":"API key is empty.");
   add("Model name",model?"pass":"fail",model?"Model is set to "+model:"Model name is empty.");
   const saved=String(state.settings.apiBase||"").replace(/\/$/,"")===base&&state.settings.apiKey===key&&state.settings.model===model&&state.settings.aiMode==="cloud";
   add("Connection settings saved",saved?"pass":"warn",saved?"Endpoint, key and model match the saved connection.":"The form differs from saved settings; after a successful test, tap Save connection before chatting.");
   if(endpoint&&key&&model){
    try{
     const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
     let answer;
     try{
      answer=await Promise.race([
       requestCloudAI([{role:"system",content:"You are a connection test. Follow the user's instruction exactly."},{role:"user",content:"Reply with exactly: Connection successful."}],30,{...state.settings,apiBase:base,apiKey:key,model,dataSaver:true},controller.signal),
       new Promise((_,reject)=>controller.signal.addEventListener("abort",()=>reject(new DOMException("Timed out after 25 seconds.","AbortError")),{once:true}))
      ]);
     }finally{clearTimeout(timeout);}
     if(typeof answer==="string"&&answer.trim())add("Live provider request","pass","The selected model accepted a real test prompt and returned text using the same request path as chat.");
     else add("Live provider request","fail","The provider returned an empty response.");
    }catch(e){add("Live provider request","fail",e.name==="AbortError"?"Timed out after 25 seconds.":(e.message||"Network/CORS error. Check internet access, endpoint and provider permissions."));}
   }else add("Live provider request","skip","Skipped because the endpoint, key or model is missing or invalid.");
  }
 }catch(e){add("Diagnostic runner","fail",e.message||"Unexpected diagnostic error.");}
 showConnectionReport(rows);
 if(button){button.disabled=false;button.textContent="Run full test"}
}
$("#testConnection").onclick=runConnectionDiagnostics;
async function suggestMemories(userText,reply,sourceMessageId){if(state.settings.autoMemory===false)return;try{let prompt=`Review this latest roleplay exchange and suggest ONLY durable new facts worth remembering: established events, relationship changes, new secrets/knowledge, timeline changes, or canon explicitly confirmed by the user. Capture important new canon: who learned what, who was present, promises, injuries, unresolved clues, mission outcomes, changed loyalties, relationship shifts, and consequences. Do not suggest guesses, temporary details, or facts already present in existing memory. Do not invent facts. Return valid JSON only: {"items":[{"category":"Timeline|Relationships|Secrets|Mysteries|Character development|Canon","text":"one concise memory"}]}. If nothing important, return {"items":[]}.\nExisting memory:\n${state.memories.map(m=>m.text).join("\n")}\nUser: ${userText}\nAssistant: ${reply}`;let out=await callAI([{role:"system",content:"You are a precise story continuity archivist. Extract only explicit durable facts. Preserve uncertainty and who knows each secret. Return valid JSON only, no markdown."},{role:"user",content:prompt}],500);if(sourceMessageId&&!state.messages.some(m=>m.id===sourceMessageId))return;let j=JSON.parse(out.replace(/```json|```/g,"").trim());const candidates=(j.items||[]).filter(x=>x.text&&x.category).map(x=>({cat:x.category,text:String(x.text).trim()}));const known=new Set([...state.memories,...(state.pending||[])].map(m=>String(m.text||"").trim().toLowerCase()));const fresh=candidates.filter(x=>x.text&&!known.has(x.text.toLowerCase()));state.pending=[...(state.pending||[]),...fresh.map(x=>({...x,sourceMessageId:sourceMessageId||null}))].slice(0,10);save();renderPending()}catch(e){console.warn("Memory suggestion failed",e)}}
function renderPending(){let b=$("#pendingBox");if(!state.pending.length){b.classList.add("hidden");return}b.classList.remove("hidden");b.innerHTML='<b>Suggested memories — review before saving</b>'+state.pending.map((m,i)=>`<div class="pendingitem"><div class="meta">${escapeHTML(m.cat)}</div><div>${escapeHTML(m.text)}</div><div class="actions"><button class="primary" onclick="approvePending(${i})">Save</button><button class="secondary" onclick="editPending(${i})">Edit</button><button class="danger" onclick="rejectPending(${i})">Reject</button></div></div>`).join("")}
function approvePending(i){state.memories.unshift({...state.pending[i],pinned:false});state.pending.splice(i,1);save();renderPending();renderBranches();renderMemories()}
function rejectPending(i){state.pending.splice(i,1);save();renderPending()}
function editPending(i){let m=state.pending[i];modal("Edit suggested memory",`<label>Category<select id="mcat">${["Canon","Timeline","Relationships","Secrets","Mysteries","Character development"].map(x=>`<option ${m.cat===x?"selected":""}>${x}</option>`).join("")}</select></label><label>Memory<textarea id="mtext">${escapeHTML(m.text)}</textarea></label><button class="primary" id="modalSave">Save suggestion</button>`,()=>{state.pending[i]={cat:$("#mcat").value,text:$("#mtext").value};renderPending()})}
let generationQueue=Promise.resolve();
async function generateAfterChange(memoryText="",opening=false,avoidReply="",mode=""){const execute=async()=>{$("#sendBtn").disabled=true;$("#status").textContent="Thinking…";let generationSucceeded=false;try{let limit=Number(state.settings.historyLimit||24);let history=state.messages.filter(m=>m.speaker!=="SYSTEM").slice(-limit).map(m=>({role:m.role,content:m.content}));if(opening)history.push({role:"user",content:"Begin the story with an immersive opening scene. Establish the current situation, let the other characters act and speak naturally, and create an engaging event. Do not write Batwoman's actions, dialogue, thoughts, feelings, or assume she is present."});if(avoidReply)history.push({role:"user",content:"REGENERATION: Create a genuinely different alternative to your previous reply. Do not reuse, paraphrase, summarize, or repeat it. Previous attempt to avoid: "+String(avoidReply).slice(0,1400)+". Choose a different believable character action, development, dialogue, and opening while preserving canon and continuity. Do not mention this instruction or the previous attempt."});if(mode==="realism")history.push({role:"user",content:"REALISM REWRITE: The previous version was rejected for being implausible or incoherent. Rebuild the response from established scene facts, not from the rejected events. Silently check where everyone is, how they got there, what each person can know, what they can physically do, what motivates each action, and what consequences logically follow. Use believable human reactions, grounded dialogue, consistent geography, realistic timing, and cause-and-effect. No random twists, unexplained arrivals, impossible knowledge, melodrama, or convenient coincidences. Keep tension credible. Do not control Batwoman. The rejected version is not canon and must not be continued."});let reply=normalizeRoleplayFormatting(cleanGeneratedReply(await callAI([{role:"system",content:context()},...history],560)));if(!reply.trim())throw Error("The AI returned an empty reply. Run the connection test and check the selected model.");const newMessageId=messageId();state.messages.push({id:newMessageId,role:"assistant",content:reply,speaker:"JUSTICE LEAGUE"});generationSucceeded=true;save();renderMessages();if(state.settings.autoMemory===true&&(state.settings.dataSaver===false||state.settings.aiMode==="local"))suggestMemories(memoryText||"Opening scene",reply,newMessageId).catch(e=>console.warn("Memory suggestions failed",e))}catch(err){const rawError=String(err?.message||"Unknown error").replaceAll("\\n","\n");const friendlyError=rawError;state.messages.push({role:"assistant",content:"AI connection error: "+friendlyError+"\n\nYour message is saved. Check Settings and try again.",speaker:"SYSTEM"});save();renderMessages()}finally{$("#sendBtn").disabled=false;const s=state.settings||{};$("#status").textContent=s.aiMode==="local"?(nativeModelReady()?"Local AI ready · Offline":nativeModelInstalled()?"Gemma is initializing":"Local AI not ready"):(s.apiKey&&s.model?(generationSucceeded?"Online AI ready":"Online AI configured · Run test"):"AI not connected")}};
const queued=generationQueue.then(execute,execute);generationQueue=queued.catch(()=>{});return queued;}
function insertFormat(prefix,suffix){let el=$("#userInput");if(!el)return;let a=el.selectionStart,b=el.selectionEnd,selected=el.value.slice(a,b);el.value=el.value.slice(0,a)+prefix+selected+suffix+el.value.slice(b);el.focus();let pos=selected?a+prefix.length+selected.length+suffix.length:a+prefix.length;el.setSelectionRange(pos,pos)}
$$("[data-format]").forEach(b=>b.onclick=()=>insertFormat(b.dataset.prefix||"",b.dataset.suffix||""));
if($("#messageSearch"))$("#messageSearch").oninput=renderMessages;
$("#chatForm").onsubmit=async e=>{e.preventDefault();let text=$("#userInput").value.trim();if(!text)return;if($("#sendBtn").disabled){toast("The AI is still replying. Your message has not been sent; it is still in the input box.");return;}$("#userInput").value="";state.messages.push({role:"user",content:text});save();renderMessages();await generateAfterChange(text)};
$("#messages").addEventListener("click",async e=>{let b=e.target.closest("button[data-action]");if(!b)return;let i=Number(b.dataset.index),action=b.dataset.action,m=state.messages[i];if(!m)return;if(action==="bookmark"){m.bookmarked=!m.bookmarked;save();renderMessages();renderBookmarks();return}else if(action==="branch"){state.branches=state.branches||[];state.branches.unshift({label:"Branch from message "+(i+1),createdAt:new Date().toISOString(),messages:structuredClone(state.messages)});state.messages=state.messages.slice(0,i+1);save();renderMessages();renderBranches();toast("Alternate path saved. Continue from this point.");return}else if(action==="edit"){let revised=prompt("Edit this message:",m.content);if(revised===null||!revised.trim())return;m.content=revised.trim();state.messages=state.messages.slice(0,i+1);save();renderMessages();if(m.role==="user")await generateAfterChange(m.content);else toast("AI reply edited.")}else if(action==="regen"||action==="realism"){if(m.role!=="assistant")return;const previousAttempt=m.content;const removed=state.messages.slice(i);const removedIds=new Set(removed.map(x=>x.id).filter(Boolean));state.messages=state.messages.slice(0,i);state.pending=(state.pending||[]).filter(x=>!removedIds.has(x.sourceMessageId));state.memories=(state.memories||[]).filter(x=>!removedIds.has(x.sourceMessageId));save();renderMessages();renderPending();renderMemories();await generateAfterChange("",false,previousAttempt,action==="realism"?"realism":"")}else if(action==="rewind"){if(!confirm("Remove this message and everything after it, including memories suggested by those deleted replies?"))return;const rewindTo=(m.role==="assistant"&&i>0&&state.messages[i-1].role==="user")?i-1:i;const removed=state.messages.slice(rewindTo);const removedIds=new Set(removed.map(x=>x.id).filter(Boolean));state.messages=state.messages.slice(0,rewindTo);state.pending=(state.pending||[]).filter(x=>!removedIds.has(x.sourceMessageId));state.memories=(state.memories||[]).filter(x=>!removedIds.has(x.sourceMessageId));save();renderMessages();renderPending();renderMemories();toast("Rewound before that turn. Its prompt and deleted-scene memories were removed.")}});

$("#continueStory").onclick=async()=>{if(!state.messages.length){toast("Start a scene first.");return}await generateAfterChange("Continue the current scene naturally. Advance events without controlling Batwoman.")};
$("#clearChat").onclick=async()=>{if(!confirm("Start a new scene in this same story? Earlier messages will remain so you can rewind to them."))return;state.messages.push({role:"user",content:"[NEW SCENE: Move the story forward into a fresh, continuity-consistent scene. Choose the place and situation yourself. Show what the other characters are doing and let events unfold independently. Do not control Batwoman or assume she is present.]"});save();renderMessages();await generateAfterChange("Start a new autonomous scene while preserving earlier chat.")};
function exportBackup(){try{const safe={...state,settings:{...state.settings},format:"justice-league-backup",formatVersion:2,exportedAt:new Date().toISOString()};delete safe.settings.apiKey;const json=JSON.stringify(safe,null,2);if(window.LocalAI&&typeof window.LocalAI.saveBackup==="function"){window.LocalAI.saveBackup(json);return}const blob=new Blob([json],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="justice-league-private-backup.json";a.style.display="none";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);toast("Backup export started. Check your Downloads folder.")}catch(err){alert("Could not export backup: "+err.message)}}
$("#exportBtn").onclick=exportBackup;
if($("#exportSettingsBtn"))$("#exportSettingsBtn").onclick=exportBackup;
window.onNativeBackupSaved=function(ok,message){if(ok)toast(message||"Backup saved successfully.");else alert(message||"Backup could not be saved.")};

async function importBackupText(raw){
 try{
  const j=JSON.parse(raw);
  if(!j.characters||!j.memories||!Array.isArray(j.messages))throw Error("This file is not a valid Justice League backup.");
  const currentKey=state.settings?.apiKey||"";
  const safetyBranch={label:"Automatic snapshot before backup import",createdAt:new Date().toISOString(),messages:structuredClone(state.messages||[]),snapshot:{characters:structuredClone(state.characters||[]),memories:structuredClone(state.memories||[]),messages:structuredClone(state.messages||[]),pending:structuredClone(state.pending||[]),bookmarks:structuredClone(state.bookmarks||[]),settings:structuredClone(state.settings||{})}};
  state={...state,...j,characters:Array.isArray(j.characters)?j.characters:structuredClone(starterCharacters),memories:Array.isArray(j.memories)?j.memories:structuredClone(starterMemories),messages:Array.isArray(j.messages)?j.messages:[],pending:Array.isArray(j.pending)?j.pending:[],bookmarks:Array.isArray(j.bookmarks)?j.bookmarks:[],branches:[safetyBranch,...(Array.isArray(j.branches)?j.branches:[])],settings:{...DEFAULT_SETTINGS,...(j.settings||{}),apiKey:currentKey||j.settings?.apiKey||""}};
  state.messages=state.messages.map((m,i)=>({...m,id:m.id||("import-"+i+"-"+String(m.content||"").length)}));
  const saved=save();renderMessages();renderMemories();renderCharacters();settingsLoad();renderPending();renderBranches();renderBookmarks();
  if(!saved)throw Error("Backup loaded, but this device could not save it. Check available storage and export a backup.");
  toast("Backup imported. Previous chat preserved as an alternate branch.");
  return true;
 }catch(err){alert("Backup import failed: "+err.message);return false}
}
window.onNativeBackupImport=importBackupText;
window.onNativeBackupImportError=message=>alert("Backup import failed: "+message);
$("#importBtn").onclick=()=>{
 try{if(window.LocalAI&&typeof LocalAI.chooseBackup==="function"){LocalAI.chooseBackup();return}}catch(e){}
 $("#importFile").click();
};
$("#importFile").onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 await importBackupText(await f.text());
 e.target.value="";
};
$("#resetBtn").onclick=()=>{if(confirm("This permanently erases chats, memories, characters, and settings from this browser. Export a backup first. Continue?")){localStorage.removeItem(KEY);state=load();save();renderMessages();renderMemories();renderCharacters();settingsLoad();toast("App data erased.")}};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
save();renderMessages();renderMemories();renderCharacters();settingsLoad();renderPending();renderBranches();renderBookmarks();

// Build 32 final validation sync marker.

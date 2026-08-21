const ZONES=[
{id:'aptitude',name:'Aptitude Arena',icon:'🧠',desc:'Numbers, percentages, and brain teasers',boss:'Calculator Monster',bossIcon:'🧮',color:'#00d4ff',
topics:[
{id:'percentages',name:'Percentages',icon:'📊',diff:'easy'},
{id:'profit_loss',name:'Profit & Loss',icon:'💰',diff:'easy'},
{id:'ratio_prop',name:'Ratio & Proportion',icon:'⚖️',diff:'easy'},
{id:'average',name:'Average',icon:'📈',diff:'easy'},
{id:'si',name:'Simple Interest',icon:'🏦',diff:'medium'},
{id:'ci',name:'Compound Interest',icon:'💎',diff:'medium'},
{id:'time_work',name:'Time & Work',icon:'🏭',diff:'medium'},
{id:'speed',name:'Time, Speed & Distance',icon:'🚗',diff:'medium'},
{id:'ages',name:'Problems on Ages',icon:'👴',diff:'medium'},
{id:'numbers',name:'Number System',icon:'🔢',diff:'hard'},
{id:'probability',name:'Probability',icon:'🎲',diff:'hard'},
{id:'permutation',name:'Permutation & Combination',icon:'🔀',diff:'hard'},
{id:'data_interp',name:'Data Interpretation',icon:'📊',diff:'hard'}
]},
{id:'reasoning',name:'Logical Reasoning Forest',icon:'🕵️',desc:'Think smart, solve smarter',boss:'Brain Goblin',bossIcon:'🧠',color:'#00ff88',
topics:[
{id:'num_series',name:'Number Series',icon:'🔢',diff:'easy'},
{id:'alpha_series',name:'Alphabet Series',icon:'🔤',diff:'easy'},
{id:'coding_dec',name:'Coding-Decoding',icon:'🔐',diff:'easy'},
{id:'blood_rel',name:'Blood Relations',icon:'👨‍👩‍👧',diff:'medium'},
{id:'directions',name:'Directions',icon:'🧭',diff:'medium'},
{id:'seating',name:'Seating Arrangement',icon:'🪑',diff:'medium'},
{id:'syllogism',name:'Syllogisms',icon:'🤔',diff:'hard'},
{id:'analogies',name:'Analogies',icon:'🔗',diff:'medium'},
{id:'odd_one',name:'Odd One Out',icon:'❓',diff:'easy'},
{id:'puzzles',name:'Puzzles',icon:'🧩',diff:'hard'},
{id:'ranking',name:'Ranking',icon:'🏅',diff:'medium'}
]},
{id:'verbal',name:'Verbal Village',icon:'📚',desc:'Words, grammar, and comprehension',boss:'Grammar Goblin',bossIcon:'📖',color:'#ff0080',
topics:[
{id:'grammar',name:'Grammar',icon:'✏️',diff:'easy'},
{id:'vocabulary',name:'Vocabulary',icon:'📝',diff:'easy'},
{id:'synonyms',name:'Synonyms',icon:'🔄',diff:'easy'},
{id:'antonyms',name:'Antonyms',icon:'↔️',diff:'easy'},
{id:'sentence_corr',name:'Sentence Correction',icon:'✅',diff:'medium'},
{id:'reading_comp',name:'Reading Comprehension',icon:'📖',diff:'medium'},
{id:'fill_blanks',name:'Fill in the Blanks',icon:'___',diff:'easy'},
{id:'para_jumble',name:'Para Jumbles',icon:'🔀',diff:'hard'},
{id:'error_detect',name:'Error Detection',icon:'🔍',diff:'medium'}
]},
{id:'coding',name:'Coding Castle',icon:'💻',desc:'Code, debug, and conquer',boss:'Runtime Error',bossIcon:'👹',color:'#aa44ff',
topics:[
{id:'c_lang',name:'C Programming',icon:'⚙️',diff:'easy'},
{id:'cpp',name:'C++',icon:'🔧',diff:'medium'},
{id:'java',name:'Java',icon:'☕',diff:'medium'},
{id:'python',name:'Python',icon:'🐍',diff:'easy'},
{id:'js',name:'JavaScript',icon:'🌐',diff:'medium'},
{id:'variables',name:'Variables & Data Types',icon:'📦',diff:'easy'},
{id:'loops',name:'Loops',icon:'🔄',diff:'easy'},
{id:'functions',name:'Functions',icon:'⚡',diff:'medium'},
{id:'arrays',name:'Arrays',icon:'📋',diff:'medium'},
{id:'strings',name:'Strings',icon:'🔤',diff:'medium'},
{id:'oop',name:'OOP Concepts',icon:'🏗️',diff:'hard'},
{id:'dsa',name:'Data Structures',icon:'🌳',diff:'hard'},
{id:'algo',name:'Algorithms',icon:'🧮',diff:'hard'},
{id:'debugging',name:'Debugging',icon:'🐛',diff:'medium'}
]},
{id:'interview',name:'Interview City',icon:'💼',desc:'HR, technical, and group discussions',boss:'The HR Boss',bossIcon:'👔',color:'#ffcc00',
topics:[
{id:'hr_self',name:'Tell Me About Yourself',icon:'🙋',diff:'easy'},
{id:'hr_strength',name:'Strengths & Weaknesses',icon:'💪',diff:'easy'},
{id:'hr_why',name:'Why Should We Hire You?',icon:'🤝',diff:'medium'},
{id:'hr_future',name:'Where Do You See Yourself?',icon:'🔮',diff:'medium'},
{id:'tech_prog',name:'Programming Questions',icon:'💻',diff:'medium'},
{id:'tech_dsa',name:'DSA Questions',icon:'🌳',diff:'hard'},
{id:'tech_dbms',name:'DBMS Questions',icon:'🗄️',diff:'medium'},
{id:'tech_os',name:'Operating Systems',icon:'🖥️',diff:'medium'},
{id:'tech_cn',name:'Computer Networks',icon:'🌐',diff:'hard'},
{id:'group_disc',name:'Group Discussion',icon:'🗣️',diff:'medium'},
{id:'resume',name:'Resume Challenge',icon:'📄',diff:'medium'}
]}
];

const QUESTION_TIME_LIMIT=30;

const LEVEL_NAMES=[
{level:1,name:'Placement Noob'},{level:3,name:'Eager Learner'},{level:5,name:'Aptitude Warrior'},
{level:8,name:'Reasoning Ninja'},{level:10,name:'Coding Novice'},{level:15,name:'Code Knight'},
{level:20,name:'Interview Pro'},{level:25,name:'Placement Hero'},{level:30,name:'Tech Legend'},
{level:40,name:'Placement Champion'},{level:50,name:'Interview Legend'}
];

const ACHIEVEMENTS=[
{id:'first_blood',name:'First Blood',icon:'⚔️',desc:'Solve your first question',check:s=>s.stats.correctAnswers>=1},
{id:'brain_activated',name:'Brain Activated',icon:'🧠',desc:'Complete first reasoning challenge',check:s=>(s.stats.reasoningCorrect||0)>=1},
{id:'speed_demon',name:'Speed Demon',icon:'⚡',desc:'Answer 10 questions quickly',check:s=>s.stats.fastAnswers>=10},
{id:'bug_slayer',name:'Bug Slayer',icon:'🐛',desc:'Solve 20 coding bugs',check:s=>(s.stats.codingCorrect||0)>=20},
{id:'streak_master',name:'Streak Master',icon:'🔥',desc:'Maintain a 7-day streak',check:s=>s.streak>=7},
{id:'interview_ready',name:'Interview Ready',icon:'👔',desc:'Complete an HR interview challenge',check:s=>(s.stats.interviewCorrect||0)>=1},
{id:'placement_king',name:'Placement King',icon:'👑',desc:'Defeat 3 major bosses',check:s=>Object.keys(s.defeatedBosses).length>=3},
{id:'hundred_club',name:'Century',icon:'💯',desc:'Solve 100 questions',check:s=>s.stats.correctAnswers>=100},
{id:'quiz_machine',name:'Quiz Machine',icon:'🤖',desc:'Attempt 500 questions',check:s=>s.stats.questionsAttempted>=500},
{id:'daily_warrior',name:'Daily Warrior',icon:'📅',desc:'Complete 5 daily challenges',check:s=>s.stats.dailyChallengesCompleted>=5},
{id:'combo_king',name:'Combo King',icon:'🔥',desc:'Get a 10x combo',check:s=>s.stats.bestCombo>=10},
{id:'perfect_score',name:'Perfect Score',icon:'⭐',desc:'Get 100% in any quiz',check:s=>s.stats.perfectScores>=1},
{id:'all_topics',name:'Scholar',icon:'🎓',desc:'Try every topic at least once',check:s=>Object.keys(s.topicProgress).length>=30},
{id:'boss_hunter',name:'Boss Hunter',icon:'🐲',desc:'Defeat 3 bosses',check:s=>Object.keys(s.defeatedBosses).length>=3},
{id:'xp_collector',name:'XP Collector',icon:'✨',desc:'Earn 5000 XP total',check:s=>s.xp>=5000},
{id:'level_10',name:'Double Digits',icon:'🔟',desc:'Reach Level 10',check:s=>s.level>=10}
];

const CORRECT_MSGS=[
'🔥 Brain.exe is running!','🧠 Big brain move!','😎 Even the HR boss is scared!',
'BOOM! Correct answer!','🎯 Bullseye!','💪 IQ went up!','🚀 Placed in the hall of fame!',
'✅ Smarter than the average bear!','🧮 Professor Calculator approves!','⚡ You\'re on fire!'
];
const WRONG_MSGS=[
'☕ Oops! Your brain took a coffee break','🏃 The answer escaped!','😭 Bro... try again',
'💀 Even the monster is confused','😅 Close enough? Not really.','🫠 That answer needs therapy',
'🤡 The clown got that right','🗑️ Bin it, try again','📉 IQ just filed a complaint','🤦 Speedy Kumar face-palms'
];
const FAST_MSGS=['⚡ LIGHTNING BRAIN!','🏎️ WHO GAVE YOU TURBO MODE?!','🚀 Speedrun champion!','💨 Blink and you missed it!','🔥 Too fast to handle!'];
const TIMEOUT_MSGS=['💀 TOO SLOW! The bus left without you!','⏰ Time\'s up! The clock is disappointed.','😴 Were you sleeping?','🐌 Faster than a snail... barely.'];

const CHARACTERS={
speedy_kumar:{emoji:'🏃',name:'Speedy Kumar',intro:'"Brooo! I travel 60 km in 2 hours. Am I Flash or just walking slowly? 😭"'},
prof_calc:{emoji:'🧮',name:'Professor Calculator',intro:'"Every problem has a solution. Unless you\'re dividing by zero. Then run. 🫠"'},
buggy:{emoji:'🐛',name:'Buggy',intro:'"I\'m not a bug, I\'m a FEATURE! ...Okay fine, I\'m a bug. Catch me if you can! 😤"'},
brain_goblin:{emoji:'🧠',name:'Brain Goblin',intro:'"Bro... even my calculator is confused. Let me test YOUR brain! 💀"'},
hr_boss:{emoji:'👔',name:'HR Boss',intro:'"You think you\'re ready for placement? Show me what you\'ve got! 😤"'},
grammar_goblin:{emoji:'📖',name:'Grammar Goblin',intro:'"Your grammar just attacked me emotionally. Let me teach you! 😭"'},
runtime_error:{emoji:'👹',name:'Runtime Error',intro:'"You forgot a semicolon. I LIVE AGAIN! 👹"'},
noob_monster:{emoji:'🤡',name:'Noob Monster',intro:'"I make beginner mistakes... on PURPOSE. Can you do better? 🤡"'}
};

const Game={
state:null,
timerInterval:null,
currentQuiz:null,
currentBattle:null,
currentMiniGame:null,
canvas:null,
 screenHistory:[],
 touchStartX:0,
ctx:null,
particles:[],
animFrame:null,

defaultState(){
return{
playerName:'Hero',level:1,xp:0,xpToNext:100,streak:0,longestStreak:0,lastPlayedDate:null,
highScore:0,score:0,hearts:3,maxHearts:3,
stats:{questionsAttempted:0,correctAnswers:0,wrongAnswers:0,fastAnswers:0,bestCombo:0,
perfectScores:0,dailyChallengesCompleted:0,bossesDefeated:0,aptitudeCorrect:0,reasoningCorrect:0,
verbalCorrect:0,codingCorrect:0,interviewCorrect:0,totalDamageDealt:0,totalXpEarned:0},
topicProgress:{},defeatedBosses:{},achievements:{},
unlockedZones:['aptitude','reasoning','verbal','coding','interview'],
settings:{soundEnabled:true},
hintsUsed:0,discountXP:0,adaptiveStreak:{}
};
},

loadState(){
try{
const raw=localStorage.getItem('placementQuestState');
if(raw){
const saved=JSON.parse(raw);
const def=this.defaultState();
this.state={...def,...saved,stats:{...def.stats,...(saved.stats||{})},settings:{...def.settings,...(saved.settings||{})},adaptiveStreak:{...def.adaptiveStreak,...(saved.adaptiveStreak||{})}};
}else{
this.state=this.defaultState();
}
}catch(e){this.state=this.defaultState();}
},

saveState(){
try{localStorage.setItem('placementQuestState',JSON.stringify(this.state));}catch(e){}
},

resetState(){
this.state=this.defaultState();
this.saveState();
},

showScreen(screenId,addToHistory=true){
 const currentScreen=document.querySelector('.screen.active');
 const currentScreenId=currentScreen?.id;
 if(addToHistory&&currentScreenId&&currentScreenId!==screenId){
 if(this.screenHistory[this.screenHistory.length-1]===screenId)this.screenHistory.pop();
 else this.screenHistory.push(currentScreenId);
 }
document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
const target=document.getElementById(screenId);
if(target)target.classList.add('active');
const backButton=document.getElementById('global-back-button');
const globalBackScreens=['screen-game','screen-minigame','screen-battle'];
const showGlobalBack=globalBackScreens.includes(screenId);
if(backButton)backButton.classList.toggle('active',showGlobalBack);
document.body.classList.toggle('global-back-active',showGlobalBack);
switch(screenId){
case'screen-main':this.renderMainMenu();break;
case'screen-world':this.renderWorldMap();break;
case'screen-topics':break;
case'screen-profile':this.renderProfile();break;
case'screen-achievements':this.renderAchievements();break;
case'screen-leaderboard':this.renderLeaderboard();break;
case'screen-daily':this.renderDailyChallenge();break;
case'screen-learn':break;
case'screen-game':break;
case'screen-battle':break;
case'screen-minigame':break;
}
},

 goBack(){
 this.closeOverlay('overlay-quiz-result');
 this.closeOverlay('overlay-battle-result');
 this.closeOverlay('overlay-minigame-result');
 this.closeOverlay('overlay-levelup');
 this.closeOverlay('overlay-achievement');
 this.closeOverlay('overlay-streak-warning');
 this.stopTimer();
 const previousScreen=this.screenHistory.pop()||'screen-main';
 this.showScreen(previousScreen,false);
 },

closeOverlay(id){
const el=document.getElementById(id);
if(el)el.classList.remove('active');
},

shuffleOptions(options,correctIdx){
const pairs=options.map((opt,i)=>({opt,origIdx:i}));
for(let i=pairs.length-1;i>0;i--){
const j=Math.floor(Math.random()*(i+1));
[pairs[i],pairs[j]]=[pairs[j],pairs[i]];
}
return{
shuffled:pairs.map(p=>p.opt),
correctIdx:pairs.findIndex(p=>p.origIdx===correctIdx)
};
},

getWeakTopics(){
const weak=[];
ZONES.forEach(z=>{
z.topics.forEach(t=>{
const prog=this.state.topicProgress[t.id];
if(prog&&prog.attempted>=3){
const acc=Math.round((prog.correct/prog.attempted)*100);
if(acc<60)weak.push({topic:t,zone:z,accuracy:acc});
}else if(!prog||prog.attempted===0){
weak.push({topic:t,zone:z,accuracy:0});
}
});
});
weak.sort((a,b)=>a.accuracy-b.accuracy);
return weak.slice(0,5);
},

getMissions(){
const s=this.state;
const missionDefs=[
{id:'m1',text:'Solve 5 questions correctly',icon:'🎯',xpReward:50,
progress:s.stats.correctAnswers,target:s.stats.correctAnswers+5,
done:s.stats.correctAnswers>=5},
{id:'m2',text:'Get a 3x combo',icon:'🔥',xpReward:30,
progress:Math.min(s.stats.bestCombo,3),target:3,
done:s.stats.bestCombo>=3},
{id:'m3',text:'Answer 3 questions fast',icon:'💨',xpReward:40,
progress:Math.min(s.stats.fastAnswers,3),target:3,
done:s.stats.fastAnswers>=3},
{id:'m4',text:'Reach readiness 20%',icon:'📈',xpReward:100,
progress:this.getReadinessScore(),target:20,
done:this.getReadinessScore()>=20},
];
return missionDefs;
},

getHintForQuestion(question,hintIndex){
const opts=question.options||question.choices||question.opts||[];
const correctIdx=question.answer!==undefined?question.answer:(question.ans!==undefined?question.ans:question.correct);
const correctAnswer=opts[correctIdx]||'';
if(hintIndex===0){
return'💡 Think about the key concept here. Focus on what the question is really asking.';
}else if(hintIndex===1){
const wrongOpts=opts.filter((_,i)=>i!==correctIdx);
const eliminated=wrongOpts.slice(0,2).map(o=>'"'+o.substring(0,30)+'"').join(', ');
return'🔍 Try eliminating: '+eliminated+'. The answer is among the remaining options.';
}else{
const halfLen=Math.ceil(correctAnswer.length*0.6);
return'🎯 The answer begins with: "'+correctAnswer.substring(0,halfLen)+'..."';
}
},

showExplanation(question,selectedIdx,isCorrect){
const opts=question.options||question.choices||question.opts||[];
const correctIdx=question.answer!==undefined?question.answer:(question.ans!==undefined?question.ans:question.correct);
const correctAnswer=opts[correctIdx]||'Correct answer';
const selectedAnswer=question._shuffledOpts?.[selectedIdx]||opts[selectedIdx]||'';
const expText=question.exp||question.explanation||'Review this concept and try again.';
const gameEl=document.getElementById('game-content');
const battleEl=document.getElementById('battle-content');
const targetEl=gameEl||battleEl;
if(!targetEl)return;
const existing=targetEl.querySelector('.explanation-panel');
if(existing)existing.remove();
const panel=document.createElement('div');
panel.className='explanation-panel';
panel.innerHTML=`
<button class="explanation-close" aria-label="Close explanation" title="Close explanation" onclick="Game.dismissExplanation()">&times;</button>
<div class="exp-header">${isCorrect?'✅ Correct!':'❌ Wrong Answer'}</div>
${!isCorrect?`<div class="exp-selected">Your answer: ${selectedAnswer}</div>`:''}
<div class="exp-correct">Correct answer: ${correctAnswer}</div>
<div class="exp-body">
<div class="exp-why"><strong>Why it is correct:</strong> ${expText}</div>
</div>`;
targetEl.appendChild(panel);
},

dismissExplanation(){
const panels=document.querySelectorAll('.explanation-panel');
panels.forEach(p=>p.remove());
if(this.currentQuiz?.answered)this.advanceQuizAfterExplanation();
else if(this.currentBattle?.answered)this.advanceBattleAfterExplanation();
},

getTopicType(topicId){
const mathTopics=['percentages','profit_loss','ratio_prop','average','si','ci','time_work','speed','ages','numbers','probability','permutation','data_interp'];
const patternTopics=['num_series','alpha_series','coding_dec','analogies','odd_one'];
const codeTopics=['c_lang','cpp','java','python','js','variables','loops','functions','arrays','strings','oop','dsa','algo','debugging'];
const interviewTopics=['hr_self','hr_strength','hr_why','hr_future','tech_prog','tech_dsa','tech_dbms','tech_os','tech_cn','group_disc','resume'];
if(mathTopics.includes(topicId))return'math';
if(patternTopics.includes(topicId))return'pattern';
if(codeTopics.includes(topicId))return'code';
if(interviewTopics.includes(topicId))return'interview';
return'general';
},

buildInteractiveScene(zoneId,topicId,topic){
const sceneType=this.getTopicType(topicId);
if(sceneType==='math')return this.buildMathScene(topicId,topic);
if(sceneType==='pattern')return this.buildPatternScene(topicId,topic);
if(sceneType==='code')return this.buildCodeScene(topicId,topic);
if(sceneType==='interview')return this.buildInterviewScene(topicId,topic);
return this.buildGeneralScene(topicId,topic);
},

buildMathScene(topicId,topic){
const mathContent={
percentages:{
title:'Percentage Calculator',
desc:'A percentage is a fraction out of 100. To find x% of y, calculate (x/100) × y.',
formula:'x% of y = (x × y) / 100',
example:'25% of 200 = (25 × 200) / 100 = 50',
tryQ:{q:'What is 15% of 240?',opts:['30','36','40','45'],ans:1}},
profit_loss:{
title:'Profit & Loss Basics',
desc:'Profit occurs when Selling Price > Cost Price. Loss occurs when CP > SP.',
formula:'Profit = SP - CP | Loss = CP - SP',
example:'Buy at 100, Sell at 120 → Profit = 20, Profit% = 20%',
tryQ:{q:'Buy at 80, sell at 100. Profit %?',opts:['20%','25%','15%','30%'],ans:1}},
si:{
title:'Simple Interest',
desc:'Simple Interest is calculated on the original principal for the entire period.',
formula:'SI = (P × R × T) / 100',
example:'P=1000, R=5%, T=2 → SI = 100',
tryQ:{q:'SI on 2000 at 10% for 3 years?',opts:['400','600','500','800'],ans:1}},
ci:{
title:'Compound Interest',
desc:'Compound interest is calculated on principal + accumulated interest.',
formula:'A = P(1 + R/100)^T',
example:'P=1000, R=10%, T=2 → A=1210, CI=210',
tryQ:{q:'CI on 1000 at 10% for 2 years?',opts:['100','210','200','110'],ans:1}},
ratio_prop:{
title:'Ratio & Proportion',
desc:'A ratio compares two quantities. If a:b = c:d then a×d = b×c.',
formula:'a:b = c:d → a×d = b×c (cross multiplication)',
example:'2:3 = 4:6 since 2×6 = 3×4 = 12',
tryQ:{q:'If 2:5 = x:20, find x?',opts:['6','8','10','12'],ans:1}},
average:{
title:'Average',
desc:'Average is the sum of values divided by the count of values.',
formula:'Average = Sum / Count',
example:'Average of 10,20,30 = (10+20+30)/3 = 20',
tryQ:{q:'Average of 4, 8, 12, 16?',opts:['8','10','12','14'],ans:1}},
time_work:{
title:'Time & Work',
desc:'If A completes work in x days, A\'s 1-day work = 1/x.',
formula:'1/x + 1/y = Combined work per day',
example:'A in 10 days, B in 15 days → together in 6 days',
tryQ:{q:'A does work in 12, B in 18. Together in?',opts:['7.2 days','6 days','8 days','5 days'],ans:0}},
speed:{
title:'Speed, Distance & Time',
desc:'Speed is the rate of covering distance.',
formula:'Speed = Distance / Time | Distance = Speed × Time',
example:'60 km/h for 2 hours = 120 km',
tryQ:{q:'At 45 km/h, distance in 3 hours?',opts:['135 km','120 km','150 km','100 km'],ans:0}},
ages:{
title:'Problems on Ages',
desc:'Age problems involve setting up equations based on age relationships.',
formula:'Current ages + time shift = future/past ages',
example:'If A is twice B\'s age, and total is 30, A=20, B=10',
tryQ:{q:'Father is 3x son\'s age. In 12 years, father is 2x. Son\'s age?',opts:['8','10','12','6'],ans:2}},
};
const data=mathContent[topicId]||{title:topic.name,desc:'Practice '+topic.name+' problems.',formula:'',example:'',tryQ:null};
let trySection='';
if(data.tryQ){
const optsHTML=data.tryQ.opts.map((o,i)=>'<button class="try-it-option" onclick="Game.tryItAnswer(this,'+data.tryQ.ans+')">'+o+'</button>').join('');
trySection='<div class="try-it-section"><h3>🎯 Try It Yourself</h3><p style="margin-bottom:10px">'+data.tryQ.q+'</p><div class="try-it-options">'+optsHTML+'</div><div class="try-it-feedback" id="try-it-feedback"></div></div>';
}
return'<div class="learn-interactive"><h4 style="color:var(--neon-blue);margin-bottom:10px">'+data.title+'</h4><p style="color:var(--text-secondary);margin-bottom:12px">'+data.desc+'</p>'+(data.formula?'<div class="formula-box">'+data.formula+'</div>':'')+(data.example?'<div class="learn-steps"><div class="learn-step"><div class="learn-step-num">→</div><div class="learn-step-text">'+data.example+'</div></div></div>':'')+trySection+'</div>';
},

buildPatternScene(topicId,topic){
const patterns={
num_series:{
title:'Number Series Pattern Recognition',
desc:'Identify the rule governing the sequence. Check arithmetic differences, geometric ratios, primes, squares.',
sequence:[2,4,6,8,10],
mystery:12,
rule:'Add 2 each time'},
alpha_series:{
title:'Alphabet Series',
desc:'Letters follow patterns based on their position (A=1, B=2, ...). Check skip patterns.',
sequence:['A','C','E','G','I'],
mystery:'K',
rule:'Skip 1 letter each time'},
coding_dec:{
title:'Coding-Decoding',
desc:'Codes substitute letters using rules. Find the pattern to decode messages.',
sequence:['A→D','B→E','C→F'],
mystery:'G→?',
rule:'Shift +3 in alphabet'},
analogies:{
title:'Analogy Patterns',
desc:'Find relationships between pairs. A is to B as C is to D.',
sequence:['Hot:Cold','Day:Light','Up:?'],
mystery:'Down',
rule:'Opposite pairs'},
odd_one:{
title:'Odd One Out',
desc:'Find the element that doesn\'t belong. Look for categories, properties, patterns.',
sequence:['Cat','Dog','Car','Fish'],
mystery:'Car',
rule:'Car is not an animal'},
};
const data=patterns[topicId]||{title:topic.name,desc:'Recognize and apply patterns.',sequence:[],mystery:'?',rule:'Apply the pattern'};
let seqHTML='';
data.sequence.forEach((s,i)=>{
seqHTML+='<div class="seq-item show">'+s+'</div>';
if(i<data.sequence.length-1)seqHTML+='<div class="seq-arrow">→</div>';
});
seqHTML+='<div class="seq-arrow">→</div><div class="seq-item mystery">?</div>';
return'<div class="learn-interactive"><div class="scenario-box">'+data.title+'</div><p style="color:var(--text-secondary);margin-bottom:12px">'+data.desc+'</p><div class="sequence-builder">'+seqHTML+'</div><div class="formula-box">Rule: '+data.rule+' → Next: <strong>'+data.mystery+'</strong></div></div>';
},

buildCodeScene(topicId,topic){
const codeExamples={
c_lang:{title:'C Programming Basics',code:'<span class="comment">// Hello World in C</span>\n<span class="keyword">#include</span> &lt;stdio.h&gt;\n\n<span class="keyword">int</span> main() {\n    printf(<span class="string">"Hello World!"</span>);\n    <span class="keyword">return</span> <span class="number">0</span>;\n}',tip:'C uses printf() for output. Every program needs a main() function. Don\'t forget the semicolon!'},
java:{title:'Java Basics',code:'<span class="keyword">public class</span> Main {\n    <span class="keyword">public static void</span> main(String[] args) {\n        System.out.println(<span class="string">"Hello!"</span>);\n    }\n}',tip:'Java requires a class wrapper. main() must be public static void. Semicolons end statements.'},
python:{title:'Python Basics',code:'<span class="comment"># Hello World in Python</span>\n<span class="keyword">def</span> greet(name):\n    <span class="keyword">return</span> f<span class="string">"Hello, {name}!"</span>\n\nprint(greet(<span class="string">"World"</span>))',tip:'Python uses indentation instead of braces. No semicolons needed. f-strings format variables.'},
js:{title:'JavaScript Basics',code:'<span class="comment">// Hello World in JS</span>\n<span class="keyword">function</span> greet(name) {\n    <span class="keyword">return</span> <span class="string">`Hello, ${name}!`</span>;\n}\nconsole.log(greet(<span class="string">"World"</span>));',tip:'JS uses function keyword or arrow syntax. Template literals use backticks and ${}.'},
};
const data=codeExamples[topicId]||{title:topic.name,code:'<span class="comment">// '+topic.name+' code example</span>',tip:'Practice '+topic.name+' concepts regularly.'};
return'<div class="learn-interactive"><div class="scenario-box">'+data.title+'</div><div class="code-scene"><pre style="margin:0;white-space:pre-wrap">'+data.code+'</pre></div><div class="learn-steps"><div class="learn-step"><div class="learn-step-num">💡</div><div class="learn-step-text">'+data.tip+'</div></div></div></div>';
},

buildInterviewScene(topicId,topic){
const tips={
hr_self:{title:'Tell Me About Yourself',steps:['Start with your name and current role/education','Mention 2-3 relevant skills or projects','Talk about your career goal and why this company','Keep it under 2 minutes - concise and confident'],tip:'Structure: Present → Past → Future'},
hr_strength:{title:'Strengths & Weaknesses',steps:['Pick 2-3 genuine strengths relevant to the role','Back each strength with a specific example','For weaknesses, show self-awareness and improvement','Never say "I\'m a perfectionist" as a weakness'],tip:'Be honest. Show growth mindset.'},
hr_why:{title:'Why Should We Hire You?',steps:['Research the company\'s mission and values','Connect your skills to their requirements','Show enthusiasm for the role','Mention what unique value you bring'],tip:'Align YOUR skills with THEIR needs.'},
hr_future:{title:'Where Do You See Yourself?',steps:['Show ambition but stay realistic','Align your vision with the role','Mention skill development and growth','Connect to the company\'s trajectory'],tip:'Show you\'ve thought about your career path.'},
tech_prog:{title:'Technical Programming',steps:['Practice DSA problems daily on LeetCode/HackerRank','Explain your thought process before coding','Discuss time/space complexity','Handle edge cases and write clean code'],tip:'Think aloud. Interviewers want to see your process.'},
group_disc:{title:'Group Discussion Tips',steps:['Listen actively to others before speaking','Make concise, well-structured points','Respect differing opinions','Take initiative but don\'t dominate'],tip:'Quality > Quantity of contributions.'},
};
const data=tips[topicId]||{title:topic.name,steps:['Prepare thoroughly','Practice common questions','Stay confident','Be yourself'],tip:'Confidence and preparation are key.'};
let stepsHTML=data.steps.map((s,i)=>'<div class="learn-step" style="animation-delay:'+(i*0.1)+'s"><div class="learn-step-num">'+(i+1)+'</div><div class="learn-step-text">'+s+'</div></div>').join('');
return'<div class="learn-interactive"><div class="scenario-box">'+data.title+'</div><div class="learn-steps">'+stepsHTML+'</div><div class="formula-box">'+data.tip+'</div></div>';
},

buildGeneralScene(topicId,topic){
return'<div class="learn-interactive"><div class="scenario-box">'+topic.name+'</div><div class="learn-steps"><div class="learn-step"><div class="learn-step-num">📖</div><div class="learn-step-text">Understand the core concepts of '+topic.name+' thoroughly.</div></div><div class="learn-step"><div class="learn-step-num">🔧</div><div class="learn-step-text">Practice solving problems of increasing difficulty.</div></div><div class="learn-step"><div class="learn-step-num">⚡</div><div class="learn-step-text">Time yourself to improve speed and accuracy.</div></div></div><div class="formula-box">Pro tip: Review wrong answers to learn faster!</div></div>';
},

tryItAnswer(btn,correctIdx){
const container=btn.closest('.try-it-options');
const feedback=document.getElementById('try-it-feedback');
if(!container||!feedback)return;
const btns=container.querySelectorAll('.try-it-option');
const clickedIdx=Array.from(btns).indexOf(btn);
btns.forEach(b=>b.disabled=true);
if(clickedIdx===correctIdx){
btn.classList.add('correct');
feedback.innerHTML='<span style="color:var(--neon-green)">✅ Correct! Great job!</span>';
this.calculateXP(5);
}else{
btn.classList.add('wrong');
btns[correctIdx].classList.add('correct');
feedback.innerHTML='<span style="color:var(--neon-red)">❌ The correct answer is highlighted above.</span>';
}
},

calculateXP(amount){
if(!amount||amount<=0)return;
const discounted=Math.max(0,amount-(this.state.discountXP||0));
this.state.discountXP=0;
this.state.xp+=discounted;
this.state.stats.totalXpEarned=(this.state.stats.totalXpEarned||0)+discounted;
const newLevel=this.calculateLevel(this.state.xp);
if(newLevel>this.state.level){
const oldLevel=this.state.level;
this.state.level=newLevel;
this.state.xpToNext=newLevel*100;
this.showLevelUpOverlay(newLevel);
}
this.state.xpToNext=this.state.level*100;
this.saveState();
},

calculateLevel(xp){
let level=1;
let xpNeeded=100;
let totalXp=0;
while(totalXp+xpNeeded<=xp){
totalXp+=xpNeeded;
level++;
xpNeeded=level*100;
}
return level;
},

getXPProgress(){
let levelStart=0;
for(let level=1;level<this.state.level;level++)levelStart+=level*100;
const levelCost=this.state.level*100;
return{current:Math.max(0,this.state.xp-levelStart),needed:levelCost};
},

showLevelUpOverlay(newLevel){
const name=this.getLevelName(newLevel);
const overlay=document.getElementById('overlay-levelup');
if(!overlay)return;
const discountOptions=[0,25,50];
const discountHTML=discountOptions.map(d=>'<button class="btn btn-small" onclick="Game.applyDiscount('+d+')" style="margin:4px">'+(d===0?'No Discount':'-'+d+' XP Next Round')+'</button>').join('');
overlay.innerHTML=`<div class="overlay-content levelup-content">
<div class="levelup-icon">⬆️</div>
<h2>LEVEL UP!</h2>
<div class="levelup-level">Level ${newLevel}</div>
<div class="levelup-name">${name}</div>
<p style="color:var(--text-secondary);margin:10px 0">Choose a level-up bonus:</p>
<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px">${discountHTML}</div>
<button class="btn btn-primary" style="margin-top:12px" onclick="Game.closeOverlay('overlay-levelup')">Continue</button>
</div>`;
overlay.classList.add('active');
this.showConfetti();
},

applyDiscount(amount){
this.state.discountXP=amount;
this.saveState();
this.closeOverlay('overlay-levelup');
if(amount>0)this.showFeedback('🎁 Discount applied! -'+amount+' XP on next answer!',true);
},

checkAchievements(){
const newlyUnlocked=[];
ACHIEVEMENTS.forEach(a=>{
if(!this.state.achievements[a.id]&&a.check(this.state)){
this.state.achievements[a.id]=true;
newlyUnlocked.push(a);
}
});
if(newlyUnlocked.length>0){
this.saveState();
newlyUnlocked.forEach((a,i)=>{
setTimeout(()=>{
const overlay=document.getElementById('overlay-achievement');
if(!overlay)return;
overlay.innerHTML=`<div class="overlay-content achievement-content">
<div class="achievement-icon-big">${a.icon}</div>
<h2>Achievement Unlocked!</h2>
<div class="achievement-name">${a.name}</div>
<div class="achievement-desc">${a.desc}</div>
<button class="btn btn-primary" onclick="Game.closeOverlay('overlay-achievement')">Awesome!</button>
</div>`;
overlay.classList.add('active');
this.showConfetti();
},i*2500);
});
}
},

getReadinessScore(){
let totalTopics=0;
let masteredTopics=0;
ZONES.forEach(z=>{
z.topics.forEach(t=>{
totalTopics++;
const prog=this.state.topicProgress[t.id];
if(prog&&prog.correct>=3&&prog.bestAccuracy>=70)masteredTopics++;
});
});
return totalTopics>0?Math.round((masteredTopics/totalTopics)*100):0;
},

getTopicName(topicId){
for(const z of ZONES){
for(const t of z.topics){
if(t.id===topicId)return t.name;
}
}
return topicId;
},

getZoneForTopic(topicId){
for(const z of ZONES){
for(const t of z.topics){
if(t.id===topicId)return z;
}
}
return null;
},

getZoneForTopicId(topicId){
for(const z of ZONES){
for(const t of z.topics){
if(t.id===topicId)return z.id;
}
}
return null;
},

getRandomCharacter(zoneId){
const map={
aptitude:'prof_calc',reasoning:'brain_goblin',verbal:'grammar_goblin',
coding:'runtime_error',interview:'hr_boss'
};
return CHARACTERS[map[zoneId]||'noob_monster'];
},

showConfetti(){
const container=document.getElementById('confetti-container');
if(!container)return;
container.innerHTML='';
for(let i=0;i<50;i++){
const piece=document.createElement('div');
piece.className='confetti-piece';
piece.style.left=Math.random()*100+'%';
piece.style.backgroundColor=['#ff0080','#00d4ff','#00ff88','#ffcc00','#aa44ff','#ff6600'][Math.floor(Math.random()*6)];
piece.style.animationDuration=(1.5+Math.random()*2)+'s';
piece.style.animationDelay=Math.random()*0.5+'s';
piece.style.width=(5+Math.random()*10)+'px';
piece.style.height=(5+Math.random()*10)+'px';
container.appendChild(piece);
}
setTimeout(()=>{container.innerHTML='';},4000);
},

showXPFloat(amount,x,y){
const el=document.createElement('div');
el.className='xp-float';
el.textContent='+'+amount+' XP';
el.style.left=(x||'50%');
el.style.top=(y||'40%');
document.body.appendChild(el);
setTimeout(()=>el.remove(),1500);
},

randomFrom(arr){return arr[Math.floor(Math.random()*arr.length)];},

shuffleArray(arr){
const copy=[...arr];
for(let i=copy.length-1;i>0;i--){
const j=Math.floor(Math.random()*(i+1));
[copy[i],copy[j]]=[copy[j],copy[i]];
}
return copy;
},

formatNumber(n){
return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');
},

getLevelName(level){
let name='Placement Noob';
for(const l of LEVEL_NAMES){
if(level>=l.level)name=l.name;
}
return name;
},

delay(ms){return new Promise(r=>setTimeout(r,ms));},

renderMainMenu(){
const el=document.getElementById('main-menu-content');
if(!el)return;
const s=this.state;
const xpProgress=this.getXPProgress();
const xpPct=xpProgress.needed>0?(xpProgress.current/xpProgress.needed*100):0;
const readiness=this.getReadinessScore();
const missions=this.getMissions();
let missionsHTML='';
missions.forEach(m=>{
const pct=Math.min(100,Math.round((m.progress/m.target)*100));
missionsHTML+=`<div class="mission-card">
<span class="mission-icon">${m.icon}</span>
<span style="flex:1">${m.text} <span style="color:var(--text-muted);font-size:12px">${Math.min(m.progress,m.target)}/${m.target}</span></span>
<span class="mission-xp">${m.done?'✅':'+'+m.xpReward+' XP'}</span>
</div>`;
});
const weakTopics=this.getWeakTopics();
let weakHTML='';
if(weakTopics.length>0){
weakTopics.forEach(w=>{
weakHTML+=`<div class="mission-card" onclick="Game.renderLearnScreen('${w.zone.id}','${w.topic.id}')">
<span class="mission-icon">${w.topic.icon}</span>
<span style="flex:1">${w.topic.name} <span style="color:var(--neon-red);font-size:12px">${w.accuracy}%</span></span>
<span style="color:var(--text-muted);font-size:12px">📖 Review</span>
</div>`;
});
}
el.innerHTML=`
<div class="menu-header">
<div class="player-avatar">${s.level>=30?'🏆':s.level>=20?'⭐':s.level>=10?'🎖️':'🎯'}</div>
<h1>Placement Quest</h1>
<div class="player-tagline">${this.getLevelName(s.level)}</div>
</div>
<button class="btn btn-small" onclick="Game.setPlayerName()">Set Name</button>
</div>
<div class="menu-stats-grid">
<div class="stat-card"><div class="stat-val">${s.level}</div><div class="stat-label">Level</div></div>
<div class="stat-card"><div class="stat-val">${s.streak}</div><div class="stat-label">🔥 Streak</div></div>
<div class="stat-card"><div class="stat-val">${this.formatNumber(s.stats.correctAnswers)}</div><div class="stat-label">Solved</div></div>
<div class="stat-card"><div class="stat-val">${readiness}%</div><div class="stat-label">Ready</div></div>
</div>
<div class="xp-bar-container">
<div class="xp-bar-label">XP: ${xpProgress.current} / ${xpProgress.needed}</div>
<div class="xp-bar-outer"><div class="xp-bar-fill" style="width:${xpPct}%"></div></div>
</div>
${missionsHTML?'<div class="mission-section"><h3>📋 Daily Missions</h3><div class="mission-list">'+missionsHTML+'</div></div>':''}
${weakHTML?'<div class="mission-section"><h3>🎯 Topics to Review</h3><div class="mission-list">'+weakHTML+'</div></div>':''}
<div class="menu-buttons">
<button class="btn btn-primary btn-large" onclick="Game.showScreen('screen-world')">⚔️ Enter World</button>
<button class="btn btn-accent" onclick="Game.startDailyChallenge()">📅 Daily Challenge</button>
<button class="btn btn-secondary" onclick="Game.showScreen('screen-profile')">👤 Profile</button>
<button class="btn btn-secondary" onclick="Game.showScreen('screen-achievements')">🏆 Achievements</button>
<button class="btn btn-secondary" onclick="Game.showScreen('screen-leaderboard')">📊 Leaderboard</button>
<button class="btn btn-danger btn-small" onclick="if(confirm('Reset ALL progress?')){Game.resetState();Game.showScreen('screen-main');}">Reset</button>
</div>`;
},

setPlayerName(){
const inp=document.getElementById('player-name-input');
if(inp&&inp.value.trim()){
this.state.playerName=inp.value.trim().substring(0,15);
this.saveState();
this.renderMainMenu();
}
},

renderWorldMap(){
const el=document.getElementById('world-map-content');
if(!el)return;
let zonesHTML='';
ZONES.forEach(z=>{
const locked=!this.state.unlockedZones.includes(z.id);
const bossDefeated=!!this.state.defeatedBosses[z.id];
let topicCount=0;
let completedCount=0;
z.topics.forEach(t=>{
topicCount++;
const p=this.state.topicProgress[t.id];
if(p&&p.correct>=3)completedCount++;
});
const pct=topicCount>0?Math.round((completedCount/topicCount)*100):0;
zonesHTML+=`
<div class="zone-card ${locked?'locked':''}" style="--zone-color:${z.color}" onclick="Game.${locked?'':'openZone(\''+z.id+'\')'}">
<div class="zone-icon">${z.icon}</div>
<div class="zone-name">${z.name}</div>
<div class="zone-desc">${z.desc}</div>
<div class="zone-progress-bar"><div class="zone-progress-fill" style="width:${pct}%"></div></div>
<div class="zone-progress-text">${pct}% complete · ${z.topics.length} topics</div>
${bossDefeated?'<div class="zone-boss-defeated">👑 Boss Defeated</div>':'<div class="zone-boss-tag">Boss: '+z.boss+' '+z.bossIcon+'</div>'}
${locked?'<div class="zone-locked-overlay">🔒 Locked</div>':''}
</div>`;
});
const readiness=this.getReadinessScore();
const circumference=2*Math.PI*45;
const dashOffset=circumference-(readiness/100)*circumference;
el.innerHTML=`
<h2 class="section-title">World Map</h2>
<div class="readiness-circle-container">
<svg class="readiness-svg" viewBox="0 0 100 100">
<circle cx="50" cy="50" r="45" fill="none" stroke="#333" stroke-width="8"/>
<circle cx="50" cy="50" r="45" fill="none" stroke="#00ff88" stroke-width="8"
stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"
transform="rotate(-90 50 50)" stroke-linecap="round"/>
<text x="50" y="48" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">${readiness}%</text>
<text x="50" y="62" text-anchor="middle" fill="#aaa" font-size="8">Readiness</text>
</svg>
</div>
<div class="zones-grid">${zonesHTML}</div>
<div class="world-actions">
<button class="btn btn-danger" onclick="Game.startBossRush()">🐲 Boss Rush</button>
<button class="btn btn-secondary" onclick="Game.showScreen('screen-main')">← Back</button>
</div>`;
},

openZone(zoneId){
const zone=ZONES.find(z=>z.id===zoneId);
if(!zone)return;
this.renderTopicList(zoneId);
},

renderTopicList(zoneId){
const el=document.getElementById('topics-content');
if(!el)return;
const zone=ZONES.find(z=>z.id===zoneId);
if(!zone)return;
let topicsHTML='';
zone.topics.forEach(t=>{
const prog=this.state.topicProgress[t.id]||{attempted:0,correct:0,bestAccuracy:0};
const acc=prog.attempted>0?Math.round((prog.correct/prog.attempted)*100):0;
const diffClass=t.diff==='easy'?'diff-easy':t.diff==='medium'?'diff-medium':'diff-hard';
const masteryProg=Math.min(100,prog.correct*10);
topicsHTML+=`
<div class="topic-card" style="--zone-color:${zone.color}">
<div class="topic-header">
<span class="topic-icon">${t.icon}</span>
<span class="topic-name">${t.name}</span>
<span class="diff-badge ${diffClass}">${t.diff}</span>
</div>
<div class="topic-stats">
<span>Attempted: ${prog.attempted}</span>
<span>Accuracy: ${acc}%</span>
</div>
<div class="topic-mastery-bar"><div class="topic-mastery-fill" style="width:${masteryProg}%"></div></div>
<div class="topic-actions">
<button class="btn btn-small btn-learn" onclick="Game.renderLearnScreen('${zoneId}','${t.id}')">📖 Learn</button>
<button class="btn btn-small btn-play" onclick="Game.startQuizGame('${zoneId}','${t.id}',5)">🎮 Play</button>
<button class="btn btn-small btn-mini" onclick="Game.startMiniGame('${t.id}','${zoneId}','${t.id}')">⚡ Mini</button>
</div>
</div>`;
});
el.innerHTML=`
<div class="topics-header" style="--zone-color:${zone.color}">
<button class="btn btn-back" onclick="Game.showScreen('screen-world')">← Back</button>
<h2>${zone.icon} ${zone.name}</h2>
<button class="btn btn-boss" onclick="Game.startBossBattle('${zoneId}')">⚔️ Boss: ${zone.boss} ${zone.bossIcon}</button>
</div>
<div class="topics-grid">${topicsHTML}</div>`;
const target=document.getElementById('screen-topics');
if(target)this.showScreen('screen-topics');
},

renderProfile(){
const el=document.getElementById('profile-content');
if(!el)return;
const s=this.state;
const readiness=this.getReadinessScore();
const totalCorrect=s.stats.correctAnswers;
const totalWrong=s.stats.wrongAnswers;
const totalAttempted=s.stats.questionsAttempted;
const overallAcc=totalAttempted>0?Math.round((totalCorrect/totalAttempted)*100):0;
const bossesDefeated=Object.keys(s.defeatedBosses).length;

const categories=[
{name:'Aptitude',correct:s.stats.aptitudeCorrect||0,icon:'🧠'},
{name:'Reasoning',correct:s.stats.reasoningCorrect||0,icon:'🕵️'},
{name:'Verbal',correct:s.stats.verbalCorrect||0,icon:'📚'},
{name:'Coding',correct:s.stats.codingCorrect||0,icon:'💻'},
{name:'Interview',correct:s.stats.interviewCorrect||0,icon:'💼'}
];

let catBars='';
categories.forEach(c=>{
const maxVal=Math.max(50,1);
const pct=Math.min(100,Math.round((c.correct/maxVal)*100));
catBars+=`<div class="skill-bar-row">
<span>${c.icon} ${c.name}</span>
<div class="skill-bar-outer"><div class="skill-bar-fill" style="width:${pct}%"></div></div>
<span>${c.correct}</span>
</div>`;
});

el.innerHTML=`
<div class="profile-header">
<button class="btn btn-back" onclick="Game.showScreen('screen-main')">← Back</button>
<h2>Player Profile</h2>
</div>
<div class="profile-avatar-area">
<div class="profile-avatar">${s.level>=30?'🏆':s.level>=20?'⭐':s.level>=10?'🎖️':'🎯'}</div>
<h3>${s.playerName}</h3>
<div class="profile-level">Level ${s.level} · ${this.getLevelName(s.level)}</div>
</div>
<div class="xp-bar-container">
<div class="xp-bar-label">XP: ${this.getXPProgress().current} / ${this.getXPProgress().needed}</div>
<div class="xp-bar-outer"><div class="xp-bar-fill" style="width:${this.getXPProgress().needed>0?(this.getXPProgress().current/this.getXPProgress().needed*100):0}%"></div></div>
</div>
<div class="profile-stats-grid">
<div class="stat-card"><div class="stat-val">${totalAttempted}</div><div class="stat-label">Attempted</div></div>
<div class="stat-card"><div class="stat-val">${totalCorrect}</div><div class="stat-label">Correct</div></div>
<div class="stat-card"><div class="stat-val">${overallAcc}%</div><div class="stat-label">Accuracy</div></div>
<div class="stat-card"><div class="stat-val">${s.streak}</div><div class="stat-label">🔥 Streak</div></div>
<div class="stat-card"><div class="stat-val">${s.stats.fastAnswers}</div><div class="stat-label">⚡ Fast</div></div>
<div class="stat-card"><div class="stat-val">${bossesDefeated}</div><div class="stat-label">🐲 Bosses</div></div>
</div>
<h3>Skill Bars</h3>
<div class="skill-bars">${catBars}</div>
<h3>Total Stats</h3>
<div class="total-stats">
<div>Total XP Earned: ${this.formatNumber(s.stats.totalXpEarned||0)}</div>
<div>Best Combo: ${s.stats.bestCombo}x</div>
<div>Perfect Scores: ${s.stats.perfectScores}</div>
<div>Daily Challenges: ${s.stats.dailyChallengesCompleted}</div>
<div>Topics Tried: ${Object.keys(s.topicProgress).length}</div>
</div>`;
},

renderAchievements(){
const el=document.getElementById('achievements-content');
if(!el)return;
let html='';
ACHIEVEMENTS.forEach(a=>{
const unlocked=!!this.state.achievements[a.id];
html+=`<div class="achievement-card ${unlocked?'unlocked':'locked'}">
<div class="achievement-icon">${unlocked?a.icon:'🔒'}</div>
<div class="achievement-info">
<div class="achievement-name">${a.name}</div>
<div class="achievement-desc">${a.desc}</div>
</div>
</div>`;
});
el.innerHTML=`
<div class="achievements-header">
<button class="btn btn-back" onclick="Game.showScreen('screen-main')">← Back</button>
<h2>🏆 Achievements</h2>
</div>
<div class="achievements-grid">${html}</div>`;
},

renderLeaderboard(){
const el=document.getElementById('leaderboard-content');
if(!el)return;
const board=this.generateLeaderboard();
board.sort((a,b)=>b.score-a.score);
let rows='';
board.forEach((e,i)=>{
const isPlayer=e.isPlayer;
rows+=`<div class="leader-row ${isPlayer?'leader-player':''}">
<div class="leader-rank">#${i+1}</div>
<div class="leader-name">${e.icon} ${e.name}</div>
<div class="leader-score">${Game.formatNumber(e.score)} XP</div>
</div>`;
});
el.innerHTML=`
<div class="leaderboard-header">
<button class="btn btn-back" onclick="Game.showScreen('screen-main')">← Back</button>
<h2>📊 Leaderboard</h2>
</div>
<div class="leaderboard-list">${rows}</div>`;
},

generateLeaderboard(){
const npcs=[
{name:'Coding Ninja',icon:'🥷',base:8000},
{name:'Aptitude King',icon:'👑',base:7500},
{name:'Brain Warrior',icon:'⚔️',base:7000},
{name:'Debug Master',icon:'🐛',base:6500},
{name:'Reasoning Fox',icon:'🦊',base:6000},
{name:'Grammar Wizard',icon:'🧙',base:5500},
{name:'Speed Runner',icon:'🏃',base:5000},
{name:'Interview Pro',icon:'💼',base:4500},
{name:'Placement Star',icon:'⭐',base:4000}
];
const entries=npcs.map(n=>({
name:n.name,icon:n.icon,score:n.base+Math.floor(Math.random()*2000),isPlayer:false
}));
entries.push({name:this.state.playerName,icon:'🎯',score:this.state.xp,isPlayer:true});
return entries;
},

renderDailyChallenge(){
const el=document.getElementById('daily-content');
if(!el)return;
const completed=this.isDailyComplete();
const categories=['aptitude','reasoning','verbal','coding','interview'];
let pills='';
categories.forEach(c=>{
const zone=ZONES.find(z=>z.id===c);
if(zone)pills+=`<span class="category-pill" style="--zone-color:${zone.color}">${zone.icon} ${zone.name}</span>`;
});
el.innerHTML=`
<div class="daily-header">
<button class="btn btn-back" onclick="Game.showScreen('screen-main')">← Back</button>
<h2>📅 Daily Challenge</h2>
</div>
<div class="daily-info">
<p>20 questions · 5 from each category</p>
<div class="daily-categories">${pills}</div>
${completed?'<div class="daily-completed">✅ Today\'s challenge completed!</div>':''}
</div>
<div class="daily-actions">
<button class="btn btn-primary btn-large" ${completed?'disabled':''} onclick="Game.startDailyChallenge()">
${completed?'Completed ✓':'Start Daily Challenge'}
</button>
<button class="btn btn-secondary" onclick="Game.showScreen('screen-main')">Back to Menu</button>
</div>`;
},

startDailyChallenge(){
if(this.isDailyComplete()){
this.renderDailyChallenge();
return;
}
const questions=this.getDailyQuestions();
if(!questions||questions.length===0){
alert('No questions available! Make sure questions.js is loaded.');
return;
}
this.currentQuiz={
questions:questions,
current:0,score:0,hearts:3,maxHearts:3,hintsUsed:0,hintLevel:0,
combo:0,correct:0,wrong:0,fast:0,isDaily:true,timer:QUESTION_TIME_LIMIT,
categoryIdx:0,categoryCounts:{},answered:false
};
this.currentQuiz.timer=QUESTION_TIME_LIMIT;
this.showScreen('screen-game');
this.renderGameScreen();
this.startTimer();
},

isDailyComplete(){
const today=new Date().toDateString();
return this.state._dailyDate===today&&this.state._dailyDone===true;
},

getDailyQuestions(){
const questions=[];
const categories=['aptitude','reasoning','verbal','coding','interview'];
const today=new Date();
const seed=today.getFullYear()*10000+(today.getMonth()+1)*100+today.getDate();
let seededRandom=function(i){return((seed*9301+i*49297)%233280)/233280;};
categories.forEach((cat,catIdx)=>{
const zone=ZONES.find(z=>z.id===cat);
if(!zone)return;
let availableTopics=[];
zone.topics.forEach(t=>{
if(typeof QUESTIONS_DB!=='undefined'&&QUESTIONS_DB[cat]&&QUESTIONS_DB[cat][t.id]&&QUESTIONS_DB[cat][t.id].length>0){
availableTopics.push(t.id);
}
});
for(let i=0;i<5&&availableTopics.length>0;i++){
const idx=Math.floor(seededRandom(catIdx*100+i)*availableTopics.length);
const topicId=availableTopics[idx];
const qs=QUESTIONS_DB[cat][topicId];
if(qs&&qs.length>0){
const qIdx=Math.floor(seededRandom(catIdx*200+i)*qs.length);
questions.push({...qs[qIdx],zoneId:cat,topicId:topicId});
}
}
});
return this.shuffleArray(questions);
},

renderLearnScreen(zoneId,topicId){
const zone=ZONES.find(z=>z.id===zoneId);
const topic=zone?zone.topics.find(t=>t.id===topicId):null;
if(!zone||!topic)return;
const char=this.getRandomCharacter(zoneId);
const prog=this.state.topicProgress[topicId]||{attempted:0,correct:0,bestAccuracy:0};
const el=document.getElementById('learn-content');
if(!el)return;
const questions=typeof QUESTIONS_DB!=='undefined'&&QUESTIONS_DB[zoneId]&&QUESTIONS_DB[zoneId][topicId]?QUESTIONS_DB[zoneId][topicId]:[];
const interactiveScene=this.buildInteractiveScene(zoneId,topicId,topic);
el.innerHTML=`
<div class="learn-header" style="--zone-color:${zone.color}">
<button class="btn btn-back" onclick="Game.openZone('${zoneId}')">← Back</button>
<h2>${topic.icon} ${topic.name}</h2>
<span class="diff-badge diff-${topic.diff}">${topic.diff}</span>
</div>
<div class="learn-scene">
<div class="learn-char-scene">
<span class="learn-char-emoji">${char.emoji}</span>
<div class="char-dialogue">${char.intro}</div>
</div>
<div class="learn-scene-header">
<h2 style="--zone-color:${zone.color}">${topic.name}</h2>
<div class="learn-concept-title">${topic.desc||'Master this topic for placement success'}</div>
</div>
${interactiveScene}
<div class="learn-stats" style="display:flex;gap:20px;justify-content:center;margin:16px 0;font-size:14px;color:var(--text-secondary)">
<div>📚 ${questions.length} Questions</div>
<div>✅ Attempted: ${prog.attempted}</div>
<div>🎯 Accuracy: ${prog.attempted>0?Math.round(prog.correct/prog.attempted*100):0}%</div>
</div>
</div>
<div class="learn-actions">
<button class="btn btn-primary btn-large" onclick="Game.startQuizGame('${zoneId}','${topicId}',5)">🎮 Ready to Play!</button>
<button class="btn btn-accent" onclick="Game.startMiniGame('${topicId}','${zoneId}','${topicId}')">⚡ Mini Game</button>
<button class="btn btn-secondary" onclick="Game.openZone('${zoneId}')">← Back to Topics</button>
</div>`;
this.showScreen('screen-learn');
},

renderGameScreen(){
const el=document.getElementById('game-content');
if(!el)return;
const q=this.currentQuiz;
if(!q||!q.questions[q.current])return;
const question=q.questions[q.current];
const total=q.questions.length;
const heartsHTML=Array(q.hearts).fill('❤️').join('')+Array(Math.max(0,q.maxHearts||3)-q.hearts).fill('🖤').join('');
let timerClass='';
if(q.timer<=3)timerClass='timer-critical';
else if(q.timer<=5)timerClass='timer-danger';
else if(q.timer<=8)timerClass='timer-warning';
const comboClass=q.combo>=5?'combo-fire':'';
const options=question.options||question.choices||question.opts||[];
const correctIdx=question.answer!==undefined?question.answer:(question.ans!==undefined?question.ans:question.correct);
if(!question._shuffledOpts){
const shuffled=this.shuffleOptions(options,correctIdx);
question._shuffledOpts=shuffled.shuffled;
question._shuffledCorrectIdx=shuffled.correctIdx;
}
const sOpts=question._shuffledOpts;
const hintBtnHTML=q.hintLevel<3?`<button class="btn btn-small btn-accent" onclick="Game.useHint()" style="margin-top:8px">💡 Hint (-5 XP) [${3-q.hintLevel} left]</button>`:'';
let hintsHTML='';
for(let i=0;i<q.hintLevel;i++){
hintsHTML+=`<div class="hint-box">${this.getHintForQuestion(question,i)}</div>`;
}
let optionsHTML='';
sOpts.forEach((opt,i)=>{
optionsHTML+=`<button class="game-option" onclick="Game.selectAnswer(${i})" ${q.answered?'disabled':''}>${opt}</button>`;
});
el.innerHTML=`
<div class="game-hud">
<div class="game-hearts">${heartsHTML}</div>
<div class="game-score">Score: ${q.score}</div>
<div class="game-combo ${comboClass}">${q.combo>1?'🔥 '+q.combo+'x Combo':''}</div>
<div class="game-timer ${timerClass}">${q.timer}s</div>
</div>
<div class="game-progress-bar">
<div class="game-progress-fill" style="width:${(q.current/total)*100}%"></div>
</div>
<div class="game-question-num">Question ${q.current+1} of ${total}</div>
<div class="game-question-text">${question.question||question.q||'Question'}</div>
${hintsHTML}
<div class="game-options">${optionsHTML}</div>
${hintBtnHTML}
<div class="game-zone-label" style="--zone-color:${ZONES.find(z=>z.id===question.zoneId)?.color||'#666'}">
${ZONES.find(z=>z.id===question.zoneId)?.icon||''} ${ZONES.find(z=>z.id===question.zoneId)?.name||''}
</div>`;
},

useHint(){
if(!this.currentQuiz)return;
const q=this.currentQuiz;
if(q.hintLevel>=3)return;
if(q.score<5){
this.showFeedback('Not enough XP for a hint!',false);
return;
}
q.hintLevel++;
q.hintsUsed=(q.hintsUsed||0)+1;
q.score=Math.max(0,q.score-5);
this.state.hintsUsed=(this.state.hintsUsed||0)+1;
this.renderGameScreen();
this.showFeedback('💡 Hint revealed! -5 XP',false);
},

startQuizGame(zoneId,topicId,count){
const questions=typeof QUESTIONS_DB!=='undefined'&&QUESTIONS_DB[zoneId]&&QUESTIONS_DB[zoneId][topicId]?QUESTIONS_DB[zoneId][topicId]:[];
if(!questions||questions.length===0){
alert('No questions available for this topic! Make sure questions.js is loaded.');
return;
}
const adaptive=this.getAdaptiveQuestion(questions,topicId);
const shuffled=this.shuffleArray(adaptive).slice(0,count);
shuffled.forEach(q=>{q.zoneId=zoneId;q.topicId=topicId;q._shuffledOpts=null;q._shuffledCorrectIdx=null;});
this.currentQuiz={
questions:shuffled,current:0,score:0,hearts:3,maxHearts:3,
combo:0,correct:0,wrong:0,fast:0,isDaily:false,timer:QUESTION_TIME_LIMIT,zoneId:zoneId,topicId:topicId,
hintsUsed:0,hintLevel:0,answered:false
};
this.showScreen('screen-game');
this.renderGameScreen();
this.startTimer();
},

getAdaptiveQuestion(questions,topicId){
const prog=this.state.topicProgress[topicId];
if(prog&&prog.attempted>=5){
const acc=Math.round((prog.correct/prog.attempted)*100);
if(acc>=80){
const hardQ=questions.filter(q=>(q.diff||q.difficulty)==='hard');
if(hardQ.length>=3)return hardQ;
}
}
return questions;
},

selectAnswer(idx){
if(!this.currentQuiz||this.currentQuiz.answered)return;
this.currentQuiz.answered=true;
this.stopTimer();
const q=this.currentQuiz;
const question=q.questions[q.current];
const sCorrectIdx=question._shuffledCorrectIdx;
const isCorrect=idx===sCorrectIdx;
const timeLeft=q.timer;
const fast=timeLeft>8;

if(isCorrect){
q.correct++;
q.combo++;
q.hintLevel=0;
if(fast)q.fast++;
const baseXP=10;
const fastXP=fast?20:0;
const comboXP=q.combo*5;
const totalXP=baseXP+fastXP+comboXP;
q.score+=totalXP;
q.hearts=Math.min(q.hearts+1,q.maxHearts);
this.calculateXP(totalXP);
this.showXPFloat(totalXP,'50%','30%');

if(!q.topicProgressUpdated){
q.topicProgressUpdated={};
}
if(!q.topicProgressUpdated[question.topicId]){
q.topicProgressUpdated[question.topicId]={attempted:0,correct:0,bestAccuracy:0};
}
q.topicProgressUpdated[question.topicId].attempted++;
q.topicProgressUpdated[question.topicId].correct++;

this.state.stats.correctAnswers++;
this.state.stats.questionsAttempted++;
if(fast)this.state.stats.fastAnswers++;
this.state.stats.totalDamageDealt=(this.state.stats.totalDamageDealt||0)+10;
if(question.zoneId==='aptitude')this.state.stats.aptitudeCorrect=(this.state.stats.aptitudeCorrect||0)+1;
if(question.zoneId==='reasoning')this.state.stats.reasoningCorrect=(this.state.stats.reasoningCorrect||0)+1;
if(question.zoneId==='verbal')this.state.stats.verbalCorrect=(this.state.stats.verbalCorrect||0)+1;
if(question.zoneId==='coding')this.state.stats.codingCorrect=(this.state.stats.codingCorrect||0)+1;
if(question.zoneId==='interview')this.state.stats.interviewCorrect=(this.state.stats.interviewCorrect||0)+1;
this.state.stats.bestCombo=Math.max(this.state.stats.bestCombo,q.combo);

const msg=q.combo>=5?this.randomFrom(FAST_MSGS):this.randomFrom(CORRECT_MSGS);
this.showFeedback(msg,true);
}else{
q.wrong++;
q.combo=0;
q.hearts--;
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
const msg=this.randomFrom(WRONG_MSGS);
this.showFeedback(msg,false);
this.showExplanation(question,idx,false);
}

const optBtns=document.querySelectorAll('.game-option');
optBtns.forEach((btn,i)=>{
btn.disabled=true;
if(i===sCorrectIdx)btn.classList.add('correct','correct-bounce');
if(i===idx&&!isCorrect)btn.classList.add('wrong');
});

const delayTime=isCorrect?1500:3000;
if(isCorrect)setTimeout(()=>{
this.currentQuiz.answered=false;
this.currentQuiz.timer=QUESTION_TIME_LIMIT;
this.dismissExplanation();
q.current++;
if(q.hearts<=0||q.current>=q.questions.length){
this.endQuizGame(q.hearts>0);
}else{
this.renderGameScreen();
this.startTimer();
}
 },delayTime);
},

 advanceQuizAfterExplanation(){
 if(!this.currentQuiz||!this.currentQuiz.answered)return;
 const q=this.currentQuiz;
 this.currentQuiz.answered=false;
 this.currentQuiz.timer=QUESTION_TIME_LIMIT;
 this.dismissExplanation();
 q.current++;
 if(q.hearts<=0||q.current>=q.questions.length)this.endQuizGame(q.hearts>0);
 else{
 this.renderGameScreen();
 this.startTimer();
 }
 },

startTimer(){
this.stopTimer();
if(!this.currentQuiz)return;
this.currentQuiz.timer=QUESTION_TIME_LIMIT;
this.timerInterval=setInterval(()=>{
if(!this.currentQuiz)return this.stopTimer();
this.currentQuiz.timer--;
const timerEl=document.querySelector('.game-timer');
if(timerEl){
timerEl.textContent=this.currentQuiz.timer+'s';
timerEl.classList.remove('timer-danger','timer-critical','timer-warning');
if(this.currentQuiz.timer<=3)timerEl.classList.add('timer-critical');
else if(this.currentQuiz.timer<=5)timerEl.classList.add('timer-danger');
else if(this.currentQuiz.timer<=8)timerEl.classList.add('timer-warning');
}
if(this.currentQuiz.timer<=0){
this.stopTimer();
this.onTimeout();
}
},1000);
},

stopTimer(){
if(this.timerInterval){
clearInterval(this.timerInterval);
this.timerInterval=null;
}
},

onTimeout(){
if(!this.currentQuiz||this.currentQuiz.answered)return;
this.currentQuiz.answered=true;
this.currentQuiz.hearts--;
this.currentQuiz.combo=0;
this.currentQuiz.hintLevel=0;
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
const msg=this.randomFrom(TIMEOUT_MSGS);
this.showFeedback(msg,false);
const question=this.currentQuiz.questions[this.currentQuiz.current];
const sCorrectIdx=question._shuffledCorrectIdx;
this.showExplanation(question,-1,false);
const optBtns=document.querySelectorAll('.game-option');
optBtns.forEach((btn,i)=>{
btn.disabled=true;
if(i===sCorrectIdx)btn.classList.add('correct');
});
},

showFeedback(msg,isCorrect){
let existing=document.querySelector('.feedback-popup');
if(existing)existing.remove();
const div=document.createElement('div');
div.className='feedback-popup '+(isCorrect?'feedback-correct':'feedback-wrong');
div.textContent=msg;
document.body.appendChild(div);
setTimeout(()=>div.remove(),1400);
},

endQuizGame(isVictory){
this.stopTimer();
const q=this.currentQuiz;
if(!q)return;
const totalXP=q.score;
const perfect=q.correct===q.questions.length&&q.questions.length>0;
if(perfect){
this.state.stats.perfectScores++;
this.calculateXP(100);
}
if(q.topicProgressUpdated){
Object.entries(q.topicProgressUpdated).forEach(([topicId,prog])=>{
if(!this.state.topicProgress[topicId]){
this.state.topicProgress[topicId]={attempted:0,correct:0,bestAccuracy:0};
}
this.state.topicProgress[topicId].attempted+=prog.attempted;
this.state.topicProgress[topicId].correct+=prog.correct;
const tp=this.state.topicProgress[topicId];
tp.bestAccuracy=Math.max(tp.bestAccuracy,tp.attempted>0?Math.round(tp.correct/tp.attempted*100):0);
});
}
if(isVictory&&q.correct>=3){
this.state.stats.dailyChallengesCompleted=(this.state.stats.dailyChallengesCompleted||0)+(q.isDaily?1:0);
if(q.isDaily){
const today=new Date().toDateString();
this.state._dailyDate=today;
this.state._dailyDone=true;
}
}
this.state.score=q.score;
if(q.score>this.state.highScore)this.state.highScore=q.score;
this.saveState();
this.checkAchievements();
const overlay=document.getElementById('overlay-quiz-result');
if(!overlay)return;
const acc=q.questions.length>0?Math.round((q.correct/q.questions.length)*100):0;
const weakTopics=this.getWeakTopics();
let weakRec='';
if(weakTopics.length>0){
weakRec='<div style="margin-top:12px"><strong style="color:var(--neon-yellow)">🎯 Recommended:</strong> ';
weakTopics.slice(0,2).forEach(w=>{
weakRec+='<button class="btn btn-small" onclick="Game.closeOverlay(\'overlay-quiz-result\');Game.renderLearnScreen(\''+w.zone.id+'\',\''+w.topic.id+'\')" style="margin:4px">'+w.topic.icon+' '+w.topic.name+'</button>';
});
weakRec+='</div>';
}
overlay.innerHTML=`<div class="overlay-content quiz-result-content">
<div class="result-icon">${isVictory?'🏆':'💀'}</div>
<h2>${isVictory?'Victory!':'Defeated!'}</h2>
<div class="result-stats">
<div>Score: ${q.score} XP</div>
<div>Correct: ${q.correct}/${q.questions.length}</div>
<div>Accuracy: ${acc}%</div>
<div>Combo Best: ${q.combo}x</div>
${perfect?'<div class="perfect-badge">⭐ PERFECT ROUND! +100 XP</div>':''}
</div>
<div class="result-message">${isVictory?'You survived the challenge!':'Practice more and try again!'}</div>
${weakRec}
<button class="btn btn-primary" onclick="Game.closeOverlay('overlay-quiz-result');Game.showScreen('screen-main');">Continue</button>
</div>`;
overlay.classList.add('active');
if(isVictory&&acc>=80)this.showConfetti();
},

startMiniGame(type,zoneId,topicId){
const questions=typeof QUESTIONS_DB!=='undefined'&&QUESTIONS_DB[zoneId]&&QUESTIONS_DB[zoneId][topicId]?QUESTIONS_DB[zoneId][topicId]:[];
if(!questions||questions.length===0){
alert('No questions available! Make sure questions.js is loaded.');
return;
}
const shuffled=this.shuffleArray(questions).slice(0,5);
shuffled.forEach(q=>{q.zoneId=zoneId;q.topicId=topicId;q._shuffledOpts=null;q._shuffledCorrectIdx=null;});
this.currentMiniGame={
type:type,questions:shuffled,current:0,score:0,correct:0,startTime:Date.now(),
timer:QUESTION_TIME_LIMIT,answered:false,zoneId:zoneId,topicId:topicId,hintLevel:0
};
this.showScreen('screen-minigame');
this.renderMiniGame(type,zoneId,topicId);
this.startMiniTimer();
},

startMiniTimer(){
this.stopTimer();
if(!this.currentMiniGame)return;
this.currentMiniGame.timer=QUESTION_TIME_LIMIT;
this.timerInterval=setInterval(()=>{
if(!this.currentMiniGame)return this.stopTimer();
this.currentMiniGame.timer--;
const timerEl=document.querySelector('.minigame-timer');
if(timerEl){
timerEl.textContent=this.currentMiniGame.timer+'s';
timerEl.classList.remove('timer-danger','timer-critical','timer-warning');
if(this.currentMiniGame.timer<=3)timerEl.classList.add('timer-critical');
else if(this.currentMiniGame.timer<=5)timerEl.classList.add('timer-danger');
else if(this.currentMiniGame.timer<=8)timerEl.classList.add('timer-warning');
}
if(this.currentMiniGame.timer<=0){
this.stopTimer();
this.miniTimeout();
}
},1000);
},

miniTimeout(){
if(!this.currentMiniGame||this.currentMiniGame.answered)return;
this.currentMiniGame.answered=true;
this.showFeedback(this.randomFrom(TIMEOUT_MSGS),false);
setTimeout(()=>{
this.currentMiniGame.answered=false;
this.currentMiniGame.timer=QUESTION_TIME_LIMIT;
this.currentMiniGame.current++;
if(this.currentMiniGame.current>=this.currentMiniGame.questions.length){
this.endMiniGame();
}else{
this.renderMiniGame(this.currentMiniGame.type,this.currentMiniGame.zoneId,this.currentMiniGame.topicId);
this.startMiniTimer();
}
},1200);
},

renderMiniGame(type,zoneId,topicId){
const el=document.getElementById('minigame-content');
if(!el)return;
const mg=this.currentMiniGame;
if(!mg||!mg.questions[mg.current])return;
const question=mg.questions[mg.current];
const options=question.options||question.choices||question.opts||[];
const correctIdx=question.answer!==undefined?question.answer:(question.ans!==undefined?question.ans:question.correct);

if(!question._shuffledOpts){
const shuffled=this.shuffleOptions(options,correctIdx);
question._shuffledOpts=shuffled.shuffled;
question._shuffledCorrectIdx=shuffled.correctIdx;
}
const sOpts=question._shuffledOpts;

if(type==='speed'){
let optionsHTML='';
sOpts.forEach((opt,i)=>{
optionsHTML+=`<button class="speed-option" onclick="Game.miniSpeedAnswer(${i})" style="animation-delay:${i*0.15}s">${opt}</button>`;
});
el.innerHTML=`
<div class="minigame-hud">
<div class="minigame-score">Score: ${mg.score}</div>
<div class="minigame-timer">${mg.timer}s</div>
<div class="minigame-progress">${mg.current+1}/${mg.questions.length}</div>
</div>
<div class="minigame-type-label">⚡ SPEED CHALLENGE</div>
<div class="minigame-question">${question.question||question.q||''}</div>
<div class="speed-options">${optionsHTML}</div>`;
}else if(type==='pizza'){
const pct=question.pizzaPercent||Math.floor(Math.random()*90)+10;
const filledSlices=Math.round(pct/10);
const totalSlices=10;
let pizzaHTML='';
for(let i=0;i<totalSlices;i++){
pizzaHTML+=`<span class="pizza-slice ${i<filledSlices?'eaten':'remaining'}">${i<filledSlices?'❌':'🍕'}</span>`;
}
let optionsHTML='';
sOpts.forEach((opt,i)=>{
optionsHTML+=`<button class="pizza-option" onclick="Game.miniPizzaAnswer(${i})">${opt}</button>`;
});
el.innerHTML=`
<div class="minigame-hud">
<div class="minigame-score">Score: ${mg.score}</div>
<div class="minigame-timer">${mg.timer}s</div>
<div class="minigame-progress">${mg.current+1}/${mg.questions.length}</div>
</div>
<div class="minigame-type-label">🍕 PIZZA PERCENTAGE</div>
<div class="pizza-display">${pizzaHTML}</div>
<div class="minigame-question">What percentage of the pizza is eaten?</div>
<div class="pizza-options">${optionsHTML}</div>`;
}else if(type==='bug'){
const bugLine=question.bugLine||0;
const bugDesc=question.bugDescription||'Syntax Error';
const codeLines=question.codeLines||['line 1','line 2','line 3','line 4'];
let codeHTML='';
codeLines.forEach((line,i)=>{
codeHTML+=`<div class="code-line ${i===bugLine?'has-bug':''}" onclick="Game.miniBugAnswer(${i})">
<span class="line-num">${i+1}</span><span class="line-content">${line}</span>
</div>`;
});
el.innerHTML=`
<div class="minigame-hud">
<div class="minigame-score">Score: ${mg.score}</div>
<div class="minigame-timer">${mg.timer}s</div>
<div class="minigame-progress">${mg.current+1}/${mg.questions.length}</div>
</div>
<div class="minigame-type-label">🐛 BUG HUNTER</div>
<div class="minigame-question">${bugDesc}</div>
<div class="code-display">${codeHTML}</div>`;
}else{
let optionsHTML='';
sOpts.forEach((opt,i)=>{
optionsHTML+=`<button class="game-option" onclick="Game.miniGenericAnswer(${i})">${opt}</button>`;
});
el.innerHTML=`
<div class="minigame-hud">
<div class="minigame-score">Score: ${mg.score}</div>
<div class="minigame-timer">${mg.timer}s</div>
<div class="minigame-progress">${mg.current+1}/${mg.questions.length}</div>
</div>
<div class="minigame-type-label">🎮 MINI GAME</div>
<div class="minigame-question">${question.question||question.q||''}</div>
<div class="game-options">${optionsHTML}</div>`;
}
},

miniSpeedAnswer(idx){
if(!this.currentMiniGame||this.currentMiniGame.answered)return;
this.currentMiniGame.answered=true;
this.stopTimer();
const mg=this.currentMiniGame;
const question=mg.questions[mg.current];
const sCorrectIdx=question._shuffledCorrectIdx;
const isCorrect=idx===sCorrectIdx;
if(isCorrect){
mg.correct++;
const bonus=mg.timer>10?20:10;
mg.score+=bonus;
this.calculateXP(bonus);
this.state.stats.correctAnswers++;
this.state.stats.questionsAttempted++;
this.state.stats.fastAnswers++;
if(question.zoneId==='aptitude')this.state.stats.aptitudeCorrect=(this.state.stats.aptitudeCorrect||0)+1;
if(question.zoneId==='coding')this.state.stats.codingCorrect=(this.state.stats.codingCorrect||0)+1;
if(question.zoneId==='verbal')this.state.stats.verbalCorrect=(this.state.stats.verbalCorrect||0)+1;
this.showFeedback(this.randomFrom(FAST_MSGS),true);
}else{
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
this.showFeedback(this.randomFrom(WRONG_MSGS),false);
}
document.querySelectorAll('.speed-option').forEach((btn,i)=>{
btn.disabled=true;
if(i===sCorrectIdx)btn.classList.add('correct');
if(i===idx&&!isCorrect)btn.classList.add('wrong');
});
setTimeout(()=>{
mg.answered=false;
mg.timer=QUESTION_TIME_LIMIT;
mg.current++;
if(mg.current>=mg.questions.length)this.endMiniGame();
else{
this.renderMiniGame('speed',mg.zoneId,mg.topicId);
this.startMiniTimer();
}
},1200);
},

miniPizzaAnswer(idx){
if(!this.currentMiniGame||this.currentMiniGame.answered)return;
this.currentMiniGame.answered=true;
this.stopTimer();
const mg=this.currentMiniGame;
const question=mg.questions[mg.current];
const sCorrectIdx=question._shuffledCorrectIdx;
const isCorrect=idx===sCorrectIdx;
if(isCorrect){
mg.correct++;
mg.score+=15;
this.calculateXP(15);
this.state.stats.correctAnswers++;
this.state.stats.questionsAttempted++;
this.showFeedback('🍕 Perfect Slice!',true);
}else{
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
this.showFeedback(this.randomFrom(WRONG_MSGS),false);
}
document.querySelectorAll('.pizza-option').forEach((btn,i)=>{
btn.disabled=true;
if(i===sCorrectIdx)btn.classList.add('correct');
if(i===idx&&!isCorrect)btn.classList.add('wrong');
});
setTimeout(()=>{
mg.answered=false;
mg.timer=QUESTION_TIME_LIMIT;
mg.current++;
if(mg.current>=mg.questions.length)this.endMiniGame();
else{
this.renderMiniGame('pizza',mg.zoneId,mg.topicId);
this.startMiniTimer();
}
},1200);
},

miniBugAnswer(idx){
if(!this.currentMiniGame||this.currentMiniGame.answered)return;
this.currentMiniGame.answered=true;
this.stopTimer();
const mg=this.currentMiniGame;
const question=mg.questions[mg.current];
const bugLine=question.bugLine||0;
const isCorrect=idx===bugLine;
if(isCorrect){
mg.correct++;
mg.score+=20;
this.calculateXP(20);
this.state.stats.correctAnswers++;
this.state.stats.questionsAttempted++;
if(question.zoneId==='coding')this.state.stats.codingCorrect=(this.state.stats.codingCorrect||0)+1;
this.showFeedback('🐛 Bug squashed!',true);
}else{
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
this.showFeedback(this.randomFrom(WRONG_MSGS),false);
}
document.querySelectorAll('.code-line').forEach((line,i)=>{
line.style.pointerEvents='none';
if(i===bugLine)line.classList.add('bug-found');
if(i===idx&&!isCorrect)line.classList.add('bug-wrong');
});
setTimeout(()=>{
mg.answered=false;
mg.timer=QUESTION_TIME_LIMIT;
mg.current++;
if(mg.current>=mg.questions.length)this.endMiniGame();
else{
this.renderMiniGame('bug',mg.zoneId,mg.topicId);
this.startMiniTimer();
}
},1200);
},

miniGenericAnswer(idx){
if(!this.currentMiniGame||this.currentMiniGame.answered)return;
this.currentMiniGame.answered=true;
this.stopTimer();
const mg=this.currentMiniGame;
const question=mg.questions[mg.current];
const sCorrectIdx=question._shuffledCorrectIdx;
const isCorrect=idx===sCorrectIdx;
if(isCorrect){
mg.correct++;
mg.score+=15;
this.calculateXP(15);
this.state.stats.correctAnswers++;
this.state.stats.questionsAttempted++;
if(question.zoneId==='reasoning')this.state.stats.reasoningCorrect=(this.state.stats.reasoningCorrect||0)+1;
if(question.zoneId==='interview')this.state.stats.interviewCorrect=(this.state.stats.interviewCorrect||0)+1;
if(question.zoneId==='aptitude')this.state.stats.aptitudeCorrect=(this.state.stats.aptitudeCorrect||0)+1;
this.showFeedback(this.randomFrom(CORRECT_MSGS),true);
}else{
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
this.showFeedback(this.randomFrom(WRONG_MSGS),false);
}
document.querySelectorAll('.game-option').forEach((btn,i)=>{
btn.disabled=true;
if(i===sCorrectIdx)btn.classList.add('correct');
if(i===idx&&!isCorrect)btn.classList.add('wrong');
});
setTimeout(()=>{
mg.answered=false;
mg.timer=QUESTION_TIME_LIMIT;
mg.current++;
if(mg.current>=mg.questions.length)this.endMiniGame();
else{
this.renderMiniGame(mg.type,mg.zoneId,mg.topicId);
this.startMiniTimer();
}
},1200);
},

endMiniGame(){
this.stopTimer();
const mg=this.currentMiniGame;
if(!mg)return;
const elapsed=Math.round((Date.now()-mg.startTime)/1000);
const acc=mg.questions.length>0?Math.round((mg.correct/mg.questions.length)*100):0;
if(mg.topicId){
if(!this.state.topicProgress[mg.topicId]){
this.state.topicProgress[mg.topicId]={attempted:0,correct:0,bestAccuracy:0};
}
this.state.topicProgress[mg.topicId].attempted+=mg.questions.length;
this.state.topicProgress[mg.topicId].correct+=mg.correct;
}
this.saveState();
this.checkAchievements();
const overlay=document.getElementById('overlay-minigame-result');
if(!overlay)return;
overlay.innerHTML=`<div class="overlay-content minigame-result-content">
<div class="result-icon">${acc>=80?'🏆':'🎯'}</div>
<h2>Mini Game Complete!</h2>
<div class="result-stats">
<div>Score: ${mg.score} XP</div>
<div>Correct: ${mg.correct}/${mg.questions.length}</div>
<div>Accuracy: ${acc}%</div>
<div>Time: ${elapsed}s</div>
</div>
<button class="btn btn-primary" onclick="Game.closeOverlay('overlay-minigame-result');Game.showScreen('screen-main');">Continue</button>
</div>`;
overlay.classList.add('active');
if(acc>=80)this.showConfetti();
},

startBossBattle(zoneId){
const zone=ZONES.find(z=>z.id===zoneId);
if(!zone)return;
const allQuestions=[];
zone.topics.forEach(t=>{
if(typeof QUESTIONS_DB!=='undefined'&&QUESTIONS_DB[zoneId]&&QUESTIONS_DB[zoneId][t.id]){
allQuestions.push(...QUESTIONS_DB[zoneId][t.id].map(q=>({...q,zoneId:zoneId,topicId:t.id})));
}
});
if(allQuestions.length===0){
alert('No questions available for this boss battle!');
return;
}
this.currentBattle={
zoneId:zoneId,zone:zone,
playerHP:100,playerMaxHP:100,
bossHP:100,bossMaxHP:100,
questions:this.shuffleArray(allQuestions),
current:0,round:0,maxRounds:10,
score:0,correct:0,wrong:0,
answered:false,timer:QUESTION_TIME_LIMIT,
zoneColor:zone.color,hintLevel:0,hintsUsed:0
};
this.currentBattle.questions.forEach(q=>{q._shuffledOpts=null;q._shuffledCorrectIdx=null;});
this.showScreen('screen-battle');
this.renderBattleScreen();
this.startBattleTimer();
},

renderBattleScreen(){
const el=document.getElementById('battle-content');
if(!el)return;
const b=this.currentBattle;
if(!b)return;
const question=b.questions[b.current%b.questions.length];
const options=question.options||question.choices||question.opts||[];
const correctIdx=question.answer!==undefined?question.answer:(question.ans!==undefined?question.ans:question.correct);
if(!question._shuffledOpts){
const shuffled=this.shuffleOptions(options,correctIdx);
question._shuffledOpts=shuffled.shuffled;
question._shuffledCorrectIdx=shuffled.correctIdx;
}
const sOpts=question._shuffledOpts;
const playerHPpct=Math.max(0,(b.playerHP/b.playerMaxHP)*100);
const bossHPpct=Math.max(0,(b.bossHP/b.bossMaxHP)*100);
let timerClass='';
if(b.timer<=3)timerClass='timer-critical';
else if(b.timer<=5)timerClass='timer-danger';
else if(b.timer<=8)timerClass='timer-warning';
const hintBtnHTML=b.hintLevel<3?`<button class="btn btn-small btn-accent" onclick="Game.battleUseHint()" style="margin-top:8px">💡 Hint (-5 XP) [${3-b.hintLevel} left]</button>`:'';
let hintsHTML='';
for(let i=0;i<b.hintLevel;i++){
hintsHTML+=`<div class="hint-box">${this.getHintForQuestion(question,i)}</div>`;
}
let optionsHTML='';
sOpts.forEach((opt,i)=>{
optionsHTML+=`<button class="battle-option" onclick="Game.battleAnswer(${i})" ${b.answered?'disabled':''}>${opt}</button>`;
});
el.innerHTML=`
<div class="battle-arena" style="--zone-color:${b.zoneColor}">
<div class="battle-characters">
<div class="battle-player-side">
<div class="battle-char-emoji">🎯</div>
<div class="battle-char-name">${this.state.playerName}</div>
<div class="battle-hp-bar player-hp">
<div class="battle-hp-fill" style="width:${playerHPpct}%"></div>
<span>${Math.max(0,b.playerHP)}/${b.playerMaxHP}</span>
</div>
</div>
<div class="battle-vs">VS</div>
<div class="battle-boss-side">
<div class="battle-char-emoji">${b.zone.bossIcon}</div>
<div class="battle-char-name">${b.zone.boss}</div>
<div class="battle-hp-bar boss-hp">
<div class="battle-hp-fill" style="width:${bossHPpct}%"></div>
<span>${Math.max(0,b.bossHP)}/${b.bossMaxHP}</span>
</div>
</div>
</div>
<div class="battle-hud">
<div class="battle-score">Score: ${b.score}</div>
<div class="battle-round">Round ${b.round+1}/${b.maxRounds}</div>
<div class="battle-timer ${timerClass}">${b.timer}s</div>
</div>
<div class="battle-question">${question.question||question.q||''}</div>
${hintsHTML}
<div class="battle-options">${optionsHTML}</div>
${hintBtnHTML}
</div>`;
},

battleUseHint(){
if(!this.currentBattle)return;
const b=this.currentBattle;
if(b.hintLevel>=3)return;
if(b.score<5){
this.showFeedback('Not enough XP for a hint!',false);
return;
}
b.hintLevel++;
b.hintsUsed=(b.hintsUsed||0)+1;
b.score=Math.max(0,b.score-5);
this.state.hintsUsed=(this.state.hintsUsed||0)+1;
this.renderBattleScreen();
this.showFeedback('💡 Hint revealed! -5 XP',false);
},

startBattleTimer(){
this.stopTimer();
if(!this.currentBattle)return;
this.currentBattle.timer=QUESTION_TIME_LIMIT;
this.timerInterval=setInterval(()=>{
if(!this.currentBattle)return this.stopTimer();
this.currentBattle.timer--;
const timerEl=document.querySelector('.battle-timer');
if(timerEl){
timerEl.textContent=this.currentBattle.timer+'s';
timerEl.classList.remove('timer-danger','timer-critical','timer-warning');
if(this.currentBattle.timer<=3)timerEl.classList.add('timer-critical');
else if(this.currentBattle.timer<=5)timerEl.classList.add('timer-danger');
else if(this.currentBattle.timer<=8)timerEl.classList.add('timer-warning');
}
if(this.currentBattle.timer<=0){
this.stopTimer();
this.battleTimeout();
}
},1000);
},

battleTimeout(){
if(!this.currentBattle||this.currentBattle.answered)return;
this.currentBattle.answered=true;
this.currentBattle.playerHP-=15;
this.currentBattle.wrong++;
this.currentBattle.hintLevel=0;
this.showFeedback(this.randomFrom(TIMEOUT_MSGS),false);
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
const question=this.currentBattle.questions[this.currentBattle.current%this.currentBattle.questions.length];
this.showExplanationBattle(question,-1,false);
},

battleAnswer(idx){
if(!this.currentBattle||this.currentBattle.answered)return;
this.currentBattle.answered=true;
this.stopTimer();
const b=this.currentBattle;
const question=b.questions[b.current%b.questions.length];
const sCorrectIdx=question._shuffledCorrectIdx;
const isCorrect=idx===sCorrectIdx;
const timeLeft=b.timer;

if(isCorrect){
b.correct++;
b.hintLevel=0;
let damage;
if(timeLeft>8){
damage=30;
const bonusXP=25;
b.score+=bonusXP;
this.calculateXP(bonusXP);
this.showXPFloat(bonusXP,'70%','30%');
}else{
damage=20;
b.score+=15;
this.calculateXP(15);
}
b.bossHP=Math.max(0,b.bossHP-damage);
this.state.stats.correctAnswers++;
this.state.stats.questionsAttempted++;
this.state.stats.totalDamageDealt=(this.state.stats.totalDamageDealt||0)+damage;
if(question.zoneId==='reasoning')this.state.stats.reasoningCorrect=(this.state.stats.reasoningCorrect||0)+1;
if(question.zoneId==='verbal')this.state.stats.verbalCorrect=(this.state.stats.verbalCorrect||0)+1;
if(question.zoneId==='coding')this.state.stats.codingCorrect=(this.state.stats.codingCorrect||0)+1;
if(question.zoneId==='interview')this.state.stats.interviewCorrect=(this.state.stats.interviewCorrect||0)+1;
if(question.zoneId==='aptitude')this.state.stats.aptitudeCorrect=(this.state.stats.aptitudeCorrect||0)+1;
this.showFeedback(`⚔️ ${damage} DAMAGE! ${this.randomFrom(CORRECT_MSGS)}`,true);
}else{
b.wrong++;
b.playerHP=Math.max(0,b.playerHP-15);
this.state.stats.wrongAnswers++;
this.state.stats.questionsAttempted++;
this.showFeedback(`💔 -15 HP! ${this.randomFrom(WRONG_MSGS)}`,false);
this.showExplanationBattle(question,idx,false);
}

document.querySelectorAll('.battle-option').forEach((btn,i)=>{
btn.disabled=true;
if(i===sCorrectIdx)btn.classList.add('correct','correct-bounce');
if(i===idx&&!isCorrect)btn.classList.add('wrong');
});

const delayTime=isCorrect?1500:3000;
if(isCorrect)setTimeout(()=>{
b.answered=false;
b.timer=QUESTION_TIME_LIMIT;
b.hintLevel=0;
this.dismissExplanation();
b.round++;
b.current++;
if(!this.checkBattleEnd()){
this.renderBattleScreen();
this.startBattleTimer();
}
},delayTime);
},

advanceBattleAfterExplanation(){
if(!this.currentBattle?.answered)return;
const b=this.currentBattle;
b.answered=false;
b.timer=QUESTION_TIME_LIMIT;
b.hintLevel=0;
this.dismissExplanation();
b.round++;
b.current++;
if(!this.checkBattleEnd()){
this.renderBattleScreen();
this.startBattleTimer();
}
},

showExplanationBattle(question,selectedIdx,isCorrect){
const opts=question.options||question.choices||question.opts||[];
const correctIdx=question.answer!==undefined?question.answer:(question.ans!==undefined?question.ans:question.correct);
const correctAnswer=opts[correctIdx]||'Correct answer';
const selectedAnswer=selectedIdx>=0?(question._shuffledOpts?.[selectedIdx]||opts[selectedIdx]):'Timed out';
const expText=question.exp||question.explanation||'Review this concept and try again.';
const el=document.getElementById('battle-content');
if(!el)return;
const existing=el.querySelector('.explanation-panel');
if(existing)existing.remove();
const panel=document.createElement('div');
panel.className='explanation-panel';
panel.innerHTML=`
<button class="explanation-close" aria-label="Close explanation" title="Close explanation" onclick="Game.dismissExplanation()">&times;</button>
<div class="exp-header">${isCorrect?'✅ Correct!':'❌ Wrong Answer'}</div>
<div class="exp-selected">Your answer: ${selectedAnswer}</div>
<div class="exp-correct">Correct answer: ${correctAnswer}</div>
<div class="exp-body"><div class="exp-why">${expText}</div></div>`;
el.appendChild(panel);
},

checkBattleEnd(){
const b=this.currentBattle;
if(!b)return true;
if(b.bossHP<=0){
this.battleVictory();
return true;
}
if(b.playerHP<=0){
this.battleDefeat();
return true;
}
if(b.round>=b.maxRounds){
if(b.bossHP<=b.bossMaxHP*0.3){
this.battleVictory();
}else{
this.battleDefeat();
}
return true;
}
return false;
},

battleVictory(){
this.stopTimer();
const b=this.currentBattle;
const xpReward=250;
this.calculateXP(xpReward);
this.state.defeatedBosses[b.zoneId]=true;
this.state.stats.bossesDefeated=(this.state.stats.bossesDefeated||0)+1;
if(!this.state.topicProgress[b.zoneId+'_boss']){
this.state.topicProgress[b.zoneId+'_boss']={attempted:1,correct:1,bestAccuracy:100};
}
this.saveState();
this.checkAchievements();
const overlay=document.getElementById('overlay-battle-result');
if(!overlay)return;
overlay.innerHTML=`<div class="overlay-content battle-result-content victory">
<div class="result-icon">🏆</div>
<h2>BOSS DEFEATED!</h2>
<div class="boss-defeated-name">${b.zone.bossIcon} ${b.zone.boss}</div>
<div class="result-stats">
<div>+${xpReward} XP Earned!</div>
<div>Score: ${b.score}</div>
<div>Correct: ${b.correct}/${b.round}</div>
<div>Zone: ${b.zone.name}</div>
</div>
<button class="btn btn-primary" onclick="Game.closeOverlay('overlay-battle-result');Game.showScreen('screen-world');">Continue</button>
</div>`;
overlay.classList.add('active');
this.showConfetti();
},

battleDefeat(){
this.stopTimer();
const b=this.currentBattle;
const overlay=document.getElementById('overlay-battle-result');
if(!overlay)return;
overlay.innerHTML=`<div class="overlay-content battle-result-content defeat">
<div class="result-icon">💀</div>
<h2>DEFEATED!</h2>
<div class="boss-defeated-name">${b.zone.bossIcon} ${b.zone.boss} wins...</div>
<div class="result-stats">
<div>Score: ${b.score}</div>
<div>HP Remaining: 0/${b.playerMaxHP}</div>
<div>Boss HP: ${b.bossHP}/${b.bossMaxHP}</div>
</div>
<div class="result-message">Train harder and come back!</div>
<button class="btn btn-primary" onclick="Game.closeOverlay('overlay-battle-result');Game.showScreen('screen-world');">Try Again Later</button>
</div>`;
overlay.classList.add('active');
},

startBossRush(){
const zones=[...ZONES];
let rushIdx=0;
const fightNext=()=>{
if(rushIdx>=zones.length){
alert('🎉 Boss Rush Complete! You fought all bosses!');
Game.showScreen('screen-world');
return;
}
Game.startBossBattle(zones[rushIdx].id);
rushIdx++;
};
fightNext();
},

updateStreak(){
const today=new Date().toDateString();
if(this.state.lastPlayedDate===today)return;
const yesterday=new Date();
yesterday.setDate(yesterday.getDate()-1);
if(this.state.lastPlayedDate===yesterday.toDateString()){
this.state.streak++;
}else if(this.state.lastPlayedDate!==today){
this.state.streak=1;
}
this.state.lastPlayedDate=today;
this.state.longestStreak=Math.max(this.state.longestStreak,this.state.streak);
this.saveState();
},

checkStreakWarning(){
if(this.state.streak>=3&&this.state.lastPlayedDate!==new Date().toDateString()){
const overlay=document.getElementById('overlay-streak-warning');
if(!overlay)return;
overlay.innerHTML=`<div class="overlay-content streak-warning-content">
<div class="streak-icon">🔥</div>
<h2>Don't Break Your Streak!</h2>
<div class="streak-count">${this.state.streak} days!</div>
<div class="streak-message">Play today to keep your streak going!</div>
<button class="btn btn-primary" onclick="Game.closeOverlay('overlay-streak-warning');Game.showScreen('screen-world');">Play Now!</button>
<button class="btn btn-secondary" onclick="Game.closeOverlay('overlay-streak-warning')">Later</button>
</div>`;
overlay.classList.add('active');
}
},

initCanvas(){
this.canvas=document.getElementById('bg-canvas');
if(!this.canvas)return;
this.ctx=this.canvas.getContext('2d');
this.resizeCanvas();
window.addEventListener('resize',()=>this.resizeCanvas());
this.particles=[];
for(let i=0;i<35;i++){
this.particles.push(this.createParticle());
}
this.animateBackground();
},

resizeCanvas(){
if(!this.canvas)return;
this.canvas.width=window.innerWidth;
this.canvas.height=window.innerHeight;
},

createParticle(){
const colors=['#00d4ff','#00ff88','#ff0080','#ffcc00','#aa44ff','#ff6600'];
return{
x:Math.random()*(this.canvas?this.canvas.width:window.innerWidth),
y:Math.random()*(this.canvas?this.canvas.height:window.innerHeight),
size:Math.random()*3+1,
speedY:-(Math.random()*0.5+0.1),
speedX:(Math.random()-0.5)*0.3,
color:colors[Math.floor(Math.random()*colors.length)],
alpha:Math.random()*0.5+0.2,
};
},

animateBackground(){
if(!this.ctx||!this.canvas)return;
this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
this.particles.forEach(p=>{
p.y+=p.speedY;
p.x+=p.speedX;
if(p.y<-10){
p.y=this.canvas.height+10;
p.x=Math.random()*this.canvas.width;
}
if(p.x<-10)p.x=this.canvas.width+10;
if(p.x>this.canvas.width+10)p.x=-10;
this.ctx.beginPath();
this.ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
this.ctx.fillStyle=p.color;
this.ctx.globalAlpha=p.alpha;
this.ctx.fill();
this.ctx.globalAlpha=1;
});
this.animFrame=requestAnimationFrame(()=>this.animateBackground());
},

init(){
this.loadState();
this.initCanvas();
this.animateIntro();
},

animateIntro(){
const intro=document.getElementById('intro-screen');
if(!intro){
this.updateStreak();
this.checkStreakWarning();
this.renderMainMenu();
this.showScreen('screen-main');
return;
}
const loadingBar=intro.querySelector('.loading-fill');
const loadingText=intro.querySelector('.loading-text');
let progress=0;
const interval=setInterval(()=>{
progress+=2;
if(loadingBar)loadingBar.style.width=progress+'%';
if(loadingText)loadingText.textContent='Loading... '+progress+'%';
if(progress>=100){
clearInterval(interval);
setTimeout(()=>{
intro.style.opacity='0';
intro.style.transition='opacity 0.5s';
setTimeout(()=>{
intro.style.display='none';
this.updateStreak();
this.checkStreakWarning();
this.renderMainMenu();
this.showScreen('screen-main');
},500);
},300);
}
},40);
}
};

document.addEventListener('DOMContentLoaded',()=>{
Game.init();
document.addEventListener('touchstart',event=>{
Game.touchStartX=event.changedTouches[0].screenX;
},{passive:true});
document.addEventListener('touchend',event=>{
const distance=event.changedTouches[0].screenX-Game.touchStartX;
if(distance>80&&!document.querySelector('.overlay.active')&&!document.querySelector('.explanation-panel'))Game.goBack();
},{passive:true});
});

(function(){
"use strict";
var STORE_KEY = "movieRatingApp_v12";
var ALL = "__all__";
var CRITERIA = [
  {key:"story",   label:"Story",         alias:["story","plot","script","writing","screenplay"]},
  {key:"acting",  label:"Acting",        alias:["acting","cast","performance","performances","actors"]},
  {key:"visuals", label:"Visuals",       alias:["visuals","visual","cinematography","effects","fx","directing","direction"]},
  {key:"sound",   label:"Music & Sound", alias:["music & sound","music and sound","music","sound","soundtrack","score music","audio"]},
  {key:"fun",     label:"Enjoyment",     alias:["enjoyment","enjoy","fun","entertainment","rewatch","rewatchability","overall enjoyment"]}
];
var MAX = 10;
var DEFAULT_MOVIES = [
  ["The Shawshank Redemption", 1994, "Drama"],
  ["The Godfather", 1972, "Crime"],
  ["The Godfather Part II", 1974, "Crime"],
  ["The Dark Knight", 2008, "Action"],
  ["Batman Begins", 2005, "Action"],
  ["The Dark Knight Rises", 2012, "Action"],
  ["The Batman", 2022, "Action"],
  ["Pulp Fiction", 1994, "Crime"],
  ["Forrest Gump", 1994, "Drama"],
  ["Inception", 2010, "Sci-Fi"],
  ["The Matrix", 1999, "Sci-Fi"],
  ["Interstellar", 2014, "Sci-Fi"],
  ["Gladiator", 2000, "Action"],
  ["Gladiator II", 2024, "Action"],
  ["Jurassic Park", 1993, "Adventure"],
  ["The Lost World: Jurassic Park", 1997, "Adventure"],
  ["Jurassic World", 2015, "Adventure"],
  ["Jumanji", 1995, "Adventure"],
  ["Jumanji: Welcome to the Jungle", 2017, "Adventure"],
  ["Jumanji: The Next Level", 2019, "Adventure"],
  ["Zathura: A Space Adventure", 2005, "Adventure"],
  ["Titanic", 1997, "Romance"],
  ["Avatar", 2009, "Sci-Fi"],
  ["Avatar: The Way of Water", 2022, "Sci-Fi"],
  ["Back to the Future", 1985, "Sci-Fi"],
  ["Back to the Future Part II", 1989, "Sci-Fi"],
  ["Star Wars: A New Hope", 1977, "Sci-Fi"],
  ["The Empire Strikes Back", 1980, "Sci-Fi"],
  ["Return of the Jedi", 1983, "Sci-Fi"],
  ["Star Wars: The Force Awakens", 2015, "Sci-Fi"],
  ["Rogue One: A Star Wars Story", 2016, "Sci-Fi"],
  ["Raiders of the Lost Ark", 1981, "Adventure"],
  ["Indiana Jones and the Last Crusade", 1989, "Adventure"],
  ["The Lord of the Rings: The Fellowship of the Ring", 2001, "Fantasy"],
  ["The Lord of the Rings: The Two Towers", 2002, "Fantasy"],
  ["The Lord of the Rings: The Return of the King", 2003, "Fantasy"],
  ["The Hobbit: An Unexpected Journey", 2012, "Fantasy"],
  ["Harry Potter and the Philosopher's Stone", 2001, "Fantasy"],
  ["Harry Potter and the Prisoner of Azkaban", 2004, "Fantasy"],
  ["Harry Potter and the Deathly Hallows – Part 2", 2011, "Fantasy"],
  ["Pirates of the Caribbean: The Curse of the Black Pearl", 2003, "Adventure"],
  ["The Princess Bride", 1987, "Fantasy"],
  ["E.T. the Extra-Terrestrial", 1982, "Sci-Fi"],
  ["Jaws", 1975, "Thriller"],
  ["Close Encounters of the Third Kind", 1977, "Sci-Fi"],
  ["Ghostbusters", 1984, "Comedy"],
  ["Gremlins", 1984, "Comedy"],
  ["The Goonies", 1985, "Adventure"],
  ["Home Alone", 1990, "Comedy"],
  ["Mrs. Doubtfire", 1993, "Comedy"],
  ["Hook", 1991, "Adventure"],
  ["Night at the Museum", 2006, "Comedy"],
  ["The Mask", 1994, "Comedy"],
  ["Ace Ventura: Pet Detective", 1994, "Comedy"],
  ["Liar Liar", 1997, "Comedy"],
  ["Groundhog Day", 1993, "Comedy"],
  ["Ferris Bueller's Day Off", 1986, "Comedy"],
  ["The Breakfast Club", 1985, "Drama"],
  ["Big", 1988, "Comedy"],
  ["Elf", 2003, "Comedy"],
  ["School of Rock", 2003, "Comedy"],
  ["Anchorman: The Legend of Ron Burgundy", 2004, "Comedy"],
  ["Superbad", 2007, "Comedy"],
  ["The Hangover", 2009, "Comedy"],
  ["Bridesmaids", 2011, "Comedy"],
  ["Mean Girls", 2004, "Comedy"],
  ["Shrek", 2001, "Animation"],
  ["Shrek 2", 2004, "Animation"],
  ["Toy Story", 1995, "Animation"],
  ["Toy Story 2", 1999, "Animation"],
  ["Toy Story 3", 2010, "Animation"],
  ["Toy Story 4", 2019, "Animation"],
  ["Finding Nemo", 2003, "Animation"],
  ["Finding Dory", 2016, "Animation"],
  ["The Incredibles", 2004, "Animation"],
  ["Incredibles 2", 2018, "Animation"],
  ["Monsters, Inc.", 2001, "Animation"],
  ["Up", 2009, "Animation"],
  ["WALL-E", 2008, "Animation"],
  ["Ratatouille", 2007, "Animation"],
  ["Cars", 2006, "Animation"],
  ["Inside Out", 2015, "Animation"],
  ["Inside Out 2", 2024, "Animation"],
  ["Coco", 2017, "Animation"],
  ["Soul", 2020, "Animation"],
  ["The Lion King", 1994, "Animation"],
  ["Aladdin", 1992, "Animation"],
  ["Beauty and the Beast", 1991, "Animation"],
  ["The Little Mermaid", 1989, "Animation"],
  ["Frozen", 2013, "Animation"],
  ["Frozen II", 2019, "Animation"],
  ["Moana", 2016, "Animation"],
  ["Moana 2", 2024, "Animation"],
  ["Encanto", 2021, "Animation"],
  ["Zootopia", 2016, "Animation"],
  ["Tangled", 2010, "Animation"],
  ["Big Hero 6", 2014, "Animation"],
  ["Wreck-It Ralph", 2012, "Animation"],
  ["How to Train Your Dragon", 2010, "Animation"],
  ["Kung Fu Panda", 2008, "Animation"],
  ["Despicable Me", 2010, "Animation"],
  ["Minions", 2015, "Animation"],
  ["The Lego Movie", 2014, "Animation"],
  ["Spider-Man: Into the Spider-Verse", 2018, "Animation"],
  ["Spider-Man: Across the Spider-Verse", 2023, "Animation"],
  ["The Super Mario Bros. Movie", 2023, "Animation"],
  ["Spirited Away", 2001, "Animation"],
  ["My Neighbor Totoro", 1988, "Animation"],
  ["Howl's Moving Castle", 2004, "Animation"],
  ["The Iron Giant", 1999, "Animation"],
  ["Wallace & Gromit: The Curse of the Were-Rabbit", 2005, "Animation"],
  ["Paddington", 2014, "Family"],
  ["Paddington 2", 2017, "Family"],
  ["Charlie and the Chocolate Factory", 2005, "Family"],
  ["Willy Wonka & the Chocolate Factory", 1971, "Family"],
  ["Wonka", 2023, "Family"],
  ["Matilda", 1996, "Family"],
  ["Babe", 1995, "Family"],
  ["The Sound of Music", 1965, "Musical"],
  ["Mary Poppins", 1964, "Musical"],
  ["The Wizard of Oz", 1939, "Fantasy"],
  ["Grease", 1978, "Musical"],
  ["The Greatest Showman", 2017, "Musical"],
  ["La La Land", 2016, "Musical"],
  ["Mamma Mia!", 2008, "Musical"],
  ["Wicked", 2024, "Musical"],
  ["Bohemian Rhapsody", 2018, "Drama"],
  ["Rocketman", 2019, "Drama"],
  ["Elvis", 2022, "Drama"],
  ["Iron Man", 2008, "Action"],
  ["The Avengers", 2012, "Action"],
  ["Guardians of the Galaxy", 2014, "Action"],
  ["Captain America: The Winter Soldier", 2014, "Action"],
  ["Thor: Ragnarok", 2017, "Action"],
  ["Black Panther", 2018, "Action"],
  ["Avengers: Infinity War", 2018, "Action"],
  ["Avengers: Endgame", 2019, "Action"],
  ["Spider-Man: No Way Home", 2021, "Action"],
  ["Deadpool", 2016, "Action"],
  ["Deadpool & Wolverine", 2024, "Action"],
  ["Logan", 2017, "Action"],
  ["Wonder Woman", 2017, "Action"],
  ["Man of Steel", 2013, "Action"],
  ["Joker", 2019, "Drama"],
  ["Spider-Man", 2002, "Action"],
  ["Spider-Man 2", 2004, "Action"],
  ["Die Hard", 1988, "Action"],
  ["Terminator 2: Judgment Day", 1991, "Action"],
  ["The Terminator", 1984, "Action"],
  ["Aliens", 1986, "Sci-Fi"],
  ["Alien", 1979, "Sci-Fi"],
  ["Predator", 1987, "Action"],
  ["RoboCop", 1987, "Action"],
  ["Top Gun", 1986, "Action"],
  ["Top Gun: Maverick", 2022, "Action"],
  ["Mission: Impossible", 1996, "Action"],
  ["Mission: Impossible – Fallout", 2018, "Action"],
  ["Casino Royale", 2006, "Action"],
  ["Skyfall", 2012, "Action"],
  ["No Time to Die", 2021, "Action"],
  ["John Wick", 2014, "Action"],
  ["Speed", 1994, "Action"],
  ["The Fugitive", 1993, "Thriller"],
  ["Mad Max: Fury Road", 2015, "Action"],
  ["Kill Bill: Vol. 1", 2003, "Action"],
  ["The Bourne Identity", 2002, "Action"],
  ["Furious 7", 2015, "Action"],
  ["The Rock", 1996, "Action"],
  ["Independence Day", 1996, "Sci-Fi"],
  ["Men in Black", 1997, "Sci-Fi"],
  ["Armageddon", 1998, "Sci-Fi"],
  ["Twister", 1996, "Action"],
  ["Twisters", 2024, "Action"],
  ["The Fifth Element", 1997, "Sci-Fi"],
  ["Edge of Tomorrow", 2014, "Sci-Fi"],
  ["District 9", 2009, "Sci-Fi"],
  ["Arrival", 2016, "Sci-Fi"],
  ["Gravity", 2013, "Sci-Fi"],
  ["The Martian", 2015, "Sci-Fi"],
  ["Blade Runner", 1982, "Sci-Fi"],
  ["Blade Runner 2049", 2017, "Sci-Fi"],
  ["Dune", 2021, "Sci-Fi"],
  ["Dune: Part Two", 2024, "Sci-Fi"],
  ["Everything Everywhere All at Once", 2022, "Sci-Fi"],
  ["Ready Player One", 2018, "Sci-Fi"],
  ["Tenet", 2020, "Sci-Fi"],
  ["Oppenheimer", 2023, "Drama"],
  ["Barbie", 2023, "Comedy"],
  ["Saving Private Ryan", 1998, "War"],
  ["Schindler's List", 1993, "Drama"],
  ["1917", 2019, "War"],
  ["Dunkirk", 2017, "War"],
  ["Braveheart", 1995, "Drama"],
  ["Apollo 13", 1995, "Drama"],
  ["Cast Away", 2000, "Drama"],
  ["The Green Mile", 1999, "Drama"],
  ["Good Will Hunting", 1997, "Drama"],
  ["Dead Poets Society", 1989, "Drama"],
  ["Rain Man", 1988, "Drama"],
  ["Rocky", 1976, "Drama"],
  ["Creed", 2015, "Drama"],
  ["The Social Network", 2010, "Drama"],
  ["The Wolf of Wall Street", 2013, "Drama"],
  ["Catch Me If You Can", 2002, "Drama"],
  ["The Truman Show", 1998, "Drama"],
  ["A Beautiful Mind", 2001, "Drama"],
  ["The Pursuit of Happyness", 2006, "Drama"],
  ["The Blind Side", 2009, "Drama"],
  ["Hidden Figures", 2016, "Drama"],
  ["Whiplash", 2014, "Drama"],
  ["The King's Speech", 2010, "Drama"],
  ["Slumdog Millionaire", 2008, "Drama"],
  ["Fight Club", 1999, "Drama"],
  ["American Beauty", 1999, "Drama"],
  ["One Flew Over the Cuckoo's Nest", 1975, "Drama"],
  ["12 Angry Men", 1957, "Drama"],
  ["Casablanca", 1942, "Romance"],
  ["Goodfellas", 1990, "Crime"],
  ["The Departed", 2006, "Crime"],
  ["Heat", 1995, "Crime"],
  ["Scarface", 1983, "Crime"],
  ["Reservoir Dogs", 1992, "Crime"],
  ["The Usual Suspects", 1995, "Crime"],
  ["Ocean's Eleven", 2001, "Crime"],
  ["Knives Out", 2019, "Mystery"],
  ["Glass Onion: A Knives Out Mystery", 2022, "Mystery"],
  ["Se7en", 1995, "Thriller"],
  ["Gone Girl", 2014, "Thriller"],
  ["Shutter Island", 2010, "Thriller"],
  ["Memento", 2000, "Thriller"],
  ["Prisoners", 2013, "Thriller"],
  ["The Silence of the Lambs", 1991, "Thriller"],
  ["Parasite", 2019, "Thriller"],
  ["No Country for Old Men", 2007, "Thriller"],
  ["Psycho", 1960, "Horror"],
  ["The Shining", 1980, "Horror"],
  ["The Exorcist", 1973, "Horror"],
  ["Halloween", 1978, "Horror"],
  ["Scream", 1996, "Horror"],
  ["The Sixth Sense", 1999, "Thriller"],
  ["Get Out", 2017, "Horror"],
  ["A Quiet Place", 2018, "Horror"],
  ["It", 2017, "Horror"],
  ["The Conjuring", 2013, "Horror"],
  ["Hereditary", 2018, "Horror"],
  ["Jaws 2", 1978, "Thriller"],
  ["Pretty Woman", 1990, "Romance"],
  ["Notting Hill", 1999, "Romance"],
  ["Love Actually", 2003, "Romance"],
  ["The Notebook", 2004, "Romance"],
  ["When Harry Met Sally...", 1989, "Romance"],
  ["Dirty Dancing", 1987, "Romance"],
  ["Crazy Rich Asians", 2018, "Romance"],
  ["Pride & Prejudice", 2005, "Romance"],
  ["The Devil Wears Prada", 2006, "Comedy"],
  ["Legally Blonde", 2001, "Comedy"],
  ["Clueless", 1995, "Comedy"],
  ["Napoleon Dynamite", 2004, "Comedy"],
  ["Hot Fuzz", 2007, "Comedy"],
  ["Shaun of the Dead", 2004, "Comedy"],
  ["Monty Python and the Holy Grail", 1975, "Comedy"],
  ["Airplane!", 1980, "Comedy"],
  ["Dumb and Dumber", 1994, "Comedy"],
  ["Happy Gilmore", 1996, "Comedy"],
  ["Zoolander", 2001, "Comedy"],
  ["Tropic Thunder", 2008, "Comedy"],
  ["Free Guy", 2021, "Comedy"],
  ["The Grand Budapest Hotel", 2014, "Comedy"],
  ["Little Miss Sunshine", 2006, "Comedy"],
  ["The Holdovers", 2023, "Comedy"],
  ["Green Book", 2018, "Drama"],
  ["Michael", 2026, "Drama"],
  ["Dune: Part Three", 2026, "Sci-Fi"],
  ["Coyote vs. Acme", 2026, "Comedy"],
  ["PAW Patrol: The Dino Movie", 2026, "Animation"],
  ["Toy Story 5", 2026, "Animation"],
  ["The Cat in the Hat", 2026, "Animation"],
  ["Backrooms", 2026, "Horror"],
  ["Disclosure Day", 2026, "Sci-Fi"],
  ["The Sheep Detectives", 2026, "Comedy"],
  ["The Hunger Games: Sunrise on the Reaping", 2026, "Sci-Fi"],
  ["Hexed", 2026, "Animation"],
  ["The Super Mario Galaxy Movie", 2026, "Animation"],
  ["GOAT", 2026, "Animation"],
  ["Project Hail Mary", 2026, "Sci-Fi"],
  ["Avengers: Doomsday", 2026, "Action"],
  ["Moana (Live Action)", 2026, "Family"],
  ["The Odyssey", 2026, "Adventure"],
  ["The Devil Wears Prada 2", 2026, "Comedy"],
  ["Heart of the Beast", 2026, "Drama"],
  ["Spider-Man: Brand New Day", 2026, "Action"],
  ["Star Wars: The Mandalorian & Grogu", 2026, "Sci-Fi"],
  ["Minions & Monsters", 2026, "Animation"],
  ["Hoppers", 2026, "Animation"],
  ["Masters of the Universe", 2026, "Action"]
];

/* ---------- helpers ---------- */
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function norm(s){return String(s||"").toLowerCase().replace(/\(\s*\d{4}\s*\)/g,"").replace(/^the\s+/,"").replace(/[^a-z0-9]+/g," ").trim();}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
function fmt(n){return (Math.round(n*10)/10).toFixed(1);}
function clamp(v){v=Number(v);if(!isFinite(v))return null;return Math.max(0,Math.min(MAX,v));}
function toast(msg){var t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);setTimeout(function(){t.remove();},2600);}
function thisYear(){return String(new Date().getFullYear());}
function overall(r){var s=0,n=0;CRITERIA.forEach(function(c){var v=r.scores[c.key];if(typeof v==="number"){s+=v;n++;}});return n?s/n:0;}

/* ---------- in-page dialog (no browser pop-ups) ---------- */
var dlgQueue=Promise.resolve();
function ask(opts){
  var run=function(){return new Promise(function(resolve){
    var m=$("dlgModal"),inp=$("dlgInput"),ok=$("dlgOk"),cancel=$("dlgCancel");
    $("dlgMsg").textContent=opts.msg;
    ok.textContent=opts.ok||"OK";ok.className=opts.danger?"danger":"pri";
    var isText=typeof opts.input==="string";
    inp.classList.toggle("hidden",!isText);if(isText)inp.value=opts.input;
    m.classList.remove("hidden");(isText?inp:ok).focus();
    function done(v){m.classList.add("hidden");ok.onclick=cancel.onclick=inp.onkeydown=m.onclick=null;resolve(v);}
    ok.onclick=function(){done(isText?inp.value:true);};
    cancel.onclick=function(){done(isText?null:false);};
    m.onclick=function(e){if(e.target===m)done(isText?null:false);};
    inp.onkeydown=function(e){if(e.key==="Enter")done(inp.value);};
  });};
  var p=dlgQueue.then(run);dlgQueue=p.catch(function(){});return p;
}

/* ---------- state ---------- */
function defaultState(){
  return {version:12,seasons:[thisYear()],currentSeason:thisYear(),viewSeason:thisYear(),
    movies:DEFAULT_MOVIES.map(function(m){return {title:m[0],year:m[1],genre:m[2],custom:false};}),
    ratings:[],reviewer:"",migrationChecked:false,bingoMarks:{}};
}
var S;
function load(){
  try{var raw=localStorage.getItem(STORE_KEY);if(raw){S=JSON.parse(raw);}}catch(e){S=null;}
  if(!S||!Array.isArray(S.ratings)){S=defaultState();}
  if(!Array.isArray(S.seasons)||!S.seasons.length)S.seasons=[thisYear()];
  if(S.seasons.indexOf(S.currentSeason)<0)S.currentSeason=S.seasons[S.seasons.length-1];
  if(S.viewSeason!==ALL&&S.seasons.indexOf(S.viewSeason)<0)S.viewSeason=S.currentSeason;
  if(!Array.isArray(S.movies))S.movies=defaultState().movies;
  if(!S.bingoMarks||typeof S.bingoMarks!=="object")S.bingoMarks={};
  // Add any built-in catalog movies this saved data doesn't have yet (new versions ship more movies)
  var added=0;
  DEFAULT_MOVIES.forEach(function(m){var f=findMovie(m[0]);if(!f){S.movies.push({title:m[0],year:m[1],genre:m[2],custom:false});added++;}else{if(!f.year){f.year=m[1];added++;}if(!f.genre){f.genre=m[2];added++;}}});
  if(added)save();
}
function save(){try{localStorage.setItem(STORE_KEY,JSON.stringify(S));}catch(e){toast("⚠️ Could not save (storage full or blocked)");}}
function addSeason(name){
  name=String(name||"").trim().slice(0,30);if(!name)return false;
  if(name===ALL)return false;
  if(S.seasons.indexOf(name)<0)S.seasons.push(name);
  S.currentSeason=name;S.viewSeason=name;return true;
}
function nextSeasonName(){
  var nums=S.seasons.map(function(s){return parseInt(s,10);}).filter(function(n){return isFinite(n)&&n>1900;});
  if(nums.length)return String(Math.max.apply(null,nums)+1);
  return "Season "+(S.seasons.length+1);
}
function findMovie(title){var n=norm(title);for(var i=0;i<S.movies.length;i++){if(norm(S.movies[i].title)===n)return S.movies[i];}return null;}
function ensureMovie(title,year){
  var m=findMovie(title);if(m)return m.title;
  var clean=String(title).replace(/\(\s*(\d{4})\s*\)/,function(_,y){year=year||Number(y);return "";}).trim();
  m=findMovie(clean);if(m)return m.title;
  S.movies.push({title:clean,year:year||"",genre:"",custom:true});return clean;
}
function upsertRating(r){
  // same movie + same reviewer + same season replaces the older entry
  var key=norm(r.title)+"|"+String(r.reviewer).toLowerCase().trim()+"|"+r.season;
  for(var i=0;i<S.ratings.length;i++){
    var o=S.ratings[i];
    if(norm(o.title)+"|"+String(o.reviewer).toLowerCase().trim()+"|"+o.season===key){r.id=o.id;S.ratings[i]=r;return "updated";}
  }
  S.ratings.push(r);return "added";
}
function viewRatings(){return S.viewSeason===ALL?S.ratings:S.ratings.filter(function(r){return r.season===S.viewSeason;});}
function seasonLabel(){return S.viewSeason===ALL?"(All Seasons)":"(Season "+S.viewSeason+")";}

/* ---------- share text ---------- */
function shareText(r){
  var m=findMovie(r.title);var t=r.title+(m&&m.year?" ("+m.year+")":"");
  var lines=["🎬 MOVIE RATING","Movie: "+t,"Reviewer: "+r.reviewer,"Season: "+r.season];
  CRITERIA.forEach(function(c){lines.push(c.label+": "+r.scores[c.key]+"/"+MAX);});
  lines.push("Overall: "+fmt(overall(r))+"/"+MAX);
  if(r.comment)lines.push("Comments: "+r.comment);
  lines.push("— Movie Rating App");
  return lines.join("\n");
}

/* ---------- paste parser ---------- */
function matchCriterion(label){
  var l=label.toLowerCase().replace(/[^a-z& ]+/g," ").replace(/\s+/g," ").trim();
  for(var i=0;i<CRITERIA.length;i++){
    var c=CRITERIA[i];
    if(c.label.toLowerCase()===l)return c.key;
    for(var j=0;j<c.alias.length;j++){if(l===c.alias[j])return c.key;}
  }
  for(i=0;i<CRITERIA.length;i++){for(j=0;j<CRITERIA[i].alias.length;j++){if(l.indexOf(CRITERIA[i].alias[j])>=0)return CRITERIA[i].key;}}
  return null;
}
function parseScore(v){
  var m=String(v).match(/(\d+(?:[.,]\d+)?)\s*(?:\/\s*(\d+(?:[.,]\d+)?)|out of\s*(\d+))?/i);
  if(!m)return null;
  var n=parseFloat(m[1].replace(",","."));var d=m[2]||m[3];
  if(d){d=parseFloat(String(d).replace(",","."));if(d>0&&d!==MAX)n=n*MAX/d;}
  else{var stars=(String(v).match(/★|⭐/g)||[]).length;if(!n&&stars)n=stars*MAX/5;}
  n=clamp(Math.round(n*10)/10);return n;
}
var TITLE_RE=/^(?:movie|title|film|movie title)\s*[:=\-–]\s*(.+)$/i;
var REV_RE=/^(?:reviewer|reviewed by|rated by|name|from|by|initials|rater|critic)\s*[:=\-–]\s*(.+)$/i;
var SEASON_RE=/^(?:season|tag)\s*[:=\-–]\s*(.+)$/i;
var COMMENT_RE=/^(?:comments?|notes?|review|thoughts)\s*[:=\-–]\s*(.*)$/i;
var OVERALL_RE=/^(?:overall|total|average|avg|final)\b/i;
var SIGNOFF_RE=/^(?:—|--)\s*movie rating app|^sent from/i;
function parsePaste(text){
  var lines=String(text||"").replace(/\r/g,"").split("\n");
  var blocks=[],cur=null,inComment=false;
  function start(){cur={title:"",reviewer:"",season:"",scores:{},comment:""};blocks.push(cur);inComment=false;}
  lines.forEach(function(raw){
    var line=raw.replace(/^[\s>*•\-]+/,"").replace(/\*\*/g,"").trim();
    if(!line){inComment=false;return;}
    if(/^movie rating:?$/i.test(line.replace(/\uD83C\uDFAC/g,"").trim())){start();return;}
    if(SIGNOFF_RE.test(line)){inComment=false;return;}
    var m;
    if((m=line.match(TITLE_RE))){if(!cur||cur.title)start();cur.title=m[1].replace(/^["“]|["”]$/g,"").trim();return;}
    if(!cur)start();
    if((m=line.match(REV_RE))){cur.reviewer=m[1].trim().slice(0,30);inComment=false;return;}
    if((m=line.match(SEASON_RE))){cur.season=m[1].trim().slice(0,30);inComment=false;return;}
    if((m=line.match(COMMENT_RE))){cur.comment=m[1].trim();inComment=true;return;}
    if(OVERALL_RE.test(line)){inComment=false;return;}
    var kv=line.match(/^([^:=\d]{2,40})\s*[:=\-–]\s*(.+)$/);
    if(kv){var k=matchCriterion(kv[1]);var sc=k?parseScore(kv[2]):null;if(k&&sc!==null){cur.scores[k]=sc;inComment=false;return;}}
    if(inComment){cur.comment+=(cur.comment?" ":"")+line;return;}
    if(!cur.title&&line.indexOf("\uD83C\uDFAC")===0){cur.title=line.replace(/\uD83C\uDFAC/g,"").trim();}
  });
  return blocks.filter(function(b){return Object.keys(b.scores).length>0;});
}

/* ---------- legacy / backup import ---------- */
function pick(o,keys){for(var i=0;i<keys.length;i++){var k=keys[i];if(o[k]!=null&&o[k]!=="")return o[k];}return null;}
function normalizeRating(o,fallbackSeason){
  if(!o||typeof o!=="object")return null;
  var title=pick(o,["title","movie","movieTitle","film","movieName"]);
  if(title&&typeof title==="object")title=title.title||title.name;
  if(!title)return null;
  var reviewer=pick(o,["reviewer","initials","user","userName","by","rater","contributor","author","person","friend","name"]);
  if(reviewer===title)reviewer=null;
  var src=(o.scores&&typeof o.scores==="object")?o.scores:(o.ratings&&typeof o.ratings==="object"&&!Array.isArray(o.ratings))?o.ratings:(o.criteria&&typeof o.criteria==="object")?o.criteria:o;
  var scores={},found=0;
  Object.keys(src).forEach(function(k){
    var key=matchCriterion(k.replace(/([a-z])([A-Z])/g,"$1 $2"));
    if(key&&scores[key]==null){var v=typeof src[k]==="number"?clamp(src[k]):parseScore(src[k]);if(v!==null){scores[key]=v;found++;}}
  });
  if(Array.isArray(src)){src.forEach(function(v,i){if(CRITERIA[i]){scores[CRITERIA[i].key]=clamp(v);found++;}});}
  if(!found)return null;
  return {id:o.id||uid(),title:String(title).trim(),reviewer:String(reviewer||"?").trim().slice(0,30),scores:scores,
    comment:String(pick(o,["comment","comments","notes","note","review"])||"").slice(0,1000),
    season:String(o.season||o.tag||fallbackSeason),date:o.date||o.timestamp||o.createdAt||new Date().toISOString()};
}
function findRatingArrays(obj,depth,out){
  if(depth>4||!obj||typeof obj!=="object")return;
  if(Array.isArray(obj)){
    var n=0;obj.slice(0,20).forEach(function(x){if(normalizeRating(x,"x"))n++;});
    if(n>0){out.ratings.push(obj);return;}
    var mv=obj.filter(function(x){return x&&typeof x==="object"&&(x.title||x.name)&&!normalizeRating(x,"x");});
    if(mv.length&&mv.length===obj.length)out.movies.push(obj);
    return;
  }
  Object.keys(obj).forEach(function(k){findRatingArrays(obj[k],depth+1,out);});
}
function importData(obj,fallbackSeason){
  var res={ratings:0,updated:0,movies:0,seasons:0};
  if(obj&&obj.version===12&&Array.isArray(obj.ratings)){ // full v12 backup
    (obj.seasons||[]).forEach(function(s){if(S.seasons.indexOf(s)<0){S.seasons.push(s);res.seasons++;}});
  }
  if(obj&&obj.bingoMarks&&typeof obj.bingoMarks==="object"){
    Object.keys(obj.bingoMarks).forEach(function(k){var m=obj.bingoMarks[k];if(!m||!Array.isArray(m.seen))return;
      var cur=S.bingoMarks[k]||{name:m.name||k,seen:[]};m.seen.forEach(function(t){if(typeof t==="string"&&cur.seen.indexOf(t)<0)cur.seen.push(t);});S.bingoMarks[k]=cur;});
  }
  var out={ratings:[],movies:[]};findRatingArrays(obj,0,out);
  out.movies.forEach(function(arr){arr.forEach(function(m){
    var t=m.title||m.name;if(t&&!findMovie(t)){S.movies.push({title:String(t).trim(),year:m.year||"",genre:m.genre||"",custom:true});res.movies++;}
  });});
  out.ratings.forEach(function(arr){arr.forEach(function(x){
    var r=normalizeRating(x,fallbackSeason);if(!r)return;
    r.title=ensureMovie(r.title);
    CRITERIA.forEach(function(c){if(typeof r.scores[c.key]!=="number")r.scores[c.key]=null;});
    if(S.seasons.indexOf(r.season)<0){S.seasons.push(r.season);res.seasons++;}
    if(upsertRating(r)==="updated")res.updated++;else res.ratings++;
  });});
  return res;
}
function checkLegacy(){
  if(S.migrationChecked)return;
  var found=[];
  try{
    for(var i=0;i<localStorage.length;i++){
      var k=localStorage.key(i);if(k===STORE_KEY)continue;
      var v;try{v=JSON.parse(localStorage.getItem(k));}catch(e){continue;}
      var out={ratings:[],movies:[]};findRatingArrays(v,0,out);
      var n=out.ratings.reduce(function(a,arr){return a+arr.length;},0);
      if(n)found.push({key:k,data:v,count:n});
    }
  }catch(e){}
  if(!found.length){S.migrationChecked=true;save();return;}
  var total=found.reduce(function(a,f){return a+f.count;},0);
  var b=$("migrateBanner");b.classList.remove("hidden");
  b.innerHTML="📦 Found <b>"+total+"</b> rating(s) saved by an earlier version of this app. Import them into season <b>"+esc(S.currentSeason)+"</b>?"+
    "<div class='row mt6'><button class='pri sm' id='migYes'>Import</button><button class='sm' id='migNo'>No thanks</button></div>";
  $("migYes").onclick=function(){
    var tot={ratings:0,updated:0,movies:0};
    found.forEach(function(f){var r=importData(f.data,S.currentSeason);tot.ratings+=r.ratings;tot.updated+=r.updated;tot.movies+=r.movies;});
    S.migrationChecked=true;save();b.classList.add("hidden");renderAll();
    toast("Imported "+tot.ratings+" rating(s)"+(tot.movies?", "+tot.movies+" movie(s)":""));
  };
  $("migNo").onclick=function(){S.migrationChecked=true;save();b.classList.add("hidden");};
}

/* ---------- rendering ---------- */
function renderSeasonSel(){
  var sel=$("seasonSel");
  sel.innerHTML=S.seasons.map(function(s){return "<option value='"+esc(s)+"'>📅 "+esc(s)+(s===S.currentSeason?" ✓":"")+"</option>";}).join("")+
    "<option value='"+ALL+"'>📚 All Seasons</option>";
  sel.value=S.viewSeason;
  $("pasteSeason").innerHTML=S.seasons.map(function(s){return "<option>"+esc(s)+"</option>";}).join("");
  $("pasteSeason").value=S.currentSeason;
}
function renderRate(){
  $("rateSeasonNote").innerHTML="New ratings go to season <b>"+esc(S.currentSeason)+"</b>"+(S.viewSeason===ALL?" (you are viewing All Seasons)":"");
  $("movieList").innerHTML=S.movies.slice().sort(function(a,b){return a.title.localeCompare(b.title);}).map(function(m){return "<option value='"+esc(m.title)+"'>"+(m.year?esc(m.year):"")+"</option>";}).join("");
  if(!$("sliders").children.length){
    $("sliders").innerHTML=CRITERIA.map(function(c){
      return "<div class='slider'><span>"+esc(c.label)+"</span><input type='range' min='1' max='"+MAX+"' step='1' value='"+Math.ceil(MAX/2)+"' id='s_"+c.key+"' aria-label='"+esc(c.label)+"'><b id='v_"+c.key+"'>"+Math.ceil(MAX/2)+"</b></div>";
    }).join("");
    CRITERIA.forEach(function(c){$("s_"+c.key).oninput=function(){$("v_"+c.key).textContent=this.value;};});
  }
  if(!$("rReviewer").value)$("rReviewer").value=S.reviewer||"";
}
function aggregate(list){
  var map={};
  list.forEach(function(r){
    var k=norm(r.title);if(!map[k])map[k]={title:r.title,ratings:[]};map[k].ratings.push(r);
  });
  return Object.keys(map).map(function(k){
    var g=map[k];var crit={};
    CRITERIA.forEach(function(c){var vals=g.ratings.map(function(r){return r.scores[c.key];}).filter(function(v){return typeof v==="number";});crit[c.key]=vals.length?vals.reduce(function(a,b){return a+b;},0)/vals.length:null;});
    var ov=g.ratings.reduce(function(a,r){return a+overall(r);},0)/g.ratings.length;
    var m=findMovie(g.title);
    return {title:g.title,year:m?m.year:"",genre:m?m.genre:"",count:g.ratings.length,overall:ov,crit:crit,ratings:g.ratings};
  });
}
function renderAvg(){
  var min=Number($("aMin").value)||1;
  var q=norm($("aSearch").value);
  var groups=aggregate(viewRatings()).filter(function(g){return g.count>=min;});
  $("lbSeason").textContent=seasonLabel()+(min>1?" · "+min+"+ ratings":"");
  var top=groups.slice().sort(function(a,b){return b.overall-a.overall||b.count-a.count;}).slice(0,5);
  var medals=["🥇","🥈","🥉","4","5"];
  $("leaderboard").innerHTML=top.length?top.map(function(g,i){
    return "<div class='lb-row'><div class='rank'>"+medals[i]+"</div><div class='bar'><i data-w='"+(g.overall/MAX*100)+"'></i><span>"+esc(g.title)+" · "+g.count+" rating"+(g.count>1?"s":"")+"</span></div><div class='score'>"+fmt(g.overall)+"</div></div>";
  }).join(""):"<div class='empty'>"+(viewRatings().length?"No movies have "+min+"+ ratings yet.":"No ratings yet this season. Rate a movie in tab 1!")+"</div>";

  var shown=groups.filter(function(g){return !q||norm(g.title).indexOf(q)>=0;});
  var sort=$("aSort").value;
  shown.sort(function(a,b){
    if(sort==="low")return a.overall-b.overall;
    if(sort==="count")return b.count-a.count||b.overall-a.overall;
    if(sort==="az")return a.title.localeCompare(b.title);
    return b.overall-a.overall||b.count-a.count;
  });
  $("movieCards").innerHTML=shown.length?shown.map(function(g){
    var crit=CRITERIA.map(function(c){var v=g.crit[c.key];return "<div class='mini'><span>"+esc(c.label)+"</span><div class='bar'><i data-w='"+(v==null?0:v/MAX*100)+"'></i></div><span>"+(v==null?"–":fmt(v))+"</span></div>";}).join("");
    var revs=g.ratings.slice().sort(function(a,b){return overall(b)-overall(a);}).map(function(r){
      return "<div class='rev'><b>"+esc(r.reviewer)+"</b> · "+fmt(overall(r))+(S.viewSeason===ALL?" <span class='pill'>"+esc(r.season)+"</span>":"")+(r.comment?"<div class='mut'>“"+esc(r.comment)+"”</div>":"")+"</div>";
    }).join("");
    return "<div class='card mcard'><div class='top'><div><h3>"+esc(g.title)+"</h3>"+(g.year?"<span class='pill'>"+esc(g.year)+"</span>":"")+(g.genre?"<span class='pill'>"+esc(g.genre)+"</span>":"")+"<span class='pill'>"+g.count+" rating"+(g.count>1?"s":"")+"</span></div><div class='big'>"+fmt(g.overall)+"</div></div><div class='mt8'>"+crit+"</div><details class='mt6'><summary class='mut'>Reviews ("+g.count+")</summary>"+revs+"</details></div>";
  }).join(""):"<div class='card empty'>No movies match.</div>";
  applyWidths();
}
function applyWidths(){document.querySelectorAll("i[data-w]").forEach(function(el){el.style.width=Math.max(0,Math.min(100,Number(el.dataset.w)||0))+"%";});}
function renderAll_(){
  $("allSeason").textContent=seasonLabel();
  var q=$("allSearch").value.toLowerCase().trim();
  var list=viewRatings().filter(function(r){return !q||r.title.toLowerCase().indexOf(q)>=0||String(r.reviewer).toLowerCase().indexOf(q)>=0;})
    .sort(function(a,b){return String(b.date).localeCompare(String(a.date));});
  $("allList").innerHTML=list.length?list.map(function(r){
    return "<div class='list-item'><div><b>"+esc(r.title)+"</b> <span class='score'>"+fmt(overall(r))+"</span><div class='mut'>"+esc(r.reviewer)+" · "+esc(r.season)+(r.comment?" · “"+esc(r.comment.length>60?r.comment.slice(0,60)+"…":r.comment)+"”":"")+"</div></div>"+
      "<div class='row'><button class='sm' data-share='"+esc(r.id)+"'>📤</button><button class='sm' data-edit='"+esc(r.id)+"'>✏️</button><button class='sm danger' data-del='"+esc(r.id)+"'>✕</button></div></div>";
  }).join(""):"<div class='empty'>No ratings "+esc(seasonLabel())+".</div>";
}
function renderDb(){
  var q=norm($("dbSearch").value);
  var counts={};S.ratings.forEach(function(r){var k=norm(r.title);counts[k]=(counts[k]||0)+1;});
  var list=S.movies.filter(function(m){return !q||norm(m.title).indexOf(q)>=0;}).sort(function(a,b){return a.title.localeCompare(b.title);});
  $("dbCount").textContent="("+S.movies.length+" movies)";
  $("dbList").innerHTML=list.map(function(m){
    var c=counts[norm(m.title)]||0;
    return "<div class='list-item'><div><b>"+esc(m.title)+"</b> <span class='mut'>"+esc(m.year||"")+(m.genre?" · "+esc(m.genre):"")+(c?" · "+c+" rating"+(c>1?"s":""):"")+(m.custom?" · added":"")+"</span></div>"+
      "<div class='row'><button class='sm' data-rate='"+esc(m.title)+"'>⭐ Rate</button>"+(m.custom?"<button class='sm danger' data-mdel='"+esc(m.title)+"'>✕</button>":"")+"</div></div>";
  }).join("")||"<div class='empty'>No movies found.</div>";
}
function renderAll(){renderSeasonSel();renderRate();renderAvg();renderAll_();renderDb();renderBingo();}

/* ---------- tabs ---------- */
function showTab(name){
  document.querySelectorAll(".tab").forEach(function(t){t.classList.toggle("on",t.dataset.tab===name);});
  ["rate","avg","all","db","bingo"].forEach(function(n){$("tab-"+n).classList.toggle("hidden",n!==name);});
  window.scrollTo(0,0);
}
document.querySelectorAll(".tab").forEach(function(t){t.onclick=function(){showTab(t.dataset.tab);};});

/* ---------- rate actions ---------- */
var lastShared=null;
function resetForm(){
  $("rTitle").value="";$("rComment").value="";
  CRITERIA.forEach(function(c){$("s_"+c.key).value=Math.ceil(MAX/2);$("v_"+c.key).textContent=Math.ceil(MAX/2);});
}
$("clearForm").onclick=function(){resetForm();$("shareCard").classList.add("hidden");};
$("submitRating").onclick=function(){
  var reviewer=$("rReviewer").value.trim(),title=$("rTitle").value.trim();
  if(!reviewer){toast("Enter your name or initials");$("rReviewer").focus();return;}
  if(!title){toast("Pick a movie");$("rTitle").focus();return;}
  var scores={};CRITERIA.forEach(function(c){scores[c.key]=Number($("s_"+c.key).value);});
  var r={id:uid(),title:ensureMovie(title),reviewer:reviewer,scores:scores,comment:$("rComment").value.trim(),season:S.currentSeason,date:new Date().toISOString()};
  var how=upsertRating(r);S.reviewer=reviewer;save();
  lastShared=r;$("shareText").textContent=shareText(r);$("shareCard").classList.remove("hidden");
  resetForm();renderAll();
  toast(how==="updated"?"Updated your rating for "+r.title:"Saved rating for "+r.title);
  $("shareCard").scrollIntoView({behavior:"smooth"});
};
function copyText(txt){
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(function(){toast("Copied to clipboard");},function(){fallbackCopy(txt);});}
  else fallbackCopy(txt);
}
function fallbackCopy(txt){
  var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");toast("Copied to clipboard");}catch(e){toast("Select the text and copy it manually");}ta.remove();
}
function shareRating(r){
  var txt=shareText(r);
  if(navigator.share){navigator.share({title:"Movie rating: "+r.title,text:txt}).catch(function(){});}else copyText(txt);
}
$("copyShare").onclick=function(){if(lastShared)copyText(shareText(lastShared));};
$("nativeShare").onclick=function(){if(lastShared)shareRating(lastShared);};
$("emailShare").onclick=function(){if(lastShared)location.href="mailto:?subject="+encodeURIComponent("Movie rating: "+lastShared.title)+"&body="+encodeURIComponent(shareText(lastShared));};

/* ---------- averages / lists ---------- */
["aSearch","aSort","aMin"].forEach(function(id){$(id).addEventListener("input",renderAvg);$(id).addEventListener("change",renderAvg);});
$("allSearch").addEventListener("input",renderAll_);
$("dbSearch").addEventListener("input",renderDb);
$("allList").onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  var id=b.dataset.del||b.dataset.edit||b.dataset.share;
  var r=S.ratings.filter(function(x){return x.id===id;})[0];if(!r)return;
  if(b.dataset.share){shareRating(r);return;}
  if(b.dataset.del){ask({msg:"Delete "+r.reviewer+"'s rating of "+r.title+"?",ok:"Delete",danger:true}).then(function(y){if(!y)return;S.ratings=S.ratings.filter(function(x){return x.id!==id;});save();renderAll();toast("Deleted");});return;}
  if(b.dataset.edit){
    showTab("rate");$("rReviewer").value=r.reviewer;$("rTitle").value=r.title;$("rComment").value=r.comment||"";
    CRITERIA.forEach(function(c){var v=r.scores[c.key];if(typeof v==="number"){$("s_"+c.key).value=Math.round(v);$("v_"+c.key).textContent=Math.round(v);}});
    if(r.season!==S.currentSeason)toast("Saving will add this to season "+S.currentSeason);
    else toast("Edit and submit to update");
  }
};
$("dbList").onclick=function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.dataset.rate){showTab("rate");$("rTitle").value=b.dataset.rate;return;}
  if(b.dataset.mdel){
    var t=b.dataset.mdel;
    ask({msg:"Remove \""+t+"\" from the Movie DB? (Ratings are kept.)",ok:"Remove",danger:true}).then(function(y){if(!y)return;
    S.movies=S.movies.filter(function(m){return m.title!==t;});save();renderAll();});
  }
};
$("dbAdd").onclick=function(){
  var t=$("dbTitle").value.trim();if(!t){toast("Enter a title");return;}
  if(findMovie(t)){toast("Already in the Movie DB");return;}
  S.movies.push({title:t,year:Number($("dbYear").value)||"",genre:$("dbGenre").value.trim(),custom:true});
  save();$("dbTitle").value="";$("dbYear").value="";$("dbGenre").value="";renderAll();toast("Added "+t);
};

/* ---------- seasons ---------- */
$("seasonSel").onchange=function(){
  var v=this.value;if(v===ALL){S.viewSeason=ALL;}else{S.currentSeason=v;S.viewSeason=v;}
  save();renderAll();
};
function promptNewSeason(){
  return ask({msg:"Name for the new season (e.g. 2027, Summer 2027):",input:nextSeasonName(),ok:"Start Season"}).then(function(name){
    if(name===null)return false;
    name=name.trim();if(!name){toast("Season name can't be empty");return false;}
    if(S.seasons.indexOf(name)>=0){S.currentSeason=name;S.viewSeason=name;save();renderAll();toast("Switched to season "+name);return true;}
    if(!addSeason(name)){toast("Invalid season name");return false;}
    save();renderAll();toast("🆕 Season "+name+" started. Earlier seasons are kept.");return true;
  });
}
$("newSeasonBtn").onclick=promptNewSeason;


/* ---------- 2026 Movie Bingo ---------- */
// Card order exactly as the club's "2026 MOVIE BINGO" card; index 12 is the free space.
var BINGO_TITLE="2026 Movie Bingo";
var BINGO=[
  ["Michael","Michael"],["Dune: Part Three","Dune: Part Three"],["Coyote vs. Acme","Coyote vs. Acme"],["PAW Patrol: The Dino Movie","PAW Patrol: The Dino Movie"],["Toy Story 5","Toy Story 5"],
  ["The Cat in the Hat","The Cat in the Hat"],["Backrooms","Backrooms"],["Disclosure Day","Disclosure Day"],["The Sheep Detectives","The Sheep Detectives"],["The Hunger Games: Sunrise on the Reaping","The Hunger Games: Sunrise on the Reaping"],
  ["Hexed","Hexed"],["The Super Mario Galaxy Movie","The Super Mario Galaxy Movie"],null,["GOAT","GOAT"],["Project Hail Mary","Project Hail Mary"],
  ["Avengers: Doomsday","Avengers: Doomsday"],["Moana","Moana (Live Action)"],["The Odyssey","The Odyssey"],["The Devil Wears Prada 2","The Devil Wears Prada 2"],["Heart of the Beast","Heart of the Beast"],
  ["Spider-Man: Brand New Day","Spider-Man: Brand New Day"],["Star Wars: The Mandalorian & Grogu","Star Wars: The Mandalorian & Grogu"],["Minions & Monsters","Minions & Monsters"],["Hoppers","Hoppers"],["Masters of the Universe","Masters of the Universe"]
];
var BINGO_LINES=(function(){var L=[],r,c;for(r=0;r<5;r++){L.push([0,1,2,3,4].map(function(c){return r*5+c;}));}
  for(c=0;c<5;c++){L.push([0,1,2,3,4].map(function(r){return r*5+c;}));}
  L.push([0,6,12,18,24]);L.push([4,8,12,16,20]);return L;})();
var CLUB="__club__";
var bingoView=null,bingoViewPicked=false; // reviewer key, or CLUB
function pkey(name){return String(name||"").trim().toLowerCase();}
function bingoIndexFor(title){
  var n=norm(title);
  for(var i=0;i<BINGO.length;i++){if(BINGO[i]&&(norm(BINGO[i][1])===n))return i;}
  return -1;
}
function bingoIndexLoose(title){ // for pasted text: also accept the card's short label (e.g. "Moana")
  var i=bingoIndexFor(title);if(i>=0)return i;var n=norm(title);
  for(var k=0;k<BINGO.length;k++){if(BINGO[k]&&norm(BINGO[k][0])===n)return k;}
  return -1;
}
function bingoPlayers(){
  var map={};
  S.ratings.forEach(function(r){if(bingoIndexFor(r.title)>=0){var k=pkey(r.reviewer);if(k&&!map[k])map[k]=r.reviewer;}});
  Object.keys(S.bingoMarks).forEach(function(k){var m=S.bingoMarks[k];if(m&&m.seen&&m.seen.length&&!map[k])map[k]=m.name||k;});
  if(S.reviewer){var me=pkey(S.reviewer);if(!map[me])map[me]=S.reviewer;}
  return Object.keys(map).sort().map(function(k){return {key:k,name:map[k]};});
}
function seenSet(key){ // index -> "rated" | "marked"
  var s={};
  S.ratings.forEach(function(r){if(pkey(r.reviewer)===key){var i=bingoIndexFor(r.title);if(i>=0)s[i]="rated";}});
  var m=S.bingoMarks[key];if(m&&m.seen)m.seen.forEach(function(t){var i=bingoIndexFor(t);if(i>=0&&!s[i])s[i]="marked";});
  s[12]="free";return s;
}
function bingoLinesDone(s){return BINGO_LINES.filter(function(L){return L.every(function(i){return !!s[i];});});}
function renderBingo(){
  var players=bingoPlayers();
  var me=S.reviewer?pkey(S.reviewer):null;
  if(!bingoViewPicked||bingoView===null||(bingoView!==CLUB&&!players.some(function(p){return p.key===bingoView;})))bingoView=me||CLUB;
  $("bingoWho").innerHTML=players.map(function(p){return "<option value='"+esc(p.key)+"'>"+(p.key===me?"🙋 Me ("+esc(p.name)+")":"👤 "+esc(p.name))+"</option>";}).join("")+"<option value='"+CLUB+"'>👥 Whole club</option>";
  $("bingoWho").value=bingoView;
  var club=bingoView===CLUB, cells=$("bingoGrid"), html="", s=null, who={}, done=[];
  if(club){
    players.forEach(function(p){var ss=seenSet(p.key);Object.keys(ss).forEach(function(i){if(i!=="12"){(who[i]=who[i]||[]).push(p.name);}});});
  }else{s=seenSet(bingoView);done=bingoLinesDone(s);}
  var win={};done.forEach(function(L){L.forEach(function(i){win[i]=1;});});
  for(var i=0;i<25;i++){
    if(!BINGO[i]){html+="<button class='bcell free"+(win[i]?" win":"")+"' data-b='12' disabled><span>⭐</span><span>Free Space</span></button>";continue;}
    var label=BINGO[i][0],lc=label.length>26?" long":"";
    if(club){
      var w=who[i]||[];
      html+="<button class='bcell"+lc+(w.length?" seen":"")+"' data-b='"+i+"'><span>"+esc(label)+"</span>"+(w.length?"<span class='bwho'>"+w.map(function(n){return esc(initials(n));}).join(" ")+"</span>":"")+"</button>";
    }else{
      var st=s[i];
      html+="<button class='bcell"+lc+(st?" seen":"")+(win[i]?" win":"")+"' data-b='"+i+"'><span>"+esc(label)+"</span>"+(st?"<span class='bmark'>"+(st==="rated"?"⭐ rated":"✓ seen")+"</span>":"")+"</button>";
    }
  }
  cells.innerHTML=html;
  var cnt=0;
  if(club){
    cnt=Object.keys(who).length;
    $("bingoStatus").innerHTML="The club has seen <b>"+cnt+"</b> of 24. Initials show who has seen each one.";
  }else{
    cnt=Object.keys(s).filter(function(k){return k!=="12";}).length;
    var name=(players.filter(function(p){return p.key===bingoView;})[0]||{}).name||"";
    $("bingoStatus").innerHTML=(done.length?"<span class='bingo-yay'>🎉 BINGO"+(done.length>1?" ×"+done.length:"")+"!</span> ":"")+esc(name)+" has seen <b>"+cnt+"</b> of 24."+(bingoView===me?" Tap a square to mark it seen. Rated movies are marked automatically.":"");
  }
  $("bingoShare").classList.toggle("hidden",club);
  $("bingoNoName").classList.toggle("hidden",!!me);
}
function initials(n){n=String(n).trim();if(n.length<=4)return n;var p=n.split(/\s+/);return (p.length>1?p[0][0]+p[p.length-1][0]:n.slice(0,2)).toUpperCase();}
function bingoText(key){
  var s=seenSet(key),name=(bingoPlayers().filter(function(p){return p.key===key;})[0]||{}).name||key;
  var seen=Object.keys(s).filter(function(k){return k!=="12";}).map(Number).sort(function(a,b){return a-b;}).map(function(i){return BINGO[i][0];});
  var done=bingoLinesDone(s).length;
  return ["🎯 MOVIE BINGO 2026","Player: "+name,"Seen ("+seen.length+"/24): "+seen.join(" | "),done?"BINGO lines: "+done:"","— Movie Rating App"].filter(Boolean).join("\n");
}
function parseBingo(text){
  if(!/movie bingo/i.test(text))return [];
  var out=[],cur=null;
  String(text).replace(/\r/g,"").split("\n").forEach(function(raw){
    var line=raw.replace(/\*\*/g,"").trim(),m;
    if(/movie bingo/i.test(line)){cur={player:"",seen:[]};out.push(cur);return;}
    if(!cur)return;
    if((m=line.match(/^player\s*[:=\-–]\s*(.+)$/i))){cur.player=m[1].trim().slice(0,30);return;}
    if((m=line.match(/^seen[^:]*:\s*(.*)$/i))){m[1].split(/\s*[|;]\s*/).forEach(function(t){var i=bingoIndexLoose(t);if(i>=0&&cur.seen.indexOf(i)<0)cur.seen.push(i);});}
  });
  return out.filter(function(b){return b.player&&b.seen.length;});
}
function applyBingo(b){
  var k=pkey(b.player);var m=S.bingoMarks[k]||{name:b.player,seen:[]};
  b.seen.forEach(function(i){var t=BINGO[i][1];if(m.seen.indexOf(t)<0)m.seen.push(t);});
  m.name=m.name||b.player;S.bingoMarks[k]=m;
}
$("bingoWho").onchange=function(){bingoView=this.value;bingoViewPicked=true;renderBingo();};
$("bingoGrid").onclick=function(e){
  var b=e.target.closest("button[data-b]");if(!b||b.disabled)return;
  var i=Number(b.dataset.b);if(!BINGO[i])return;
  if(bingoView===CLUB){var w=[];bingoPlayers().forEach(function(p){if(seenSet(p.key)[i])w.push(p.name);});toast(BINGO[i][0]+": "+(w.length?w.join(", "):"nobody yet"));return;}
  var me=S.reviewer?pkey(S.reviewer):null;
  if(!me){toast("Enter your name on tab 1 first");return;}
  if(bingoView!==me){toast("You can only mark your own card");return;}
  var s=seenSet(me);
  if(s[i]==="rated"){toast("You rated this one, so it stays marked");return;}
  var m=S.bingoMarks[me]||{name:S.reviewer,seen:[]};var t=BINGO[i][1],at=m.seen.indexOf(t);
  if(at>=0)m.seen.splice(at,1);else m.seen.push(t);
  S.bingoMarks[me]=m;save();
  var before=bingoLinesDone(s).length;renderBingo();
  var after=bingoLinesDone(seenSet(me)).length;
  if(after>before)toast("🎉 BINGO!");
};
$("bingoShareBtnNative").onclick=function(){
  var key=bingoView;if(key===CLUB)return;var txt=bingoText(key);
  if(navigator.share){navigator.share({title:"My Movie Bingo",text:txt}).catch(function(){});}else copyText(txt);
};
$("bingoCopy").onclick=function(){if(bingoView!==CLUB)copyText(bingoText(bingoView));};

/* ---------- paste modal ---------- */
var parsed=[],parsedBingo=[];
function openPaste(){$("pasteText").value="";$("pastePreview").innerHTML="";$("pasteImport").classList.add("hidden");renderSeasonSel();$("pasteModal").classList.remove("hidden");$("pasteText").focus();}
$("pasteBtn").onclick=openPaste;
$("pasteCancel").onclick=function(){$("pasteModal").classList.add("hidden");};
$("pasteParse").onclick=function(){
  var txt=$("pasteText").value;
  // A pasted JSON backup also works here
  var t=txt.trim();
  if(t[0]==="{"||t[0]==="["){try{var obj=JSON.parse(t);var res=importData(obj,$("pasteSeason").value);save();renderAll();$("pasteModal").classList.add("hidden");toast("Imported "+res.ratings+" rating(s), updated "+res.updated);return;}catch(e){}}
  parsed=parsePaste(txt);parsedBingo=parseBingo(txt);
  var bingoHtml=parsedBingo.map(function(b){return "<div class='note'>🎯 <b>Bingo card for "+esc(b.player)+"</b>: "+b.seen.length+" of 24 seen<br><span class='mut'>"+esc(b.seen.map(function(i){return BINGO[i][0];}).join(", "))+"</span></div>";}).join("");
  if(!parsed.length&&parsedBingo.length){$("pastePreview").innerHTML=bingoHtml;$("pasteImport").textContent="Import bingo card"+(parsedBingo.length>1?"s":"");$("pasteImport").classList.remove("hidden");return;}
  if(!parsed.length){$("pastePreview").innerHTML="<div class='note bad'>Couldn't find a rating. Make sure the text has a line like <b>Movie: Title</b> and score lines like <b>Story: 8/10</b>.</div>";$("pasteImport").classList.add("hidden");return;}
  var anyValid=false;
  $("pastePreview").innerHTML=parsed.map(function(p,i){
    var missing=CRITERIA.filter(function(c){return typeof p.scores[c.key]!=="number";}).map(function(c){return c.label;});
    var ok=p.title&&Object.keys(p.scores).length>0;if(ok)anyValid=true;
    return "<div class='note'><b>"+(i+1)+". "+esc(p.title||"(no title)")+"</b> by "+esc(p.reviewer||"?")+(p.season?" <span class='pill'>season "+esc(p.season)+"</span>":"")+"<br>"+
      CRITERIA.map(function(c){return esc(c.label)+": "+(typeof p.scores[c.key]==="number"?p.scores[c.key]:"–");}).join(" · ")+
      (p.comment?"<br><span class='mut'>“"+esc(p.comment)+"”</span>":"")+
      (!ok?"<br><span class='bad'>Will be skipped (needs a title and at least one score)</span>":missing.length?"<br><span class='mut'>Missing: "+esc(missing.join(", "))+"</span>":"<br><span class='ok'>✓ All 5 scores found</span>")+
      (!p.reviewer&&ok?"<br><span class='mut'>No reviewer name found, so it will be saved as \"Friend\"</span>":"")+"</div>";
  }).join("");
  var target=$("pasteSeason").value;
  var hasOwnSeason=parsed.some(function(p){return p.season&&p.season!==target;});
  if(hasOwnSeason)$("pastePreview").innerHTML+="<div class='mut'>All ratings will be added to season <b>"+esc(target)+"</b> (change it above).</div>";
  $("pastePreview").innerHTML+=bingoHtml;
  $("pasteImport").textContent="Import "+parsed.filter(function(p){return p.title&&Object.keys(p.scores).length;}).length+" rating(s)"+(parsedBingo.length?" + bingo":"");
  $("pasteImport").classList.toggle("hidden",!anyValid);
};
$("pasteImport").onclick=function(){
  var season=$("pasteSeason").value,added=0,updated=0;
  parsed.forEach(function(p){
    if(!p.title||!Object.keys(p.scores).length)return;
    var scores={};CRITERIA.forEach(function(c){scores[c.key]=typeof p.scores[c.key]==="number"?p.scores[c.key]:null;});
    var r={id:uid(),title:ensureMovie(p.title),reviewer:p.reviewer||"Friend",scores:scores,comment:p.comment||"",season:season,date:new Date().toISOString(),source:"paste"};
    if(upsertRating(r)==="updated")updated++;else added++;
  });
  parsedBingo.forEach(applyBingo);
  save();renderAll();$("pasteModal").classList.add("hidden");
  if(!added&&!updated&&parsedBingo.length){toast("Imported bingo card for "+parsedBingo.map(function(b){return b.player;}).join(", "));bingoView=CLUB;bingoViewPicked=true;renderBingo();showTab("bingo");return;}
  toast("Imported "+added+" rating(s)"+(updated?", updated "+updated:"")+(parsedBingo.length?" + bingo":""));showTab("avg");
};

/* ---------- reset modal ---------- */
function openReset(){
  var n=S.ratings.filter(function(r){return r.season===S.currentSeason;}).length;
  $("clearSeasonNote").innerHTML="Season <b>"+esc(S.currentSeason)+"</b> has "+n+" rating(s). <b>Clear Ratings</b> removes them and keeps the season. <b>Delete Season</b> removes the season too.";
  $("deleteSeason").disabled=S.seasons.length<2;
  $("resetModal").classList.remove("hidden");
}
$("resetBtn").onclick=openReset;
$("resetClose").onclick=function(){$("resetModal").classList.add("hidden");};
function backupJSON(){return JSON.stringify({app:"movie_rating_app",version:12,exported:new Date().toISOString(),seasons:S.seasons,currentSeason:S.currentSeason,movies:S.movies,ratings:S.ratings,bingoMarks:S.bingoMarks},null,2);}
function backupName(){return "movie_ratings_backup_"+new Date().toISOString().slice(0,10)+".json";}
$("dlBackup").onclick=function(){
  var data=backupJSON();
  var file=null;try{file=new File([data],backupName(),{type:"application/json"});}catch(e){}
  if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
    navigator.share({files:[file],title:"Movie ratings backup"}).then(function(){toast("Backup saved");},function(e){if(e&&e.name!=="AbortError")copyText(data);});
    return;
  }
  // Fallback for computers / the offline file: normal download, plus copy as a safety net
  try{
    var blob=new Blob([data],{type:"application/json"});var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download=backupName();
    document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);
    toast("Backup downloaded");
  }catch(e){copyText(data);}
};
$("copyBackup").onclick=function(){copyText(backupJSON());};
$("restoreBtn").onclick=function(){$("restoreFile").click();};
$("restoreFile").onchange=function(){
  var f=this.files[0];if(!f)return;var rd=new FileReader();
  rd.onload=function(){
    var obj;try{obj=JSON.parse(rd.result);}catch(e){toast("That file isn't valid JSON");return;}
    var res=importData(obj,S.currentSeason);save();renderAll();
    toast("Imported "+res.ratings+" rating(s), updated "+res.updated+(res.movies?", "+res.movies+" movie(s)":"")+(res.seasons?", "+res.seasons+" season(s)":""));
    openReset();
  };
  rd.readAsText(f);this.value="";
};
$("resetNewSeason").onclick=function(){$("resetModal").classList.add("hidden");promptNewSeason().then(function(ok){if(!ok)openReset();});};
$("clearSeason").onclick=function(){
  var s=S.currentSeason;$("resetModal").classList.add("hidden");
  ask({msg:"Clear all ratings in season "+s+"? This can't be undone. (Save a backup first if you want to keep them.)",ok:"Clear Ratings",danger:true}).then(function(y){
    if(y){S.ratings=S.ratings.filter(function(r){return r.season!==s;});save();renderAll();toast("Season "+s+" ratings cleared");}
    openReset();
  });
};
$("deleteSeason").onclick=function(){
  if(S.seasons.length<2)return;var s=S.currentSeason;$("resetModal").classList.add("hidden");
  ask({msg:"Delete season "+s+" and all its ratings? This can't be undone.",ok:"Delete Season",danger:true}).then(function(y){
    if(y){S.ratings=S.ratings.filter(function(r){return r.season!==s;});S.seasons=S.seasons.filter(function(x){return x!==s;});
      S.currentSeason=S.seasons[S.seasons.length-1];S.viewSeason=S.currentSeason;save();renderAll();toast("Season "+s+" deleted");}
    openReset();
  });
};
$("factoryReset").onclick=function(){
  $("resetModal").classList.add("hidden");
  ask({msg:"Factory reset: delete ALL seasons, ratings and added movies?",ok:"Continue",danger:true}).then(function(y){
    if(!y){openReset();return false;}
    return ask({msg:"Are you sure? This can't be undone.",ok:"Factory Reset",danger:true});
  }).then(function(y){
    if(!y)return;
    var who=S.reviewer;S=defaultState();S.reviewer=who;S.migrationChecked=true;save();renderAll();toast("Factory reset complete");
  });
};
document.querySelectorAll(".modal-bg").forEach(function(bg){bg.addEventListener("click",function(e){if(e.target===bg)bg.classList.add("hidden");});});

/* ---------- start ---------- */
load();renderAll();checkLegacy();
window.__app={parsePaste:parsePaste,parseBingo:parseBingo,importData:importData,state:function(){return S;}};
})();

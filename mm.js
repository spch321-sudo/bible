/* 321互動聖經 — 默想音樂（mm.js）
   邊讀聖經邊聽默想音樂。播放功能仿照 321音樂靈修：上一首／下一首、連續播放、單曲循環、進度、
   睡眠定時（淡出）、音量、鎖屏控制。音檔放在 meditation/（mp3 128 kbps），同源載入。
   全部是外掛：不改宿主函式；唯一的掛鉤是閱讀工具列的 #rdMm 按鈕（呼叫 MM321.open()）。
   朗讀（TTS）開始時音樂自動降低音量，朗讀結束再恢復。
   加歌：把 mp3 放進 meditation/，在下方 SERIES 補一筆（f＝檔名）。 */
(function(){
'use strict';
if (window.MM321) return;
var DIR = 'meditation/';
var SERIES = 
[{"id":"shepherd","n":"安歇在牧者懷中","ns":"安歇在牧者怀中","ne":"Resting in the Shepherd’s Arms","inst":"排笛與鋼琴二重奏（弦樂四重奏與豎琴輕輕襯底）","insts":"排笛与钢琴二重奏（弦乐四重奏与竖琴轻轻衬底）","inste":"Pan flute and piano duo (string quartet and harp)","tr":[{"no":1,"f":"shepherd-01.mp3","n":"耶和華是我的牧者","ns":"耶和华是我的牧者","ne":"The LORD Is My Shepherd","ref":"詩篇 23:1","rs":"诗篇 23:1","v":"耶和華是我的牧者，我必不至缺乏。","vs":"耶和华是我的牧者，我必不至缺乏。","mood":"牧人的呼喚、不再缺乏","ms":"牧人的呼唤、不再缺乏","me":"The shepherd’s call, lacking nothing"},{"no":2,"f":"shepherd-02.mp3","n":"青草地","ns":"青草地","ne":"Green Pastures","ref":"詩篇 23:2","rs":"诗篇 23:2","v":"他使我躺臥在青草地上。","vs":"他使我躺卧在青草地上。","mood":"躺臥、放鬆","ms":"躺卧、放松","me":"Lying down, relaxing"}]},{"id":"sleep","n":"安然躺下","ns":"安然躺下","ne":"Lying Down in Peace","inst":"豎琴與鋼琴","insts":"竖琴与钢琴","inste":"Harp and piano","tr":[{"no":1,"f":"sleep-01.mp3","n":"安然躺下","ns":"安然躺下","ne":"I Will Lie Down in Peace","ref":"詩篇 4:8","rs":"诗篇 4:8","v":"我必安然躺下睡覺，因為獨有你耶和華使我安然居住。","vs":"我必安然躺下睡觉，因为独有你耶和华使我安然居住。","mood":"夜幕低垂、放下一天","ms":"夜幕低垂、放下一天","me":"Dusk, laying down the day"}]},{"id":"praise","n":"獻上讚美","ns":"献上赞美","ne":"Offering Praise","inst":"長笛與鋼琴（弦樂四重奏與豎琴輕輕襯底）","insts":"长笛与钢琴（弦乐四重奏与竖琴轻轻衬底）","inste":"Flute and piano (string quartet and harp)","tr":[{"no":1,"f":"praise-01.mp3","n":"凡有氣息的都要讚美","ns":"凡有气息的都要赞美","ne":"Let Everything That Has Breath","ref":"詩篇 150:6","rs":"诗篇 150:6","v":"凡有氣息的都要讚美耶和華！你們要讚美耶和華！","vs":"凡有气息的都要赞美耶和华！你们要赞美耶和华！","mood":"開口讚美","ms":"开口赞美","me":"Opening our mouths in praise"},{"no":2,"f":"praise-02.mp3","n":"稱頌他的聖名","ns":"称颂他的圣名","ne":"Bless His Holy Name","ref":"詩篇 103:1","rs":"诗篇 103:1","v":"我的心哪，你要稱頌耶和華！我的全心，也要稱頌他的聖名！","vs":"我的心哪，你要称颂耶和华！我的全心，也要称颂他的圣名！","mood":"從心裡發出","ms":"从心里发出","me":"From the heart"},{"no":4,"f":"praise-04.mp3","n":"向拯救我們的磐石歡呼","ns":"向拯救我们的磐石欢呼","ne":"Shout to the Rock of Our Salvation","ref":"詩篇 95:1","rs":"诗篇 95:1","v":"來啊，我們要向耶和華歌唱，向拯救我們的磐石歡呼！","vs":"来啊，我们要向耶和华歌唱，向拯救我们的磐石欢呼！","mood":"明亮的歡唱","ms":"明亮的欢唱","me":"Bright singing"},{"no":5,"f":"praise-05.mp3","n":"以聖潔的禮服敬拜","ns":"以圣洁的礼服敬拜","ne":"Worship in Holy Attire","ref":"詩篇 29:2","rs":"诗篇 29:2","v":"要將耶和華的名所當得的榮耀歸給他，以聖潔的禮服敬拜耶和華。","vs":"要将耶和华的名所当得的荣耀归给他，以圣洁的礼服敬拜耶和华。","mood":"莊重、敬畏","ms":"庄重、敬畏","me":"Solemn and reverent"},{"no":6,"f":"praise-06.mp3","n":"你的名何其美","ns":"你的名何其美","ne":"How Majestic Is Your Name","ref":"詩篇 8:1","rs":"诗篇 8:1","v":"耶和華我們的主啊，你的名在全地何其美！你將你的榮耀彰顯於天。","vs":"耶和华我们的主啊，你的名在全地何其美！你将你的荣耀彰显于天。","mood":"驚嘆","ms":"惊叹","me":"Wonder"},{"no":7,"f":"praise-07.mp3","n":"諸天述說神的榮耀","ns":"诸天述说神的荣耀","ne":"The Heavens Declare God’s Glory","ref":"詩篇 19:1","rs":"诗篇 19:1","v":"諸天述說神的榮耀；穹蒼傳揚他的手段。","vs":"诸天述说神的荣耀；穹苍传扬他的手段。","mood":"寬廣、開闊","ms":"宽广、开阔","me":"Wide and open"},{"no":8,"f":"praise-08.mp3","n":"永永遠遠稱頌你的名","ns":"永永远远称颂你的名","ne":"I Will Praise Your Name Forever","ref":"詩篇 145:1","rs":"诗篇 145:1","v":"我的神我的王啊，我要尊崇你；我要永永遠遠稱頌你的名。","vs":"我的神我的王啊，我要尊崇你；我要永永远远称颂你的名。","mood":"堅定、穩固","ms":"坚定、稳固","me":"Firm and steady"},{"no":9,"f":"praise-09.mp3","n":"慈愛比生命更好","ns":"慈爱比生命更好","ne":"Your Love Is Better Than Life","ref":"詩篇 63:3","rs":"诗篇 63:3","v":"因你的慈愛比生命更好，我的嘴唇要頌讚你。","vs":"因你的慈爱比生命更好，我的嘴唇要颂赞你。","mood":"深深的感動","ms":"深深的感动","me":"Deeply moved"},{"no":10,"f":"praise-10.mp3","n":"頌讚歸給坐寶座的和羔羊","ns":"颂赞归给坐宝座的和羔羊","ne":"Praise to the One on the Throne and the Lamb","ref":"啟示錄 5:13","rs":"启示录 5:13","v":"願頌讚、尊貴、榮耀、權勢，都歸給坐寶座的和羔羊，直到永永遠遠！","vs":"愿颂赞、尊贵、荣耀、权势，都归给坐宝座的和羔羊，直到永永远远！","mood":"光亮、榮耀","ms":"光亮、荣耀","me":"Radiant glory"}]},{"id":"torah","n":"朗讀背景音樂系列(一)","ns":"朗读背景音乐系列(一)","ne":"Reading Background Music, Series I","inst":"鋼琴與弦樂、豎琴","insts":"钢琴与弦乐、竖琴","inste":"Piano, strings and harp","tr":[{"no":1,"f":"../m39.mp3","n":"起初","ns":"起初","ne":"In the Beginning","ref":"創世記 1:3","rs":"创世记 1:3","re":"Genesis 1:3","v":"神說：「要有光」，就有了光","vs":"神说：「要有光」，就有了光","mood":"天還沒亮，水面上有一層薄霧。第一道光出來，一樣一樣被叫出名字。","ms":"天还没亮，水面上有一层薄雾。第一道光出来，一样一样被叫出名字。","me":"Before dawn, a thin mist lies on the water. The first light comes, and everything is called by name, one by one."},{"no":2,"f":"../m40.mp3","n":"虹在雲彩中","ns":"虹在云彩中","ne":"The Bow in the Cloud","ref":"創世記 9:13","rs":"创世记 9:13","re":"Genesis 9:13","v":"我把虹放在雲彩中，這就可作我與地立約的記號了","vs":"我把虹放在云彩中，这就可作我与地立约的记号了","mood":"園子的門關上了，雨下了四十晝夜。雨停的時候，雲裡有一道虹。","ms":"园子的门关上了，雨下了四十昼夜。雨停的时候，云里有一道虹。","me":"The garden gate is shut. Rain falls for forty days and nights. When it stops, there is a rainbow in the clouds."},{"no":3,"f":"../m41.mp3","n":"往我指示你的地去","ns":"往我指示你的地去","ne":"To the Land I Will Show You","ref":"創世記 12:1","rs":"创世记 12:1","re":"Genesis 12:1","v":"往我所要指示你的地去","vs":"往我所要指示你的地去","mood":"一個老人牽著駱駝離開家鄉，不知道要去哪裡，只知道是誰叫他走。晚上他抬頭數星星。","ms":"一个老人牵著骆驼离开家乡，不知道要去哪里，只知道是谁叫他走。晚上他抬头数星星。","me":"An old man leads his camels out of his homeland. He does not know where he is going, only who told him to go. At night he looks up and counts the stars."},{"no":4,"f":"../m42.mp3","n":"神的意思原是好的","ns":"神的意思原是好的","ne":"God Meant It for Good","ref":"創世記 50:20","rs":"创世记 50:20","re":"Genesis 50:20","v":"從前你們的意思是要害我，但神的意思原是好的","vs":"从前你们的意思是要害我，但神的意思原是好的","mood":"雅各拄著杖，約瑟在埃及的糧倉前認出哥哥們。多年的眼淚，最後變成一句話。","ms":"雅各拄著杖，约瑟在埃及的粮仓前认出哥哥们。多年的眼泪，最后变成一句话。","me":"Jacob leans on his staff. In Egypt’s granary Joseph recognizes his brothers. Years of tears finally become a single sentence."},{"no":5,"f":"../m43.mp3","n":"我也聽見了","ns":"我也听见了","ne":"I Have Heard Their Cry","ref":"出埃及記 3:7","rs":"出埃及记 3:7","re":"Exodus 3:7","v":"我的百姓在埃及所受的困苦，我實在看見了；他們因受督工的轄制所發的哀聲，我也聽見了","vs":"我的百姓在埃及所受的困苦，我实在看见了；他们因受督工的辖制所发的哀声，我也听见了","mood":"磚窯的煙、河邊的蒲草箱、曠野裡一叢燒著卻沒有燒毀的荊棘。","ms":"砖窑的烟、河边的蒲草箱、旷野里一丛烧著却没有烧毁的荆棘。","me":"Smoke from the brick kilns, a basket of reeds on the river, a bush in the wilderness that burns and is not consumed."},{"no":6,"f":"../m44.mp3","n":"只管靜默","ns":"只管静默","ne":"Only Be Still","ref":"出埃及記 14:14","rs":"出埃及记 14:14","re":"Exodus 14:14","v":"你們只管靜默，不要作聲","vs":"你们只管静默，不要作声","mood":"十次敲門，一個夜晚，一條從海中間走過去的路。","ms":"十次敲门，一个夜晚，一条从海中间走过去的路。","me":"Ten knocks at the door, one night, a road that runs through the middle of the sea."},{"no":7,"f":"../m45.mp3","n":"如鷹背在翅膀上","ns":"如鹰背在翅膀上","ne":"On Eagles' Wings","ref":"出埃及記 19:4","rs":"出埃及记 19:4","re":"Exodus 19:4","v":"我如鷹將你們背在翅膀上，帶來歸我","vs":"我如鹰将你们背在翅膀上，带来归我","mood":"早晨地上的白霜一樣的小圓物，磐石流出的水，一座冒煙的山。","ms":"早晨地上的白霜一样的小圆物，磐石流出的水，一座冒烟的山。","me":"Frost-like flakes on the ground in the morning, water from the rock, a mountain wrapped in smoke."},{"no":8,"f":"../m46.mp3","n":"住在他們中間","ns":"住在他们中间","ne":"That I May Dwell Among Them","ref":"出埃及記 25:8","rs":"出埃及记 25:8","re":"Exodus 25:8","v":"又當為我造聖所，使我可以住在他們中間","vs":"又当为我造圣所，使我可以住在他们中间","mood":"金、銀、銅，藍色紫色朱紅色線，巧匠的手。最後雲彩遮蓋會幕，榮光充滿。","ms":"金、银、铜，蓝色紫色朱红色线，巧匠的手。最后云彩遮盖会幕，荣光充满。","me":"Gold, silver and bronze, blue, purple and scarlet thread, the hands of skilled workers. At last the cloud covers the tent and glory fills it."},{"no":9,"f":"../m47.mp3","n":"馨香的祭","ns":"馨香的祭","ne":"A Pleasing Aroma","ref":"利未記 1:9","rs":"利未记 1:9","re":"Leviticus 1:9","v":"獻與耶和華為馨香的火祭","vs":"献与耶和华为馨香的火祭","mood":"清晨的壇、升上去的煙。獻的人把手按在祭牲的頭上。","ms":"清晨的坛、升上去的烟。献的人把手按在祭牲的头上。","me":"The altar at dawn, smoke going up. The one who brings the offering lays a hand on its head."},{"no":10,"f":"../m48.mp3","n":"親近","ns":"亲近","ne":"Drawing Near","ref":"利未記 10:3","rs":"利未记 10:3","re":"Leviticus 10:3","v":"我在親近我的人中要顯為聖","vs":"我在亲近我的人中要显为圣","mood":"祭司穿上聖衣，水洗，膏油。不潔淨的，有路可以得潔淨。","ms":"祭司穿上圣衣，水洗，膏油。不洁净的，有路可以得洁净。","me":"The priests put on holy garments, are washed with water and anointed with oil. There is a way for the unclean to be made clean."},{"no":11,"f":"../m49.mp3","n":"你們要聖潔","ns":"你们要圣洁","ne":"Be Holy","ref":"利未記 19:2","rs":"利未记 19:2","re":"Leviticus 19:2","v":"你們要聖潔，因為我耶和華你們的神是聖潔的","vs":"你们要圣洁，因为我耶和华你们的神是圣洁的","mood":"一年一次，大祭司獨自進到幔子裡面。出來以後，神說：你們要像我。","ms":"一年一次，大祭司独自进到幔子里面。出来以后，神说：你们要像我。","me":"Once a year the high priest goes alone behind the veil. When he comes out, God says: be like me."},{"no":12,"f":"../m50.mp3","n":"禧年的角聲","ns":"禧年的角声","ne":"The Jubilee Trumpet","ref":"利未記 25:10","rs":"利未记 25:10","re":"Leviticus 25:10","v":"這年必為你們的禧年","vs":"这年必为你们的禧年","mood":"一年裡的節期一個接一個。第五十年，角聲吹響，各人回到自己的家。","ms":"一年里的节期一个接一个。第五十年，角声吹响，各人回到自己的家。","me":"The feasts of the year follow one another. In the fiftieth year the trumpet sounds and everyone goes back to their own home."},{"no":13,"f":"../m51.mp3","n":"願耶和華賜福給你","ns":"愿耶和华赐福给你","ne":"The Lord Bless You","ref":"民數記 6:24","rs":"民数记 6:24","re":"Numbers 6:24","v":"願耶和華賜福給你，保護你","vs":"愿耶和华赐福给你，保护你","mood":"十二個支派圍著會幕安營。雲彩升起，他們就起行；雲彩停住，他們就安營。","ms":"十二个支派围著会幕安营。云彩升起，他们就起行；云彩停住，他们就安营。","me":"Twelve tribes camp around the tent. When the cloud lifts they set out; when it stops they camp."},{"no":14,"f":"../m52.mp3","n":"耶和華若喜悅我們","ns":"耶和华若喜悦我们","ne":"If the Lord Delights in Us","ref":"民數記 14:8","rs":"民数记 14:8","re":"Numbers 14:8","v":"耶和華若喜悅我們，就必將我們領進那地","vs":"耶和华若喜悦我们，就必将我们领进那地","mood":"怨言、十二個探子、轉回曠野。四十年，一天一天。","ms":"怨言、十二个探子、转回旷野。四十年，一天一天。","me":"Complaints, twelve spies, a turn back into the wilderness. Forty years, one day at a time."},{"no":15,"f":"../m53.mp3","n":"一望就活","ns":"一望就活","ne":"Look and Live","ref":"民數記 21:9","rs":"民数记 21:9","re":"Numbers 21:9","v":"一望這銅蛇就活了","vs":"一望这铜蛇就活了","mood":"曠野裡掛起一條銅蛇。山上，一個先知想咒詛，開口卻是祝福。","ms":"旷野里挂起一条铜蛇。山上，一个先知想咒诅，开口却是祝福。","me":"A bronze snake raised in the wilderness. On a mountain a prophet who wants to curse opens his mouth and blesses."},{"no":16,"f":"../m54.mp3","n":"約旦河邊","ns":"约旦河边","ne":"By the Jordan","ref":"民數記 33:1","rs":"民数记 33:1","re":"Numbers 33:1","v":"在摩西、亞倫的手下出埃及地所行的路程","vs":"在摩西、亚伦的手下出埃及地所行的路程","mood":"新的一代站在河邊，回頭數走過的每一站，對岸就是應許之地。","ms":"新的一代站在河边，回头数走过的每一站，对岸就是应许之地。","me":"A new generation stands by the river, counting each stop on the way they came. Across the water is the promised land."},{"no":17,"f":"../m55.mp3","n":"如同人撫養兒子","ns":"如同人抚养儿子","ne":"As a Father Carries His Son","ref":"申命記 1:31","rs":"申命记 1:31","re":"Deuteronomy 1:31","v":"如同人撫養兒子一般","vs":"如同人抚养儿子一般","mood":"一位一百二十歲的老人，站在摩押平原，對著一群年輕人從頭說起。","ms":"一位一百二十岁的老人，站在摩押平原，对著一群年轻人从头说起。","me":"A man of one hundred and twenty years stands on the plains of Moab and speaks to a crowd of young people, starting from the beginning."},{"no":18,"f":"../m56.mp3","n":"以色列啊你要聽","ns":"以色列啊你要听","ne":"Hear, O Israel","ref":"申命記 6:4","rs":"申命记 6:4","re":"Deuteronomy 6:4","v":"以色列啊，你要聽！耶和華我們神是獨一的主","vs":"以色列啊，你要听！耶和华我们神是独一的主","mood":"坐在家裡、行在路上、躺下、起來。門框上、手上、額上。","ms":"坐在家里、行在路上、躺下、起来。门框上、手上、额上。","me":"Sitting at home, walking on the road, lying down, getting up. On the doorposts, on the hand, on the forehead."},{"no":19,"f":"../m57.mp3","n":"在神面前歡樂","ns":"在神面前欢乐","ne":"Rejoice Before the Lord","ref":"申命記 12:7","rs":"申命记 12:7","re":"Deuteronomy 12:7","v":"在那裡，耶和華你們神的面前","vs":"在那里，耶和华你们神的面前","mood":"田裡的初熟、全家上去守節、留給寄居的和孤兒寡婦的那一角田。","ms":"田里的初熟、全家上去守节、留给寄居的和孤儿寡妇的那一角田。","me":"The first fruits from the field, the whole family going up to keep the feast, the corner of the field left for the foreigner, the orphan and the widow."},{"no":20,"f":"../m58.mp3","n":"永久的膀臂","ns":"永久的膀臂","ne":"The Everlasting Arms","ref":"申命記 33:27","rs":"申命记 33:27","re":"Deuteronomy 33:27","v":"永生的神是你的居所；他永久的膀臂在你以下","vs":"永生的神是你的居所；他永久的膀臂在你以下","mood":"尼波山頂，一位老人望著對岸。他沒有過去，但是他被接住了。","ms":"尼波山顶，一位老人望著对岸。他没有过去，但是他被接住了。","me":"On the top of Mount Nebo an old man looks at the other side. He does not cross over, but he is held."}]},{"id":"history","n":"朗讀背景音樂系列(二)","ns":"朗读背景音乐系列(二)","ne":"Reading Background Music, Series II","inst":"鋼琴與弦樂、豎琴","insts":"钢琴与弦乐、竖琴","inste":"Piano, strings and harp","tr":[{"no":1,"f":"../m59.mp3","n":"剛強壯膽","ns":"刚强壮胆","ne":"Be Strong and Courageous","ref":"約書亞記 1:9","rs":"约书亚记 1:9","re":"Joshua 1:9","v":"你當剛強壯膽！不要懼怕，也不要驚惶","vs":"你当刚强壮胆！不要惧怕，也不要惊惶","mood":"約旦河邊，天剛亮。一個新的帶領人聽見同一句話說了三次。","ms":"约旦河边，天刚亮。一个新的带领人听见同一句话说了三次。","me":"By the Jordan at first light. A new leader hears the same words three times."},{"no":2,"f":"../m60.mp3","n":"第七日","ns":"第七日","ne":"The Seventh Day","ref":"約書亞記 6:16","rs":"约书亚记 6:16","re":"Joshua 6:16","v":"耶和華已經把城交給你們了","vs":"耶和华已经把城交给你们了","mood":"一隊人繞著城走，一天一圈，不出聲。","ms":"一队人绕著城走，一天一圈，不出声。","me":"A company walks around the city, one lap a day, without a sound."},{"no":3,"f":"../m61.mp3","n":"一句也沒有落空","ns":"一句也没有落空","ne":"Not One Word Failed","ref":"約書亞記 21:45","rs":"约书亚记 21:45","re":"Joshua 21:45","v":"一句也沒有落空，都應驗了","vs":"一句也没有落空，都应验了","mood":"一張地圖慢慢被填滿，每個支派走進自己的地界。","ms":"一张地图慢慢被填满，每个支派走进自己的地界。","me":"A map slowly fills in as each tribe walks into its own territory."},{"no":4,"f":"../m62.mp3","n":"至於我和我家","ns":"至于我和我家","ne":"As for Me and My House","ref":"約書亞記 24:15","rs":"约书亚记 24:15","re":"Joshua 24:15","v":"至於我和我家，我們必定事奉耶和華","vs":"至于我和我家，我们必定事奉耶和华","mood":"示劍的大橡樹下，一位老人把選擇擺在百姓面前。","ms":"示剑的大橡树下，一位老人把选择摆在百姓面前。","me":"Under the great oak at Shechem, an old man sets the choice before the people."},{"no":5,"f":"../m63.mp3","n":"興起拯救的人","ns":"兴起拯救的人","ne":"He Raised Up Deliverers","ref":"士師記 2:16","rs":"士师记 2:16","re":"Judges 2:16","v":"耶和華興起士師","vs":"耶和华兴起士师","mood":"離棄、受苦、呼求、拯救，然後又來一遍。","ms":"离弃、受苦、呼求、拯救，然后又来一遍。","me":"Turning away, suffering, crying out, rescue, and then all over again."},{"no":6,"f":"../m64.mp3","n":"大能的勇士","ns":"大能的勇士","ne":"Mighty Man of Valor","ref":"士師記 6:12","rs":"士师记 6:12","re":"Judges 6:12","v":"大能的勇士啊，耶和華與你同在","vs":"大能的勇士啊，耶和华与你同在","mood":"一個躲在酒醡裡打麥子的人，被稱為勇士。","ms":"一个躲在酒醡里打麦子的人，被称为勇士。","me":"A man threshing wheat in a winepress, hiding, is called a mighty man of valor."},{"no":7,"f":"../m65.mp3","n":"求你眷念我","ns":"求你眷念我","ne":"Remember Me","ref":"士師記 16:28","rs":"士师记 16:28","re":"Judges 16:28","v":"主耶和華啊，求你眷念我","vs":"主耶和华啊，求你眷念我","mood":"一個力氣最大的人，眼睛瞎了，在磨坊裡推磨。他的頭髮又漸漸長起來。","ms":"一个力气最大的人，眼睛瞎了，在磨坊里推磨。他的头发又渐渐长起来。","me":"The strongest man alive, blind, pushes the mill. His hair is growing again."},{"no":8,"f":"../m66.mp3","n":"那時沒有王","ns":"那时没有王","ne":"No King in Israel","ref":"士師記 21:25","rs":"士师记 21:25","re":"Judges 21:25","v":"那時，以色列中沒有王，各人任意而行","vs":"那时，以色列中没有王，各人任意而行","mood":"全書最黑的幾章，結尾只有一句話。","ms":"全书最黑的几章，结尾只有一句话。","me":"The darkest chapters in the book, ending with a single sentence."},{"no":9,"f":"../m67.mp3","n":"你的神就是我的神","ns":"你的神就是我的神","ne":"Your God, My God","ref":"路得記 1:16","rs":"路得记 1:16","re":"Ruth 1:16","v":"你的國就是我的國，你的神就是我的神","vs":"你的国就是我的国，你的神就是我的神","mood":"兩個寡婦走在回伯利恆的路上，一個不肯回頭。","ms":"两个寡妇走在回伯利恒的路上，一个不肯回头。","me":"Two widows walk the road back to Bethlehem, and one will not turn back."},{"no":10,"f":"../m68.mp3","n":"翅膀下","ns":"翅膀下","ne":"Under His Wings","ref":"路得記 2:12","rs":"路得记 2:12","re":"Ruth 2:12","v":"你來投靠耶和華以色列神的翅膀下","vs":"你来投靠耶和华以色列神的翅膀下","mood":"麥田裡，有人故意從捆裡抽出麥穗留在地上。","ms":"麦田里，有人故意从捆里抽出麦穗留在地上。","me":"In the wheat field, someone deliberately pulls out ears of grain and leaves them on the ground."},{"no":11,"f":"../m69.mp3","n":"不要懼怕","ns":"不要惧怕","ne":"Do Not Fear","ref":"路得記 3:11","rs":"路得记 3:11","re":"Ruth 3:11","v":"女兒啊，現在不要懼怕","vs":"女儿啊，现在不要惧怕","mood":"夜裡的禾場，一句求問，一個應許。","ms":"夜里的禾场，一句求问，一个应许。","me":"A threshing floor at night: one request, one promise."},{"no":12,"f":"../m70.mp3","n":"沒有撇下你","ns":"没有撇下你","ne":"He Has Not Left You","ref":"路得記 4:14","rs":"路得记 4:14","re":"Ruth 4:14","v":"耶和華是應當稱頌的","vs":"耶和华是应当称颂的","mood":"城門口的見證，一個嬰孩放在拿俄米懷裡。家譜的最後一個名字是大衛。","ms":"城门口的见证，一个婴孩放在拿俄米怀里。家谱的最后一个名字是大卫。","me":"Witnesses at the city gate, and a baby laid in Naomi’s arms. The last name in the genealogy is David."},{"no":13,"f":"../m71.mp3","n":"請說，僕人敬聽","ns":"请说，仆人敬听","ne":"Speak, Your Servant Hears","ref":"撒母耳記上 3:10","rs":"撒母耳记上 3:10","re":"1 Samuel 3:10","v":"請說，僕人敬聽","vs":"请说，仆人敬听","mood":"神的燈還沒有熄滅，一個孩子在夜裡三次起來。","ms":"神的灯还没有熄灭，一个孩子在夜里三次起来。","me":"God’s lamp has not yet gone out, and a boy gets up three times in the night."},{"no":14,"f":"../m72.mp3","n":"耶和華是看內心","ns":"耶和华是看内心","ne":"The Lord Looks at the Heart","ref":"撒母耳記上 16:7","rs":"撒母耳记上 16:7","re":"1 Samuel 16:7","v":"人是看外貌；耶和華是看內心","vs":"人是看外貌；耶和华是看内心","mood":"百姓要一個高大的王。後來，撒母耳在伯利恆看過七個兒子，最小的還在放羊。","ms":"百姓要一个高大的王。后来，撒母耳在伯利恒看过七个儿子，最小的还在放羊。","me":"The people want a tall king. Later Samuel looks over seven sons in Bethlehem, and the youngest is still with the sheep."},{"no":15,"f":"../m73.mp3","n":"靠著耶和華的名","ns":"靠著耶和华的名","ne":"In the Name of the Lord","ref":"撒母耳記上 17:45","rs":"撒母耳记上 17:45","re":"1 Samuel 17:45","v":"我來攻擊你，是靠著萬軍之耶和華的名","vs":"我来攻击你，是靠著万军之耶和华的名","mood":"山谷兩邊站滿了人，一個少年從溪裡挑了五塊光滑的石子。","ms":"山谷两边站满了人，一个少年从溪里挑了五块光滑的石子。","me":"Both sides of the valley are full of people, and a boy picks five smooth stones from the stream."},{"no":16,"f":"../m74.mp3","n":"心裡堅固","ns":"心里坚固","ne":"Strengthened in the Lord","ref":"撒母耳記上 30:6","rs":"撒母耳记上 30:6","re":"1 Samuel 30:6","v":"大衛卻倚靠耶和華他的神，心裡堅固","vs":"大卫却倚靠耶和华他的神，心里坚固","mood":"山洞、曠野、外邦。一個受膏的人逃了很多年。","ms":"山洞、旷野、外邦。一个受膏的人逃了很多年。","me":"Caves, wilderness, foreign land. An anointed man is on the run for many years."},{"no":17,"f":"../m75.mp3","n":"在耶和華面前","ns":"在耶和华面前","ne":"Before the Lord","ref":"撒母耳記下 6:14","rs":"撒母耳记下 6:14","re":"2 Samuel 6:14","v":"在耶和華面前極力跳舞","vs":"在耶和华面前极力跳舞","mood":"約櫃進城，王脫下外袍，像孩子一樣跳。","ms":"约柜进城，王脱下外袍，像孩子一样跳。","me":"The ark enters the city, and the king takes off his robe and dances like a child."},{"no":18,"f":"../m76.mp3","n":"你的國必永遠堅立","ns":"你的国必永远坚立","ne":"Your Throne Forever","ref":"撒母耳記下 7:16","rs":"撒母耳记下 7:16","re":"2 Samuel 7:16","v":"你的家和你的國必在我","vs":"你的家和你的国必在我","mood":"王想為神建殿，神卻說：我要為你建立家室。","ms":"王想为神建殿，神却说：我要为你建立家室。","me":"The king wants to build a house for God, but God says: I will build a house for you."},{"no":19,"f":"../m77.mp3","n":"我得罪耶和華了","ns":"我得罪耶和华了","ne":"I Have Sinned","ref":"撒母耳記下 12:13","rs":"撒母耳记下 12:13","re":"2 Samuel 12:13","v":"我得罪耶和華了","vs":"我得罪耶和华了","mood":"平頂上的一眼，一封信，一個先知的故事，一個兒子的背叛。","ms":"平顶上的一眼，一封信，一个先知的故事，一个儿子的背叛。","me":"A glance from a flat roof, a letter, a prophet’s story, a son’s rebellion."},{"no":20,"f":"../m78.mp3","n":"我的巖石","ns":"我的岩石","ne":"My Rock","ref":"撒母耳記下 22:2","rs":"撒母耳记下 22:2","re":"2 Samuel 22:2","v":"我的山寨，我的救主","vs":"我的山寨，我的救主","mood":"年老的王回頭看一生，唱了一首歌；最後在一個禾場上築了一座壇。","ms":"年老的王回头看一生，唱了一首歌；最后在一个禾场上筑了一座坛。","me":"An old king looks back on his life and sings a song, and finally builds an altar on a threshing floor."}]},{"id":"history2","n":"朗讀背景音樂系列(三)","ns":"朗读背景音乐系列(三)","ne":"Reading Background Music, Series III","inst":"鋼琴與弦樂、豎琴","insts":"钢琴与弦乐、竖琴","inste":"Piano, strings and harp","tr":[{"no":1,"f":"../m79.mp3","n":"智慧的心","ns":"智慧的心","ne":"A Discerning Heart","ref":"列王紀上 3:9","rs":"列王纪上 3:9","re":"1 Kings 3:9","v":"所以求你賜我智慧","vs":"所以求你赐我智慧","mood":"夜間的夢裡，神說：你願我賜你什麼，你可以求。","ms":"夜间的梦里，神说：你愿我赐你什么，你可以求。","me":"In a dream at night, God says: Ask what I shall give you."},{"no":2,"f":"../m80.mp3","n":"求你垂聽","ns":"求你垂听","ne":"Hear from Heaven","ref":"列王紀上 8:30","rs":"列王纪上 8:30","re":"1 Kings 8:30","v":"求你在天上你的居所垂聽，垂聽而赦免","vs":"求你在天上你的居所垂听，垂听而赦免","mood":"七年建成的殿，雲充滿的那一天，王跪下，向天舉手。","ms":"七年建成的殿，云充满的那一天，王跪下，向天举手。","me":"The temple built in seven years. On the day the cloud fills it, the king kneels and lifts his hands to heaven."},{"no":3,"f":"../m81.mp3","n":"這事出於我","ns":"这事出于我","ne":"This Thing Is from Me","ref":"列王紀上 12:24","rs":"列王纪上 12:24","re":"1 Kings 12:24","v":"因為這事出於我","vs":"因为这事出于我","mood":"一句硬話，一個國家分成兩個。","ms":"一句硬话，一个国家分成两个。","me":"One harsh word, and one nation becomes two."},{"no":4,"f":"../m82.mp3","n":"微小的聲音","ns":"微小的声音","ne":"A Still Small Voice","ref":"列王紀上 19:12","rs":"列王纪上 19:12","re":"1 Kings 19:12","v":"火後有微小的聲音","vs":"火后有微小的声音","mood":"烈風、地震、火都過去了。洞口站著一個疲倦的先知。","ms":"烈风、地震、火都过去了。洞口站著一个疲倦的先知。","me":"The wind, the earthquake and the fire have passed. A weary prophet stands at the mouth of the cave."},{"no":5,"f":"../m83.mp3","n":"加倍的靈","ns":"加倍的灵","ne":"A Double Portion","ref":"列王紀下 2:9","rs":"列王纪下 2:9","re":"2 Kings 2:9","v":"願感動你的靈加倍地感動我","vs":"愿感动你的灵加倍地感动我","mood":"約旦河邊，一件外衣掉下來，另一個人把它拾起。","ms":"约旦河边，一件外衣掉下来，另一个人把它拾起。","me":"By the Jordan a cloak falls, and another man picks it up."},{"no":6,"f":"../m84.mp3","n":"開他的眼目","ns":"开他的眼目","ne":"Open His Eyes","ref":"列王紀下 6:17","rs":"列王纪下 6:17","re":"2 Kings 6:17","v":"求你開這少年人的眼目，使他能看見","vs":"求你开这少年人的眼目，使他能看见","mood":"乃縵在約旦河裡第七次起來；多坍城外，少年人看見滿山的火車火馬。","ms":"乃缦在约旦河里第七次起来；多坍城外，少年人看见满山的火车火马。","me":"Naaman comes up from the Jordan the seventh time; outside Dothan a young man sees the hills full of chariots and horses of fire."},{"no":7,"f":"../m85.mp3","n":"仍施恩","ns":"仍施恩","ne":"Yet He Was Gracious","ref":"列王紀下 13:23","rs":"列王纪下 13:23","re":"2 Kings 13:23","v":"仍施恩給以色列人，憐恤他們，眷顧他們","vs":"仍施恩给以色列人，怜恤他们，眷顾他们","mood":"北國的王一個接一個，最後被擄到亞述。","ms":"北国的王一个接一个，最后被掳到亚述。","me":"The kings of the north, one after another, until they are carried off to Assyria."},{"no":8,"f":"../m86.mp3","n":"在耶和華面前展開","ns":"在耶和华面前展开","ne":"Spread It Before the Lord","ref":"列王紀下 19:14","rs":"列王纪下 19:14","re":"2 Kings 19:14","v":"將書信在耶和華面前展開","vs":"将书信在耶和华面前展开","mood":"一封威嚇的信攤開在殿裡。多年以後，城破了；全書的最後幾節，一個被囚的王被提出監。","ms":"一封威吓的信摊开在殿里。多年以后，城破了；全书的最后几节，一个被囚的王被提出监。","me":"A threatening letter is spread out in the temple. Years later the city falls, and in the last verses of the book an imprisoned king is lifted out of prison."},{"no":9,"f":"../m87.mp3","n":"甚願你賜福與我","ns":"甚愿你赐福与我","ne":"Oh That You Would Bless Me","ref":"歷代志上 4:10","rs":"历代志上 4:10","re":"1 Chronicles 4:10","v":"甚願你賜福與我，擴張我的境界","vs":"甚愿你赐福与我，扩张我的境界","mood":"九章家譜，從亞當一路數下來。名單中間，有一個人開口禱告。","ms":"九章家谱，从亚当一路数下来。名单中间，有一个人开口祷告。","me":"Nine chapters of genealogy, counting down from Adam. In the middle of the list, one man speaks a prayer."},{"no":10,"f":"../m88.mp3","n":"他的慈愛永遠長存","ns":"他的慈爱永远长存","ne":"His Love Endures Forever","ref":"歷代志上 16:34","rs":"历代志上 16:34","re":"1 Chronicles 16:34","v":"因他本為善，他的慈愛永遠長存","vs":"因他本为善，他的慈爱永远长存","mood":"約櫃安放在帳幕裡，王設立了專門稱謝的人。","ms":"约柜安放在帐幕里，王设立了专门称谢的人。","me":"The ark is placed in the tent, and the king appoints people just to give thanks."},{"no":11,"f":"../m89.mp3","n":"我是誰","ns":"我是谁","ne":"Who Am I","ref":"歷代志上 17:16","rs":"历代志上 17:16","re":"1 Chronicles 17:16","v":"我是誰，我的家算什麼","vs":"我是谁，我的家算什么","mood":"王進去，坐在耶和華面前。","ms":"王进去，坐在耶和华面前。","me":"The king goes in and sits before the LORD."},{"no":12,"f":"../m90.mp3","n":"都是你的","ns":"都是你的","ne":"All Is Yours","ref":"歷代志上 29:11","rs":"历代志上 29:11","re":"1 Chronicles 29:11","v":"尊大、能力、榮耀、強勝、威嚴都是你的","vs":"尊大、能力、荣耀、强胜、威严都是你的","mood":"金、銀、寶石堆在那裡，王說：這都是從你而來。","ms":"金、银、宝石堆在那里，王说：这都是从你而来。","me":"Gold, silver and precious stones are piled up, and the king says: all of this comes from you."},{"no":13,"f":"../m91.mp3","n":"榮光充滿了殿","ns":"荣光充满了殿","ne":"Glory Filled the House","ref":"歷代志下 5:14","rs":"历代志下 5:14","re":"2 Chronicles 5:14","v":"耶和華的榮光充滿了神的殿","vs":"耶和华的荣光充满了神的殿","mood":"吹號的、歌唱的都一齊發聲，雲充滿了殿，祭司不能站立供職。","ms":"吹号的、歌唱的都一齐发声，云充满了殿，祭司不能站立供职。","me":"Trumpeters and singers sound as one, the cloud fills the house, and the priests cannot stand to minister."},{"no":14,"f":"../m92.mp3","n":"他的眼目遍察全地","ns":"他的眼目遍察全地","ne":"His Eyes Run To and Fro","ref":"歷代志下 16:9","rs":"历代志下 16:9","re":"2 Chronicles 16:9","v":"耶和華的眼目遍察全地","vs":"耶和华的眼目遍察全地","mood":"王一個接一個，有的倚靠神，有的倚靠人。","ms":"王一个接一个，有的倚靠神，有的倚靠人。","me":"King after king: some rely on God, some rely on people."},{"no":15,"f":"../m93.mp3","n":"單仰望你","ns":"单仰望你","ne":"Our Eyes Are on You","ref":"歷代志下 20:12","rs":"历代志下 20:12","re":"2 Chronicles 20:12","v":"我們的眼目單仰望你","vs":"我们的眼目单仰望你","mood":"大軍壓境，王站在會中說：我們也不知道怎樣行。第二天，走在最前面的是歌唱的人。","ms":"大军压境，王站在会中说：我们也不知道怎样行。第二天，走在最前面的是歌唱的人。","me":"A great army closes in, and the king stands before the assembly and says: we do not know what to do. The next day those in front are the singers."},{"no":16,"f":"../m94.mp3","n":"可以上去","ns":"可以上去","ne":"Let Him Go Up","ref":"歷代志下 36:23","rs":"历代志下 36:23","re":"2 Chronicles 36:23","v":"可以上去，願耶和華他的神與他同在","vs":"可以上去，愿耶和华他的神与他同在","mood":"潔淨聖殿、守逾越節，然後還是被擄了。七十年後，一個外邦的王說：可以上去。","ms":"洁净圣殿、守逾越节，然后还是被掳了。七十年后，一个外邦的王说：可以上去。","me":"The temple is cleansed and the Passover kept, and still they are carried away. Seventy years later a foreign king says: let him go up."},{"no":17,"f":"../m95.mp3","n":"被神激動的心","ns":"被神激动的心","ne":"Whose Spirit God Stirred","ref":"以斯拉記 1:5","rs":"以斯拉记 1:5","re":"Ezra 1:5","v":"一切被神激動他心的人","vs":"一切被神激动他心的人","mood":"四萬多人，帶著殿裡的器皿，走上回家的路。","ms":"四万多人，带著殿里的器皿，走上回家的路。","me":"More than forty thousand people, carrying the temple vessels, set out on the road home."},{"no":18,"f":"../m96.mp3","n":"他本為善","ns":"他本为善","ne":"For He Is Good","ref":"以斯拉記 3:11","rs":"以斯拉记 3:11","re":"Ezra 3:11","v":"他本為善，他向以色列人永發慈愛","vs":"他本为善，他向以色列人永发慈爱","mood":"根基立定的那天，年輕的歡呼，見過舊殿的老年人大聲哭號，分不出哪個聲音是哪個。","ms":"根基立定的那天，年轻的欢呼，见过旧殿的老年人大声哭号，分不出哪个声音是哪个。","me":"On the day the foundation is laid, the young shout for joy and the old who saw the first house weep aloud, and you cannot tell one sound from the other."},{"no":19,"f":"../m97.mp3","n":"定志考究遵行","ns":"定志考究遵行","ne":"Set His Heart to Study","ref":"以斯拉記 7:10","rs":"以斯拉记 7:10","re":"Ezra 7:10","v":"以斯拉定志考究遵行耶和華的律法","vs":"以斯拉定志考究遵行耶和华的律法","mood":"一位文士，神施恩的手幫助他；他定了心志：先考究，再遵行，然後教訓人。","ms":"一位文士，神施恩的手帮助他；他定了心志：先考究，再遵行，然后教训人。","me":"A scribe, helped by the gracious hand of his God, sets his heart: first to study, then to do, then to teach."},{"no":20,"f":"../m98.mp3","n":"不敢仰面","ns":"不敢仰面","ne":"Too Ashamed to Lift My Face","ref":"以斯拉記 9:6","rs":"以斯拉记 9:6","re":"Ezra 9:6","v":"我抱愧蒙羞，不敢向我神仰面","vs":"我抱愧蒙羞，不敢向我神仰面","mood":"獻晚祭的時候，一個人撕裂衣服，雙膝跪下，向神舉手。","ms":"献晚祭的时候，一个人撕裂衣服，双膝跪下，向神举手。","me":"At the time of the evening sacrifice, a man tears his garment, falls on his knees and spreads out his hands to God."}]},{"id":"history3","n":"朗讀背景音樂系列(四)","ns":"朗读背景音乐系列(四)","ne":"Reading Background Music, Series IV","inst":"鋼琴與弦樂、豎琴","insts":"钢琴与弦乐、竖琴","inste":"Piano, strings and harp","tr":[{"no":1,"f":"../m99.mp3","n":"求你側耳聽","ns":"求你侧耳听","ne":"Let Your Ear Be Attentive","ref":"尼希米記 1:11","rs":"尼希米记 1:11","re":"Nehemiah 1:11","v":"求你側耳聽你僕人的祈禱","vs":"求你侧耳听你仆人的祈祷","mood":"書珊城的宮中，一個酒政聽見城牆拆毀的消息，坐下哭泣。","ms":"书珊城的宫中，一个酒政听见城墙拆毁的消息，坐下哭泣。","me":"In the palace at Susa, a cupbearer hears that the walls are broken down, and he sits down and weeps."},{"no":2,"f":"../m100.mp3","n":"堅固我的手","ns":"坚固我的手","ne":"Strengthen My Hands","ref":"尼希米記 6:9","rs":"尼希米记 6:9","re":"Nehemiah 6:9","v":"神啊，求你堅固我的手","vs":"神啊，求你坚固我的手","mood":"一段接一段，各人修造自己房屋對面的城牆；一手做工，一手拿兵器。","ms":"一段接一段，各人修造自己房屋对面的城墙；一手做工，一手拿兵器。","me":"Section by section, each person rebuilds the wall opposite his own house, working with one hand and holding a weapon in the other."},{"no":3,"f":"../m101.mp3","n":"靠耶和華而得的喜樂","ns":"靠耶和华而得的喜乐","ne":"The Joy of the Lord","ref":"尼希米記 8:10","rs":"尼希米记 8:10","re":"Nehemiah 8:10","v":"因靠耶和華而得的喜樂是你們的力量","vs":"因靠耶和华而得的喜乐是你们的力量","mood":"水門前的寬闊處，從清早到晌午，眾民側耳而聽，聽了就哭。利未人說：不要憂愁。","ms":"水门前的宽阔处，从清早到晌午，众民侧耳而听，听了就哭。利未人说：不要忧愁。","me":"In the open square before the Water Gate, from early morning until midday, all the people listen, and weep as they listen. The Levites say: do not grieve."},{"no":4,"f":"../m102.mp3","n":"歡聲聽到遠處","ns":"欢声听到远处","ne":"Joy Heard Far Away","ref":"尼希米記 12:43","rs":"尼希米记 12:43","re":"Nehemiah 12:43","v":"耶路撒冷中的歡聲聽到遠處","vs":"耶路撒冷中的欢声听到远处","mood":"兩隊稱謝的人在城牆上往兩邊走，最後在殿裡會合。","ms":"两队称谢的人在城墙上往两边走，最后在殿里会合。","me":"Two thanksgiving companies walk in opposite directions on the wall and meet in the house of God."},{"no":5,"f":"../m103.mp3","n":"書珊城","ns":"书珊城","ne":"In Susa the Citadel","ref":"以斯帖記 2:15","rs":"以斯帖记 2:15","re":"Esther 2:15","v":"凡看見以斯帖的都喜悅她","vs":"凡看见以斯帖的都喜悦她","mood":"一百二十七省的宮殿，大理石柱、金銀的床榻。一個隱藏身分的女子進了宮。","ms":"一百二十七省的宫殿，大理石柱、金银的床榻。一个隐藏身分的女子进了宫。","me":"In a palace of one hundred and twenty-seven provinces, with marble pillars and couches of gold and silver, a woman who hides who she is enters the palace."},{"no":6,"f":"../m104.mp3","n":"為現今的機會","ns":"为现今的机会","ne":"For Such a Time as This","ref":"以斯帖記 4:14","rs":"以斯帖记 4:14","re":"Esther 4:14","v":"焉知你得了王后的位分不是為現今的機會嗎","vs":"焉知你得了王后的位分不是为现今的机会吗","mood":"一道諭旨傳遍各省。城門口有人披麻蒙灰。宮裡傳出一句回話：我若死就死吧。","ms":"一道谕旨传遍各省。城门口有人披麻蒙灰。宫里传出一句回话：我若死就死吧。","me":"A decree goes out to every province. At the city gate someone wears sackcloth and ashes. A reply comes from the palace: if I perish, I perish."},{"no":7,"f":"../m105.mp3","n":"那夜王睡不著覺","ns":"那夜王睡不著觉","ne":"That Night the King Could Not Sleep","ref":"以斯帖記 6:1","rs":"以斯帖记 6:1","re":"Esther 6:1","v":"那夜王睡不著覺","vs":"那夜王睡不著觉","mood":"一個睡不著的夜，一本隨手翻開的歷史書。","ms":"一个睡不著的夜，一本随手翻开的历史书。","me":"A night when sleep will not come, and a book of records opened at random."},{"no":8,"f":"../m106.mp3","n":"轉憂為喜","ns":"转忧为喜","ne":"Sorrow Turned to Joy","ref":"以斯帖記 9:22","rs":"以斯帖记 9:22","re":"Esther 9:22","v":"轉憂為喜，轉悲為樂","vs":"转忧为喜，转悲为乐","mood":"抽籤定下的那一天，反倒成了歡喜的日子，要世世代代記念。","ms":"抽签定下的那一天，反倒成了欢喜的日子，要世世代代记念。","me":"The day fixed by lot becomes instead a day of gladness, to be remembered from generation to generation."}]}]
;
var KEY = 'ib_mm1';
var ST = { vol: 0.26, mode: 'auto', sid: SERIES[0].id, cur: null, rd: true };   /* mode: auto 連續／one 單曲循環／stop 播完停止 */
try { var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); if (sv.vol >= 0 && sv.vol <= 1 && sv.v26) ST.vol = sv.vol; if (/^(auto|one|stop)$/.test(sv.mode)) ST.mode = sv.mode; if (sv.sid) ST.sid = sv.sid; if (sv.rd === false) ST.rd = false; if (sv.rs) ST.rs = sv.rs; } catch (e) { }
function save() { try { localStorage.setItem(KEY, JSON.stringify({ v26: 1, vol: ST.vol, mode: ST.mode, sid: ST.sid, rd: ST.rd, rs: ST.rs })); } catch (e) { } }

/* ---------- 小工具 ---------- */
function T(zh, zs, en) { try { if (typeof L3 === 'function') return L3(zh, zs, en); } catch (e) { } return zh; }
function lg() { try { var l = state.lang; if (l === 'zh') return 'zh'; if (l === 'zs') return 'zs'; } catch (e) { } return 'en'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function pad(n) { return n < 10 ? '0' + n : '' + n; }
function fmt(t) { t = Math.floor(t || 0); return Math.floor(t / 60) + ':' + pad(t % 60); }
function pick(o, k) { var l = lg(); return l === 'zs' ? (o[k + 's'] || o[k]) : l === 'en' ? (o[k + 'e'] || o[k]) : o[k]; }
function sName(s) { var l = lg(); return l === 'zs' ? s.ns : l === 'en' ? (s.ne || s.n) : s.n; }
function sInst(s) { var l = lg(); return l === 'zs' ? s.insts : l === 'en' ? (s.inste || s.inst) : s.inst; }
function tName(t) { var l = lg(); return l === 'zs' ? t.ns : l === 'en' ? (t.ne || t.n) : t.n; }
function tMood(t) { var l = lg(); return l === 'zs' ? t.ms : l === 'en' ? (t.me || t.mood) : t.mood; }
function tRef(t) {
  var l = lg(); if (l === 'zs') return t.rs;
  if (l !== 'en') return t.ref;
  if (t.re) return t.re;
  return t.ref.replace('詩篇', 'Psalm').replace('啟示錄', 'Revelation');
}
function tVerse(t) { var l = lg(); return l === 'zs' ? t.vs : l === 'zh' ? t.v : ''; }   /* 經文只放和合本；其他語言只顯示出處 */
function ser(id) { for (var i = 0; i < SERIES.length; i++) if (SERIES[i].id === id) return SERIES[i]; return SERIES[0]; }
function track(sid, i) { var s = ser(sid); return s.tr[i]; }
function toastMsg(m) { try { toast(m); } catch (e) { } }

/* ---------- 單一 <audio>（iPhone：play() 要在點擊當下同步呼叫） ---------- */
var au = null, playing = false, duck = false, timer = { end: 0, tick: null, vol: null, afterTrack: false };
function el() {
  if (au) return au;
  au = document.createElement('audio');
  au.preload = 'none'; au.playsInline = true;
  au.setAttribute('playsinline', ''); au.setAttribute('webkit-playsinline', '');
  au.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
  au.id = 'mmAudio';
  document.body.appendChild(au);
  au.onplay = function () { playing = true; msSet(); paint(); };
  au.onpause = function () { playing = false; paint(); };
  au.onerror = function () { if (au.getAttribute('data-k')) toastMsg(T('音檔載入失敗，請稍後再試', '音频载入失败，请稍后再试', 'The audio failed to load. Please try again.')); playing = false; paint(); };
  au.ontimeupdate = function () { paintTime(); };
  au.onloadedmetadata = function () { paintTime(); };
  au.onended = function () {
    playing = false;
    if (timer.afterTrack) { timer.afterTrack = false; paint(); toastMsg(T('定時結束，音樂已停止', '定时结束，音乐已停止', 'Timer finished — music stopped')); return; }
    if (ST.mode === 'one') { au.currentTime = 0; var p = au.play(); if (p && p['catch']) p['catch'](function () { }); return; }
    if (ST.mode === 'auto') { if (!step(1, true)) { toastMsg(T('這個系列播完了', '这个系列播完了', 'End of this series')); } }
    paint();
  };
  initGain();
  applyVol();
  return au;
}
/* 音量配搭：音樂整體先壓到 0.55 倍，朗讀時再降到 0.3 倍，讓人聲清楚、音樂只在底下。
   iPhone 的 <audio>.volume 是唯讀（永遠 1），所以改走 Web Audio 的 GainNode；其他裝置照舊用 volume。 */
var duck_paused = false;
document.addEventListener('touchstart', function (e) {
  try { if (MM_IOS && au && !mmGain && mmCtx !== false && e.target.id === 'mmVol') { initGain(true); applyVol(); } } catch (x) { }
}, true);
document.addEventListener('click', function (e) {
  try { if (MM_IOS && au && !au.paused && !mmGain && mmCtx !== false && e.target.closest && e.target.closest('#rdPlay')) { initGain(true); applyVol(); } } catch (x) { }
}, true);
var MIX_MASTER = 0.55, MIX_DUCK = 0.3, mmCtx = null, mmGain = null;
function mixVol(v, d) { return Math.max(0, Math.min(1, d ? v : 1)); }   /* 滑桿＝朗讀時的音樂音量（預設 26%）；沒朗讀時原音量 */
function setOut(x) {
  if (!mmGain && mmCtx !== false && !MM_IOS) initGain();
  if (mmGain) { try { mmGain.gain.value = x; } catch (e) { } return; }
  try { au.volume = x; } catch (e) { }
}
var MM_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function initGain(force) {
  if (mmGain || mmCtx === false) return;
  if (MM_IOS && !force) return;   /* iPhone：只在按下朗讀（使用者手勢）時才建立，跟讀經音樂 App 一樣 */   /* iPhone：只在按下朗讀（使用者手勢）時才建立，跟讀經音樂 App 一樣 */
  var need = MM_IOS;
  if (!need) { try { au.volume = 0.5; need = Math.abs(au.volume - 0.5) > 0.01; au.volume = 1; } catch (e) { need = true; } }
  if (!need) return;
  try {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) { mmCtx = false; return; }
    mmCtx = new AC(); var src = mmCtx.createMediaElementSource(au);
    mmGain = mmCtx.createGain(); mmGain.gain.value = mixVol(ST.vol, duck); src.connect(mmGain); mmGain.connect(mmCtx.destination);
    try { mmCtx.resume(); } catch (e) { }
    au.addEventListener('play', function () { try { if (mmCtx.state !== 'running') mmCtx.resume(); } catch (e) { } });
    document.addEventListener('visibilitychange', function () { try { if (mmCtx.state !== 'running' && playing) mmCtx.resume(); } catch (e) { } });
    mmCtx.onstatechange = function () { try { if (mmCtx.state === 'suspended' && playing) mmCtx.resume(); } catch (e) { } };
  } catch (e) { mmCtx = false; mmGain = null; }
}
function applyVol() { if (!au) return; setOut(mixVol(ST.vol, duck)); }

/* ---------- 載入／播放 ---------- */
function load(sid, i, auto) {
  var s = ser(sid); if (i < 0 || i >= s.tr.length) return false;
  ST.cur = { sid: sid, i: i }; ST.sid = sid; save();
  var a = el(), k = sid + i;
  if (a.getAttribute('data-k') !== k) { a.setAttribute('data-k', k); a.src = DIR + s.tr[i].f; }
  if (auto) { var p = a.play(); if (p && p['catch']) p['catch'](function (e) { if (e && e.name !== 'AbortError') { playing = false; paint(); } }); }
  msSet(); paint(); return true;
}
function toggle() {
  if (!ST.cur) { load(ST.sid, 0, true); return; }
  var a = el(); if (!a.getAttribute('data-k')) { load(ST.cur.sid, ST.cur.i, true); return; }
  if (a.paused) { var p = a.play(); if (p && p['catch']) p['catch'](function () { }); } else a.pause();
}
function step(d, quiet) {
  if (!ST.cur) return false; var s = ser(ST.cur.sid), n = ST.cur.i + d;
  if (n < 0 || n >= s.tr.length) { if (!quiet) toastMsg(T(d > 0 ? '已經是最後一首' : '已經是第一首', d > 0 ? '已经是最后一首' : '已经是第一首', d > 0 ? 'This is the last piece' : 'This is the first piece')); return false; }
  load(ST.cur.sid, n, true); return true;
}
function stopAll() {
  if (au) { try { au.pause(); } catch (e) { } au.removeAttribute('src'); au.removeAttribute('data-k'); try { au.load(); } catch (e) { } }
  ST.cur = null; playing = false; clearTimer(true); paint();
  try { if ('mediaSession' in navigator) { navigator.mediaSession.playbackState = 'none'; } } catch (e) { }
}

/* ---------- 鎖屏／耳機控制 ---------- */
function msSet() {
  if (!('mediaSession' in navigator) || !ST.cur) return;
  try {
    var s = ser(ST.cur.sid), t = track(ST.cur.sid, ST.cur.i);
    navigator.mediaSession.metadata = new MediaMetadata({ title: tName(t), artist: T('默想音樂', '默想音乐', 'Meditation music') + '・' + sName(s), album: T('321互動聖經', '321互动圣经', '321 Interactive Bible'), artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
    navigator.mediaSession.playbackState = 'playing';
    var H = function (n, f) { try { navigator.mediaSession.setActionHandler(n, f); } catch (e) { } };
    H('play', function () { toggle(); }); H('pause', function () { toggle(); });
    H('previoustrack', function () { step(-1); }); H('nexttrack', function () { step(1); });
    H('seekto', function (d) { if (au && d && d.seekTime != null) au.currentTime = d.seekTime; });
    H('stop', null);
  } catch (e) { }
}

/* ---------- 睡眠定時 ---------- */
function clearTimer(silent) { clearTimeout(timer.tick); clearInterval(timer.vol); timer.end = 0; timer.afterTrack = false; if (!silent) paint(); }
function setTimer(min) {
  clearTimer(true);
  if (min === 'track') { timer.afterTrack = true; toastMsg(T('這一首播完就停止', '这一首播完就停止', 'Stops after this piece')); paint(); return; }
  if (!min) { toastMsg(T('已取消定時', '已取消定时', 'Timer cancelled')); paint(); return; }
  timer.end = Date.now() + min * 60000;
  toastMsg(T('將在 ' + min + ' 分鐘後淡出停止', '将在 ' + min + ' 分钟后淡出停止', 'Fades out and stops in ' + min + ' min'));
  var loop = function () {
    var left = timer.end - Date.now();
    if (left <= 0) { fadeOut(); return; }
    var e = document.getElementById('mmLeft'); if (e) e.textContent = Math.ceil(left / 60000) + T(' 分', ' 分', ' min');
    timer.tick = setTimeout(loop, 15000);
  };
  loop(); paint();
}
function fadeOut() {
  timer.end = 0; if (!au) { paint(); return; }
  var start = ST.vol, v = start;
  timer.vol = setInterval(function () {
    v -= start / 15;
    if (v <= 0.01) { clearInterval(timer.vol); try { au.pause(); } catch (e) { } ST.vol = start; applyVol(); paint(); return; }
    setOut(duck ? mixVol(v, true) : Math.min(1, v / (start || 1)));
  }, 1000);
}

/* ---------- 朗讀時自動降低音量 ---------- */
setInterval(function () {
  var want = false;
  try { want = !!(typeof spk !== 'undefined' && spk && spk.on && !spk.paused); } catch (e) { }
  if (want !== duck) {
    duck = want;
    /* iPhone 的音量無法由網頁調整：朗讀時改成「音樂先暫停、朗讀完自動接回」，人聲才不會被蓋住 */
    if (MM_IOS && !mmGain && au) {
      if (duck && playing) { duck_paused = true; try { au.pause(); } catch (e) { } }
      else if (!duck && duck_paused) { duck_paused = false; try { var pp = au.play(); if (pp && pp['catch']) pp['catch'](function () { }); } catch (e) { } }
    } else if (!timer.vol) applyVol();
  }
}, 700);


/* ---------- 朗讀時自動播放朗讀背景音樂（預設開、26%）；停止朗讀就停，再朗讀從上次的地方接著播 ---------- */
var RPOS = 'ib_mm_rpos', rdAuto = false, rdSaveAt = 0, rdSeen = false;
function rdOn() { try { return !!(typeof spk !== 'undefined' && spk && spk.on && !spk.paused); } catch (e) { return false; } }
function rdPos() { try { return JSON.parse(localStorage.getItem(RPOS) || 'null'); } catch (e) { return null; } }
function rdSavePos() { try { if (au && ST.cur && rdAuto) { localStorage.setItem(RPOS, JSON.stringify({ sid: ST.cur.sid, i: ST.cur.i, t: Math.floor(au.currentTime || 0) })); } } catch (e) { } }
function rdStart() {
  var on = rdOn(); if (!on) { rdSeen = false; return; }
  if (rdSeen) return; rdSeen = true;
  if (!ST.rd || playing) return;
  var a = el(), p = rdPos(), sid = 'torah', i = 0, t = 0;
  if (ST.cur) { sid = ST.cur.sid; i = ST.cur.i; }
  else if (p && ser(p.sid) && ser(p.sid).id === p.sid && p.i < ser(p.sid).tr.length) { sid = p.sid; i = p.i; t = p.t || 0; }
  else if (ST.rs && ser(ST.rs).id === ST.rs) sid = ST.rs;
  if (MM_IOS) { try { initGain(true); } catch (e) { } }
  rdAuto = true; duck = true; applyVol();
  if (t > 1) { var seek = function () { try { a.currentTime = t; } catch (e) { } a.removeEventListener('loadedmetadata', seek); }; a.addEventListener('loadedmetadata', seek); }
  load(sid, i, true);
}
function rdStop() { if (rdAuto && playing && au) { rdSavePos(); try { au.pause(); } catch (e) { } } rdAuto = false; }
document.addEventListener('click', function () { try { rdStart(); } catch (x) { } }, false);
document.addEventListener('touchend', function () { try { rdStart(); } catch (x) { } }, false);
setInterval(function () {
  try {
    if (!rdOn()) rdSeen = false;
    if (rdAuto && !rdOn()) { rdStop(); }
    else if (!rdSeen && rdOn()) { rdStart(); }
    else if (rdAuto && playing && Date.now() - rdSaveAt > 4000) { rdSaveAt = Date.now(); rdSavePos(); }
  } catch (e) { }
}, 800);

/* ---------- 畫面 ---------- */
var css = document.createElement('style');
css.textContent = [
  '#mmBar{position:fixed;left:8px;right:8px;bottom:calc(var(--tabbar-h,62px) + env(safe-area-inset-bottom) + 8px);z-index:60;display:none;align-items:center;gap:6px;padding:6px 8px 6px 12px;background:var(--surface,#fff);color:var(--ink);border:1px solid var(--border-strong,#C6B48C);border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.22);max-width:620px;margin:0 auto}',
  '#mmBar.on{display:flex}',
  '#mmBar .mi{flex:1;min-width:0;cursor:pointer;line-height:1.35}',
  '#mmBar .mi b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '#mmBar .mi span{display:block;font-size:11.5px;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
  '#mmBar button{width:36px;height:36px;border-radius:50%;border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);font-size:15px;cursor:pointer;padding:0}',
  '#mmBar .pp{background:var(--gold,#96682A);border-color:var(--gold,#96682A);color:#fff}',
  '#mmBar .pg{position:absolute;left:12px;right:12px;bottom:0;height:2px;background:transparent}',
  '#mmBar .pg i{display:block;height:2px;width:0;background:var(--gold,#96682A);border-radius:2px}',
  '#mmMask{position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}',
  '#mmMask .mmcard{background:var(--surface,#fff);color:var(--ink);width:100%;max-width:640px;max-height:88vh;max-height:88dvh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 18px calc(18px + env(safe-area-inset-bottom))}',
  '#mmMask h3{margin:0;font-size:17px}',
  '#mmMask .mm-x{float:right;border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);border-radius:9px;height:34px;min-width:34px;font-size:15px;cursor:pointer}',
  '#mmMask .mm-note{font-size:12.5px;line-height:1.7;color:var(--ink-soft);margin:6px 0 10px}',
  '#mmMask .mm-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}',
  '#mmMask .mm-chip{border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);border-radius:999px;padding:5px 12px;font-size:13px;cursor:pointer}',
  '#mmMask .mm-chip.on{background:var(--gold,#96682A);border-color:var(--gold,#96682A);color:#fff}',
  '#mmMask .mm-now{border:1px solid var(--border,#DCCEAC);border-radius:14px;padding:12px 14px;margin:8px 0;background:var(--bg,#fff)}',
  '#mmMask .mm-now b{display:block;font-size:17px}',
  '#mmMask .mm-now .ref{font-size:12.5px;color:var(--gold,#96682A);margin-top:2px}',
  '#mmMask .mm-now .vs{font-size:14px;line-height:1.8;margin:6px 0 2px;color:var(--ink)}',
  '#mmMask .mm-seek{display:flex;align-items:center;gap:8px;margin:8px 0 2px;font-size:12px;color:var(--ink-soft)}',
  '#mmMask .mm-seek input{flex:1;accent-color:var(--gold,#96682A)}',
  '#mmMask .mm-ctl{display:flex;justify-content:center;align-items:center;gap:14px;margin:6px 0}',
  '#mmMask .mm-ctl button{width:46px;height:46px;border-radius:50%;border:1px solid var(--border-strong,#C6B48C);background:var(--bg,#fff);color:var(--ink);font-size:18px;cursor:pointer;padding:0}',
  '#mmMask .mm-ctl .pp{width:56px;height:56px;background:var(--gold,#96682A);border-color:var(--gold,#96682A);color:#fff;font-size:22px}',
  '#mmMask .mm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}',
  '#mmMask .mm-vol{display:flex;align-items:center;gap:8px;font-size:13px;margin:8px 0}',
  '#mmMask .mm-vol input{flex:1;accent-color:var(--gold,#96682A)}',
  '#mmMask ol{list-style:none;margin:6px 0 0;padding:0}',
  '#mmMask li{display:flex;align-items:center;gap:10px;padding:9px 6px;border-top:1px solid var(--border,#DCCEAC);cursor:pointer}',
  '#mmMask li .no{width:26px;text-align:center;font-size:13px;color:var(--ink-faint)}',
  '#mmMask li .tt{flex:1;min-width:0;line-height:1.4}',
  '#mmMask li .tt b{display:block;font-size:15px}',
  '#mmMask li .tt em{display:block;font-style:normal;font-size:12px;color:var(--ink-soft)}',
  '#mmMask li.cur .tt b{color:var(--gold,#96682A)}',
  '#mmMask li .eq{font-size:14px;width:20px;text-align:center}'
].join('\n');
document.head.appendChild(css);

function bar() {
  var b = document.getElementById('mmBar');
  if (!b) {
    b = document.createElement('div'); b.id = 'mmBar';
    b.onclick = function (e) {
      var t = e.target.closest('button'); 
      if (t) { if (t.id === 'mmbP') toggle(); else if (t.id === 'mmbN') step(1); else if (t.id === 'mmbX') stopAll(); return; }
      if (e.target.closest('.mi')) open();
    };
    document.body.appendChild(b);
  }
  return b;
}
function paintBar() {
  var b = bar();
  if (!ST.cur) { b.className = ''; b.innerHTML = ''; return; }
  var s = ser(ST.cur.sid), t = track(ST.cur.sid, ST.cur.i);
  b.className = 'on';
  b.innerHTML = '<div class="mi"><b>🎧 ' + esc(tName(t)) + '</b><span>' + esc(sName(s)) + '・' + esc(tRef(t)) + '</span></div>' +
    '<button id="mmbP" class="pp" aria-label="' + esc(T('播放或暫停', '播放或暂停', 'Play or pause')) + '">' + (playing ? '⏸' : '▶') + '</button>' +
    '<button id="mmbN" aria-label="' + esc(T('下一首', '下一首', 'Next')) + '">⏭</button>' +
    '<button id="mmbX" aria-label="' + esc(T('關閉音樂', '关闭音乐', 'Close music')) + '">✕</button>' +
    '<div class="pg"><i id="mmbG"></i></div>';
  paintTime();
}
function paintTime() {
  if (!au) return; var d = au.duration, c = au.currentTime;
  var g = document.getElementById('mmbG'); if (g && d) g.style.width = Math.min(100, c / d * 100) + '%';
  var sk = document.getElementById('mmSeek');
  if (sk && d && !sk.getAttribute('data-d')) sk.value = Math.round(c / d * 1000);
  var a = document.getElementById('mmCur'); if (a) a.textContent = fmt(c);
  var z = document.getElementById('mmDur'); if (z) z.textContent = d ? fmt(d) : '--:--';
}
function paint() {
  paintBar();
  var tb = document.getElementById('rdMm'); if (tb) tb.classList.toggle('on', !!ST.cur);
  var m = document.getElementById('mmMask'); if (m) paintSheet(m);
}

function rdLabel() { return ST.rd ? T('🎵 朗讀時自動播放：開', '🎵 朗读时自动播放：开', '🎵 Auto-play while reading: On') : T('🔇 朗讀時自動播放：關', '🔇 朗读时自动播放：关', '🔇 Auto-play while reading: Off'); }
function modeLabel() {
  return ST.mode === 'auto' ? T('🔁 連續播放', '🔁 连续播放', '🔁 Play on') : ST.mode === 'one' ? T('🔂 單曲循環', '🔂 单曲循环', '🔂 Repeat one') : T('⏹ 播完停止', '⏹ 播完停止', '⏹ Stop at end');
}
function timerLabel() {
  if (timer.end) return T('😴 定時 ', '😴 定时 ', '😴 Timer ') + '<span id="mmLeft">' + Math.max(1, Math.ceil((timer.end - Date.now()) / 60000)) + T(' 分', ' 分', ' min') + '</span>';
  if (timer.afterTrack) return T('😴 播完這首停止', '😴 播完这首停止', '😴 Stop after this piece');
  return T('😴 睡眠定時', '😴 睡眠定时', '😴 Sleep timer');
}
function paintSheet(m) {
  var card = m.querySelector('.mmcard'); if (!card) return;
  var keepScroll = card.scrollTop;
  var cur = ST.cur, s = ser(ST.sid);
  var h = '<button class="mm-x" id="mmX" aria-label="' + esc(T('關閉', '关闭', 'Close')) + '">✕</button><h3>🎧 ' + esc(T('默想音樂', '默想音乐', 'Meditation music')) + '</h3>' +
    '<div class="mm-note">' + esc(T('一邊讀聖經，一邊在安靜的音樂裡默想。關掉這個視窗，音樂仍會繼續播放；朗讀經文時音樂會自動變小聲。', '一边读圣经，一边在安静的音乐里默想。关掉这个窗口，音乐仍会继续播放；朗读经文时音乐会自动变小声。', 'Read the Bible while meditating to quiet music. Close this window and the music keeps playing; it lowers automatically while the Bible is read aloud.')) + '</div>';
  if (cur) {
    var cs = ser(cur.sid), ct = track(cur.sid, cur.i), v = tVerse(ct);
    h += '<div class="mm-now"><b>' + esc(tName(ct)) + '</b><div class="ref">' + esc(sName(cs)) + '・' + esc(tRef(ct)) + '・' + esc(tMood(ct)) + '</div>' + (v ? '<div class="vs">' + esc(v) + '</div>' : '') +
      '<div class="mm-seek"><span id="mmCur">0:00</span><input id="mmSeek" type="range" min="0" max="1000" value="0" aria-label="' + esc(T('播放進度', '播放进度', 'Progress')) + '"><span id="mmDur">--:--</span></div>' +
      '<div class="mm-ctl"><button id="mmP0" aria-label="' + esc(T('上一首', '上一首', 'Previous')) + '">⏮</button><button id="mmPP" class="pp" aria-label="' + esc(T('播放或暫停', '播放或暂停', 'Play or pause')) + '">' + (playing ? '⏸' : '▶') + '</button><button id="mmN0" aria-label="' + esc(T('下一首', '下一首', 'Next')) + '">⏭</button></div>' +
      '<div class="mm-row"><button class="mm-chip" id="mmMode">' + modeLabel() + '</button><button class="mm-chip" id="mmTimer">' + timerLabel() + '</button></div><div class="mm-row"><button class="mm-chip" id="mmRd">' + rdLabel() + '</button></div>' +
      (false ? '<div class="mm-vol" style="font-size:12.5px;opacity:.75">🔈 iPhone 請用手機側邊音量鍵調整；朗讀時音樂會先暫停，讀完自動接回。</div><div style="display:none">' : '<div>') + '<div class="mm-vol"><span>🔈</span><input id="mmVol" type="range" min="0" max="100" value="' + Math.round(ST.vol * 100) + '" aria-label="' + esc(T('音量', '音量', 'Volume')) + '"><span>🔊</span></div></div></div>';
  } else {
    h += '<div class="mm-row"><button class="mm-chip" id="mmMode">' + modeLabel() + '</button><button class="mm-chip" id="mmTimer">' + timerLabel() + '</button></div><div class="mm-row"><button class="mm-chip" id="mmRd">' + rdLabel() + '</button></div>';
  }
  h += '<div class="mm-tabs">' + SERIES.map(function (x) { return '<button class="mm-chip' + (x.id === ST.sid ? ' on' : '') + '" data-s="' + x.id + '">' + esc(sName(x)) + '</button>'; }).join('') + '</div>' +
    '<div class="mm-note" style="margin-top:0">' + esc(sInst(s)) + '</div><ol>' +
    s.tr.map(function (t, i) {
      var on = cur && cur.sid === s.id && cur.i === i;
      return '<li data-i="' + i + '" class="' + (on ? 'cur' : '') + '"><span class="no">' + pad(t.no) + '</span><span class="tt"><b>' + esc(tName(t)) + '</b><em>' + esc(tRef(t)) + '・' + esc(tMood(t)) + '</em></span><span class="eq">' + (on ? (playing ? '🔊' : '⏸') : '▶') + '</span></li>';
    }).join('') + '</ol>';
  card.innerHTML = h; card.scrollTop = keepScroll; paintTime();
}
function timerMenu() {
  var d = document.createElement('div'); d.id = 'mmTM';
  d.style.cssText = 'position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:20px';
  var opts = [15, 30, 45, 60, 90];
  d.innerHTML = '<div style="background:var(--surface,#fff);color:var(--ink);border-radius:16px;padding:16px 18px;max-width:360px;width:100%"><b style="font-size:16px">' + esc(T('睡眠定時', '睡眠定时', 'Sleep timer')) + '</b><div class="mm-note" style="font-size:12.5px;color:var(--ink-soft);margin:6px 0 10px">' + esc(T('時間到音樂會慢慢淡出再停止。', '时间到音乐会慢慢淡出再停止。', 'The music fades out slowly, then stops.')) + '</div><div class="mm-tabs" style="display:flex;gap:6px;flex-wrap:wrap">' +
    opts.map(function (n) { return '<button class="mm-chip" data-t="' + n + '">' + n + T(' 分鐘', ' 分钟', ' min') + '</button>'; }).join('') +
    '<button class="mm-chip" data-t="track">' + esc(T('播完這首', '播完这首', 'After this piece')) + '</button><button class="mm-chip" data-t="0">' + esc(T('取消定時', '取消定时', 'Cancel timer')) + '</button></div></div>';
  d.onclick = function (e) {
    var b = e.target.closest('[data-t]');
    if (b) { var v = b.getAttribute('data-t'); setTimer(v === 'track' ? 'track' : +v); d.remove(); return; }
    if (e.target === d) d.remove();
  };
  document.body.appendChild(d);
}
function open() {
  var old = document.getElementById('mmMask'); if (old) { old.remove(); return; }
  var m = document.createElement('div'); m.id = 'mmMask';
  m.innerHTML = '<div class="mmcard"></div>';
  document.body.appendChild(m);
  el();
  m.onclick = function (e) {
    var t = e.target;
    if (t === m || t.closest('#mmX')) { m.remove(); return; }
    var b;
    if ((b = t.closest('#mmPP'))) { toggle(); return; }
    if (t.closest('#mmP0')) { if (au && au.currentTime > 4) { au.currentTime = 0; } else step(-1); return; }
    if (t.closest('#mmN0')) { step(1); return; }
    if (t.closest('#mmMode')) { ST.mode = ST.mode === 'auto' ? 'one' : ST.mode === 'one' ? 'stop' : 'auto'; save(); paint(); return; }
    if (t.closest('#mmRd')) { ST.rd = !ST.rd; save(); if (!ST.rd) rdStop(); paint(); return; }
    if (t.closest('#mmTimer')) { timerMenu(); return; }
    if ((b = t.closest('[data-s]'))) { ST.sid = b.getAttribute('data-s'); save(); paint(); return; }
    if ((b = t.closest('li[data-i]'))) {
      var i = +b.getAttribute('data-i');
      if (ST.cur && ST.cur.sid === ST.sid && ST.cur.i === i) { toggle(); return; }
      load(ST.sid, i, true);
    }
  };
  m.addEventListener('input', function (e) {
    if (e.target.id === 'mmVol') { ST.vol = e.target.value / 100; if (MM_IOS && !mmGain && mmCtx !== false && au) initGain(true); applyVol(); }
    else if (e.target.id === 'mmSeek' && au && au.duration) { e.target.setAttribute('data-d', '1'); au.currentTime = e.target.value / 1000 * au.duration; }
  });
  m.addEventListener('change', function (e) {
    if (e.target.id === 'mmVol') save();
    if (e.target.id === 'mmSeek') e.target.removeAttribute('data-d');
  });
  paintSheet(m);
}

window.MM321 = { open: open, toggle: toggle, next: function () { step(1); }, prev: function () { step(-1); }, stop: stopAll, load: load,
  playing: function () { return !!ST.cur; }, isPlaying: function () { return playing; }, current: function () { return ST.cur; }, series: SERIES };
})();

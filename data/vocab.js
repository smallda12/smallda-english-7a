// 全冊單字表：單字、詞性、中譯依 115 學年度課本單字範圍整理；例句為本站原創自編。
// 每列格式：單字|詞性|中譯|例句|例句中譯
const parse = (code, text) =>
  text
    .trim()
    .split("\n")
    .map((line) => {
      const [word, pos, zh, ex, exZh] = line.split("|");
      return { id: `${code}:${word}`, word, pos, zh, ex, exZh };
    });

export const VOCAB = {
  "eng-gr": parse(
    "gr",
    `
thank|v.|感謝|Thank you for your help.|謝謝你的幫忙。
name|n.|名字|My name is Amy.|我的名字是 Amy。
How old...?|片語|……幾歲？|How old is your dog?|你的狗幾歲？
year(s) old|片語|……歲|I am twelve years old.|我十二歲。
`
  ),
  "eng-l1": parse(
    "l1",
    `
family|n.|家人；家庭|I love my family.|我愛我的家人。
husband|n.|丈夫|Her husband is a doctor.|她的丈夫是醫生。
wife|n.|妻子|His wife is very kind.|他的妻子很親切。
uncle|n.|叔（伯）父；姑（姨）丈；舅舅|My uncle is tall.|我的叔叔很高。
aunt|n.|嬸嬸；伯母；姑（姨）媽；舅媽|My aunt is a nurse.|我的阿姨是護理師。
cousin|n.|堂（表）兄弟姐妹|Leo is my cousin.|Leo 是我的表哥。
son|n.|兒子|Their son is ten.|他們的兒子十歲。
daughter|n.|女兒|Mrs. Chen's daughter is cute.|陳太太的女兒很可愛。
parent|n.|雙親之一（複數 parents）|My parents are teachers.|我的爸媽是老師。
child|n.|孩子（複數 children）|The child is happy.|這個孩子很開心。
young|adj.|年輕的|Our teacher is young.|我們的老師很年輕。
man|n.|男人（複數 men）|That man is my dad.|那個男人是我爸爸。
handsome|adj.|英俊的|My brother is handsome.|我哥哥很英俊。
our|det.|我們的|This is our classroom.|這是我們的教室。
PE|n.|體育|Mr. Lee is our PE teacher.|李老師是我們的體育老師。
really|adv.|真地|She is really nice.|她人真的很好。
classroom|n.|教室|The classroom is big.|這間教室很大。
same|adj.|一樣的|We are in the same school.|我們念同一所學校。
class|n.|班級；課程|Ben is in my class.|Ben 在我班上。
again|adv.|再一次|Please say it again.|請再說一次。
Nice to meet you.|句子|很高興認識你。|Hello, Ben. Nice to meet you.|哈囉，Ben。很高興認識你。
too|adv.|也|I am a student, too.|我也是學生。
news|n.|消息；新聞|That is good news.|那是好消息。
problem|n.|問題|It is not a problem.|這不成問題。
strict|adj.|嚴格的|Is your dad strict?|你爸爸嚴格嗎？
junior high school|n.|國民中學|I am a junior high school student.|我是國中生。
warm|adj.|溫暖的|Her smile is warm.|她的笑容很溫暖。
farmer|n.|農夫|My grandpa is a farmer.|我爺爺是農夫。
cook|n.; v.|廚師；煮|My mom is a good cook.|我媽媽很會做菜。
nurse|n.|護理師；護士|The nurse is helpful.|這位護理師很熱心。
beautiful|adj.|漂亮的；美麗的|What a beautiful day!|多美好的一天！
woman|n.|女人（複數 women）|The woman is my aunt.|那位女士是我阿姨。
doctor|n.|醫生|Is your mother a doctor?|你媽媽是醫生嗎？
senior high school|n.|高級中學|My sister is in senior high school.|我姐姐在念高中。
pet|n.|寵物|My pet is a cat.|我的寵物是一隻貓。
cute|adj.|可愛的|The baby is so cute.|這個寶寶好可愛。
nice|adj.|好的；好心的|Our classmates are nice.|我們的同學人很好。
`
  ),
  "eng-l2": parse(
    "l2",
    `
monkey|n.|猴子|The monkey is on the tree.|猴子在樹上。
fox|n.|狐狸|Is that a fox?|那是狐狸嗎？
sheep|n.|綿羊（複數也是 sheep）|Those sheep are white.|那些綿羊是白色的。
tiger|n.|老虎|Tigers are big animals.|老虎是大型動物。
zebra|n.|斑馬|The zebra is black and white.|斑馬是黑白相間的。
lion|n.|獅子|The lions are in the zoo.|獅子在動物園裡。
mouse|n.|老鼠（複數 mice）|A mouse is very small.|老鼠很小。
bear|n.|熊|That bear is big.|那隻熊很大。
movie theater|n.|電影院|The movie theater is new.|這間電影院是新的。
Chinese|adj.; n.|中國的；中國人；中文|He can speak Chinese.|他會說中文。
animal|n.|動物|What is your favorite animal?|你最喜歡什麼動物？
sign|n.|符號|What is this sign?|這是什麼符號？
rat|n.|大老鼠|The rat is under the box.|大老鼠在箱子底下。
ox|n.|（公）牛（複數 oxen）|The ox is strong.|這頭牛很強壯。
rabbit|n.|兔子|Her rabbits are cute.|她的兔子很可愛。
dragon|n.|龍|I am a Dragon.|我屬龍。
snake|n.|蛇|The snake is long.|這條蛇很長。
horse|n.|馬|These are my uncle's horses.|這些是我叔叔的馬。
goat|n.|山羊|Is it a goat or a sheep?|牠是山羊還是綿羊？
rooster|n.|公雞|The rooster is loud.|這隻公雞很吵。
smart|adj.|聰明的|Monkeys are smart.|猴子很聰明。
energetic|adj.|充滿活力的|My little brother is energetic.|我弟弟精力充沛。
true|adj.|真的；真實的|Is it true?|這是真的嗎？
no wonder|片語|難怪|He is a PE teacher. No wonder he is strong.|他是體育老師，難怪很壯。
people|n.|人們（單數 person）|Those people are nice.|那些人很好。
What about...?|句型|……怎麼樣？|I like dogs. What about you?|我喜歡狗，你呢？
people person|n.|人緣好的人|Amy is a people person.|Amy 人緣很好。
picture|n.|照片；圖畫|This is a picture of my family.|這是我的全家福。
elephant|n.|大象|Elephants are very big.|大象非常大。
or|conj.|或者|Is it big or small?|它是大的還是小的？
size|n.|尺寸|These bags are the same size.|這些袋子尺寸一樣。
different|adj.|不同的|The two pictures are different.|這兩張圖不一樣。
very|adv.|很；非常|The zoo is very big.|這座動物園很大。
their|det.|牠們的；他們的|Their ears are long.|牠們的耳朵很長。
meter|n.|公尺|The snake is two meters long.|這條蛇兩公尺長。
but|conj.|但是|He is short but strong.|他個子矮但很壯。
only|adv.|僅僅；只|The cat is only one year old.|這隻貓才一歲。
lifespan|n.|壽命|An elephant's lifespan is long.|大象的壽命很長。
`
  ),
  "eng-l3": parse(
    "l3",
    `
living room|n.|客廳|The TV is in the living room.|電視在客廳。
bedroom|n.|臥室|My bedroom is small.|我的臥室很小。
bathroom|n.|浴室|Where is the bathroom?|浴室在哪裡？
dining room|n.|飯廳|We are in the dining room.|我們在飯廳。
behind|prep.|在……後面|The cat is behind the door.|貓在門後面。
in front of|prep.|在……前面|The bike is in front of the house.|腳踏車在房子前面。
between|prep.|在……中間|The ball is between two chairs.|球在兩張椅子中間。
next to|prep.|在……旁邊|The desk is next to the bed.|書桌在床旁邊。
near|prep.|在……附近|My house is near the park.|我家在公園附近。
please|int.|請|Come in, please.|請進。
house|n.|房子|Their house is big.|他們的房子很大。
quiet|adj.|安靜的|The room is quiet.|房間很安靜。
style|n.|風格；款式|I like the style of this chair.|我喜歡這張椅子的款式。
idea|n.|想法；點子|That is a great idea.|那是個好主意。
let's...|句型|我們一起……吧|Let's clean the room.|我們打掃房間吧。
get|v.|獲得|You can get ideas from books.|你可以從書中得到靈感。
some|adj.; pron.|一些的；一些|There are some books on the desk.|書桌上有一些書。
tool|n.|工具|This is a useful tool.|這是個好用的工具。
smartphone|n.|智慧型手機|My smartphone is on the sofa.|我的手機在沙發上。
step|n.|步驟；一步|What is the first step?|第一步是什麼？
upload|v.|上傳|Please upload your picture.|請上傳你的圖片。
photo|n.|相片|Look at this photo.|看這張相片。
choose|v.|選擇|Choose one color.|選一個顏色。
type|n.|種類|What type of room is it?|這是哪種房間？
theme|n.|主題|The theme of my room is the sea.|我房間的主題是海洋。
wait|v.|等待|Wait for me, please.|請等我。
expensive|adj.|昂貴的|The sofa is expensive.|這張沙發很貴。
with|prep.|和；對……來說|I live with my parents.|我和爸媽住在一起。
question|n.|問題|May I ask a question?|我可以問一個問題嗎？
I see.|句子|我了解了|I see. The key is in your bag.|我懂了，鑰匙在你包包裡。
soft|adj.|柔軟的|The pillow is soft.|枕頭很軟。
hard|adj.|硬的|This chair is too hard.|這張椅子太硬了。
in fact|片語|事實上|In fact, I like my small room.|事實上，我喜歡我的小房間。
around|prep.; adv.|圍繞；到處|There are chairs around the table.|桌子周圍有椅子。
world|n.|世界|The world is big.|世界很大。
kitchen|n.|廚房|Dad is in the kitchen.|爸爸在廚房。
beside|prep.|在……旁邊|Sit beside me.|坐在我旁邊。
ice|n.|冰|There is ice in my cup.|我的杯子裡有冰塊。
inside|prep.; adv.|在……裡面；在室內|The dog is inside the house.|狗在屋子裡。
blanket|n.|毛毯|The blanket is warm.|這條毯子很溫暖。
`
  ),
  "eng-l4": parse(
    "l4",
    `
listen|v.|聽|Listen to the teacher.|聽老師說。
voice|n.|聲音；歌喉|She has a sweet voice.|她的歌聲很甜美。
stand up|片語|站起來|Please stand up.|請起立。
sit down|片語|坐下|You can sit down now.|你現在可以坐下了。
take a photo|片語|拍照|Can I take a photo here?|我可以在這裡拍照嗎？
make|v.|製造|I can make a cake.|我會做蛋糕。
any|adj.; pron.|任何（的）|I don't have any questions.|我沒有任何問題。
noise|n.|噪音|Don't make any noise.|別發出噪音。
can't|aux.|不能；不會；不可以|I can't swim.|我不會游泳。
talk|v.|講話|Don't talk in the library.|別在圖書館講話。
noisy|adj.|吵鬧的|The street is noisy.|這條街很吵。
late|adj.|晚的；遲到的|Don't be late for school.|上學別遲到。
early|adj.|早的；初期的|It is still early.|時間還早。
sidewalk|n.|人行道|Walk on the sidewalk.|走在人行道上。
song|n.|歌曲|I like this song.|我喜歡這首歌。
check out|片語|查看|Check out this new app.|看看這個新的應用程式。
cross|v.|跨越|Don't cross the street now.|現在別過馬路。
road|n.|道路|The road is long.|這條路很長。
watch out|片語|小心；注意|Watch out! A car is coming.|小心！有車來了。
real|adj.|真的；真實的|Is that a real dog?|那是真的狗嗎？
all the time|片語|一直|He sings all the time.|他一直在唱歌。
Guess what?|句子|你猜怎麼著？|Guess what? I can ride a bike now.|你猜怎麼著？我會騎腳踏車了。
traffic lights|n.|紅綠燈|Stop at the traffic lights.|在紅綠燈前停下。
ground|n.|地面|Don't sit on the ground.|別坐在地上。
design|n.; v.|設計|I like the design of this bag.|我喜歡這個包包的設計。
user|n.|使用者|The app has many users.|這個應用程式有很多使用者。
download|v.|下載|You can download the song.|你可以下載這首歌。
warn|v.|警告|The lights warn drivers.|這些燈會警告駕駛。
oncoming|adj.|迎面而來的|Look out for oncoming cars.|注意迎面而來的車。
crosswalk|n.|斑馬線|Use the crosswalk.|請走斑馬線。
also|adv.|而且；也|He can also dance.|他也會跳舞。
the USA|n.|美國|My cousin lives in the USA.|我表哥住在美國。
special|adj.|特別的|Today is a special day.|今天是特別的日子。
lane|n.|小路；小巷|My house is in a quiet lane.|我家在一條安靜的巷子裡。
way|n.|方式；方法；路|This is a good way to learn.|這是學習的好方法。
other|adj.|其他的|Where are the other students?|其他學生在哪裡？
`
  ),
  "eng-l5": parse(
    "l5",
    `
week|n.|星期|There are seven days in a week.|一星期有七天。
Monday|n.|星期一|I am busy on Monday.|我星期一很忙。
Tuesday|n.|星期二|We have PE on Tuesday.|我們星期二有體育課。
Wednesday|n.|星期三|Today is Wednesday.|今天是星期三。
basketball|n.|籃球|They are playing basketball.|他們正在打籃球。
Thursday|n.|星期四|See you on Thursday.|星期四見。
Friday|n.|星期五|I am happy on Friday.|我星期五很開心。
Saturday|n.|星期六|Are you free on Saturday?|你星期六有空嗎？
birthday|n.|生日|Happy birthday to you!|祝你生日快樂！
party|n.|派對|We are having a party.|我們正在開派對。
Sunday|n.|星期日|I sleep late on Sunday.|我星期日睡到很晚。
day|n.|日|What day is today?|今天星期幾？
weekend|n.|週末|Have a nice weekend.|週末愉快。
noon|n.|中午|We eat lunch at noon.|我們中午吃午餐。
wake up|片語|醒來|Wake up! It is seven.|起床！七點了。
look for|片語|尋找|I am looking for my key.|我正在找我的鑰匙。
Hurry up.|句子|快一點。|Hurry up. The bus is here.|快一點，公車來了。
by the way|片語|順帶一提|By the way, where is Tom?|對了，Tom 在哪裡？
join|v.|參加；加入|Can you join us?|你可以加入我們嗎？
group|n.|團體|There are five people in our group.|我們這組有五個人。
chat|n.; v.|談話|They are chatting online.|他們正在線上聊天。
tonight|adv.|今晚|What are you doing tonight?|你今晚要做什麼？
meeting|n.|會議|Mom is in a meeting.|媽媽正在開會。
p.m.|adv.|下午；晚上|The show is at 8 p.m.|表演在晚上八點。
life|n.|生活|School life is fun.|學校生活很有趣。
prepare|v.|準備|I am preparing dinner.|我正在準備晚餐。
o'clock|adv.|……點鐘|It is nine o'clock.|現在九點鐘。
everyone (everybody)|pron.|每個人；各位|Everyone is here.|大家都到了。
a.m.|adv.|上午；凌晨|Class starts at 8 a.m.|早上八點開始上課。
city|n.|城市|Taipei is a big city.|臺北是個大城市。
say|v.|說|What are you saying?|你在說什麼？
sun|n.|太陽|The sun is warm.|陽光很溫暖。
rise|v.|上升|The sun is rising.|太陽正在升起。
shine|v.|照耀；發光|The stars are shining.|星星正在閃耀。
dinner|n.|晚餐|We are eating dinner.|我們正在吃晚餐。
`
  ),
  "eng-l6": parse(
    "l6",
    `
gate|n.|大門|Meet me at the school gate.|在校門口跟我碰面。
sports field|n.|運動場；操場|They are running on the sports field.|他們正在操場上跑步。
basketball court|n.|籃球場|There is a basketball court in the park.|公園裡有一座籃球場。
restroom|n.|廁所|Is there a restroom here?|這裡有廁所嗎？
library|n.|圖書館|There are many books in the library.|圖書館裡有很多書。
playground|n.|遊樂場|The kids are in the playground.|孩子們在遊樂場。
swing|n.|秋千|There are two swings.|有兩座秋千。
slide|n.|滑梯|The slide is high.|滑梯很高。
garden|n.|花園|There are flowers in the garden.|花園裡有花。
seesaw|n.|蹺蹺板|Let's play on the seesaw.|我們去玩蹺蹺板吧。
basket|n.|籃子|There is some bread in the basket.|籃子裡有一些麵包。
rest|n.; v.|休息|Let's take a rest.|我們休息一下吧。
show... around|片語|帶……參觀|I can show you around.|我可以帶你四處看看。
building|n.|建築物|That building is new.|那棟建築是新的。
gym|n.|體育館|We play ball in the gym.|我們在體育館打球。
work out|片語|鍛鍊身體|My dad works out on Sunday.|我爸爸星期日健身。
after school|片語|放學後|I play basketball after school.|我放學後打籃球。
large|adj.|大的；大量的|Our school is large.|我們學校很大。
classmate|n.|同班同學|She is my new classmate.|她是我的新同學。
put|v.|放置|Put your bag here.|把書包放這裡。
shelf|n.|架子（複數 shelves）|There are cups on the shelf.|架子上有杯子。
outside|prep.; adv.|在……外面；在室外|The dog is outside.|狗在外面。
worry|v.|擔心|Don't worry.|別擔心。
wear|v.|穿；戴|He is wearing a hat.|他戴著帽子。
still|adv.|仍然|It is still raining.|雨還在下。
find|v.|找到；發現|I can't find my pen.|我找不到我的筆。
feet|n.|腳（單數 foot）|My feet are cold.|我的腳很冷。
hungry|adj.|飢餓的|Are you hungry?|你餓了嗎？
sandwich|n.|三明治|There is a sandwich for you.|這裡有一個給你的三明治。
find one's feet|片語|適應新環境|The new student is finding her feet.|那位新生正在適應環境。
meaning|n.|意思；意義|What is the meaning of this word?|這個字是什麼意思？
think|v.|想起；思考；認為|I think it is a good school.|我認為這是間好學校。
a lot of|片語|許多的（＝lots of）|There are a lot of trees here.|這裡有很多樹。
thing|n.|事；物|There are many things in the box.|箱子裡有很多東西。
however|adv.|然而|The gym is old. However, it is clean.|體育館很舊，不過很乾淨。
friendly|adj.|友善的|My classmates are friendly.|我的同學很友善。
`
  ),
};

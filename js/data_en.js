/* ===== DỮ LIỆU TIẾNG ANH =====
   Từ có hình: từ | nghĩa | bậc (0..6) | tên hình | nhóm */
const WORDS_RAW = `
cat|con mèo|0||animal
dog|con chó|0||animal
fish|con cá|0||animal
bird|con chim|0||animal
duck|con vịt|0||animal
pig|con lợn|0||animal
cow|con bò|0||animal
bee|con ong|0|honeybee|animal
red|màu đỏ|0|@#e5383b|color
blue|màu xanh dương|0|@#2f7de1|color
yellow|màu vàng|0|@#ffd21f|color
green|màu xanh lá|0|@#38b24a|color
sun|mặt trời|0||nature
star|ngôi sao|0||nature
ball|quả bóng|0|soccer-ball|thing
car|ô tô|0|automobile|transport
bus|xe buýt|0||transport
apple|quả táo|0|red-apple|food
banana|quả chuối|0||food
egg|quả trứng|0||food
milk|sữa|0|glass-of-milk|food
cake|bánh kem|0|birthday-cake|food
hat|cái mũ|0|womans-hat|clothes
bed|cái giường|0||house
baby|em bé|0||people
boy|bạn trai|0||people
girl|bạn gái|0||people
eye|con mắt|0||body
ear|cái tai|0||body
nose|cái mũi|0||body
one|số một|0|#1|number
two|số hai|0|#2|number
three|số ba|0|#3|number
four|số bốn|0|#4|number
five|số năm|0|#5|number
six|số sáu|1|#6|number
seven|số bảy|1|#7|number
eight|số tám|1|#8|number
nine|số chín|1|#9|number
ten|số mười|1|#10|number
pink|màu hồng|1|@#ff8fc0|color
orange|màu cam|1|@#ff8a1f|color
purple|màu tím|1|@#8e4fd0|color
black|màu đen|1|@#222222|color
white|màu trắng|1|@#ffffff|color
brown|màu nâu|1|@#8a5a33|color
rabbit|con thỏ|1||animal
horse|con ngựa|1||animal
mouse|con chuột|1||animal
frog|con ếch|1||animal
lion|sư tử|1||animal
tiger|con hổ|1||animal
bear|con gấu|1||animal
monkey|con khỉ|1||animal
elephant|con voi|1||animal
chicken|con gà|1||animal
snake|con rắn|1||animal
tree|cái cây|1|deciduous-tree|nature
flower|bông hoa|1|hibiscus|nature
moon|mặt trăng|1|crescent-moon|nature
rain|mưa|1|cloud-with-rain|nature
cloud|đám mây|1||nature
bread|bánh mì|1||food
rice|cơm|1|cooked-rice|food
cheese|phô mai|1|cheese-wedge|food
carrot|cà rốt|1||food
grapes|quả nho|1||food
lemon|quả chanh vàng|1||food
cookie|bánh quy|1||food
candy|cái kẹo|1||food
T-shirt|áo phông|1|t-shirt|clothes
shoe|chiếc giày|1|running-shoe|clothes
sock|chiếc tất|1|socks|clothes
dress|cái váy|1||clothes
book|quyển sách|1|blue-book|school
pen|bút mực|1||school
bag|cái cặp|1|backpack|school
pencil|bút chì|1||school
chair|cái ghế|1||house
door|cái cửa|1||house
house|ngôi nhà|1||place
key|chìa khóa|1||thing
cup|cái cốc, tách|1|teacup-without-handle|house
bike|xe đạp|1|bicycle|transport
train|tàu hỏa|1|locomotive|transport
boat|con thuyền|1|sailboat|transport
plane|máy bay|1|airplane|transport
hand|bàn tay|1|raised-hand|body
foot|bàn chân|1||body
mouth|cái miệng|1||body
tooth|cái răng|1||body
leg|cái chân|1||body
doll|búp bê|1|nesting-dolls|thing
kite|cái diều|1||thing
drum|cái trống|1||music
robot|rô-bốt|1||thing
window|cửa sổ|2||house
light bulb|bóng đèn|3||house
clock|đồng hồ|2|mantelpiece-clock|house
mirror|cái gương|2||house
sofa|ghế sô-pha|2|couch-and-lamp|house
spoon|cái thìa|2||house
umbrella|cái ô|2|umbrella-with-rain-drops|thing
ruler|cái thước|2|straight-ruler|school
scissors|cái kéo|2||school
teacher|giáo viên|2||job
doctor|bác sĩ|2|health-worker|job
farmer|nông dân|2||job
cook|đầu bếp|2||job
school|trường học|2||place
hospital|bệnh viện|2||place
park|công viên|2|national-park|place
beach|bãi biển|2|beach-with-umbrella|place
tractor|máy kéo|3||transport
mountain|ngọn núi|2|snow-capped-mountain|nature
snow|tuyết|2|snowflake|nature
fire|lửa|2||nature
rainbow|cầu vồng|2||nature
leaf|chiếc lá|2|maple-leaf|nature
sheep|con cừu|2|ewe|animal
goat|con dê|2||animal
butterfly|con bướm|2||animal
spider|con nhện|2||animal
turtle|con rùa|2||animal
penguin|chim cánh cụt|2||animal
dolphin|cá heo|2||animal
kangaroo|chuột túi|2||animal
giraffe|hươu cao cổ|2||animal
crocodile|cá sấu|2||animal
owl|con cú|2||animal
ant|con kiến|2||animal
potato|khoai tây|2||food
tomato|cà chua|2||food
corn|bắp ngô|2|ear-of-corn|food
strawberry|dâu tây|2||food
watermelon|dưa hấu|2||food
pineapple|quả dứa|2||food
sandwich|bánh mì kẹp|2||food
pizza|bánh pizza|2||food
ice cream|kem|2|soft-ice-cream|food
noodles|mì|2|steaming-bowl|food
juice|nước ép|2|beverage-box|food
coat|áo khoác|2||clothes
hot|nóng|2|hot-face|adj
cold|lạnh|2|cold-face|adj
happy|vui vẻ|2|grinning-face|adj
sad|buồn|2|crying-face|adj
angry|tức giận|2|angry-face|adj
tired|mệt mỏi|2|tired-face|adj
sleep|ngủ|2|sleeping-face|verb
run|chạy|2|person-running|verb
swim|bơi|2|person-swimming|verb
dance|nhảy múa|2|woman-dancing|verb
walk|đi bộ|2|person-walking|verb
climb|leo trèo|2|person-climbing|verb
truck|xe tải|2|delivery-truck|transport
guitar|đàn ghi-ta|2||music
camera|máy ảnh|2||thing
phone|điện thoại|2|mobile-phone|thing
gift|món quà|2|wrapped-gift|thing
balloon|bóng bay|2||thing
crown|vương miện|3||thing
helicopter|trực thăng|3||transport
motorcycle|xe máy|3||transport
ambulance|xe cứu thương|3||transport
rocket|tên lửa|3||transport
ship|tàu thủy|3||transport
firefighter|lính cứu hỏa|3||job
astronaut|phi hành gia|3||job
scientist|nhà khoa học|3||job
singer|ca sĩ|3||job
artist|họa sĩ|3||job
pilot|phi công|3||job
police officer|cảnh sát|3||job
books|những quyển sách|2||school
museum|bảo tàng|3|classical-building|place
bridge|cây cầu|3|bridge-at-night|place
castle|lâu đài|3||place
desert|sa mạc|3||nature
island|hòn đảo|3|desert-island|nature
volcano|núi lửa|3||nature
storm|cơn bão|3|tornado|nature
lightning|tia chớp|3|high-voltage|nature
earth|Trái Đất|3|globe-showing-asia-australia|nature
planet|hành tinh|3|ringed-planet|nature
octopus|bạch tuộc|3||animal
shark|cá mập|3||animal
whale|cá voi|3||animal
dinosaur|khủng long|3|t-rex|animal
dragon|con rồng|3||animal
eagle|đại bàng|3||animal
snail|ốc sên|3||animal
squirrel|con sóc|3|chipmunk|animal
hedgehog|con nhím|3||animal
mushroom|cây nấm|3||food
onion|củ hành|3||food
garlic|củ tỏi|3||food
peanuts|đậu phộng|3||food
honey|mật ong|3|honey-pot|food
butter|bơ|3||food
broccoli|bông cải xanh|3||food
dumpling|sủi cảo|3||food
knife|con dao|3|kitchen-knife|house
bathtub|bồn tắm|3||house
toothbrush|bàn chải đánh răng|3||house
broom|cái chổi|3||house
gloves|đôi găng tay|3||clothes
scarf|khăn quàng|3||clothes
glasses|kính mắt|3||clothes
ring|chiếc nhẫn|3||clothes
map|bản đồ|3|world-map|thing
candle|cây nến|3||thing
hammer|cái búa|3||tool
ladder|cái thang|3||tool
bucket|cái xô|3||tool
magnet|nam châm|3||tool
compass|la bàn|3||tool
telescope|kính thiên văn|3||tool
microscope|kính hiển vi|3||tool
violin|đàn vĩ cầm|3||music
piano|đàn piano|3|musical-keyboard|music
trumpet|kèn trum-pét|3||music
newspaper|tờ báo|3||thing
treasure|kho báu|3|gem-stone|thing
medal|huy chương|3|sports-medal|thing
trophy|chiếc cúp|3||thing
surprised|ngạc nhiên|3|astonished-face|adj
scared|sợ hãi|3|fearful-face|adj
sick|ốm|3|face-with-thermometer|adj
bored|chán nản|3|unamused-face|adj
worried|lo lắng|4|worried-face|adj
confused|bối rối|4|confused-face|adj
factory|nhà máy|4||place
stadium|sân vận động|4||place
airport|sân bay|4|airplane-departure|place
satellite|vệ tinh|4||tool
battery|pin|4||tool
jellyfish|con sứa|4||animal
lobster|tôm hùm|4||animal
peacock|con công|4||animal
beetle|bọ cánh cứng|4||animal
bone|khúc xương|3||body
brain|bộ não|4||body
heart|trái tim|4|red-heart|body
lungs|lá phổi|4||body
melon|dưa lưới|2||food
peach|quả đào|2||food
pear|quả lê|2||food
cherries|quả anh đào|2||food
mango|quả xoài|1||food
coconut|quả dừa|2||food
kiwi|quả kiwi|2|kiwi-fruit|food
avocado|quả bơ|3||food
cucumber|dưa chuột|3||food
pumpkin|bí ngô|3|jack-o-lantern|food
chocolate|sô-cô-la|2|chocolate-bar|food
doughnut|bánh vòng|2||food
burger|bánh kẹp thịt|2|hamburger|food
soup|súp|2|pot-of-food|food
pancakes|bánh rán chảo|3||food
popcorn|bỏng ngô|2||food
tea|trà|2|teapot|food
salt|muối|3||food
fox|con cáo|2||animal
wolf|chó sói|3||animal
panda|gấu trúc|2||animal
koala|gấu túi|3||animal
zebra|ngựa vằn|2||animal
deer|con hươu|3||animal
camel|lạc đà|3||animal
bat|con dơi|2||animal
crab|con cua|2||animal
seal|hải cẩu|3||animal
swan|thiên nga|3||animal
parrot|con vẹt|2||animal
turkey|gà tây|3||animal
hippo|hà mã|2|hippopotamus|animal
lizard|thằn lằn|3||animal
mosquito|con muỗi|3||animal
worm|con giun|2||animal
unicorn|kỳ lân một sừng|3||animal
ghost|con ma|3||thing
alien|người ngoài hành tinh|3||thing
teddy bear|gấu bông|1||thing
tent|cái lều|2||thing
torch|đèn pin|3|flashlight|thing
box|cái hộp|1|package|thing
letter|lá thư|2|envelope|thing
computer|máy tính|2|laptop|thing
television|ti vi|2||house
radio|đài ra-đi-ô|3||house
basket|cái giỏ|3||thing
rope|dây thừng|4|knot|thing
soap|xà phòng|2||house
sponge|miếng bọt biển|4||house
toilet|nhà vệ sinh|2||house
shower|vòi hoa sen|3||house
fork|cái nĩa|2|fork-and-knife|house
bowl|cái bát|2|bowl-with-spoon|house
hotel|khách sạn|3||place
bank|ngân hàng|3||place
church|nhà thờ|3||place
fountain|đài phun nước|4||place
jeans|quần bò|2||clothes
shorts|quần đùi|2||clothes
boots|đôi ủng|2|hiking-boot|clothes
tie|cà vạt|3|necktie|clothes
swimsuit|đồ bơi|3|one-piece-swimsuit|clothes
handbag|túi xách|3||clothes
prince|hoàng tử|2||people
princess|công chúa|2||people
king|vua|2|person-with-crown|people
grandmother|bà|2|old-woman|people
grandfather|ông|2|old-man|people
student|học sinh|2||people
nurse|y tá|3|woman-health-worker|job
detective|thám tử|4||job
judge|thẩm phán|5||job
mechanic|thợ máy|4||job
tongue|cái lưỡi|3||body
arm|cánh tay|2|flexed-biceps|body
wind|gió|2|leaf-fluttering-in-wind|nature
rose|hoa hồng|2||nature
sunflower|hoa hướng dương|3||nature
cactus|xương rồng|3||nature
rock|hòn đá|3||nature
sunrise|bình minh|4||nature
wave|con sóng|3|water-wave|nature
comet|sao chổi|5||nature
tram|tàu điện|4||transport
taxi|xe tắc-xi|2||transport
scooter|xe trượt|2|kick-scooter|transport
police car|xe cảnh sát|2||transport
fire engine|xe cứu hỏa|2||transport
anchor|mỏ neo|4||tool
saw|cái cưa|4|carpentry-saw|tool
screwdriver|tua vít|4||tool
thermometer|nhiệt kế|4||tool
paintbrush|cọ vẽ|3||school
crayon|bút sáp màu|1||school
notebook|quyển vở|2||school
paper clip|kẹp giấy|3|paperclip|school
basketball|bóng rổ|2||sport
tennis|quần vợt|2||sport
baseball|bóng chày|3||sport
volleyball|bóng chuyền|2||sport
badminton|cầu lông|2||sport
bowling|bóng bowling|3||sport
skateboard|ván trượt|3||sport
chess|cờ vua|3|chess-pawn|sport
boxing|đấm bốc|4|boxing-glove|sport
surfing|lướt sóng|4|person-surfing|sport
flute|sáo|3||music
bell|cái chuông|2||music
cry|khóc|2|loudly-crying-face|verb
laugh|cười lớn|3|rolling-on-the-floor-laughing|verb
think|suy nghĩ|3|thinking-face|verb
ride|cưỡi, đi (xe)|3|person-biking|verb
`.trim().split('\n').map(l=>{const[w,vi,lv,ic,cat]=l.split('|');return{w,vi,lv:+lv,ic:ic||w.replace(/ /g,'-'),cat,pic:1}});

/* Từ trừu tượng: từ | nghĩa | bậc | loại | câu ví dụ có ___ | 3 lựa chọn sai rõ ràng */
const VOCAB_RAW = `
big|to lớn|2|adj|An elephant is very ___.|small,green,cold
small|nhỏ bé|2|adj|An ant is very ___.|big,hot,loud
fast|nhanh|2|adj|A racing car is very ___.|slow,soft,sleepy
slow|chậm|2|adj|A snail is very ___.|fast,tall,noisy
old|già, cũ|2|adj|My grandfather is 80. He is ___.|young,new,short
new|mới|2|adj|I bought this bag today. It is ___.|old,angry,hungry
hungry|đói|2|adj|I want to eat. I am ___.|full,wet,tall
thirsty|khát|2|adj|I want some water. I am ___.|full,dry,short
eat|ăn|2|verb|I ___ rice for lunch.|drink,read,wear
drink|uống|2|verb|I ___ milk every morning.|eat,sing,open
read|đọc|2|verb|I ___ a book before bed.|eat,drive,wear
write|viết|2|verb|I ___ my name with a pen.|drink,sleep,hear
play|chơi|2|verb|They ___ football after school.|eat,read,cook
open|mở|2|verb|Please ___ the door.|eat,sing,wear
long|dài|2|adj|A snake is ___.|short,square,loud
clean|sạch|2|adj|I washed my hands. They are ___.|dirty,hungry,late
buy|mua|3|verb|We ___ bread at the shop.|sleep,fly,forget
wear|mặc|3|verb|I ___ a coat when it is cold.|eat,drive,listen
listen|lắng nghe|3|verb|I ___ to music every night.|look,drink,paint
help|giúp đỡ|3|verb|I ___ my mother cook dinner.|break,lose,forget
heavy|nặng|3|adj|The box is too ___. I can't lift it.|light,easy,quiet
quiet|yên lặng|3|adj|Please be ___ in the library.|noisy,heavy,sweet
noisy|ồn ào|3|adj|The party is loud and ___.|quiet,empty,thin
dangerous|nguy hiểm|3|adj|Don't touch fire. It is ___.|safe,delicious,polite
delicious|ngon|3|adj|This cake tastes ___.|dangerous,noisy,far
beautiful|xinh đẹp|3|adj|What a ___ garden! I love the flowers.|terrible,hungry,wrong
early|sớm|3|adv|I get up ___, at 5 o'clock.|late,never,slowly
always|luôn luôn|3|adv|The sun ___ rises in the east.|never,rarely,sometimes
never|không bao giờ|3|adv|He is allergic to nuts, so he ___ eats them.|always,usually,often
yesterday|hôm qua|3|adv|I visited my aunt ___.|tomorrow,next week,soon
tomorrow|ngày mai|3|adv|We will go to the zoo ___.|yesterday,last week,ago
borrow|mượn|4|verb|Can I ___ your pen? I'll give it back.|lend,sell,throw
lend|cho mượn|4|verb|Can you ___ me your ruler?|borrow,take,receive
forget|quên|4|verb|Don't ___ your umbrella. It's going to rain.|remember,bring,find
arrive|đến nơi|4|verb|The train will ___ at the station at 6.|leave,carry,grow
choose|lựa chọn|4|verb|You can ___ only one of the three cakes.|refuse,lose,break
explain|giải thích|4|verb|The teacher will ___ the lesson again.|forget,borrow,wear
invite|mời|4|verb|I will ___ ten friends to my party.|borrow,avoid,arrest
brave|dũng cảm|4|adj|The ___ firefighter ran into the burning house.|lazy,shy,scared
polite|lịch sự|4|adj|A ___ child says "please" and "thank you".|rude,noisy,lazy
lazy|lười biếng|4|adj|He never helps at home. He is ___.|hard-working,kind,helpful
careful|cẩn thận|4|adj|Be ___! The floor is wet.|careless,hungry,happy
healthy|khỏe mạnh|4|adj|Vegetables are ___ food.|unhealthy,lonely,sleepy
crowded|đông đúc|4|adj|The bus was so ___ that I had to stand.|empty,quiet,cheap
expensive|đắt tiền|4|adj|That car costs a lot. It is ___.|cheap,free,easy
exciting|thú vị, hồi hộp|4|adj|The final match was really ___!|boring,sleepy,empty
weather|thời tiết|4|noun|The ___ is sunny today.|holiday,kitchen,question
holiday|kỳ nghỉ|4|noun|We go to the beach on our summer ___.|homework,kitchen,weather
neighbour|hàng xóm|4|noun|My ___ lives next door.|pilot,holiday,garden
journey|chuyến đi|5|noun|The ___ from Hanoi to Hue takes 12 hours.|weather,recipe,uniform
protect|bảo vệ|5|verb|We must ___ forests and wild animals.|destroy,ignore,waste
recycle|tái chế|5|verb|We ___ paper to make new paper.|swallow,invite,hide
pollution|sự ô nhiễm|5|noun|Smoke from factories causes air ___.|education,silence,health
environment|môi trường|5|noun|Plant trees to help the ___.|furniture,homework,uniform
improve|cải thiện|5|verb|Practise every day to ___ your English.|damage,forget,cancel
discover|khám phá|5|verb|Scientists hope to ___ life on other planets.|cook,borrow,cancel
invent|phát minh|5|verb|Who was the first person to ___ the telephone?|grow,visit,drink
knowledge|kiến thức|5|noun|Reading gives us a lot of ___.|weather,traffic,furniture
opinion|ý kiến|5|noun|In my ___, this film is great.|recipe,luggage,ticket
advice|lời khuyên|5|noun|My teacher gave me some good ___.|weather,traffic,luggage
patient|kiên nhẫn|5|adj|Be ___. The bus will come soon.|angry,careless,rude
generous|hào phóng|5|adj|She is ___. She always shares her food.|selfish,rude,lazy
ancient|cổ xưa|5|adj|The pyramids are ___. They are over 4,000 years old.|modern,digital,recent
confident|tự tin|5|adj|She practised a lot, so she felt ___ on stage.|nervous,lazy,hungry
suddenly|đột nhiên|5|adv|We were walking when ___ it started to rain.|yearly,politely,equally
although|mặc dù|5|conj|___ it was raining, we played outside.|Because,So,If
however|tuy nhiên|5|conj|The hotel was small. ___, it was very comfortable.|Therefore,Because,For example
achieve|đạt được|6|verb|Work hard and you will ___ your goals.|avoid,forget,reject
prevent|ngăn ngừa|6|verb|Washing your hands helps ___ illness.|cause,spread,invite
encourage|khuyến khích|6|verb|My parents ___ me to try new things.|forbid,punish,ignore
compare|so sánh|6|verb|Let's ___ the two pictures and find the differences.|swallow,obey,warn
solution|giải pháp|6|noun|We need to find a ___ to this problem.|mistake,danger,reason
experience|kinh nghiệm|6|noun|She has 20 years of teaching ___.|furniture,distance,weather
opportunity|cơ hội|6|noun|Studying abroad is a great ___ to learn.|accident,obstacle,mistake
tradition|truyền thống|6|noun|Giving lucky money at Tet is a Vietnamese ___.|machine,accident,climate
responsible|có trách nhiệm|6|adj|A ___ owner feeds and walks the dog every day.|careless,selfish,lazy
curious|tò mò, ham hiểu biết|6|adj|A ___ child asks many questions.|bored,silent,careless
reliable|đáng tin cậy|6|adj|Buses here are ___. They always come on time.|unusual,late,broken
essential|thiết yếu|6|adj|Water is ___ for life.|useless,harmful,optional
recently|gần đây|6|adv|We have ___ moved to a new house.|tomorrow,yesterday,soon
increase|tăng lên|6|verb|If prices ___, things cost more.|fall,drop,decrease
consequence|hậu quả|7|noun|Flooding is one ___ of heavy rain.|cause,cure,choice
influence|ảnh hưởng|7|verb|Friends can ___ the way we think.|borrow,measure,translate
sustainable|bền vững|7|adj|Solar power is a ___ source of energy.|harmful,limited,wasteful
efficient|hiệu quả|7|adj|LED bulbs are more ___; they use less electricity.|wasteful,fragile,ancient
reduce|giảm bớt|7|verb|Turn off the lights to ___ energy use.|increase,double,expand
participate|tham gia|7|verb|Over 200 students will ___ in the contest.|refuse,ignore,escape
evidence|bằng chứng|7|noun|The police found ___ that he was at the scene.|luggage,applause,leisure
determined|quyết tâm|7|adj|She was ___ to win, so she never gave up.|hesitant,careless,bored
abandon|từ bỏ, bỏ rơi|8|verb|They had to ___ the sinking ship.|repair,board,decorate
significant|đáng kể|8|adj|There was a ___ change: sales doubled.|tiny,slight,minor
reluctant|miễn cưỡng|8|adj|He was ___ to speak because he was shy.|eager,willing,delighted
nevertheless|dù vậy|8|conj|The test was hard. ___, everyone passed.|Therefore,Otherwise,Because
contribute|đóng góp|8|verb|Everyone can ___ ideas to the project.|deny,remove,escape
abundant|dồi dào|8|adj|Fish are ___ in this lake; there are thousands.|scarce,rare,absent
consider|cân nhắc|8|verb|Please ___ all the options before you decide.|ignore,skip,forget
perspective|góc nhìn|8|noun|Try to see the problem from her ___.|luggage,equipment,schedule
`.trim().split('\n').map(l=>{const[w,vi,lv,pos,ex,bad]=l.split('|');return{w,vi,lv:+lv,cat:pos,pos,ex,bad:bad.split(',')}});

/* Câu xếp chữ: câu | nghĩa | bậc */
const SENT_RAW = `
I am happy.|Mình vui.|1.5
It is a cat.|Đó là một con mèo.|1.5
I like milk.|Mình thích sữa.|1.5
This is my bag.|Đây là cặp của mình.|2
I have two dogs.|Mình có hai con chó.|2
She is my sister.|Chị ấy là chị của mình.|2
The ball is red.|Quả bóng màu đỏ.|2
He can swim fast.|Anh ấy có thể bơi nhanh.|2
We are in the park.|Chúng mình ở trong công viên.|2.5
What is your name?|Tên bạn là gì?|2.5
How old are you?|Bạn mấy tuổi?|2.5
There are three birds.|Có ba con chim.|2.5
I don't like onions.|Mình không thích hành.|3
Can you ride a bike?|Bạn biết đi xe đạp không?|3
The cat is under the table.|Con mèo ở dưới cái bàn.|3
My mother is a teacher.|Mẹ mình là giáo viên.|3
She goes to school by bus.|Bạn ấy đi học bằng xe buýt.|3|By bus she goes to school.
Do you like ice cream?|Bạn có thích kem không?|3
He is reading a book now.|Bây giờ cậu ấy đang đọc sách.|3.5|Now he is reading a book.|He is now reading a book.
What time do you get up?|Bạn thức dậy lúc mấy giờ?|3.5
They are playing football outside.|Họ đang chơi bóng đá ngoài trời.|3.5|Outside they are playing football.
Where does your father work?|Bố bạn làm việc ở đâu?|4
I usually have breakfast at seven.|Mình thường ăn sáng lúc bảy giờ.|4|Usually I have breakfast at seven.|At seven I usually have breakfast.
We went to the zoo yesterday.|Hôm qua chúng mình đi sở thú.|4|Yesterday we went to the zoo.
An elephant is bigger than a horse.|Voi to hơn ngựa.|4.5
Did you watch the film last night?|Tối qua bạn có xem phim không?|4.5|Last night did you watch the film?
She didn't go to the party.|Bạn ấy đã không đi dự tiệc.|4.5
He is the tallest boy in the class.|Cậu ấy là bạn nam cao nhất lớp.|5
We are going to visit Da Nang.|Chúng mình sẽ đi thăm Đà Nẵng.|5
You should brush your teeth twice a day.|Bạn nên đánh răng hai lần một ngày.|5|Twice a day you should brush your teeth.
I was sleeping when the phone rang.|Mình đang ngủ thì điện thoại reo.|5.5|When the phone rang I was sleeping.|The phone rang when I was sleeping.
There isn't any milk in the fridge.|Không có chút sữa nào trong tủ lạnh.|5.5|In the fridge there isn't any milk.
Have you ever eaten Japanese food?|Bạn đã bao giờ ăn món Nhật chưa?|6
She has lived here since 2015.|Cô ấy sống ở đây từ năm 2015.|6|Since 2015 she has lived here.
If it rains, we will stay at home.|Nếu trời mưa, chúng ta sẽ ở nhà.|6.5|We will stay at home if it rains.
This is the book that I told you about.|Đây là quyển sách mình đã kể với bạn.|7
The cake was made by my grandmother.|Chiếc bánh được bà mình làm.|7
He asked me where I lived.|Anh ấy hỏi mình sống ở đâu.|7.5
If I were you, I would tell the truth.|Nếu mình là bạn, mình sẽ nói sự thật.|8|I would tell the truth if I were you.
She has been learning English for five years.|Cô ấy đã học tiếng Anh được năm năm.|8|For five years she has been learning English.
The more you practise, the better you become.|Càng luyện tập, bạn càng giỏi hơn.|8.5
I wish I could speak three languages.|Ước gì mình nói được ba thứ tiếng.|8.5
Not only is he smart, but he is also kind.|Cậu ấy không chỉ thông minh mà còn tốt bụng.|9.5
It is a big dog.|Đó là một con chó to.|1.5
I can see a bird.|Mình nhìn thấy một con chim.|1.8
This is my mother.|Đây là mẹ mình.|1.6
I love my family.|Mình yêu gia đình mình.|1.6
She has long hair.|Bạn ấy có mái tóc dài.|2.2
These are my new shoes.|Đây là đôi giày mới của mình.|2.4
Open your book, please.|Hãy mở sách ra nhé.|2.2|Please open your book.
My favourite colour is blue.|Màu yêu thích của mình là xanh dương.|2.6|Blue is my favourite colour.
Today is Monday.|Hôm nay là thứ Hai.|2
It is cold in winter.|Mùa đông trời lạnh.|2.8|In winter it is cold.
There is a cat on the chair.|Có một con mèo trên ghế.|2.8|On the chair there is a cat.
Is there a park near here?|Gần đây có công viên không?|3.2
We have English on Tuesday.|Chúng mình có môn tiếng Anh vào thứ Ba.|3|On Tuesday we have English.
My birthday is in June.|Sinh nhật mình vào tháng Sáu.|2.8
Can you help me, please?|Bạn giúp mình được không?|2.8|Please can you help me?|Can you please help me?
He doesn't like carrots.|Cậu ấy không thích cà rốt.|3.2
What are you doing now?|Bây giờ bạn đang làm gì?|3.4|Now what are you doing?
My brother is playing the guitar.|Anh mình đang chơi đàn ghi-ta.|3.6
Whose bag is this?|Đây là cặp của ai?|3.8
How many books are there?|Có bao nhiêu quyển sách?|3.4
How much is this T-shirt?|Chiếc áo phông này giá bao nhiêu?|3.8
Let's go to the cinema tonight.|Tối nay mình đi xem phim đi.|4|Tonight let's go to the cinema.
She always brushes her teeth.|Bạn ấy luôn đánh răng.|3.8
It was very hot last summer.|Mùa hè năm ngoái rất nóng.|4.4|Last summer it was very hot.
I found this key in the garden.|Mình tìm thấy chìa khóa này trong vườn.|4.6|In the garden I found this key.
Where did you go last weekend?|Cuối tuần trước bạn đã đi đâu?|4.6|Last weekend where did you go?
This box is heavier than that one.|Cái hộp này nặng hơn cái kia.|4.8
You must not run in the hall.|Con không được chạy trong hành lang.|4.8|In the hall you must not run.
Would you like some orange juice?|Bạn có muốn uống nước cam không?|4.4
I will call you when I arrive.|Mình sẽ gọi cho bạn khi mình đến.|5.4|When I arrive I will call you.
She was happy because she won.|Cô ấy vui vì đã chiến thắng.|5|Because she won she was happy.
What is the weather like today?|Thời tiết hôm nay thế nào?|4.6
I have already done my homework.|Mình đã làm bài tập xong rồi.|5.8|I have done my homework already.
He has just left the office.|Anh ấy vừa mới rời văn phòng.|6
We haven't seen them for two weeks.|Chúng mình không gặp họ hai tuần rồi.|6.2|For two weeks we haven't seen them.
You don't have to wear a uniform.|Bạn không cần phải mặc đồng phục.|6
My sister is good at drawing animals.|Chị mình vẽ động vật rất giỏi.|5.8
I am looking forward to seeing you.|Mình rất mong được gặp bạn.|7
The boy who sits next to me is Nam.|Bạn trai ngồi cạnh mình là Nam.|6.8|Nam is the boy who sits next to me.
English is spoken in many countries.|Tiếng Anh được nói ở nhiều nước.|6.8|In many countries English is spoken.
I used to be afraid of the dark.|Hồi trước mình từng sợ bóng tối.|7
She asked me if I was hungry.|Cô ấy hỏi mình có đói không.|7.4
It is too late to go out now.|Bây giờ quá muộn để ra ngoài.|6.4|Now it is too late to go out.|It is too late now to go out.
He is not old enough to drive.|Anh ấy chưa đủ tuổi lái xe.|6.4
The bridge has been repaired twice.|Cây cầu đã được sửa hai lần.|8|The bridge has twice been repaired.
Although he was tired, he kept working.|Dù mệt, anh ấy vẫn tiếp tục làm việc.|7.2|He kept working, although he was tired.
You had better take an umbrella.|Bạn nên mang theo ô thì hơn.|7.8
By the time we arrived, they had left.|Lúc chúng mình đến thì họ đã đi rồi.|8.4|They had left by the time we arrived.
I would rather read than watch TV.|Mình thích đọc sách hơn là xem ti vi.|8
If I had known, I would have helped.|Nếu mình biết thì mình đã giúp rồi.|9.2|I would have helped if I had known.
Hardly had I sat down when it rang.|Mình vừa ngồi xuống thì nó reo.|10
It is said that he speaks six languages.|Người ta nói rằng ông ấy nói được sáu thứ tiếng.|9
The film was so boring that we left early.|Bộ phim chán đến nỗi chúng mình về sớm.|7.6
`.trim().split('\n').map(l=>{const[s,vi,lv,...alts]=l.split('|');return{s,vi,lv:+lv,alts}});

/* Ngữ pháp: kỹ năng # câu có ___ | đáp án | lựa chọn sai | giải thích */
const GRAM_RAW = `
#be
I ___ a student.|am|is,are|I luôn đi với am.
She ___ my friend.|is|am,are|She / He / It đi với is.
They ___ happy.|are|is,am|They / We / You đi với are.
We ___ at school.|are|am,is|We đi với are.
It ___ a red car.|is|are,am|It đi với is.
You ___ very tall.|are|is,am|You luôn đi với are.
My dog ___ black.|is|are,am|My dog = It, dùng is.
The cats ___ on the sofa.|are|is,am|The cats là số nhiều, dùng are.
He ___ not a doctor.|is|are,am|He đi với is.
Lan and Mai ___ sisters.|are|is,am|Hai người là số nhiều, dùng are.
___ you ready?|Are|Is,Am|Câu hỏi với you: Are you ...?
___ he your brother?|Is|Are,Am|Câu hỏi với he: Is he ...?
#article
I have ___ apple.|an|a,two|apple bắt đầu bằng âm nguyên âm, dùng an.
She has ___ dog.|a|an,two|dog bắt đầu bằng âm phụ âm, dùng a.
It is ___ egg.|an|a,many|egg bắt đầu bằng âm nguyên âm, dùng an.
This is ___ orange.|an|a,some|orange bắt đầu bằng âm nguyên âm, dùng an.
He is ___ teacher.|a|an,many|teacher bắt đầu bằng âm phụ âm, dùng a.
I see ___ umbrella.|an|a,two|umbrella đọc là /ʌm/, âm nguyên âm, dùng an.
We waited for ___ hour.|an|a,two|hour có h câm, đọc /aʊə/, nên dùng an.
She wears ___ uniform.|a|an,many|uniform đọc là /juː/, âm phụ âm, nên dùng a.
___ sun is very hot today.|The|A,An|Chỉ có một mặt trời, dùng The.
#have
I ___ two brothers.|have|has,am|I / You / We / They đi với have.
She ___ long hair.|has|have,is|She / He / It đi với has.
We ___ a big house.|have|has,are|We đi với have.
My cat ___ blue eyes.|has|have,is|My cat = It, dùng has.
They ___ a new car.|have|has,are|They đi với have.
Nam ___ a kite.|has|have,are|Nam = He, dùng has.
You ___ a nice bag.|have|has,is|You đi với have.
The house ___ four rooms.|has|have,are|The house = It, dùng has.
#prep
The milk is ___ the glass.|in|on,between|in = ở trong.
The book is ___ the table, not in it.|on|in,between|on = ở trên bề mặt.
The boy sits ___ Mum and Dad.|between|under,on|between = ở giữa hai người/vật.
My birthday is ___ May.|in|on,at|Dùng in với tháng, năm.
I get up ___ six o'clock.|at|in,on|Dùng at với giờ.
We play football ___ Sunday.|on|in,at|Dùng on với thứ trong tuần.
I was born ___ 2015.|in|on,at|Dùng in với năm.
She goes to school ___ bus.|by|on foot,in|by + phương tiện.
The picture is ___ the wall.|on|at,between|on = bám trên bề mặt.
We have lunch ___ noon.|at|on,in|at noon = vào buổi trưa.
#simple
She ___ milk every day.|drinks|drink,drinking|Thói quen với She / He / It: động từ thêm s.
They ___ football on Sundays.|play|plays,playing|They giữ nguyên động từ.
He ___ TV after dinner.|watches|watch,watching|Động từ kết thúc bằng ch thêm es.
I ___ to school by bike.|go|goes,going|I giữ nguyên động từ.
My father ___ in a bank.|works|work,working|My father = He, động từ thêm s.
She ___ like fish.|doesn't|don't,isn't|Phủ định với She: doesn't + động từ nguyên mẫu.
We ___ eat meat.|don't|doesn't,aren't|Phủ định với We: don't + động từ.
___ he play the piano?|Does|Do,Is|Câu hỏi với he: Does he ...?
___ you like music?|Do|Does,Are|Câu hỏi với you: Do you ...?
The sun ___ in the east.|rises|rise,rising|Sự thật hiển nhiên dùng hiện tại đơn, The sun = It.
Lan ___ her homework at 7 p.m. every day.|does|do,doing|do thành does với She.
Birds ___ in the sky.|fly|flies,flying|Birds số nhiều, giữ nguyên động từ.
#cont
Look! The baby ___.|is sleeping|sleeps,sleep|Look! báo hiệu việc đang diễn ra: is + V-ing.
I ___ a letter now.|am writing|write,writes|now: dùng am/is/are + V-ing.
They ___ in the pool right now.|are swimming|swim,swims|right now: are + V-ing.
Listen! She ___.|is singing|sings,sing|Listen! báo hiệu việc đang diễn ra.
What ___ you doing?|are|is,do|Câu hỏi hiện tại tiếp diễn với you: are you + V-ing.
He ___ TV at the moment.|is watching|watches,watch|at the moment = ngay lúc này.
We ___ playing chess now.|are|is,do|We đi với are + V-ing.
Be quiet! Dad ___.|is working|works,work|Việc đang diễn ra: is + V-ing.
#past
I ___ to the zoo yesterday.|went|go,goes|go có quá khứ là went.
She ___ a cake last Sunday.|made|make,makes|make có quá khứ là made.
We ___ football last night.|played|play,plays|Động từ có quy tắc: thêm ed.
They ___ happy yesterday.|were|was,are|They đi với were trong quá khứ.
He ___ at home last night.|was|were,is|He đi với was trong quá khứ.
I ___ a snake in the garden two days ago.|saw|see,seen|see có quá khứ là saw.
Did you ___ your homework?|do|did,done|Sau Did dùng động từ nguyên mẫu.
She didn't ___ to school.|go|went,goes|Sau didn't dùng động từ nguyên mẫu.
My mother ___ me a bike last year.|bought|buys,buy|buy có quá khứ là bought.
We ___ pizza last Friday.|ate|eat,eaten|eat có quá khứ là ate.
He ___ a song at the party last week.|sang|sings,sung|sing có quá khứ là sang.
#compare
An elephant is ___ than a dog.|bigger|big,biggest|Tính từ ngắn: thêm er, big gấp đôi g.
He is the ___ boy in the class.|tallest|taller,tall|So sánh nhất: the + tính từ + est.
This book is ___ than that one.|more interesting|interestinger,most interesting|Tính từ dài: more + tính từ.
My bike is ___ than yours.|newer|newest,new|So sánh hơn: thêm er.
Everest is the ___ mountain in the world.|highest|higher,high|So sánh nhất: the + est.
Today is ___ than yesterday.|hotter|hot,hottest|hot thành hotter.
This is the ___ film I have ever seen.|best|better,good|good, better, best.
My cold is ___ than yesterday.|worse|bad,worst|bad, worse, worst.
She runs as ___ as her brother.|fast|faster,fastest|as + tính từ/trạng từ gốc + as.
Gold is ___ expensive than silver.|more|most,much|expensive là tính từ dài, dùng more.
#modal
You ___ brush your teeth every day.|should|shouldn't,can't|should = nên.
Birds ___ fly.|can|can't,mustn't|can = có thể.
You ___ play with fire. It's dangerous.|mustn't|must,should|mustn't = cấm, không được.
Fish ___ walk.|can't|can,must|can't = không thể.
___ I borrow your pen, please?|May|Must,Should|May I ...? là cách xin phép lịch sự.
We ___ stop at a red light.|must|mustn't,can't|must = bắt buộc phải.
You look tired. You ___ go to bed.|should|shouldn't,mustn't|should dùng để khuyên.
She can ___ English well.|speak|speaks,speaking|Sau can dùng động từ nguyên mẫu.
#quant
There isn't ___ milk left.|any|some,many|any dùng trong câu phủ định.
There are ___ apples on the table.|some|any,much|some dùng trong câu khẳng định.
How ___ books do you have?|many|much,any|books đếm được: How many.
How ___ water do you drink?|much|many,few|water không đếm được: How much.
There are too ___ cars in the city.|many|much,little|cars đếm được: many.
I have ___ friends here, so I'm lonely.|few|little,much|few + danh từ đếm được = rất ít.
We have ___ time. Hurry up!|little|few,many|time không đếm được: little = rất ít.
Is there ___ juice?|any|many,few|any dùng trong câu hỏi.
#future
We ___ visit Grandma tomorrow.|will|did,are|will + động từ: việc sẽ xảy ra.
Look at the clouds! It ___ rain.|is going to|goes to,was going to|Có dấu hiệu rõ ràng: be going to.
I ___ help you with that bag.|will|am,did|Quyết định ngay lúc nói: will.
She ___ to study in Hue next year.|is going|goes,went|Kế hoạch đã định: be going to.
They won't ___ late.|be|are,is|Sau will/won't dùng động từ nguyên mẫu.
I think robots ___ do housework in 2050.|will|did,are|Dự đoán về tương lai: will.
#perfect
I have ___ my homework.|finished|finish,finishing|have + quá khứ phân từ.
She has ___ to Japan twice.|been|be,went|have been to = đã từng đến.
We have lived here ___ 2010.|since|for,ago|since + mốc thời gian.
He has worked here ___ five years.|for|since,ago|for + khoảng thời gian.
Have you ever ___ a whale?|seen|saw,see|see, saw, seen.
I haven't eaten breakfast ___.|yet|already,since|yet đứng cuối câu phủ định.
They have ___ left. You missed them.|already|yet,ago|already = đã ... rồi.
She has never ___ a horse.|ridden|rode,ride|ride, rode, ridden.
#pastcont
I was ___ when you called.|cooking|cooked,cook|was/were + V-ing: đang làm thì có việc xen vào.
They ___ playing when it rained.|were|was,are|They đi với were.
While she was reading, the light ___ out.|went|goes,was going|Việc xen vào dùng quá khứ đơn.
What ___ you doing at 8 p.m. yesterday?|were|was,did|you đi với were.
He ___ asleep while he was watching TV.|fell|falls,was falling|Việc xen vào dùng quá khứ đơn.
#relative
The girl ___ lives next door is my friend.|who|which,where|who thay cho người.
This is the house ___ I was born.|where|which,who|where thay cho nơi chốn.
The book ___ I bought is great.|which|who,where|which thay cho đồ vật.
The boy ___ bike was stolen is crying.|whose|who,which|whose chỉ sự sở hữu.
I like films ___ make me laugh.|that|who,where|that thay cho vật.
That is the man ___ helped me.|who|which,whose|who thay cho người làm hành động.
The dog ___ is barking belongs to Lan.|which|who,where|which thay cho con vật, đồ vật.
Hue is the city ___ my father was born.|where|which,who|where thay cho nơi chốn.
The students ___ study hard will do well.|who|which,whose|who thay cho người.
I know a girl ___ mother is a pilot.|whose|who,which|whose chỉ sự sở hữu.
The bag ___ is on the chair is mine.|which|who,where|which thay cho đồ vật.
#cond
If it rains, we ___ at home.|will stay|would stay,stayed|Câu điều kiện loại 1: If + hiện tại, will + V.
If you heat ice, it ___.|melts|melted,would melt|Sự thật hiển nhiên: hiện tại ở cả hai vế.
If I ___ rich, I would travel the world.|were|am,will be|Điều kiện loại 2: If + quá khứ, would + V.
If she studies hard, she ___ the exam.|will pass|passed,would pass|Loại 1: will + V.
What would you do if you ___ a million dollars?|had|have,will have|Loại 2: If + quá khứ đơn.
If I had wings, I ___ to the moon.|would fly|will fly,flew|Loại 2: would + V.
Unless you hurry, you ___ the bus.|will miss|missed,would miss|Unless = If not, loại 1.
#passive
The house ___ in 1990.|was built|built,is building|Bị động quá khứ: was/were + V3.
English ___ all over the world.|is spoken|speaks,is speaking|Bị động hiện tại: is/are + V3.
The windows ___ every week.|are cleaned|clean,are cleaning|Bị động hiện tại, số nhiều: are + V3.
This picture was ___ by my sister.|painted|paint,painting|was + V3.
The letter ___ tomorrow.|will be sent|will send,sent|Bị động tương lai: will be + V3.
Rice is ___ in Vietnam.|grown|grew,growing|grow, grew, grown.
#gerund
I enjoy ___ books.|reading|to read,read|enjoy + V-ing.
She wants ___ a doctor.|to be|being,be|want + to V.
He decided ___ early.|to leave|leaving,leave|decide + to V.
They finished ___ the wall.|painting|to paint,paint|finish + V-ing.
Would you mind ___ the window?|opening|to open,open|mind + V-ing.
We hope ___ you soon.|to see|seeing,see|hope + to V.
She is good at ___.|swimming|swim,to swim|Sau giới từ dùng V-ing.
My mum made me ___ my room.|clean|to clean,cleaning|make + người + động từ nguyên mẫu.
#reported
She said she ___ tired.|was|is,has|Câu tường thuật: lùi thì, is thành was.
He asked me where I ___.|lived|do live,did I live|Tường thuật câu hỏi: không đảo ngữ, lùi thì.
They said they ___ come the next day.|would|will,can|will lùi thì thành would.
Mum told me ___ my hands.|to wash|wash,washing|told + người + to V.
She asked ___ I liked music.|if|that,what|Câu hỏi Yes/No: dùng if hoặc whether.
He said he ___ swim when he was five.|could|can,will|Việc trong quá khứ: can thành could.
Yesterday she told me she ___ a cold that day.|had|has,having|Lùi thì: has thành had.
The teacher told us ___ quiet.|to be|be,being|told + người + to V.
He asked me what my name ___.|was|is,did|Câu hỏi tường thuật không đảo ngữ, lùi thì.
Nam said he had ___ the film before.|seen|saw,see|had + V3 khi tường thuật việc đã xảy ra.
She told me not ___ late.|to be|be,being|told + người + not + to V.
#advanced
I wish I ___ taller.|were|am,will be|wish + quá khứ: mong ước trái hiện tại.
By the time we arrived, the film ___.|had started|has started,starts|Quá khứ hoàn thành cho việc xảy ra trước.
She is used to ___ up early.|getting|get,got|be used to + V-ing = đã quen với.
He ___ play football, but now he doesn't.|used to|is used to,uses to|used to + V = đã từng.
You like tea, ___ you?|don't|do,aren't|Câu khẳng định thì đuôi phủ định.
It was so hot ___ we went swimming.|that|than,as|so + tính từ + that = quá ... đến nỗi.
Neither Tom nor his friends ___ here.|are|is,was|Neither ... nor: động từ theo chủ ngữ gần nhất.
If I had known, I ___ you.|would have told|will tell,would tell|Điều kiện loại 3: would have + V3.
I'd rather ___ at home tonight.|stay|to stay,staying|would rather + động từ nguyên mẫu.
`;
const GRAM={};{let k;GRAM_RAW.trim().split('\n').forEach(l=>{if(l[0]=='#'){k=l.slice(1);GRAM[k]=[]}else{const[s,a,b,e]=l.split('|');GRAM[k].push({s,a,b:b.split(','),e})}})}

/* Đọc hiểu: đoạn văn, câu hỏi, đáp án, sai, trích dẫn chứng */
const READS=[
[2.5,'This is Tom. He has a small dog. The dog is brown.',[['What colour is the dog?','Brown',['Black','White'],'"The dog is brown."'],['What does Tom have?','A dog',['A cat','A bird'],'"He has a small dog."']]],
[3,'My name is Hoa. I am eight. I like mangoes, but I don\'t like bananas.',[['How old is Hoa?','Eight',['Seven','Nine'],'"I am eight."'],['What does Hoa not like?','Bananas',['Mangoes','Apples'],'"I don\'t like bananas."']]],
[3.5,'It is Sunday. Ben is in the park with his sister. They are flying a yellow kite.',[['Where are they?','In the park',['At school','At home'],'"Ben is in the park"'],['What are they doing?','Flying a kite',['Riding bikes','Eating lunch'],'"They are flying a yellow kite."']]],
[4,'Mai gets up at six. She has breakfast, then walks to school with her brother. School starts at half past seven.',[['How does Mai go to school?','On foot',['By bus','By bike'],'"walks to school" = on foot'],['When does school start?','7:30',['6:00','7:00'],'half past seven = 7:30']]],
[4.5,'Yesterday it rained all day, so we could not go swimming. We stayed at home and made a chocolate cake. It was delicious!',[['Why didn\'t they swim?','It rained',['They were ill','The pool was closed'],'"it rained all day, so we could not go swimming"'],['What did they make?','A cake',['A pizza','A kite'],'"made a chocolate cake"']]],
[5,'Whales live in the sea, but they are not fish. They breathe air, so they must come up to the surface. A baby whale drinks milk from its mother.',[['Why do whales come to the surface?','To breathe',['To sleep','To eat fish'],'"They breathe air, so they must come up"'],['What does a baby whale drink?','Milk',['Sea water','Juice'],'"A baby whale drinks milk"']]],
[5.5,'Nam lost his wallet on the bus. A girl found it and took it to the driver. Nam was so happy that he bought her an ice cream.',[['Who found the wallet?','A girl',['The driver','Nam'],'"A girl found it"'],['How did Nam thank her?','He bought her ice cream',['He gave her money','He wrote a letter'],'"he bought her an ice cream"']]],
[6,'Bees are small, but they do an important job. When a bee visits a flower, it carries pollen to other flowers. Without bees, many plants could not make fruit.',[['What do bees carry?','Pollen',['Water','Fruit'],'"it carries pollen"'],['What would happen without bees?','Less fruit',['More flowers','Bigger plants'],'"many plants could not make fruit"']]],
[6.5,'Linh has played the violin since she was six. At first she hated practising, but her grandfather encouraged her. Last month she won a national prize.',[['How did Linh feel at first?','She hated practising',['She was proud','She loved it'],'"At first she hated practising"'],['Who encouraged her?','Her grandfather',['Her teacher','Her mother'],'"her grandfather encouraged her"']]],
[7,'Plastic bags are cheap, but they take hundreds of years to break down. Many end up in the ocean, where turtles mistake them for jellyfish and eat them. That is why some shops now charge for bags.',[['Why do turtles eat plastic bags?','They look like jellyfish',['They smell sweet','They are soft'],'"turtles mistake them for jellyfish"'],['Why do some shops charge for bags?','To reduce plastic waste',['To make bags stronger','To feed turtles'],'Cả đoạn nói về tác hại của rác nhựa']]],
[8,'When Minh moved to a new city, he felt invisible. He ate lunch alone for two weeks. Then he noticed another boy sitting by himself with a chess set. "Do you play?" Minh asked. The boy smiled for the first time.',[['What does "felt invisible" mean here?','Nobody noticed him',['He was magical','He was very small'],'Minh ăn trưa một mình, không ai để ý tới cậu'],['What probably happened next?','They played chess',['Minh went home','They argued'],'Cậu bé có bộ cờ và mỉm cười khi được hỏi']]],
[2.6,'I have a red bike. My sister has a blue bike. We ride in the park.',[['What colour is the sister\'s bike?','Blue',['Red','Green'],'"My sister has a blue bike."'],['Where do they ride?','In the park',['At school','At the beach'],'"We ride in the park."']]],
[3,'Look at the farm. There are two cows, five chickens and one horse. The horse is white.',[['How many chickens are there?','Five',['Two','One'],'"five chickens"'],['Which animal is white?','The horse',['The cow','The chicken'],'"The horse is white."']]],
[3.4,'This is my room. There is a bed, a desk and a lamp. My books are on the desk. My cat is sleeping under the bed.',[['Where are the books?','On the desk',['Under the bed','On the bed'],'"My books are on the desk."'],['What is the cat doing?','Sleeping',['Eating','Playing'],'"My cat is sleeping"']]],
[4,'Dear Grandma, I am at the beach with Mum and Dad. It is sunny and hot. Every morning we swim in the sea. I eat ice cream every day! Love, Bi.',[['Who is Bi writing to?','Grandma',['Mum','Dad'],'"Dear Grandma"'],['What does Bi do every morning?','Swim in the sea',['Eat ice cream','Go to school'],'"Every morning we swim in the sea."']]],
[4.4,'Peter is a cook. He starts work at four in the morning because people want fresh bread for breakfast. He goes to bed at eight o\'clock in the evening.',[['Why does Peter start work early?','People want fresh bread',['He likes mornings','He is tired'],'"because people want fresh bread for breakfast"'],['When does he go to bed?','8 p.m.',['4 p.m.','10 p.m.'],'"at eight o\'clock in the evening"']]],
[5,'Camels live in hot, dry deserts. They can walk for many days without water. The hump on a camel\'s back does not hold water. It holds fat, which the camel uses when there is no food.',[['What is in a camel\'s hump?','Fat',['Water','Food and water'],'"It holds fat"'],['Where do camels live?','In deserts',['In forests','Near the sea'],'"Camels live in hot, dry deserts."']]],
[5.4,'Lan wanted to buy a present for her mother, but she had only 20,000 dong. She made a card and picked some flowers from the garden. Her mother said it was the best present ever.',[['Why didn\'t Lan buy a big present?','She had little money',['The shop was closed','She forgot'],'"she had only 20,000 dong"'],['How did her mother feel?','Very pleased',['Angry','Bored'],'"the best present ever"']]],
[6,'The first underground railway opened in London in 1863. The trains used steam, so the tunnels were full of smoke. Even so, about 30,000 people travelled on the first day.',[['What was the problem with the trains?','They made smoke',['They were slow','They were expensive'],'"the tunnels were full of smoke"'],['How many people used it on day one?','About 30,000',['1,863','About 3,000'],'"about 30,000 people travelled on the first day"']]],
[6.5,'An octopus has three hearts and blue blood. It can change the colour of its skin in less than a second to hide from danger. If a shark comes near, it shoots out black ink and swims away.',[['Why does an octopus change colour?','To hide',['To sleep','To find friends'],'"to hide from danger"'],['What does it do when a shark comes?','It shoots out ink',['It attacks','It turns blue'],'"it shoots out black ink"']]],
[7.4,'Scientists asked two groups of students to study the same text. One group read it four times. The other read it once and then tested themselves three times. A week later, the second group remembered much more.',[['Which method worked better?','Testing yourself',['Reading four times','Reading slowly'],'"the second group remembered much more"'],['When was memory checked?','A week later',['The same day','A month later'],'"A week later"']]],
[7.6,'Hoi An was a busy trading port from the 15th to the 19th century. When the river filled with sand, large ships could no longer reach it, and trade moved to Da Nang. Because the town was left alone, its old houses survived.',[['Why did trade move to Da Nang?','Ships couldn\'t reach Hoi An',['Hoi An burned down','Da Nang was cheaper'],'"large ships could no longer reach it"'],['What was the good result for Hoi An?','Old houses survived',['It became richer','The river got deeper'],'"its old houses survived"']]],
[8.4,'When my grandfather gave me his old watch, I was disappointed because it did not work. Years later I had it repaired and found a tiny note inside: "Time is the only gift that matters." I have worn it every day since.',[['How did the writer feel at first?','Disappointed',['Grateful','Curious'],'"I was disappointed"'],['What changed the writer\'s mind?','The note inside',['The price','A new watch'],'"found a tiny note inside"']]],
[9,'Electric cars produce no smoke when they are driven. However, making their batteries needs a lot of energy, and the electricity they use may come from coal. Therefore, how "green" an electric car really is depends on where its power comes from.',[['What is the writer\'s point?','It depends on the power source',['Electric cars are always green','Electric cars are useless'],'"depends on where its power comes from"'],['Which word shows a result?','Therefore',['However','May'],'Therefore = vì vậy']]],
[9.4,'We tend to notice only the information that agrees with what we already believe. Psychologists call this confirmation bias. One simple way to reduce it is to ask yourself, "What would prove me wrong?" before you make up your mind.',[['What is confirmation bias?','Noticing only what you agree with',['Always being wrong','Changing your mind often'],'"notice only the information that agrees with what we already believe"'],['What does the writer advise?','Look for opposite evidence',['Trust your feelings','Ask a psychologist'],'"What would prove me wrong?"']]],
[9,'Many people believe that talent decides success. However, researchers who studied top musicians found that most had practised thousands of hours more than others. Talent may open the door, but steady effort is what carries you through it.',[['What is the main idea?','Effort matters more than talent',['Talent is everything','Music is difficult'],'"steady effort is what carries you through it"'],['The word "However" shows...','a contrast',['a result','an example'],'However = tuy nhiên, đưa ra ý trái ngược']]]
];
/* Thẻ ghép tối nghĩa trái ngược và hội thoại */
const OPP=[['big','small',2],['hot','cold',2],['happy','sad',2],['up','down',2],['fast','slow',2],['day','night',2],['open','closed',3],['clean','dirty',3],['full','empty',3],['old','young',3],['heavy','light',3.5],['early','late',3.5],['strong','weak',4],['cheap','expensive',4],['brave','scared',4],['polite','rude',5],['ancient','modern',5.5],['arrive','leave',5],['success','failure',6],['increase','decrease',6.5],['generous','selfish',6.5],['victory','defeat',7.5],['scarce','abundant',8.5]];
const TALK=[['Hello!','Hi!',['Goodbye!','Good night!'],1],['How are you?','I\'m fine, thank you.',['I\'m seven.','I\'m Nam.'],1.5],['What\'s your name?','My name is Lan.',['I\'m fine.','It\'s red.'],1.5],['How old are you?','I\'m seven.',['I\'m fine.','I\'m Lan.'],2],['Thank you!','You\'re welcome!',['Hello!','Sorry!'],2],['What colour is it?','It\'s blue.',['It\'s a dog.','It\'s big.'],2],['Goodbye!','See you later!',['Good morning!','I\'m fine.'],2],['Can I have some water?','Yes, here you are.',['Yes, I do.','It is water.'],3],['Where is my book?','It\'s on the desk.',['It\'s blue.','It\'s seven.'],3],['What time is it?','It\'s half past two.',['It\'s Monday.','It\'s sunny.'],3.5],['What\'s the weather like?','It\'s cloudy.',['It\'s Tuesday.','I like it.'],3.5],['I\'m sorry I\'m late.','That\'s all right.',['You\'re welcome.','Congratulations!'],4],['I won the race!','Congratulations!',['I\'m sorry.','Never mind.'],4],['Would you like some tea?','Yes, please.',['Yes, I am.','Yes, I like.'],4.5],['How about going to the cinema?','Good idea!',['I went there.','By bus.'],5],['My cat is ill.','Oh, I\'m sorry to hear that.',['Well done!','Here you are.'],5],['Do you mind if I sit here?','Not at all.',['Yes, I sit.','I\'m sitting.'],7],['Good morning!','Good morning!',['Good night!','Goodbye!'],1],['Good night!','Good night!',['Good morning!','Hello!'],1.2],['Nice to meet you.','Nice to meet you, too.',['I\'m eight.','Thank you.'],1.8],['Do you like fish?','No, I don\'t.',['No, I\'m not.','Yes, it is.'],2.4],['Is this your pen?','Yes, it is.',['Yes, I do.','Yes, I am.'],2.4],['How many cats do you have?','Two.',['They are black.','Yes, I do.'],2.4],['Who is that?','It\'s my teacher.',['It\'s a pen.','It\'s Monday.'],2.4],['When is your birthday?','It\'s in May.',['It\'s at school.','I\'m nine.'],3],['What day is it today?','It\'s Friday.',['It\'s sunny.','It\'s five o\'clock.'],2.8],['How do you go to school?','By bike.',['At seven.','With books.'],3.2],['How much is it?','It\'s five dollars.',['There are five.','It\'s five o\'clock.'],3.6],['What does your mother do?','She\'s a nurse.',['She\'s cooking.','She\'s fine.'],4],['Whose shoes are these?','They\'re Tom\'s.',['They\'re new.','They\'re shoes.'],4],['Shall we play chess?','Great, let\'s play!',['Yes, we played.','I am chess.'],4.6],['What\'s the matter?','I have a headache.',['It\'s a table.','It doesn\'t matter.'],4.6],['Why are you late?','I missed the bus.',['At nine o\'clock.','Yes, I\'m late.'],4.8],['How long does it take?','About ten minutes.',['Ten kilometres.','At ten o\'clock.'],5.2],['How often do you swim?','Twice a week.',['For two hours.','Two metres.'],5.2],['Could you turn down the music?','Sure, sorry about that.',['Yes, I like music.','No, it\'s a song.'],5.8],['Have you ever been to Hue?','Yes, twice.',['Yes, I went ever.','No, I don\'t.'],6],['I\'m afraid of flying.','Don\'t worry, it\'s very safe.',['I\'m afraid so.','Congratulations!'],6.2],['Would you rather walk or take a taxi?','I\'d rather walk.',['Yes, I would.','I walked.'],7],['What do you think of the film?','I found it quite moving.',['I think at eight.','I watched it on TV.'],7.4],['You should have told me earlier.','You\'re right, I\'m sorry.',['Yes, I should tell.','I will tell yesterday.'],8.2],['I failed my test.','Better luck next time.',['Congratulations!','You\'re welcome.'],6]];

/* Từ mở rộng (không hình): dùng cho nghĩa, ghép chữ, lật thẻ. nhóm:bậc:từ=nghĩa */
const WORDS2=`noun:2:family=gia đình,mother=mẹ,father=bố,sister=chị hoặc em gái,brother=anh hoặc em trai,friend=bạn bè,aunt=cô hoặc dì,uncle=chú hoặc bác,room=căn phòng,garden=khu vườn,kitchen=nhà bếp,name=tên,game=trò chơi,toy=đồ chơi,table=cái bàn,shop=cửa hàng,street=đường phố,city=thành phố,birthday=sinh nhật,breakfast=bữa sáng,lunch=bữa trưa,dinner=bữa tối
time:2:Monday=thứ Hai,Tuesday=thứ Ba,Wednesday=thứ Tư,Thursday=thứ Năm,Friday=thứ Sáu,Saturday=thứ Bảy,Sunday=Chủ nhật,morning=buổi sáng,afternoon=buổi chiều,evening=buổi tối,night=ban đêm,today=hôm nay
time:3:January=tháng Một,February=tháng Hai,March=tháng Ba,April=tháng Tư,May=tháng Năm,June=tháng Sáu,July=tháng Bảy,August=tháng Tám,September=tháng Chín,October=tháng Mười,November=tháng Mười Một,December=tháng Mười Hai,spring=mùa xuân,summer=mùa hè,autumn=mùa thu,winter=mùa đông,week=tuần,month=tháng,year=năm
adj:3:sunny=có nắng,rainy=có mưa,cloudy=nhiều mây,windy=có gió,snowy=có tuyết,tall=cao,short=thấp hoặc ngắn,young=trẻ,strong=mạnh mẽ,weak=yếu,easy=dễ,difficult=khó,right=đúng,wrong=sai,full=đầy hoặc no,empty=trống rỗng,wet=ướt,dry=khô,kind=tốt bụng,funny=hài hước,busy=bận rộn,free=rảnh rỗi hoặc miễn phí,dark=tối,bright=sáng,sweet=ngọt,sour=chua
verb:3:get up=thức dậy,go home=về nhà,wash=rửa hoặc giặt,brush=chải,cook=nấu ăn,study=học,watch=xem,jump=nhảy lên,sing=hát,draw=vẽ,sit=ngồi,stand=đứng,close=đóng,give=cho,take=lấy,make=làm ra,ask=hỏi,answer=trả lời,learn=học hỏi,teach=dạy,work=làm việc,live=sống,love=yêu,want=muốn,know=biết,like=thích,talk=nói chuyện,wait=chờ đợi,find=tìm thấy,start=bắt đầu,stop=dừng lại
ques:3:who=ai,what=cái gì,where=ở đâu,when=khi nào,why=tại sao,how=như thế nào,which=cái nào,whose=của ai
noun:4:subject=môn học,lesson=bài học,exam=kỳ thi,history=lịch sử,science=khoa học,music=âm nhạc,question=câu hỏi,story=câu chuyện,picture=bức tranh,village=ngôi làng,country=đất nước,forest=khu rừng,river=dòng sông,lake=cái hồ,market=chợ,restaurant=nhà hàng,station=nhà ga,ticket=vé,money=tiền,price=giá cả,health=sức khỏe,medicine=thuốc,headache=đau đầu,accident=tai nạn,team=đội nhóm,winner=người thắng cuộc,meal=bữa ăn,vegetable=rau củ,fruit=trái cây,meat=thịt,sugar=đường ăn
verb:4:carry=mang vác,build=xây dựng,catch=bắt lấy,throw=ném,push=đẩy,pull=kéo,win=chiến thắng,lose=thua hoặc làm mất,break=làm vỡ,fix=sửa chữa,grow=lớn lên hoặc trồng,travel=du lịch,visit=thăm,remember=nhớ,believe=tin tưởng,hope=hy vọng,try=cố gắng,practise=luyện tập,share=chia sẻ,smile=mỉm cười,shout=hét lên,hide=trốn,follow=đi theo,collect=sưu tầm,enjoy=tận hưởng,finish=hoàn thành,agree=đồng ý,plan=lên kế hoạch
adj:4:friendly=thân thiện,clever=thông minh,famous=nổi tiếng,important=quan trọng,interesting=thú vị,comfortable=thoải mái,popular=phổ biến,special=đặc biệt,different=khác biệt,modern=hiện đại,lucky=may mắn,honest=trung thực,gentle=dịu dàng,lonely=cô đơn,nervous=hồi hộp lo lắng,ready=sẵn sàng,fresh=tươi mới,soft=mềm mại,narrow=hẹp,wide=rộng
noun:5:competition=cuộc thi,adventure=cuộc phiêu lưu,secret=bí mật,mistake=lỗi sai,message=tin nhắn,language=ngôn ngữ,culture=văn hóa,nature=thiên nhiên,planet=hành tinh,energy=năng lượng,machine=máy móc,passenger=hành khách,luggage=hành lý,customer=khách hàng,equipment=thiết bị,uniform=đồng phục,festival=lễ hội,ceremony=nghi lễ,audience=khán giả,friendship=tình bạn,dream=ước mơ,habit=thói quen,skill=kỹ năng,rubbish=rác,electricity=điện
verb:5:describe=miêu tả,decide=quyết định,prepare=chuẩn bị,repair=tu sửa,reach=chạm tới,rescue=giải cứu,destroy=phá hủy,produce=sản xuất,receive=nhận được,reply=hồi đáp,suggest=gợi ý,promise=hứa,refuse=từ chối,imagine=tưởng tượng,manage=quản lý,support=ủng hộ,search=tìm kiếm,spend=chi tiêu,save=tiết kiệm,waste=lãng phí
adj:6:creative=sáng tạo,independent=độc lập,sensitive=nhạy cảm,ambitious=tham vọng,convenient=thuận tiện,valuable=quý giá,suitable=phù hợp,global=toàn cầu,annual=hằng năm,harmful=có hại,obvious=hiển nhiên,typical=điển hình,impressive=ấn tượng,polluted=bị ô nhiễm,exhausted=kiệt sức,delighted=vô cùng vui mừng,rare=hiếm,precious=quý báu
noun:6:government=chính phủ,society=xã hội,population=dân số,education=giáo dục,research=nghiên cứu,discovery=phát hiện mới,technology=công nghệ,development=sự phát triển,disaster=thảm họa,earthquake=động đất,flood=lũ lụt,drought=hạn hán,climate=khí hậu,species=loài,resource=tài nguyên,career=sự nghiệp,interview=buổi phỏng vấn,volunteer=tình nguyện viên,community=cộng đồng,behaviour=hành vi,advantage=lợi thế,effort=nỗ lực
verb:7:respond=phản hồi,require=yêu cầu,adapt=thích nghi,establish=thành lập,demonstrate=chứng minh,maintain=duy trì,predict=dự đoán,persuade=thuyết phục,recognise=nhận ra,concentrate=tập trung,replace=thay thế,survive=sống sót,preserve=bảo tồn,select=chọn lọc,deserve=xứng đáng,struggle=vật lộn,donate=quyên góp,admire=ngưỡng mộ
noun:7:challenge=thử thách,generation=thế hệ,atmosphere=bầu khí quyển,civilisation=nền văn minh,ancestor=tổ tiên,heritage=di sản,responsibility=trách nhiệm,ability=khả năng,achievement=thành tựu,revolution=cuộc cách mạng,wilderness=nơi hoang dã,poverty=sự nghèo đói,inequality=sự bất bình đẳng,freedom=tự do,justice=công lý
adj:8:inevitable=không thể tránh khỏi,remarkable=phi thường,controversial=gây tranh cãi,reasonable=hợp lý,enormous=khổng lồ,fragile=mong manh,vulnerable=dễ bị tổn thương,genuine=chân thật,stubborn=bướng bỉnh,cautious=thận trọng,grateful=biết ơn,confidential=cần giữ bí mật,temporary=tạm thời,permanent=vĩnh viễn,complicated=phức tạp,accurate=chính xác
verb:8:acknowledge=thừa nhận,anticipate=lường trước,emphasise=nhấn mạnh,eliminate=loại bỏ,investigate=điều tra,negotiate=đàm phán,overcome=vượt qua,transform=biến đổi,distinguish=phân biệt,exaggerate=phóng đại,hesitate=do dự,interpret=diễn giải`.split('\n').flatMap(l=>{const[pos,lv,r]=l.split(':');return r.split(',').map(x=>{const[w,vi]=x.split('=');return{w,vi,lv:+lv,pos,cat:pos}})});
{const have=new Set([...WORDS_RAW,...VOCAB_RAW].map(x=>x.w));for(let i=WORDS2.length;i--;)if(have.has(WORDS2[i].w))WORDS2.splice(i,1)}
const allWords=()=>[...WORDS_RAW,...VOCAB_RAW,...WORDS2];

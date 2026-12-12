// Interactive reading and memorization logic.
// Image URLs are relative to index.html, so this folder works on any static host.
// Five original passages and their chapter labels.
const sections=[
 {name:'第一节·月下泛舟',text:'壬戌之秋，七月既望，苏子与客泛舟游于赤壁之下。清风徐来，水波不兴。举酒属客，诵明月之诗，歌窈窕之章。少焉，月出于东山之上，徘徊于斗牛之间。白露横江，水光接天。纵一苇之所如，凌万顷之茫然。浩浩乎如冯虚御风，而不知其所止；飘飘乎如遗世独立，羽化而登仙。',words:['望','壁','清','属','仙']},
 {name:'第二节·扣舷而歌',text:'于是饮酒乐甚，扣舷而歌之。歌曰：桂棹兮兰桨，击空明兮溯流光。渺渺兮予怀，望美人兮天一方。客有吹洞箫者，倚歌而和之，其声呜呜然，如怨如慕，如泣如诉，余音袅袅，不绝如缕。舞幽壑之潜蛟，泣孤舟之嫠妇。',words:['扣','桂','渺','箫','缕']},
 {name:'第三节·客叹曹公',text:'苏子愀然，正襟危坐而问客曰：何为其然也？客曰：月明星稀，乌鹊南飞，此非曹孟德之诗乎？西望夏口，东望武昌，山川相缪，郁乎苍苍，此非孟德之困于周郎者乎？方其破荆州，下江陵，顺流而东也，舳舻千里，旌旗蔽空，酾酒临江，横槊赋诗，固一世之雄也，而今安在哉？况吾与子渔樵于江渚之上，侣鱼虾而友麋鹿，驾一叶之扁舟，举匏樽以相属。寄蜉蝣于天地，渺沧海之一粟。哀吾生之须臾，羡长江之无穷。挟飞仙以遨游，抱明月而长终。知不可乎骤得，托遗响于悲风。',words:['愀','襟','稀','缪','郎']},
 {name:'第四节·逝者如斯',text:'苏子曰：客亦知夫水与月乎？逝者如斯，而未尝往也；盈虚者如彼，而卒莫消长也。盖将自其变者而观之，则天地曾不能以一瞬；自其不变者而观之，则物与我皆无尽也，而又何羡乎？且夫天地之间，物各有主，苟非吾之所有，虽一毫而莫取。惟江上之清风，与山间之明月，耳得之而为声，目遇之而成色，取之无禁，用之不竭，是造物者之无尽藏也，而吾与子之所共适。',words:['逝','斯','盈','瞬','尽']},
 {name:'第五节·相与枕藉',text:'客喜而笑，洗盏更酌。肴核既尽，杯盘狼籍。相与枕藉乎舟中，不知东方之既白。',words:['喜','酌','尽','藉','白']}
];
const bannerArt=['assets/chapter-1.jpg','assets/chapter-2.jpg','assets/chapter-3.jpg','assets/chapter-4.jpg','assets/chapter-5.jpg'];
const progress=sections.map(()=>0);let chapter=0,gate=0,chosen=[],focus=0,recognized='';const selectedTabs=new Set(['translation']);const $=id=>document.getElementById(id);const toast=msg=>{const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),1900)};
// Transcribed from the user-provided reference screenshots and supplied appreciation text.
const readingData = [
  {
    translation: '壬戌年秋天，七月十六日，我与友人在赤壁下泛舟游玩。清风阵阵拂来，水面波澜不起。举起酒杯向同伴劝酒，吟诵《明月》中“窈窕”这一章。不一会儿，明月从东山后升起，在斗宿与牛宿之间来回移动。月光下，白茫茫的雾气笼罩江面，天光、水色连成一片。任凭一片苇叶似的小船随意漂浮，越过浩瀚无垠的江面。浩浩淼淼(像长出羽翼一样)驾风凌空飞行，并不知道到哪里才会停栖，飘飘摇摇好像要离开尘世飘飞而起，羽化成仙进入仙境。',
    notes: '<sup>1</sup>壬戌：宋神宗元丰五年，岁在壬戌。 <sup>2</sup>既望：既，过了；望，农历十五日。“既望”指农历十六日。 <sup>3</sup>徐：舒缓地。 <sup>4</sup>兴：起，作。 <sup>5</sup>属：通“嘱”，致意，此处引申为“劝酒”的意思。 <sup>6</sup>少焉：一会儿。 <sup>7</sup>白露：白茫茫的水汽。 <sup>8</sup>横江：笼罩江面。横，横贯。 <sup>9</sup>纵一苇之所如，凌万顷之茫然：任凭小船在宽广的江面上飘荡。纵：任凭。一苇：像一片苇叶那么小的船，比喻极小的船。如：往，去。凌：越过。万顷：形容江面极为宽阔。茫然：旷远的样子。 <sup>10</sup>冯虚御风：（像长出羽翼一样）驾风凌空飞行。冯：同“凭”，乘。虚：太空。御：驾御（驭）。 <sup>11</sup>遗世独立：超脱世俗，和人世断绝往来。',
    marks: [['壬戌',1],['既望',2],['徐',3],['兴',4],['属',5],['少焉',6],['白露',7],['横江',8],['茫然',9],['冯虚御风',10],['遗世独立',11]]
  },
  {
    translation: '在这时喝酒喝得非常高兴，打着节拍唱起歌来。歌中唱到：“桂木船桨啊香兰船桨，击打着月光下的清波，在泛着月光的水面逆流而上。我的情思啊悠远茫茫，眺望美人（君主）啊，却在天的另一方。”有会吹洞箫的客人，配着节奏为歌声伴和，洞箫的声音呜呜咽咽：有如哀怨有如思慕，既像啜泣也像倾诉，余音在江上回荡，像细丝一样连续不断。能使深谷中的蛟龙为之起舞，能使孤舟上的寡妇为之饮泣。',
    notes: '<sup>1</sup>扣舷：敲打着船边，指打节拍。舷，船的两边。 <sup>2</sup>击空明兮溯流光：船桨拍打着月光浮动的清澈的水，溯流而上。溯：逆流而上。空明、流光：指月光浮动清澈的江水。 <sup>3</sup>渺渺兮予怀：主谓倒装。我的心思飘得很远很远。渺渺，悠远的样子。怀，心中的情思。化用了《湘夫人》中“目眇眇兮愁予”一句。 <sup>4</sup>美人：此为苏轼借鉴屈原的文体。用美人代指君主。古诗文多以指自己所怀念向往的人。 <sup>5</sup>倚歌而和之：合着节拍应和。倚：随，循。和：应和。 <sup>6</sup>如怨如慕，如泣如诉：像是哀怨，像是思慕，像是啜泣，像是倾诉。怨：哀怨。慕：眷恋。 <sup>7</sup>余音：尾声。 <sup>8</sup>袅袅：形容声音婉转悠长。 <sup>9</sup>缕：细丝。 <sup>10</sup>舞幽壑之潜蛟：幽壑：这里指深渊。此句意谓：使深谷的蛟龙感动得起舞。 <sup>11</sup>泣孤舟之嫠妇：使孤舟上的寡妇伤心哭泣。嫠：孤居的妇女，在这里指寡妇。',
    marks: [['扣舷',1],['击空明兮溯流光',2],['渺渺兮予怀',3],['美人',4],['倚歌而和之',5],['如怨如慕',6],['余音',7],['袅袅',8],['缕',9],['舞幽壑之潜蛟',10],['泣孤舟之嫠妇',11]]
  },
  {
    translation: '我的神色也愁惨起来，整好衣襟坐端正向客人问道：“箫声为什么这样哀怨呢？”客人回答：“‘月明星稀，乌鹊南飞’，这不是曹孟德的诗么？这里向西可以望到夏口，向东可以望到武昌，山河接壤连绵不绝，目力所及，一片郁郁苍苍。这不正是曹孟德被周瑜所围困的地方么？当初他攻陷荆州，夺得江陵，沿长江顺流东下，麾下的战船首尾相连延绵千里，旗子将天空全都蔽住，面对大江斟酒，横执长矛吟诗，本来是当世的一位英雄人物，然而现在又在哪里呢？何况我与你在江中的小洲打渔砍柴，以鱼虾为侣，以麋鹿为友，在江上驾着这一叶小舟，举起杯盏相互敬酒，如同蜉蝣置身于广阔的天地中，像沧海中的一粒粟米那样渺小。唉，哀叹我们的一生只是短暂的片刻，不由羡慕长江的没有穷尽。想要携同仙人携手游游各地，与明月相拥而永存世间。知道上面这种想法不能一下子实现，只得将憾恨化为箫音，托寄在悲凉的秋风中罢了。”',
    notes: '<sup>1</sup>愀然：容色改变的样子。 <sup>2</sup>正襟危坐：整理衣襟，严肃地端坐着。危坐：端坐。 <sup>3</sup>何为其然也：曲调为什么会这么悲凉呢？ <sup>4</sup>月明星稀，乌鹊南飞：所引是曹操《短歌行》中的诗句。 <sup>5</sup>缪：通“缭”，盘绕。 <sup>6</sup>郁乎苍苍：树木茂密，一片苍绿繁茂的样子。郁：茂盛的样子。 <sup>7</sup>舳舻：战船前后相接。这里指战船。 <sup>8</sup>酾酒：斟酒。 <sup>9</sup>横槊：横执长矛。 <sup>10</sup>侣鱼虾而友麋鹿：以鱼虾为伴侣，以麋鹿为友。侣：以……为伴侣，这里是名词的意动用法。麋：鹿的一种。 <sup>11</sup>扁舟：小舟。 <sup>12</sup>匏樽：匏制的酒樽，亦泛指饮具。 <sup>13</sup>寄：寓托。 <sup>14</sup>蜉蝣：一种昆虫，夏秋之交生于水边，生命短暂，仅数小时。此句比喻人生之短暂。 <sup>15</sup>渺沧海之一粟：渺：小。沧海：大海。此句比喻人类在天地之间极为渺小。 <sup>16</sup>须臾：片刻，时间极短。 <sup>17</sup>长终：至于永远。 <sup>18</sup>骤：一下子，很轻易地。 <sup>19</sup>遗响：余音，指箫声。 <sup>20</sup>悲风：秋风。',
    marks: [['愀然',1],['正襟危坐',2],['何为其然也',3],['月明星稀',4],['相缪',5],['郁乎苍苍',6],['舳舻',7],['酾酒',8],['横槊',9],['侣鱼虾而友麋鹿',10],['扁舟',11],['匏樽',12],['寄蜉蝣',13],['蜉蝣',14],['渺沧海之一粟',15],['须臾',16],['长终',17],['骤得',18],['遗响',19],['悲风',20]]
  },
  {
    translation: '我问道：“你可也知道这水与月？江水总是不停地流逝，但它们并没有流走；月亮总是那样有圆有缺，但它终究也没有增减。可见，从事物易变的一面看来，天地间万事万物时刻在变动，连一眨眼的工夫都不停止；而从事物不变的一面看来，万物同我们一样都是永恒的，又有什么可羡慕的呢？何况天地之间，万物各有主宰者，若不是自己应该拥有的，即使一分一毫也不能求取。只有江上的清风，以及山间的明月，听到便成了声音，进入眼帘便绘出形色，取得这些不会有人禁止，感受这些也不会有竭尽的忧虑。这是大自然恩赐的没有穷尽的宝藏，我和你可以共同享受。”',
    notes: '<sup>1</sup>逝：往。 <sup>2</sup>斯：此，指水。 <sup>3</sup>盈虚者如彼：指月亮的圆缺。 <sup>4</sup>卒：最终。 <sup>5</sup>消长：增减。长：增长。 <sup>6</sup>盖，发语词。 <sup>7</sup>将，语气副词，表推测，如果。 <sup>8</sup>曾：语气副词，表让步，竟然。 <sup>9</sup>以：停止。 <sup>10</sup>一瞬：一眨眼的工夫。 <sup>11</sup>是：这。 <sup>12</sup>造物者：天地自然。 <sup>13</sup>无尽藏：佛家语，指无穷无尽的宝藏。 <sup>14</sup>共适：共享。苏轼手中《赤壁赋》作“共食”，明代以后多“共适”。',
    marks: [['逝者如斯',1],['斯',2],['盈虚者如彼',3],['卒',4],['消长',5],['盖',6],['将',7],['曾',8],['以一瞬',9],['一瞬',10],['是造物者',12],['无尽藏',13],['共适',14]]
  },
  {
    translation: '客人高兴地笑了，洗净酒杯重新饮酒。菜肴果品都已吃完，杯子盘子杂乱一片。大家互相枕着垫着睡在船上，不知不觉东方已经露出白色的曙光。',
    notes: '<sup>1</sup>更酌：再次饮酒。 <sup>2</sup>肴核既尽：荤菜和果品。既：已经。 <sup>3</sup>狼籍：即“狼藉”，凌乱的样子。 <sup>4</sup>枕藉：相互枕着垫着。 <sup>5</sup>既白：已经显出白色（指天明了）。',
    marks: [['更酌',1],['肴核既尽',2],['狼籍',3],['枕藉',4],['既白',5]]
  }
];
const appreciation = `《赤壁赋》写于苏轼一生最为困难的时期之一——被贬谪黄州期间。元丰二年（公元1079年），因被诬作诗“谤讪朝廷”，苏轼因写下《湖州谢上表》，遭御史弹劾并扣上诽谤朝廷的罪名，被捕入狱，史称“乌台诗案”。后经多方营救，于当年十二月释放，贬为黄州团练副使。元丰五年（1082年），苏轼于七月十六和十月十五两次泛游赤壁，写下了两篇以赤壁为题的赋，后人因称第一篇为《赤壁赋》，第二篇为《后赤壁赋》。

此赋记叙了作者与朋友们月夜泛舟游赤壁的所见所感，以作者的主观感受为线索，通过主客问答的形式，反映了作者由月夜泛舟的舒畅，到怀古伤今的悲咽，再到精神解脱的达观。全赋在布局与结构安排中映现了其独特的艺术构思，情韵深致、理意透辟，在中国文学上有着很高的文学地位，并对之后的赋、散文、诗产生了重大影响。

第一段，写夜游赤壁的情景。作者“与客泛舟游于赤壁之下”，投入大自然怀抱之中，尽情领略其间的清风、白露、高山、流水、月色、天光之美，兴之所至，信口吟诵《诗经·月出》首章“月出皎兮，佼人僚兮。舒窈纠兮，劳心悄兮。”把明月比喻成体态娇好的美人，期盼着她的冉冉升起。与《月出》诗相回应，“少焉，月出于东山之上，徘徊于斗牛之间。”并引出下文作者所自作的歌云：“望美人兮天一方”，情感、文气一贯。“徘徊”二字，生动、形象地描绘出柔和的月光似对游人极为依恋和脉脉含情。在皎洁的月光照耀下白茫茫的雾气笼罩江面，天光、水色连成一片，正所谓“秋水共长天一色”（王勃《滕王阁序》）。游人这时心胸开阔，舒畅，无拘无束，因而“纵一苇之所如，凌万顷之茫然”，乘着一叶扁舟，在“水波不兴”浩瀚无涯的江面上，随波飘荡，悠悠忽忽地离开世间，超然独立。浩瀚的江水与洒脱的胸怀，在作者的笔下腾跃而出，泛舟而游之乐，溢于言表。这是此文正面描写“泛舟”游赏景物的一段，以景抒情，融情入景，情景俱佳。

第二段，写作者饮酒放歌的欢乐和客人悲凉的箫声。作者饮酒乐极，扣舷而歌，以抒发其思“美人”而不得见的怅惘、失意的胸怀。这里所说的“美人”实际上乃是作者的理想和一切美好事物的化身。歌曰：“桂棹兮兰桨，击空明兮溯流光。渺渺兮予怀，望美人兮天一方。”这段歌词全是化用《楚辞·少司命》：“望美人兮未来，临风恍兮浩歌”之意，并将上文“诵明月之诗，歌窈窕之章”的内容具体化了。由于想望美人而不得见，已流露了失意和哀伤情绪，加之客吹洞箫，依其歌而和之，箫的音调悲凉、幽怨，“如怨如慕，如泣如诉，余音袅袅，不绝如缕”，竟引得潜藏在沟壑里的蛟龙起舞，使独处在孤舟中的寡妇悲泣。一曲洞箫，凄切婉转，其悲咽低回的音调感人至深，致使作者的感情骤然变化，由欢乐转入悲凉，文章也因之波澜起伏，文气一振。

第三段写客的回答，表现一种消极的人生观和虚无主义思想。把人类社会同宇宙自然对立起来，又把个体的人同社会整体加以分割，那当然看不到全部历史舞台上威武雄壮剧的持续演出，也看不到人类虽然依赖自然但更有改造自然的能动性和创造力，这就是悲观厌世或消极出世思想的认识论根源。对于封建社会的文人士大夫来说，当他们政治失意或生活上遇到挫折的时候，往往就陷入这样的苦闷与迷惘。苏轼也是如此。客的回答，其实正是苏轼自己贬谪黄州后思想感情的一个方面。《念奴娇》词不也说“人生如梦”么？而这样的思想感情，作为社会人生的抽象认识，却被苏轼结合着景物地点的特征，从历史到现实，从具体到一般，用诗一般的语言表现出来，使读者一点也不感到任何枯燥的说教意味。更为重要的是苏轼同样结合着景物、地点的特征，同样用诗一般的语言，批评了客的回答，表现了苏轼当时思想感情的另一个主导方面，全文至此遂以“苏子曰”开始而进入第四段。

第四段，是苏轼针对客之人生无常的感慨陈述自己的见解，以宽解对方。客曾“羡长江之无穷”，愿“抱明月而长终”。苏轼即以江水、明月为喻，提出“逝者如斯，而未尝往也；盈虚者如彼，而卒莫消长也”的认识。如果从事物变化的角度看，天地的存在不过是转瞬之间；如果从不变的角度看，则事物和人类都是无穷尽的，不必羡慕江水、明月和天地。自然也就不必“哀吾生之须臾”了。这表现了苏轼豁达的宇宙观和人生观，他赞成从多角度看问题而不同意把问题绝对化，因此，他在身处逆境中也能保持豁达、超脱、乐观和随缘自适的精神状态，并能从人生无常的怅惘中解脱出来，理性地对待生活。而后，作者又从天地间万物各有其主、个人不能强求予以进一步的说明。江上的清风有声，山间的明月有色，江山无穷，风月长存，天地无私，声色娱人，作者恰恰可以徘徊其间而自得其乐。此情此景乃缘于李白的《襄阳歌》：“清风明月不用一钱买，玉山自倒非人推”，进而深化之。

因为客曾表示“羡长江之无穷”，又希望“抱明月而长终”，所以苏轼还是拾取眼前景物，从地面上的江水和天空里的月亮说起：“客亦知夫水与月乎？”这一句仿佛京剧行腔中的“导板”，将引出一节精彩的唱段，而那种疑问式的语调则又表明客其实不能从江水、月亮得出关于短暂与永恒这一哲学范畴的正确认识。关于江水，苏轼认为“逝者如斯，而未尝往也”，意思是江水不舍昼夜地滔滔流去，作为某一段江水，确乎从这里消失了，而作为整个江水，则始终长流不绝，因此可以说“未尝往也”。关于月亮，苏轼认为“盈虚者如彼，而卒莫消长也”，意思是月亮有时圆满，有时缺损，但它缺了之后又恢复圆，这样周而复始，终究无所增减，因此可以说“莫消长也”。列举江水、月亮说明去留、增减的辩证关系，作者再归纳到一般的认识原理：“盖将自其变者而观之，则天地曾不能以一瞬；自其不变者而观之，则物与我皆无尽也……”就是说，变与不变，无论宇宙还是人生，都是相对的。如果从变的角度来看，岂但人生百年，顷刻即逝，就是向来认定的天长地久，其实也是连一眨眼的工夫都不曾保持常态；而如果从不变的角度来看，则宇宙万物固然无穷无尽，其实人生也一样绵延不息。因此，对人生而言，那天地宇宙万事万物，“而又何羡乎？”自然也不必“哀吾生之须臾”了。前人说过“清风明月不用一钱买”，恰好切合苏轼眼前的景物，“江上之清风”有声，“山间之明月”有色，江山无尽，天地无私，风月长存，声色俱美，他正可以徘徊其间而自得其乐。这，又回到了“乐”字上来。

文章写了主客对话，表达了正反两方面的观点，最后以第五段作结。第五段写客被苏轼说服了，满面春风，换却愁颜。“客喜而笑，洗盏更酌。”这次更加欢快，不免开怀畅饮，直到“肴核既尽，杯盘狼籍”。客解决了思想问题，心情舒畅，无所忧虑，于是同苏轼“相与枕藉乎舟中，不知东方之既白”，跟文章开头的“泛舟”“月出”遥相呼应。一枕好睡醒来了，一宿晚景过去了，一次赤壁之游结束了，一篇《赤壁赋》也随之收尾了。而读者则在经历了一番江上月夜泛舟，听取了一场关于宇宙人生的对话之后，却还久久地沉浸在作者优美笔调所表现的诗一般的意境之中。

苏轼这种宇宙观和人生观只能说包含有一定的合理性，因为作者不同意看问题绝对化，注意到事物相反相成的辩证关系；但不能认为是科学的，因为作者沿袭了庄子的相对主义观点，而相对主义否认衡量事物的客观标准，抹煞事物与量的实际界限。同时，苏轼这种宇宙观和人生观固然表现了他对政治迫害的蔑视，对于所追求的理想的坚持，身处逆境依然那么豁达、开朗、乐观、自信，但也表现了他随缘自适、随遇而安的超然物外的生活态度。这种生活态度往往包含着无可奈何的自我安慰，从流连光景中寻求精神寄托。所以他在“而又何羡乎”一句之后，掉转笔锋写道：“且夫天地之间，物各有主，苟非吾之所有，虽一毫而莫取。惟江上之清风，与山间之明月，耳得之而为声，目遇之而成色，取之无禁，用之不竭，是造物者之无尽藏也，而吾与子之所共适。”苏轼认为人对自然万物，非但不必因“吾生之须臾”而羡慕其“无穷”，反倒要使“无穷”的自然万物为“吾生”所享受，从中得到乐趣。

这篇赋在艺术手法上有如下特点：

“情、景、理”融合。全文不论抒情还是议论始终不离江上风光和赤壁故事，形成了情、景、理的融合。通篇以景来贯串，风和月是主景，山和水辅之。作者抓住风和月展开描写与议论。文章分三层来表现作者复杂矛盾的内心世界：首先写月夜泛舟大江，饮酒赋诗，使人沉浸在美好景色之中而忘怀世俗的快乐心情；再从凭吊历史人物的兴亡，感到人生短促，变动不居，因而跌入现实的苦闷；最后阐发变与不变的哲理，申述人类和万物同样是永久地存在，表现了旷达乐观的人生态度。写景、抒情、说理达到了水乳交融的程度。

“以文为赋”的体裁形式。此文既保留了传统赋体的那种诗的特质与情韵，同时又吸取了散文的笔调和手法，打破了赋在句式、声律的对偶等方面的束缚，更多是散文的成分，使文章兼具诗歌的深致情韵，又有散文的透辟理念。散文的笔势笔调，使全篇文情郁郁顿挫，如“万斛泉涌”喷薄而出。与赋的讲究对偶不同，它相对更为自由，如开头的一段“壬戌之秋，七月既望，苏子与客泛舟游于赤壁之下”，全是散句，参差疏落之中又有整饬之致。以下直至篇末，大多押韵，但换韵较快，而且换韵处往往就是文意的一个段落，这就使本文特别宜于诵读，并且极富声韵之美，体现了韵文的长处。

意象连贯，结构严谨。景物的连贯，不仅在结构上使全文俨然一体，精湛缜密，而且还沟通了全篇的感情脉络，起伏变化。起始时写景，是作者旷达、乐观情状的外观；“扣舷而歌之”则是因“空明”、“流光”之景而生，由“乐甚”向“愀然”的过渡；客人寄悲哀于风月，情绪转入低沉消极；最后仍是从眼前的明月、清风引出对万物变异、人生哲理的议论，从而消释了心中的感伤。景物的反复穿插，丝毫没有给人以重复拖沓的感觉，反而在表现人物悲与喜的消长的同时再现了作者矛盾心理的变化过程，最终达到了全文诗情画意与议论理趣的完美统一。`;

function markedPoem(text,marks){if(!selectedTabs.has('notes'))return text;let result=text;for(const [term,n] of marks){if(result.includes(term))result=result.replace(term,term+'<sup>'+n+'</sup>')}return result}
const readingDivider='<div class="reading-divider" aria-hidden="true"><svg viewBox="0 0 360 57" preserveAspectRatio="none" fill="none" stroke="#b8c1b5" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 48Q94 47 180 49T358 48M11 52Q156 50 342 52" opacity=".38"/><path d="M17 46V35M30 46V34M14 34H33M12 34l4-3h13l5 3M14 37h20M19 46V39M27 46V39"/><path d="M326 47Q330 25 333 7M336 47Q337 30 339 18M329 25q-9-9-17-5 7 2 12 9M334 16q5-9 14-9-4 7-12 11M337 34q9-9 17-6-7 2-14 9M328 37q-7-8-15-7 5 4 12 10M338 23q6-8 13-7-3 6-12 10M331 44q-7-4-14-3"/><path d="M294 45l3-2 3 2m5-5 3-2 3 2" opacity=".55"/></svg></div>';
// Render the original poem and selected reading aids.
function article(){let html=sections.map((section,i)=>{let text=section.text;if(i===0&&selectedTabs.has('audio'))text=text.replace('壬戌之秋，七月既望','<ruby>壬<rt>rén</rt>戌<rt>xū</rt>之<rt>zhī</rt>秋<rt>qiū</rt></ruby>，<ruby>七<rt>qī</rt>月<rt>yuè</rt>既<rt>jì</rt>望<rt>wàng</rt></ruby>');let block='<p class="reading-poem'+(selectedTabs.has('audio')?' with-pinyin':'')+'">'+markedPoem(text,readingData[i].marks)+'</p>';if(selectedTabs.has('translation'))block+='<p class="reading-translation">'+readingData[i].translation+'</p>';if(selectedTabs.has('notes'))block+='<p class="reading-notes">'+readingData[i].notes+'</p>';return block}).join('');if(selectedTabs.has('analysis'))html+=readingDivider+appreciation.trim().split(/\n\s*\n/).map(p=>'<p class="reading-appreciation">'+p.trim()+'</p>').join('');$('article').innerHTML=html}
document.querySelectorAll('.tab').forEach(b=>{b.setAttribute('aria-pressed',selectedTabs.has(b.dataset.tab));b.onclick=()=>{let key=b.dataset.tab;if(selectedTabs.has(key))selectedTabs.delete(key);else selectedTabs.add(key);b.classList.toggle('sel',selectedTabs.has(key));b.setAttribute('aria-pressed',selectedTabs.has(key));article()}});article();
function screen(which){$('intro').classList.toggle('active',which==='intro');$('stage').classList.toggle('active',which==='stage');if(which==='stage')render();}
$('start').onclick=()=>screen('stage');$('back').onclick=()=>screen('intro');document.querySelectorAll('.act').forEach(b=>b.onclick=()=>{b.classList.remove('motion');void b.offsetWidth;b.classList.add('motion');clearTimeout(b.motionTimer);b.motionTimer=setTimeout(()=>b.classList.remove('motion'),850);toast(b.dataset.action==='收藏诗文'?'已收藏《赤壁赋》':b.dataset.action==='添加清单'?'已加入背诵清单':b.dataset.action==='下载PDF'?'已准备好 PDF 示例':'分享链接已复制')});$('more1').onclick=$('more2').onclick=()=>toast('更多功能即将开放');$('free').onclick=()=>{gate=2;render();toast('自由背诵已开启')};
let blankPlans;
function blankData(){if(!blankPlans)blankPlans=createBlankPlans();return blankPlans[chapter]}
const boatIcon='<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><path d="M16.4 2.2v17.2h10.1L16.4 2.2Zm-2 4.2L7.8 19.4h6.6V6.4ZM4 22h24l-4.5 6.1h-15L4 22Zm-1.6-1.2L1 22.7 7.3 29h17.4l6.3-6.3-1.4-1.9-6.4 4.5H8.8l-6.4-4.5Z"/></svg>';
const lockIcon='<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 13v-3a7 7 0 0 1 14 0v3"/><rect x="7" y="13" width="18" height="17" rx="4"/><circle cx="16" cy="22" r="1.5"/></svg>';
function advanceFocus(i){let next=chosen.findIndex((x,k)=>!x&&k>i);focus=next>=0?next:chosen.findIndex(x=>!x)}
const similarChars={
  望:['朔','塑','盟','朗','妄','忘','旺'],壁:['璧','避','臂','譬','辟','劈','癖'],清:['请','情','晴','睛','蜻','倩','精'],属:['嘱','瞩','蜀','屡','屈','触'],仙:['仟','仕','伸','件','仁','仔'],
  扣:['抠','扭','扛','扪','抑','拍'],桂:['挂','佳','娃','哇','洼','桎'],渺:['缈','眇','杪','沙','淼','渊'],箫:['萧','簫','笛','笙','篙','筒'],缕:['褛','搂','偻','楼','娄','篓'],
  愀:['揪','楸','锹','瞅','愁','秋'],襟:['衿','襦','褂','褪','禁','噤'],稀:['晞','浠','俙','希','欷','烯'],缪:['谬','缭','寥','廖','蓼','繆'],郎:['朗','廊','琅','榔','狼','浪'],
  逝:['誓','浙','哲','折','澈','遁'],斯:['撕','嘶','厮','澌','期','欺'],盈:['盛','盏','益','盂','盒','盟'],瞬:['舜','瞳','眸','睫','睡','瞩'],尽:['昼','尺','咫','层','荩','烬'],
  喜:['嘉','善','壹','熹','鼓','囍'],酌:['酎','酹','灼','钓','约','的'],藉:['籍','藕','蔗','蕾','蓄','蕴'],白:['自','百','目','日','臼','皂'],
  鹊:['鹤','鹃','鹂','鹉','鹜'],德:['得','徽','徵','惪','徳'],荆:['刑','茎','菁','惊','莆'],陵:['凌','棱','绫','菱','馂'],舳:['轴','袖','柚','抽','胄'],
  舻:['鲈','卢','炉','庐','胪'],旌:['族','旗','旆','旋','施'],槊:['朔','塑','搠','矟','溯'],樵:['礁','憔','瞧','桥','焦'],蜉:['浮','俘','孚','抚','扶'],
  蝣:['游','鲉','莸','尤','悠'],粟:['栗','票','粱','粟','粹'],臾:['庾','萸','腴','瘐','夹'],遨:['邀','傲','熬','翱','敖'],
  彼:['披','坡','波','被','破'],卒:['率','碎','猝','粹','萃'],变:['恋','弯','蛮','亦','鸾'],羡:['恙','羔','善','羲','差'],
  毫:['豪','亳','牦','壕','膏'],惟:['唯','维','帷','准','锥'],禁:['襟','噤','斤','金','襄'],竭:['揭','渴','喝','褐','歇'],藏:['臧','赃','葬','脏','茂']
};
function shuffleChars(items){for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}return items}
// Choose a stable random set of blanks for each chapter; longer passages get more.
function createBlankPlans(){
  const counts=Array(sections.length).fill(0);
  let previous=0;
  sections.map((section,index)=>({index,length:section.text.length}))
    .sort((a,b)=>a.length-b.length).forEach(({index,length})=>{
      counts[index]=Math.max(2,previous+1,Math.floor(length/30)+Math.floor(Math.random()*2));
      previous=counts[index];
    });
  return sections.map((section,index)=>{
    const candidates=[...section.text].flatMap((char,position)=>similarChars[char]?[position]:[]);
    const target=Math.min(counts[index],candidates.length);
    const order=shuffleChars([...candidates]);
    const chosen=[];
    for(const gap of [Math.max(4,Math.floor(section.text.length/(target*2))),4,2,1]){
      for(const position of order){
        if(chosen.length>=target)break;
        if(!chosen.includes(position)&&chosen.every(existing=>Math.abs(existing-position)>=gap))chosen.push(position);
      }
      if(chosen.length>=target)break;
    }
    return chosen.sort((a,b)=>a-b);
  });
}
function randomChoices(correct){const pool=[...new Set(similarChars[correct]||[])].filter(char=>char!==correct);return shuffleChars([correct,...shuffleChars(pool).slice(0,4)])}
let lastChoices=[];
let paintedChapter=-1;
function updateBannerArt(){
  if(paintedChapter===chapter)return;
  paintedChapter=chapter;
  const carousel=$('carousel');
  carousel.querySelector('.banner').style.backgroundImage=`url("${bannerArt[chapter]}")`;
  [['.stack-near',1],['.stack-mid',2],['.stack-far',3]].forEach(([selector,offset])=>{
    carousel.querySelector(selector).style.backgroundImage=`url("${bannerArt[(chapter+offset)%bannerArt.length]}")`;
  });
}
// Render the current chapter, gate, answer slots, and controls.
function render(){const s=sections[chapter];updateBannerArt();$('counter').textContent=`第 ${chapter+1} / 5 节`;$('chapter-name').textContent=s.name;$('dots').innerHTML=sections.map((_,i)=>`<span class="${i===chapter?'on':''}"></span>`).join('');$('gates').innerHTML=['选字填空','填字背诵','语音背诵'].map((n,i)=>`<button class="gate ${i===gate?'current':''} ${i<progress[chapter]?'done':''}" data-gate="${i}"><span class="ico">${i===0||i<=progress[chapter]?boatIcon:lockIcon}</span>${n}</button>`).join('');document.querySelectorAll('.gate').forEach(b=>b.onclick=()=>{let i=+b.dataset.gate;if(i>progress[chapter])toast('请先完成上一关');else{gate=i;chosen=[];render()}});$('gate-hint').textContent=['完成本节选字填空后，解锁填字背诵','凭记忆写出缺失的字','朗读本节，完成背诵'][gate];let positions=blankData();if(gate===0){if(chosen.length!==positions.length)chosen=Array(positions.length).fill('');let html='',last=0;positions.forEach((p,i)=>{html+=escapeHtml(s.text.slice(last,p))+`<button class="blank ${chosen[i]?'filled':''} ${i===focus?'focus':''}" data-blank="${i}">${chosen[i]||'　'}</button>`;last=p+1});html+=escapeHtml(s.text.slice(last));$('verse-box').innerHTML='<div class="verse">'+html+'</div>';document.querySelectorAll('.blank').forEach(b=>b.onclick=()=>{focus=+b.dataset.blank;if(chosen[focus])chosen[focus]='';render()});let targetIndex=focus>=0&&!chosen[focus]?focus:chosen.findIndex(v=>!v);
let options=targetIndex<0?lastChoices:randomChoices(s.text[positions[targetIndex]]);
if(targetIndex>=0)lastChoices=options;
$('controls').innerHTML='<div class="chips">'+options.map((v,i)=>`<button class="chip ${targetIndex<0?'used':''}" data-chip="${i}">${v}</button>`).join('')+'</div><div class="bottom"><button class="pill" id="tip">提示一下</button><button class="pill" id="next">下一关卡</button></div>';document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
  const i=focus>=0&&!chosen[focus]?focus:chosen.findIndex(v=>!v);
  if(i<0)return;
  const value=b.textContent;
  if(value!==s.text[positions[i]]){
    const slot=document.querySelector(`.blank[data-blank="${i}"]`);
    if(!slot)return;
    slot.textContent=value;
    slot.classList.remove('wrong');
    void slot.offsetWidth;
    slot.classList.add('wrong');
    slot.setAttribute('aria-invalid','true');
    clearTimeout(slot.wrongTimer);
    slot.wrongTimer=setTimeout(()=>{
      if(slot.isConnected&&slot.classList.contains('wrong')){
        slot.textContent='　';
        slot.classList.remove('wrong');
        slot.removeAttribute('aria-invalid');
      }
    },440);
    return;
  }
  chosen[i]=value;
  advanceFocus(i);
  if(positions.every((p,k)=>chosen[k]===s.text[p])){
    progress[chapter]=Math.max(progress[chapter],1);
    render();
    toast('本节选字完成，请点击下一关卡');
  }else{
    render();
  }
});
$('tip').onclick=()=>{
  const i=chosen.findIndex((x,k)=>!x||x!==s.text[positions[k]]);
  if(i<0)return;
  chosen[i]=s.text[positions[i]];
  advanceFocus(i);
  if(positions.every((p,k)=>chosen[k]===s.text[p])){
    progress[chapter]=Math.max(progress[chapter],1);
    render();
    toast('本节选字完成，请点击下一关卡');
  }else{
    render();
    toast(`提示：第 ${i+1} 个字是「${chosen[i]}」`);
  }
};
$('next').onclick=()=>{
  if(positions.every((p,k)=>chosen[k]===s.text[p])){gate=1;chosen=[];render()}
  else toast('请先完成本节选字填空');
};
if(targetIndex<0)$('next').classList.add('ready');
}
else if(gate===1){renderFillGate(s,positions)}
else{$('verse-box').innerHTML='<div class="voice-panel"><div style="font-size:17px;margin-bottom:8px">'+s.name+'</div><p style="font-size:14px;color:#967a58">点击话筒，朗读本节诗文</p><button class="mic" id="mic" aria-label="开始语音背诵">♩</button><div class="voice-text" id="voice-text">'+(recognized||'清风徐来，静候你的声音')+'</div><textarea id="voice-fallback" placeholder="若浏览器不支持语音识别，可在这里输入背诵内容" style="width:100%;height:58px;border:1px solid #ccb691;background:#fcf8ed;font:14px Songti SC;padding:6px"></textarea></div>';$('controls').innerHTML='<div class="bottom" style="margin-top:20px"><button class="pill" id="verify">完成背诵</button><button class="pill" id="next">下一小节</button></div>';$('mic').onclick=startVoice;$('verify').onclick=()=>{let v=(recognized||$('voice-fallback').value).replace(/[\s，。；：！？、]/g,'');let target=s.text.replace(/[\s，。；：！？、]/g,'');let matched=[...v].filter((c,i)=>target.includes(c)).length;if(v.length>=Math.min(18,target.length*.28)&&matched/v.length>.6){progress[chapter]=3;toast('背诵通过，本节完成！')}else toast('再多背几句，就能完成本节')};$('next').onclick=nextChapter}}
// Validate each typed character immediately and keep the same blanks as gate one.
function renderFillGate(s,positions){
  let html='',last=0;
  positions.forEach((position,i)=>{html+=escapeHtml(s.text.slice(last,position))+`<input class="input-blank" data-input="${i}" maxlength="1" aria-label="第${i+1}个缺字">`;last=position+1});
  html+=escapeHtml(s.text.slice(last));
  $('verse-box').innerHTML='<div class="verse">'+html+'</div>';
  $('controls').innerHTML='<div class="bottom fill-actions"><button class="pill" id="tip">提示一下</button><button class="pill" id="next">下一小节</button></div>';
  const inputs=[...document.querySelectorAll('.input-blank')];
  const activeChapter=chapter;
  const markWrong=input=>{
    const entered=input.value;
    input.classList.remove('wrong');
    void input.offsetWidth;
    input.classList.add('wrong');
    input.setAttribute('aria-invalid','true');
    input.focus();
    clearTimeout(input.wrongTimer);
    input.wrongTimer=setTimeout(()=>{
      if(input.isConnected&&input.value===entered)input.value='';
      input.classList.remove('wrong');
      input.removeAttribute('aria-invalid');
    },440);
  };
  const checkWhenFilled=()=>{
    if(!inputs.every(input=>input.value.trim()))return;
    const wrong=inputs.filter((input,i)=>input.value.trim()!==s.text[positions[i]]);
    if(wrong.length){
      wrong.forEach(markWrong);
      return;
    }
    if(progress[activeChapter]<2){
      progress[activeChapter]=2;
      toast('填字完成，语音关已解锁');
      setTimeout(()=>{if(chapter===activeChapter&&gate===1){gate=2;render()}},700);
    }
  };
  inputs.forEach((input,i)=>{
    const handleInput=event=>{
      if(event.isComposing)return;
      clearTimeout(input.wrongTimer);
      input.classList.remove('wrong');
      input.removeAttribute('aria-invalid');
      if(input.value.trim()&&input.value.trim()!==s.text[positions[i]]){
        markWrong(input);
        return;
      }
      if(input.value.trim()&&inputs[i+1])inputs[i+1].focus();
      checkWhenFilled();
    };
    input.addEventListener('input',handleInput);
    input.addEventListener('compositionend',handleInput);
  });
  $('tip').onclick=()=>{
    const i=inputs.findIndex((input,k)=>input.value.trim()!==s.text[positions[k]]);
    if(i<0){checkWhenFilled();return}
    inputs[i].value=s.text[positions[i]];
    inputs[i].classList.remove('wrong');
    inputs[i].removeAttribute('aria-invalid');
    toast(`提示：第 ${i+1} 个字是「${inputs[i].value}」`);
    const next=inputs.findIndex((input,k)=>input.value.trim()!==s.text[positions[k]]);
    if(next>=0)inputs[next].focus();else checkWhenFilled();
  };
  $('next').onclick=nextChapter;
}
function escapeHtml(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;')};function nextChapter(){if(chapter<4){chapter++;gate=Math.min(progress[chapter],2);chosen=[];focus=0;recognized='';render();document.querySelector('.stage-scroll').scrollTop=0}else toast('已到最后一节')};function startVoice(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){toast('此浏览器不支持语音识别，可在下方输入');return}let r=new R();r.lang='zh-CN';r.interimResults=true;r.onstart=()=>{$('mic').classList.add('listening');toast('正在聆听……')};r.onresult=e=>{recognized=Array.from(e.results).map(x=>x[0].transcript).join('');$('voice-text').textContent=recognized};r.onerror=()=>toast('识别未成功，请重试或手动输入');r.onend=()=>{$('mic')?.classList.remove('listening')};r.start()}
const carousel=$('carousel'),frontCard=carousel.querySelector('.banner');
const rearCards=[carousel.querySelector('.stack-near'),carousel.querySelector('.stack-mid'),carousel.querySelector('.stack-far')];
const rearOffsets=[13,26,38],rearDrops=[2,5,8],rearScales=[.99,.975,.96];
let drag=null,carouselBusy=false;
function resetDeck(){
  carousel.classList.remove('dragging');
  frontCard.style.transition='transform .38s cubic-bezier(.2,1.35,.3,1), opacity .3s ease';
  frontCard.style.transform='translateX(0) rotate(0) scale(1)';
  frontCard.style.opacity='1';
  rearCards.forEach(card=>{card.style.transition='transform .38s cubic-bezier(.2,1.2,.3,1), opacity .3s ease';card.style.transform='';card.style.opacity=''})
}
function dragDeck(rawDx){
  const dx=Math.max(-95,Math.min(95,rawDx*.68));
  const lift=Math.abs(dx)/95;
  frontCard.style.transform=`translateX(${dx}px) translateY(${-lift*3}px) rotate(${dx*.024}deg) scale(${1-lift*.025})`;
  rearCards.forEach((card,i)=>{
    card.style.transform=`translate(${rearOffsets[i]+dx*(.19-i*.045)}px,${rearDrops[i]-lift*(3-i)}px) scaleY(${rearScales[i]}) scale(${1+lift*(.024-i*.005)})`;
  });
}
function showChapter(index){chapter=index;gate=Math.min(progress[chapter],2);chosen=[];focus=0;recognized='';render();document.querySelector('.stage-scroll').scrollTop=0}
// Animate the layered cards before replacing the chapter content.
function swipeChapter(direction){
  const next=chapter+direction;
  if(next<0||next>=sections.length){resetDeck();toast(direction<0?'已经是第一节':'已到最后一节');return}
  if(carouselBusy)return;
  carouselBusy=true;
  carousel.classList.remove('dragging');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){showChapter(next);resetDeck();carouselBusy=false;return}
  carousel.classList.add('is-switching');
  frontCard.style.transition='transform .31s cubic-bezier(.28,.04,.48,1), opacity .31s ease';
  frontCard.style.transform=`translateX(${-direction*355}px) translateY(-8px) rotate(${-direction*8}deg) scale(.93)`;
  frontCard.style.opacity='.12';
  rearCards.forEach((card,i)=>{
    card.style.transition='transform .31s cubic-bezier(.25,.1,.45,1), opacity .31s ease';
    card.style.transform=`translate(${rearOffsets[i]-direction*(18-i*5)}px,${rearDrops[i]-(5-i)}px) scaleY(${rearScales[i]}) scale(1.025)`;
    card.style.opacity=String(Math.min(1,.95-i*.12));
  });
  setTimeout(()=>{
    showChapter(next);
    frontCard.style.transition='none';
    frontCard.style.transform=`translateX(${direction*58}px) rotate(${direction*3}deg) scale(.95)`;
    frontCard.style.opacity='.55';
    void frontCard.offsetWidth;
    frontCard.style.transition='transform .38s cubic-bezier(.16,.9,.24,1.1), opacity .38s ease';
    frontCard.style.transform='translateX(0) rotate(0) scale(1)';
    frontCard.style.opacity='1';
    rearCards.forEach(card=>{card.style.transition='transform .38s cubic-bezier(.16,.9,.24,1.1), opacity .38s ease';card.style.transform='';card.style.opacity=''})
    const scroll=document.querySelector('.stage-scroll');
    scroll.classList.remove('chapter-enter');
    void scroll.offsetWidth;
    scroll.classList.add('chapter-enter');
    setTimeout(()=>{
      carouselBusy=false;
      carousel.classList.remove('is-switching');
      scroll.classList.remove('chapter-enter');
      frontCard.style.transition='';frontCard.style.transform='';frontCard.style.opacity='';
      rearCards.forEach(card=>{card.style.transition='';card.style.transform='';card.style.opacity=''})
    },400);
  },315);
}
carousel.addEventListener('pointerdown',e=>{
  if(carouselBusy)return;
  drag={pointerId:e.pointerId,startX:e.clientX};
  carousel.classList.add('dragging');
  frontCard.style.transition='none';
  rearCards.forEach(card=>card.style.transition='none');
  try{if(e.isTrusted)carousel.setPointerCapture(e.pointerId)}catch{}
});
carousel.addEventListener('pointermove',e=>{
  if(!drag||drag.pointerId!==e.pointerId||carouselBusy)return;
  dragDeck(e.clientX-drag.startX);
});
carousel.addEventListener('pointerup',e=>{
  if(!drag||drag.pointerId!==e.pointerId)return;
  const dx=e.clientX-drag.startX;
  drag=null;
  if(Math.abs(dx)>35)swipeChapter(dx<0?1:-1);else resetDeck();
});
carousel.addEventListener('pointercancel',()=>{if(drag&&!carouselBusy){drag=null;resetDeck()}});
render();if(location.hash==='#stage')screen('stage');

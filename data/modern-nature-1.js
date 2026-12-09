// دفعة 1: أماكن حديثة وطبيعية للدول اللي عندنا (type: 'modern' أو 'nature')
addLM({

  EGY: [
    {
      type: 'modern',
      lat: 29.9945, lng: 31.1190,
      name: { ar: 'المتحف المصري الكبير', en: 'Grand Egyptian Museum' },
      desc: {
        ar: 'المتحف المصري الكبير قرب أهرامات الجيزة هو أكبر متحف في العالم مخصص لحضارة واحدة، هي حضارة مصر القديمة. افتُتح رسمياً في نوفمبر عام ألفين وخمسة وعشرين بعد سنوات طويلة من العمل، ويضم أكثر من مائة ألف قطعة أثرية. ويعرض المجموعة الكاملة لكنوز الملك توت عنخ آمون في مكان واحد، وتطل نوافذه الزجاجية الواسعة على الأهرامات.',
        en: 'The Grand Egyptian Museum, near the Pyramids of Giza, is the largest museum in the world dedicated to a single civilization, that of ancient Egypt. It officially opened in November 2025 after many years of work, and it holds more than 100,000 artifacts. It displays the complete collection of the treasures of King Tutankhamun in one place, and its wide glass windows look out toward the pyramids.'
      }
    },
    {
      type: 'modern',
      lat: 30.5852, lng: 32.2654,
      name: { ar: 'قناة السويس', en: 'Suez Canal' },
      desc: {
        ar: 'قناة السويس ممر مائي صناعي يربط البحر المتوسط بالبحر الأحمر عبر أرض مصر، افتُتحت عام ألف وثمانمائة وتسعة وستين بعد حوالي عشر سنوات من الحفر. تختصر على السفن الطريق حول أفريقيا آلاف الكيلومترات، ويمر عبرها نحو اثني عشر في المائة من حركة التجارة العالمية. يبلغ طولها حوالي مائة وثلاثة وتسعين كيلومتراً، وتم توسيعها بقناة جديدة موازية افتُتحت عام ألفين وخمسة عشر.',
        en: 'The Suez Canal is a man-made waterway that links the Mediterranean Sea to the Red Sea across Egypt. It opened in 1869 after about ten years of digging. It saves ships thousands of kilometers compared with sailing around Africa, and about 12 percent of world trade passes through it. It is about 193 kilometers long, and it was expanded with a new parallel channel that opened in 2015.'
      }
    },
    {
      type: 'nature',
      lat: 27.3290, lng: 28.1450,
      name: { ar: 'الصحراء البيضاء', en: 'White Desert' },
      desc: {
        ar: 'الصحراء البيضاء بالقرب من واحة الفرافرة في الصحراء الغربية منظر طبيعي ساحر من تشكيلات الحجر الجيري الأبيض التي نحتتها الرياح والرمال على مدى آلاف السنين لتشبه الفطر والحيوانات. تتحول ألوانها بين الأبيض والذهبي والوردي مع الشروق والغروب. وهي محمية طبيعية يخيّم فيها الزوار لمشاهدة سماء مليئة بالنجوم، وبالقرب منها الصحراء السوداء وجبل الكريستال.',
        en: 'The White Desert, near the Farafra Oasis in Egypt\u2019s Western Desert, is a magical landscape of white limestone formations that wind and sand have sculpted over thousands of years into shapes like mushrooms and animals. Its colors shift between white, gold, and pink at sunrise and sunset. It is a protected area where visitors camp to watch a sky full of stars, and nearby are the Black Desert and Crystal Mountain.'
      }
    },
    {
      type: 'nature',
      lat: 27.7333, lng: 34.2500,
      name: { ar: 'محمية رأس محمد', en: 'Ras Mohammed National Park' },
      desc: {
        ar: 'محمية رأس محمد في أقصى جنوب سيناء، حيث يلتقي خليج السويس بخليج العقبة، وهي أول محمية طبيعية في مصر، أُعلنت عام ألف وتسعمائة وثلاثة وثمانين. تضم شعاباً مرجانية من أجمل شعاب العالم، وآلاف الأنواع من الأسماك الملونة والسلاحف والدلافين، وتعد من أهم مواقع الغوص في البحر الأحمر. وتحمي أراضيها أنواعاً نادرة من الطيور المهاجرة.',
        en: 'Ras Mohammed National Park, at the far southern tip of Sinai where the Gulf of Suez meets the Gulf of Aqaba, is Egypt\u2019s first national park, declared in 1983. It holds some of the most beautiful coral reefs in the world, with thousands of kinds of colorful fish, sea turtles, and dolphins, and it is one of the best diving sites in the Red Sea. Its land also protects rare migrating birds.'
      }
    }
  ],

  MAR: [
    {
      type: 'nature',
      lat: 31.1500, lng: -3.9800,
      name: { ar: 'كثبان إرغ شبي', en: 'Erg Chebbi Dunes' },
      desc: {
        ar: 'كثبان إرغ شبي الرملية قرب بلدة مرزوقة جنوب شرق المغرب من أجمل مناظر الصحراء الكبرى. تتحرك رمالها الذهبية مع الرياح فتتخذ أشكالاً متغيرة، ويصل ارتفاع أعلى كثبانها إلى حوالي مائة وخمسين متراً. يقصدها الزوار لركوب الجمال ومشاهدة شروق الشمس وللمبيت في مخيمات الصحراء تحت سماء مليئة بالنجوم.',
        en: 'The Erg Chebbi sand dunes, near the town of Merzouga in southeastern Morocco, are among the most beautiful views of the Sahara. Their golden sands shift with the wind and take changing shapes, and the highest dunes reach about 150 meters. Visitors come to ride camels, watch the sunrise, and spend the night in desert camps under a sky full of stars.'
      }
    },
    {
      type: 'nature',
      lat: 31.0590, lng: -7.9157,
      name: { ar: 'جبل توبقال', en: 'Mount Toubkal' },
      desc: {
        ar: 'جبل توبقال في سلسلة جبال الأطلس الكبير جنوب مراكش أعلى قمة في المغرب وفي شمال أفريقيا، ويبلغ ارتفاعه أربعة آلاف ومائة وسبعة وستين متراً. تغطي الثلوج قمته في الشتاء، ويمكن لهواة الجبال تسلقه في الصيف دون معدات متخصصة. وتعيش حول سفوحه قرى أمازيغية تقليدية تستقبل المتسلقين.',
        en: 'Mount Toubkal, in the High Atlas range south of Marrakech, is the highest peak in Morocco and in all of North Africa, rising 4,167 meters. Snow covers its summit in winter, and mountain lovers can climb it in summer without special equipment. Traditional Amazigh villages around its slopes welcome the climbers.'
      }
    }
  ],

  CHN: [
    {
      type: 'modern',
      lat: 31.2335, lng: 121.5055,
      name: { ar: 'برج شنغهاي', en: 'Shanghai Tower' },
      desc: {
        ar: 'برج شنغهاي ناطحة سحاب في حي بودونغ، اكتمل بناؤها عام ألفين وخمسة عشر، ويبلغ ارتفاعها ستمائة واثنين وثلاثين متراً، وهي أعلى مبنى في الصين ومن أعلى المباني في العالم. يلتف جسمه الزجاجي بشكل حلزوني لتقليل ضغط الرياح عليه، وفيه مصاعد من أسرع المصاعد في العالم. وهو جزء من أفق المدينة الحديث على ضفة نهر هوانغبو.',
        en: 'The Shanghai Tower is a skyscraper in the Pudong district, completed in 2015, and it stands 632 meters tall, the tallest building in China and one of the tallest in the world. Its glass body twists in a spiral to reduce the pressure of the wind on it, and it has some of the fastest elevators in the world. It is part of the modern skyline on the bank of the Huangpu River.'
      }
    },
    {
      type: 'modern',
      lat: 30.8231, lng: 111.0030,
      name: { ar: 'سد الخوانق الثلاثة', en: 'Three Gorges Dam' },
      desc: {
        ar: 'سد الخوانق الثلاثة على نهر اليانغتسي في وسط الصين أكبر محطة لتوليد الكهرباء من المياه في العالم، بدأ تشغيله الأولي عام ألفين وثلاثة واكتمل جسمه الرئيسي عام ألفين وستة. يبلغ ارتفاعه حوالي مائة وخمسة وثمانين متراً وطوله أكثر من كيلومترين، ويحمي المدن من فيضانات النهر. لكنه أثار جدلاً لأنه أغرق مدناً وقرى وأجبر أكثر من مليون شخص على الانتقال.',
        en: 'The Three Gorges Dam on the Yangtze River in central China is the largest hydroelectric power station in the world. It began initial operation in 2003, and its main wall was completed in 2006. It is about 185 meters high and more than two kilometers long, and it protects cities from the floods of the river. But it caused controversy because it flooded cities and villages and forced more than a million people to move.'
      }
    },
    {
      type: 'nature',
      lat: 24.7800, lng: 110.4960,
      name: { ar: 'نهر لي في قويلين', en: 'Li River, Guilin' },
      desc: {
        ar: 'نهر لي في منطقة قويلين جنوب الصين يتعرج بين آلاف الجبال الكلسية الخضراء المخروطية، في واحد من أشهر المناظر الطبيعية في العالم. تجوبه قوارب سياحية بين قويلين ويانغشو، وتزين المنظر قوارب الصيادين التقليدية. وقد ألهم هذا المنظر الرسامين والشعراء الصينيين لقرون، وظهر على إحدى الأوراق النقدية الصينية.',
        en: 'The Li River in the Guilin region of southern China winds between thousands of green cone-shaped limestone mountains, in one of the most famous natural landscapes in the world. Tour boats travel along it between Guilin and Yangshuo, and traditional fishing boats decorate the view. This scenery has inspired Chinese painters and poets for centuries, and it has appeared on a Chinese banknote.'
      }
    }
  ],

  IND: [
    {
      type: 'modern',
      lat: 21.8380, lng: 73.7191,
      name: { ar: 'تمثال الوحدة', en: 'Statue of Unity' },
      desc: {
        ar: 'تمثال الوحدة في ولاية غوجارات هو أعلى تمثال في العالم، ويبلغ ارتفاعه مائة واثنين وثمانين متراً، وافتُتح عام ألفين وثمانية عشر تكريماً لسردار فالابهاي باتيل، أحد قادة استقلال الهند الذي ساهم في توحيد مئات الإمارات في دولة واحدة. بُني من الحديد والخرسانة وغُطي بالبرونز، وفيه منصة مشاهدة عالية تطل على نهر نارمادا والجبال المحيطة.',
        en: 'The Statue of Unity in the state of Gujarat is the tallest statue in the world, standing 182 meters high. It opened in 2018 to honor Sardar Vallabhbhai Patel, one of the leaders of India\u2019s independence who helped unite hundreds of princely states into one country. It is built of iron and concrete and covered in bronze, and it has a high viewing platform that overlooks the Narmada River and the surrounding hills.'
      }
    },
    {
      type: 'nature',
      lat: 9.4981, lng: 76.3388,
      name: { ar: 'مياه كيرالا الراكدة', en: 'Kerala Backwaters' },
      desc: {
        ar: 'مياه كيرالا الراكدة شبكة طويلة من الأنهار والبحيرات والقنوات الهادئة على ساحل جنوب غرب الهند، تحيط بها حقول الأرز وأشجار جوز الهند. يتنقل الزوار فيها على قوارب خشبية تقليدية تسمى كيتوفالام، تُستخدم اليوم بيوتاً عائمة. وتشتهر بهدوئها وطيورها المائية، وتُعد منطقة ألابوزا من أشهر أجزائها.',
        en: 'The Kerala Backwaters are a long network of rivers, lakes, and calm canals on the southwestern coast of India, surrounded by rice fields and coconut palms. Visitors travel through them on traditional wooden boats called kettuvallam, which are now used as floating houseboats. They are famous for their calm and their water birds, and the Alappuzha area is one of their best-known parts.'
      }
    },
    {
      type: 'nature',
      lat: 27.7025, lng: 88.1475,
      name: { ar: 'جبل كانشينجونجا', en: 'Kangchenjunga' },
      desc: {
        ar: 'كانشينجونجا ثالث أعلى جبل في العالم بارتفاع ثمانية آلاف وخمسمائة وستة وثمانين متراً، ويقع على الحدود بين الهند ونيبال. يعني اسمه كنوز الثلوج الخمسة لأن له خمس قمم. وكان يُظن أنه أعلى جبل في العالم حتى ظهرت قياسات أدق في القرن التاسع عشر. ويقدسه أهل ولاية سيكيم، وتم تسلق قمته لأول مرة عام ألف وتسعمائة وخمسة وخمسين.',
        en: 'Kangchenjunga is the third highest mountain in the world, rising 8,586 meters, on the border between India and Nepal. Its name means the five treasures of the snow, because it has five peaks. It was thought to be the highest mountain in the world until more accurate measurements were made in the 19th century. The people of Sikkim consider it sacred, and its summit was first climbed in 1955.'
      }
    }
  ],

  JPN: [
    {
      type: 'modern',
      lat: 35.7101, lng: 139.8107,
      name: { ar: 'برج طوكيو سكاي تري', en: 'Tokyo Skytree' },
      desc: {
        ar: 'برج طوكيو سكاي تري هو أعلى برج في العالم بارتفاع ستمائة وأربعة وثلاثين متراً، افتُتح عام ألفين واثني عشر ليكون برج البث التلفزيوني والإذاعي لطوكيو. تصميمه يجمع بين التقنية الحديثة والتقاليد اليابانية، فقاعدته مثلثة وتتحول إلى دائرة، ويقال إن فكرة ثباته أمام الزلازل مستوحاة من عمود المعابد اليابانية القديمة. وفيه منصتا مشاهدة تطلان على المدينة وعلى جبل فوجي في الأيام الصافية.',
        en: 'Tokyo Skytree is the tallest tower in the world at 634 meters, opened in 2012 as the broadcasting tower for Tokyo. Its design combines modern technology with Japanese tradition: its base is triangular and turns into a circle, and its stability against earthquakes is said to be inspired by the central pillar of ancient Japanese pagodas. It has two observation decks that look out over the city and, on clear days, over Mount Fuji.'
      }
    },
    {
      type: 'modern',
      lat: 35.6595, lng: 139.7005,
      name: { ar: 'تقاطع شيبويا', en: 'Shibuya Crossing' },
      desc: {
        ar: 'تقاطع شيبويا في قلب طوكيو من أكثر التقاطعات ازدحاماً في العالم. وعندما تضيء الإشارة الخضراء يعبر منه مئات الأشخاص من كل الاتجاهات في وقت واحد، وقد يصل العدد إلى آلاف الأشخاص في الذروة. تحيط به شاشات إعلانية ضخمة ومبانٍ لامعة، وقرب مخرج محطة القطار يقف تمثال الكلب هاتشيكو، رمز الوفاء الشهير.',
        en: 'Shibuya Crossing in the heart of Tokyo is one of the busiest intersections in the world. When the light turns green, hundreds of people cross from every direction at the same time, and at peak hours the number can reach thousands at once. It is surrounded by huge advertising screens and glittering buildings, and near the station exit stands the statue of the dog Hachiko, the famous symbol of loyalty.'
      }
    },
    {
      type: 'nature',
      lat: 35.0170, lng: 135.6713,
      name: { ar: 'غابة الخيزران في أراشياما', en: 'Arashiyama Bamboo Grove' },
      desc: {
        ar: 'غابة الخيزران في أراشياما بمدينة كيوتو ممر طويل بين أعواد خيزران عملاقة تعلو أكثر من عشرة أمتار فوق الزائر، فيتحرك ظلها الأخضر مع الريح وتصدر أصواتاً هادئة اعتبرتها الحكومة اليابانية من الأصوات الطبيعية التي يجب الحفاظ عليها. ويقع بالقرب منها معبد تنريوجي وجسر توجيتسكيو فوق النهر.',
        en: 'The Arashiyama Bamboo Grove in the city of Kyoto is a long path between giant bamboo stalks that rise more than ten meters above the visitor, so that their green shade moves with the wind and they make calm sounds that the Japanese government has listed among the natural sounds worth preserving. Nearby are the Tenryu-ji temple and the Togetsukyo Bridge over the river.'
      }
    }
  ],

  SAU: [
    {
      type: 'modern',
      lat: 24.7114, lng: 46.6744,
      name: { ar: 'برج المملكة', en: 'Kingdom Centre' },
      desc: {
        ar: 'برج المملكة في الرياض ناطحة سحاب بارزة اكتمل بناؤها عام ألفين واثنين، ويبلغ ارتفاعها حوالي ثلاثمائة متر. يتميز بفتحة هائلة في أعلاه على شكل قوس تتصل بجسر مشاهدة مرتفع يطل على العاصمة. وهو رمز من رموز أفق الرياض الحديث، ويضم مكاتب وفندقاً ومركزاً تجارياً كبيراً.',
        en: 'The Kingdom Centre in Riyadh is a striking skyscraper completed in 2002, about 300 meters tall. It is known for a huge arch-shaped opening near its top, joined by a high viewing bridge that looks out over the capital. It is one of the symbols of the modern Riyadh skyline, and it holds offices, a hotel, and a large shopping center.'
      }
    },
    {
      type: 'modern',
      lat: 21.4189, lng: 39.8262,
      name: { ar: 'أبراج البيت', en: 'Abraj Al-Bait' },
      desc: {
        ar: 'أبراج البيت في مكة المكرمة مجمع ضخم يضم برج الساعة الملكي الذي يبلغ ارتفاعه حوالي ستمائة وواحد أمتار، واكتمل عام ألفين واثني عشر. وعلى واجهته أكبر ساعة في العالم، يبلغ قطر وجهها حوالي ثلاثة وأربعين متراً، ويُرى ضوؤها من مسافات بعيدة. وتطل الأبراج على المسجد الحرام، وهي مخصصة لاستقبال ملايين الحجاج والمعتمرين.',
        en: 'Abraj Al-Bait in Makkah is a huge complex that includes the Royal Clock Tower, about 601 meters tall, completed in 2012. On its facade is the largest clock in the world, with a face about 43 meters wide whose light can be seen from far away. The towers overlook the Grand Mosque and are built to host millions of pilgrims and visitors.'
      }
    },
    {
      type: 'nature',
      lat: 24.9300, lng: 46.0000,
      name: { ar: 'حافة العالم', en: 'Edge of the World' },
      desc: {
        ar: 'حافة العالم، أو جبل فهرين، منحدر صخري هائل على أطراف هضبة طويق قرب الرياض، يبلغ ارتفاعه حوالي ثلاثمائة متر، ويطل على سهل صحراوي ممتد لا تُرى نهايته. تتميز أجواؤها بغروب مذهل وهواء نقي وسماء مرصعة بالنجوم، ويأتي إليها الزوار في رحلات للتخييم والمشي.',
        en: 'The Edge of the World, also called Jebel Fihrayn, is a huge cliff on the edge of the Tuwaiq Escarpment near Riyadh, about 300 meters high, overlooking a vast desert plain whose end cannot be seen. It is known for stunning sunsets, clean air, and a sky full of stars, and visitors come for camping and hiking trips.'
      }
    }
  ],

  FRA: [
    {
      type: 'modern',
      lat: 44.0775, lng: 3.0225,
      name: { ar: 'جسر ميلو', en: 'Millau Viaduct' },
      desc: {
        ar: 'جسر ميلو المعلق فوق وادي نهر التارن في جنوب فرنسا افتُتح عام ألفين وأربعة، وتصل أعلى أعمدته إلى ثلاثمائة وثلاثة وأربعين متراً، وهو من أعلى الجسور في العالم، وأعلى حتى من برج إيفل. يمتد على طول حوالي كيلومترين ونصف، وصممه المهندس الفرنسي ميشيل فيرلوجو والمعماري البريطاني نورمان فوستر. ويبدو في الصباح الباكر كأنه يعوم فوق الغيوم.',
        en: 'The Millau Viaduct, a cable-stayed bridge over the Tarn River valley in southern France, opened in 2004, and its tallest pylon reaches 343 meters, making it one of the tallest bridges in the world, taller even than the Eiffel Tower. It stretches about two and a half kilometers, and it was designed by the French engineer Michel Virlogeux and the British architect Norman Foster. In the early morning it seems to float above the clouds.'
      }
    },
    {
      type: 'nature',
      lat: 45.8326, lng: 6.8652,
      name: { ar: 'جبل مونبلان', en: 'Mont Blanc' },
      desc: {
        ar: 'جبل مونبلان أعلى قمة في جبال الألب وفي أوروبا الغربية، وارتفاعه حوالي أربعة آلاف وثمانمائة وستة أمتار، ويقع على الحدود بين فرنسا وإيطاليا. تغطي قمته الثلوج الدائمة، وقد جرى تسلقها لأول مرة عام ألف وسبعمائة وستة وثمانين. يقصده المتسلقون ومحبو التزلج، ويمر تحته نفق طويل يربط بين البلدين.',
        en: 'Mont Blanc is the highest peak in the Alps and in Western Europe, about 4,806 meters high, on the border between France and Italy. Permanent snow covers its summit, which was first climbed in 1786. Climbers and skiers come to it, and a long tunnel runs beneath it linking the two countries.'
      }
    }
  ],

  ITA: [
    {
      type: 'modern',
      lat: 45.4850, lng: 9.1900,
      name: { ar: 'البوسكو فيرتيكالي (الغابة العمودية)', en: 'Bosco Verticale (Vertical Forest)' },
      desc: {
        ar: 'البوسكو فيرتيكالي، أي الغابة العمودية، برجان سكنيان في مدينة ميلانو افتُتحا عام ألفين وأربعة عشر، وارتفاع أكبرهما حوالي مائة وأحد عشر متراً. تغطي شرفاتهما مئات الأشجار وآلاف الشجيرات والنباتات، فتشكل غابة معلقة تمتص الغبار وتحسن الهواء وتخفض حرارة المباني وتجذب الطيور والفراشات. صممه المعماري ستيفانو بوئيري، ويعد نموذجاً عالمياً للعمارة الخضراء.',
        en: 'The Bosco Verticale, or Vertical Forest, is a pair of residential towers in the city of Milan that opened in 2014, the taller of them about 111 meters high. Their balconies are covered with hundreds of trees and thousands of shrubs and plants, forming a hanging forest that absorbs dust, improves the air, cools the buildings, and attracts birds and butterflies. It was designed by the architect Stefano Boeri and is a world model of green architecture.'
      }
    },
    {
      type: 'nature',
      lat: 46.4102, lng: 11.8440,
      name: { ar: 'جبال الدولوميت', en: 'The Dolomites' },
      desc: {
        ar: 'جبال الدولوميت في شمال إيطاليا سلسلة من القمم الصخرية الشاهقة التي تتوهج بالوردي والبرتقالي عند الشروق والغروب، وهي مصنوعة من صخر الدولوميت الذي يحمل اسم عالم الجيولوجيا الفرنسي ديودات دي دولوميو. أُدرجت في قائمة التراث العالمي لليونسكو عام ألفين وتسعة لجمالها الاستثنائي، وفيها مروج خضراء وبحيرات صافية وممرات للمشي ومنتجعات للتزلج في الشتاء.',
        en: 'The Dolomites in northern Italy are a range of soaring rocky peaks that glow pink and orange at sunrise and sunset, made of dolomite rock named after the French geologist Deodat de Dolomieu. They were listed as a UNESCO World Heritage Site in 2009 for their exceptional beauty, and they hold green meadows, clear lakes, hiking trails, and ski resorts in winter.'
      }
    },
    {
      type: 'nature',
      lat: 37.7510, lng: 14.9934,
      name: { ar: 'بركان إتنا', en: 'Mount Etna' },
      desc: {
        ar: 'بركان إتنا في جزيرة صقلية أكبر بركان نشط في أوروبا، ويبلغ ارتفاعه حوالي ثلاثة آلاف وثلاثمائة متر، ويتغير ارتفاعه مع ثوراناته. هو من أكثر براكين العالم نشاطاً، تخرج منه حمم ودخان وانفجارات صغيرة باستمرار، لكن سفوحه الخصبة تُزرع فيها الكروم والحمضيات. أُدرج في قائمة التراث العالمي عام ألفين وثلاثة عشر، ويزوره آلاف السياح.',
        en: 'Mount Etna on the island of Sicily is the largest active volcano in Europe, about 3,300 meters high, and its height changes with its eruptions. It is one of the most active volcanoes in the world, constantly giving off lava, smoke, and small explosions, yet its fertile slopes are planted with vineyards and citrus trees. It was listed as a World Heritage Site in 2013, and thousands of tourists visit it.'
      }
    }
  ],

  GRC: [
    {
      type: 'nature',
      lat: 36.4618, lng: 25.3753,
      name: { ar: 'جزيرة سانتوريني', en: 'Santorini' },
      desc: {
        ar: 'سانتوريني جزيرة يونانية في بحر إيجه على شكل هلال، تكونت بعد ثوران بركاني هائل قبل حوالي ثلاثة آلاف وستمائة سنة أضعف الحضارة المينوية القريبة ورسم حدود الجزيرة الحالية. تقع قراها البيضاء ذات القباب الزرقاء، ومنها قرية أويا، على حافة جرف مرتفع يطل على فوهة البركان في البحر، وتشتهر بأجمل غروب للشمس في اليونان.',
        en: 'Santorini is a crescent-shaped Greek island in the Aegean Sea, formed after a huge volcanic eruption about 3,600 years ago that weakened the nearby Minoan civilization and shaped the island as we see it today. Its white villages with blue domes, including the village of Oia, sit on the edge of a high cliff overlooking the volcano crater in the sea, and they are famous for some of the most beautiful sunsets in Greece.'
      }
    },
    {
      type: 'nature',
      lat: 40.0856, lng: 22.3584,
      name: { ar: 'جبل أوليمبوس', en: 'Mount Olympus' },
      desc: {
        ar: 'جبل أوليمبوس أعلى قمة في اليونان، ويبلغ ارتفاعه ألفين وتسعمائة وسبعة عشر متراً. في الأساطير الإغريقية كان مسكن الآلهة الاثني عشر برئاسة زيوس. جرى تسلق قمته الأعلى لأول مرة عام ألف وتسعمائة وثلاثة عشر. وهو اليوم متنزه وطني تغطيه غابات وزهور نادرة، وكان أول متنزه وطني يُعلن في اليونان عام ألف وتسعمائة وثمانية وثلاثين.',
        en: 'Mount Olympus is the highest peak in Greece, rising 2,917 meters. In Greek mythology it was the home of the twelve gods led by Zeus. Its highest summit was first climbed in 1913. Today it is a national park covered with forests and rare flowers, and it was the first national park declared in Greece, in 1938.'
      }
    }
  ],

  GBR: [
    {
      type: 'modern',
      lat: 51.5045, lng: -0.0865,
      name: { ar: 'ذا شارد', en: 'The Shard' },
      desc: {
        ar: 'ذا شارد ناطحة سحاب زجاجية في لندن على شكل شظية، اكتمل بناؤها عام ألفين واثني عشر، ويبلغ ارتفاعها حوالي ثلاثمائة وعشرة أمتار، وهي من أعلى المباني في أوروبا الغربية. صممها المعماري الإيطالي رينزو بيانو، وتضم مكاتب وفنادق وشققاً سكنية ومنصة مشاهدة تطل على العاصمة من ارتفاع شاهق.',
        en: 'The Shard is a shard-shaped glass skyscraper in London, completed in 2012, about 310 meters tall, and one of the tallest buildings in Western Europe. It was designed by the Italian architect Renzo Piano, and it holds offices, hotels, apartments, and a viewing platform that looks out over the capital from a great height.'
      }
    },
    {
      type: 'nature',
      lat: 55.2408, lng: -6.5116,
      name: { ar: 'طريق العملاق', en: 'Giant\u2019s Causeway' },
      desc: {
        ar: 'طريق العملاق في أيرلندا الشمالية يضم حوالي أربعين ألف عمود حجري من البازلت المتراص، تشكلت قبل نحو ستين مليون سنة عندما بردت حمم بركانية. تتخذ أغلب الأعمدة شكلاً سداسياً منتظماً، وتشبه درجاً حجرياً ينزل إلى البحر. وتقول أسطورة إيرلندية إن العملاق فين ماكول بناه ليعبر إلى اسكتلندا. وهو من مواقع التراث العالمي منذ عام ألف وتسعمائة وستة وثمانين.',
        en: 'The Giant\u2019s Causeway in Northern Ireland holds about 40,000 stone columns of tightly packed basalt, formed about 60 million years ago when volcanic lava cooled. Most of the columns have a regular hexagonal shape and look like a stone staircase going down into the sea. An Irish legend says the giant Finn McCool built it to cross over to Scotland. It has been a World Heritage Site since 1986.'
      }
    },
    {
      type: 'nature',
      lat: 51.1279, lng: 1.3134,
      name: { ar: 'جروف دوفر البيضاء', en: 'White Cliffs of Dover' },
      desc: {
        ar: 'جروف دوفر البيضاء على الساحل الجنوبي الشرقي لإنجلترا واجهة طباشيرية بيضاء مطلة على القنال الإنجليزي، يصل ارتفاعها إلى حوالي مائة وعشرة أمتار. تكونت من طباشير تراكمت من بقايا كائنات بحرية دقيقة على مدى ملايين السنين، وهي رمز بريطاني عريق يستقبل المسافرين القادمين من أوروبا. وتعيش على قمتها أزهار نادرة وطيور بحرية.',
        en: 'The White Cliffs of Dover on the southeastern coast of England are a white chalk wall overlooking the English Channel, reaching about 110 meters high. They formed from chalk built up from the remains of tiny sea creatures over millions of years, and they are an old British symbol that greets travelers arriving from Europe. Rare flowers and seabirds live on their tops.'
      }
    }
  ],

  MEX: [
    {
      type: 'nature',
      lat: 20.6603, lng: -88.5497,
      name: { ar: 'سينوتي إيك كيل', en: 'Ik Kil Cenote' },
      desc: {
        ar: 'سينوتي إيك كيل بالقرب من تشيتشن إيتزا حفرة طبيعية ضخمة مملوءة بالمياه الصافية، تكونت عندما انهار سقف كهف من الحجر الجيري، وتتدلى إلى مياهها جذور الأشجار والنباتات المتسلقة. يبلغ عمقها حوالي أربعين متراً، وكانت المايا تعتبر هذه الآبار مقدسة وبوابة إلى عالم الأرواح. ويستطيع الزوار السباحة فيها عبر درج حجري.',
        en: 'The Ik Kil Cenote, near Chichen Itza, is a huge natural sinkhole filled with clear water, formed when the roof of a limestone cave collapsed, with tree roots and climbing plants hanging down to its water. It is about 40 meters deep, and the Maya considered such wells sacred, a gateway to the world of spirits. Visitors can swim in it, reaching the water by a stone staircase.'
      }
    },
    {
      type: 'nature',
      lat: 19.5683, lng: -100.2850,
      name: { ar: 'محمية فراشة الملك', en: 'Monarch Butterfly Biosphere Reserve' },
      desc: {
        ar: 'محمية فراشة الملك في ولاية ميتشواكان وسط المكسيك تستقبل كل شتاء ملايين فراشات الملك المهاجرة التي تقطع آلاف الكيلومترات من كندا والولايات المتحدة، فتغطي أشجار الغابة بلون برتقالي. تُعد هذه الهجرة من أعجب ظواهر الطبيعة، وأُدرجت المحمية في قائمة التراث العالمي لليونسكو عام ألفين وثمانية.',
        en: 'The Monarch Butterfly Biosphere Reserve in the state of Michoacan in central Mexico welcomes millions of migrating monarch butterflies every winter, which travel thousands of kilometers from Canada and the United States and cover the forest trees in orange. This migration is one of the most remarkable wonders of nature, and the reserve was listed as a UNESCO World Heritage Site in 2008.'
      }
    }
  ],

  PER: [
    {
      type: 'nature',
      lat: -13.8697, lng: -71.3033,
      name: { ar: 'جبل قوس قزح (فينيكونكا)', en: 'Rainbow Mountain (Vinicunca)' },
      desc: {
        ar: 'جبل فينيكونكا، أو جبل قوس قزح، في جبال الأنديز قرب كوسكو، تتدرج على سفحه طبقات ملونة بالأحمر والأصفر والأخضر والبنفسجي من معادن مختلفة تكونت عبر ملايين السنين. يرتفع إلى حوالي خمسة آلاف ومائتي متر، وكان مغطى بالجليد حتى ذاب مع ارتفاع الحرارة فظهرت ألوانه. وصار من أشهر وجهات المشي في بيرو.',
        en: 'Vinicunca, or Rainbow Mountain, in the Andes near Cusco, has layers on its slopes colored red, yellow, green, and purple by different minerals that formed over millions of years. It rises to about 5,200 meters, and it was covered with ice until the ice melted as temperatures rose and its colors appeared. It has become one of the most famous hiking destinations in Peru.'
      }
    },
    {
      type: 'nature',
      lat: -15.6000, lng: -71.8000,
      name: { ar: 'وادي كولكا', en: 'Colca Canyon' },
      desc: {
        ar: 'وادي كولكا في جنوب بيرو من أعمق الأودية في العالم، إذ يصل عمقه إلى حوالي ثلاثة آلاف ومائتين وسبعين متراً، وهو أعمق بكثير من الجراند كانيون الأمريكي. تحلق في سمائه طيور الكوندور الأنديزي الضخمة التي يزيد باع جناحيها على ثلاثة أمتار، وتزرع على سفوحه مدرجات زراعية قديمة صنعها شعوب الأنديز منذ قرون طويلة.',
        en: 'Colca Canyon in southern Peru is one of the deepest canyons in the world, reaching a depth of about 3,270 meters, much deeper than the American Grand Canyon. Giant Andean condors soar in its sky, with wingspans of more than three meters, and old farming terraces built by Andean peoples many centuries ago climb its slopes.'
      }
    },
    {
      type: 'nature',
      lat: -15.8402, lng: -69.9967,
      name: { ar: 'بحيرة تيتيكاكا', en: 'Lake Titicaca' },
      desc: {
        ar: 'بحيرة تيتيكاكا على الحدود بين بيرو وبوليفيا أعلى بحيرة صالحة للملاحة التجارية في العالم، إذ تقع على ارتفاع حوالي ثلاثة آلاف وثمانمائة واثني عشر متراً، وهي من أكبر بحيرات أمريكا الجنوبية. يعيش شعب الأوروس منذ مئات السنين على جزر عائمة مصنوعة من قصب التوتورا. ومن أساطير الإنكا أن أول ملوكهم خرج من هذه البحيرة.',
        en: 'Lake Titicaca, on the border between Peru and Bolivia, is the highest commercially navigable lake in the world, at about 3,812 meters above sea level, and it is one of the largest lakes in South America. The Uros people have lived for hundreds of years on floating islands made of totora reeds. According to Inca legend, their first king rose from this lake.'
      }
    }
  ]

});
// Blocks: [type, ar, en, ...]. Types: h1,h2,p,ul,ol,tbl,eq,fig,code
// tbl: ['tbl', {ar:{head:[],rows:[[]],w:[]}, en:{...}}]
const B = [];
const h1=(ar,en)=>B.push({t:'h1',ar,en});
const h2=(ar,en)=>B.push({t:'h2',ar,en});
const p=(ar,en)=>B.push({t:'p',ar,en});
const ul=(ar,en)=>B.push({t:'ul',ar,en});
const ol=(ar,en)=>B.push({t:'ol',ar,en});
const eq=(...n)=>B.push({t:'eq',n});
const tbl=(ar,en)=>B.push({t:'tbl',ar,en});
const fig=()=>B.push({t:'fig'});
const pb=()=>B.push({t:'pb'});

// ---------------- 1
h1('١. الملخص والمقدمة','1. Summary and Introduction');
p('المشروع منظومة من ثلاث عُقَد لاسلكية: برج رادار يكشف درونًا صغيرًا داخل قاعة على مدى 2–3 م، وبرج ليزر يؤشّر عليه ويتابعه، وحقيبة قيادة فيها Raspberry Pi تربطهما. كل برج مطبوع ثلاثي الأبعاد، يعمل على بطارية خاصة به، وجسمه كله يدور 360° بلا حدود، ورأسه يميل لأعلى وأسفل.',
  'The project is a system of three wireless nodes: a radar tower that detects a small drone inside a hall at a range of 2–3 m, a laser tower that marks and tracks it, and a command case containing a Raspberry Pi that links them. Each tower is 3D-printed and runs on its own battery. Its whole body rotates 360° without limit, and its head tilts up and down.');
h2('١.١ المشكلة','1.1 The Problem');
p('أنظمة الرصد والتتبع التجارية غالية ومعقدة، وأغلب مشاريع الطلبة تستخدم كاميرا ثابتة أو حساسًا لا يتحرك. المشكلة التي يعالجها المشروع: كيف نبني منظومة رخيصة من قطع متوفرة في العراق، تكشف هدفًا متحركًا في الفضاء، وتحسب موقعه، وتوجّه إليه مؤشرًا من برج ثانٍ في مكان مختلف.',
  'Commercial detection and tracking systems are expensive and complex, and most student projects use a fixed camera or a sensor that does not move. The problem this project addresses: how to build an inexpensive system from parts available in Iraq that detects a moving target in space, computes its position, and aims a pointer at it from a second tower in a different location.');
p('تظهر داخل هذه المشكلة ثلاث مشاكل هندسية فرعية:','Three engineering sub-problems appear inside this problem:');
ul(['**التفاف الأسلاك:** أي جزء يدور بلا حدود يلف الأسلاك التي تمر من الجزء الثابت إليه.','**معرفة الاتجاه:** سيرفو الدوران المستمر لا يعرف زاويته، فيحتاج مرجعًا خارجيًا.','**التوجيه من مكان آخر:** الرادار يرى الهدف من موقعه، والليزر يقف في موقع ثانٍ، فلا بد من تحويل الإحداثيات بينهما.'],
   ['**Wire twisting:** any part that rotates without limit winds up the wires that run to it from the fixed part.','**Knowing the direction:** a continuous-rotation servo does not know its own angle, so it needs an external reference.','**Aiming from another place:** the radar sees the target from its position while the laser stands in a second position, so coordinates must be converted between them.']);
h2('١.٢ الأهداف','1.2 Objectives');
ol(['بناء برج رادار يمسح 360° ويقيس المسافة بحساس زمن الطيران VL53L1X، ويرسل كل قراءة لاسلكيًا.','بناء برج ليزر يدور ويميل، ويحمل كاميرا ESP32-S3-CAM وليزرًا أخضر 520nm بقدرة 10mW، ولا يطلق الليزر إلا بمفتاح تسليح يدوي.','كتابة برنامج على Raspberry Pi يحوّل قراءات الرادار إلى موقع ثلاثي الأبعاد، ويحسب زوايا برج الليزر، ويتابع الهدف وهو يتحرك.','حل مشكلة التفاف الأسلاك بلا حلقة انزلاق (Slip ring)، وجعل كل برج مستقلاً كهربائيًا.','تصميم هيكل قابل للطباعة والتجميع والصيانة بقطع وبراغٍ متوفرة محليًا.'],
   ['Build a radar tower that scans 360° and measures distance with the VL53L1X time-of-flight sensor, sending each reading wirelessly.','Build a laser tower that rotates and tilts, carrying an ESP32-S3-CAM camera and a 520 nm, 10 mW green laser, and fires the laser only through a manual arming switch.','Write a program on the Raspberry Pi that converts radar readings into a three-dimensional position, computes the laser tower angles, and follows the target as it moves.','Solve the wire-twisting problem without a slip ring, and make each tower electrically independent.','Design a structure that can be printed, assembled and maintained with parts and screws available locally.']);
h2('١.٣ النطاق والقيود','1.3 Scope and Constraints');
tbl({head:['القيد','القيمة المعتمدة','السبب'],w:[1900,3000,4126],rows:[
 ['بيئة العمل','داخل قاعة فقط','مدى الحساس وسلامة الليزر'],
 ['مدى الكشف','2–3 م','قدرة VL53L1X الواقعية داخل الأماكن المغلقة'],
 ['الهدف','درون صغير (≈ 25 سم)','هدف المستخدم الفعلي'],
 ['الليزر','مؤشر 10mW فقط','للتأشير والعرض، لا للإيذاء'],
 ['الدوران','360° بلا حدود','بلا حلقة انزلاق وبلا نصف دورة'],
 ['موقع الحاسوب','داخل الحقيبة، لا داخل الأبراج','تبسيط الأبراج وتخفيف وزنها'],
 ['القطع','من السوق العراقي','قيود الشراء والشحن']]},
 {head:['Constraint','Adopted value','Reason'],w:[1900,3000,4126],rows:[
 ['Environment','Inside a hall only','Sensor range and laser safety'],
 ['Detection range','2–3 m','Realistic VL53L1X performance indoors'],
 ['Target','Small drone (≈ 25 cm)','The user\'s actual target'],
 ['Laser','10 mW pointer only','For marking and demonstration, not for harm'],
 ['Rotation','360° without limit','No slip ring and no half-turn limit'],
 ['Computer location','Inside the case, not inside the towers','Simpler, lighter towers'],
 ['Parts','From the Iraqi market','Purchase and shipping constraints']]});
h2('١.٤ منهجية العمل','1.4 Methodology');
p('اتبع المشروع منهجية تكرارية من خمس مراحل:','The project followed an iterative methodology in five stages:');
ol(['**تحديد المتطلبات:** المدى، والهدف، وشكل الأبراج، وطريقة الشحن.','**اختيار القطع:** مقارنة البدائل المتوفرة محلياً، مع حساب الجهد والتيار لكل خيار.','**التصميم البارامتري:** كل قطعة مكتوبة كدالة بلغة Python بمكتبة manifold3d، فتتغير كل القياسات من جدول ثوابت واحد.','**التحقق الآلي:** برنامج يفحص تداخل القطع، ومسار كل برغي، والأسلاك، وحركة الرأس بكل زواياه.','**المحاكاة والتوثيق:** نموذج ثلاثي الأبعاد تفاعلي، وتجربة افتراضية للسيناريو الكامل، ودليل تجميع وربط للفريق.'],
   ['**Define requirements:** range, target, tower shape, and charging method.','**Select parts:** compare locally available alternatives, calculating voltage and current for each option.','**Parametric design:** every part is written as a Python function using the manifold3d library, so all dimensions change from a single table of constants.','**Automatic verification:** a program checks part interference, the path of every screw, the wires, and the head motion through all its angles.','**Simulation and documentation:** an interactive 3D model, a virtual run of the full scenario, and an assembly and wiring guide for the team.']);
p('التصميم الحالي هو النسخة V3.2، وهي مبنية على القطع التي اشتُريت فعلاً.','The current design is version V3.2, built on the parts that were actually purchased.');

// ---------------- 2
h1('٢. الخلفية النظرية','2. Theoretical Background');
p('يقوم المشروع على ثماني أفكار فيزيائية وإلكترونية: قياس المسافة بزمن طيران الضوء، والتحكم بالسيرفو بعرض النبضة، وكشف المجال المغناطيسي، وتخزين الطاقة بخلايا الليثيوم، وتنظيم الجهد، والتبديل الإلكتروني، والاتصال اللاسلكي، وسلامة الليزر.',
  'The project rests on eight physical and electronic ideas: measuring distance by the time of flight of light, controlling a servo by pulse width, sensing a magnetic field, storing energy in lithium cells, voltage regulation, electronic switching, wireless communication, and laser safety.');
h2('٢.١ قياس المسافة بزمن الطيران (ToF)','2.1 Distance Measurement by Time of Flight (ToF)');
p('الحساس يطلق نبضة ضوء قصيرة ويقيس الزمن حتى ترجع منعكسة عن الهدف. الضوء يقطع المسافة مرتين (ذهاب وإياب)، فالمسافة:','The sensor emits a short pulse of light and measures the time until it returns reflected from the target. The light covers the distance twice (out and back), so the distance is:');
eq('e1');
p('حيث c سرعة الضوء (3×10⁸ م/ث) و Δt الزمن المقاس. لهدف على بعد 2 م يكون الزمن حوالي 13.3 نانوثانية فقط، لذلك يحتاج الحساس دائرة توقيت فائقة السرعة.','where c is the speed of light (3×10⁸ m/s) and Δt is the measured time. For a target 2 m away the time is only about 13.3 nanoseconds, so the sensor needs an ultra-fast timing circuit.');
p('الحساس المستخدم هو VL53L1X من شركة ST. خصائصه حسب صفحة الشركة:','The sensor used is the VL53L1X from ST. Its characteristics according to the manufacturer\'s page:');
ul(['مرسل ليزر 940nm غير مرئي من الفئة 1 (آمن للعين)، ومستقبل مصفوفة SPAD (ثنائيات انهيار الفوتون الواحد).','مدى قياس حتى 4 م، وتردد قياس حتى 50 قراءة/ثانية.','مجال رؤية نموذجي 27°، ويمكن تصغيره برمجياً حتى 15° باختيار منطقة اهتمام (ROI) على المستقبل.','يتصل بالمعالج عبر ناقل I²C.'],
   ['An invisible 940 nm Class 1 (eye-safe) laser emitter and a SPAD (single-photon avalanche diode) array receiver.','Measurement range up to 4 m and a measurement rate up to 50 readings per second.','A typical field of view of 27°, which can be reduced in software to 15° by choosing a region of interest (ROI) on the receiver.','Connects to the processor over the I²C bus.']);
p('المدى الفعلي يقل مع الإضاءة القوية وانخفاض انعكاسية الهدف وصغر حجمه، لذلك اعتمد المشروع مدى عمل 2–3 م داخل قاعة. وهناك مقايضة أساسية: زيادة زمن القياس (Timing budget) تحسّن الدقة والمدى لكنها تقلل عدد القراءات في الثانية.',
  'The effective range drops with strong lighting, low target reflectivity and small target size, so the project adopted a working range of 2–3 m inside a hall. There is a fundamental trade-off: increasing the measurement time (timing budget) improves accuracy and range but reduces the number of readings per second.');
h2('٢.٢ السيرفو والتحكم بعرض النبضة (PWM)','2.2 The Servo and Pulse-Width Control (PWM)');
p('السيرفو محرك تيار مستمر مع علبة تروس ودائرة تحكم داخلية. يستقبل نبضة كل 20 مللي ثانية (50 هرتز)، وعرض النبضة يحدد الأمر:','A servo is a DC motor with a gearbox and an internal control circuit. It receives a pulse every 20 ms (50 Hz), and the pulse width sets the command:');
ul(['**السيرفو العادي (MG996R):** نبضة 1 م.ث ≈ 0°، و1.5 م.ث ≈ 90°، و2 م.ث ≈ 180°. مقاومة متغيرة داخلية تقيس الزاوية الفعلية، والدائرة تصحح الفرق.','**سيرفو الدوران المستمر (360°):** لا توجد مقاومة تغذية راجعة للزاوية. عرض النبضة يحدد السرعة والاتجاه: 1.5 م.ث توقف، وأقل منها دوران باتجاه، وأكثر منها دوران بالاتجاه الآخر. لذلك لا يعرف هذا السيرفو زاويته بنفسه.'],
   ['**Standard servo (MG996R):** a 1 ms pulse ≈ 0°, 1.5 ms ≈ 90°, and 2 ms ≈ 180°. An internal variable resistor measures the actual angle and the circuit corrects the difference.','**Continuous-rotation servo (360°):** there is no angle feedback resistor. The pulse width sets speed and direction: 1.5 ms is stop, shorter rotates one way, and longer rotates the other way. This servo therefore cannot know its own angle.']);
p('مواصفات MG996R المنشورة: جهد تشغيل 4.8V–7.2V، وعزم توقف 11 كغم·سم عند 6V، وسرعة 0.14 ثانية لكل 60° عند 6V، وتيار توقف (Stall) يصل إلى 2.5A عند 6V. لهذا يُغذّى السيرفو من منظم مستقل بجهد 6.0V، لا من منفذ البورد.',
  'Published MG996R specifications: operating voltage 4.8 V–7.2 V, stall torque 11 kg·cm at 6 V, speed 0.14 s per 60° at 6 V, and stall current up to 2.5 A at 6 V. For this reason the servo is powered from a separate 6.0 V regulator, not from the board\'s pin.');
h2('٢.٣ حساس Hall ومرجع الصفر','2.3 The Hall Sensor and the Zero Reference');
p('حساس Hall يولّد جهدًا صغيرًا عندما يمر به مجال مغناطيسي عمودي. الحساس A3144 مفتاح أحادي القطب (Unipolar): بداخله منظم جهد ومضخّم و Schmitt trigger (للتخلص من التذبذب) وخرج مفتوح المجمّع (Open collector). حسب ورقة بيانات Allegro يعمل على جهد 4.5V–24V، ويسحب خرجه حتى 25mA.',
  'A Hall sensor generates a small voltage when a perpendicular magnetic field passes it. The A3144 is a unipolar switch: inside it are a voltage regulator, an amplifier, a Schmitt trigger (to remove jitter) and an open-collector output. According to the Allegro datasheet it operates from 4.5 V–24 V and its output sinks up to 25 mA.');
p('عمليًا: يتصل الخرج بمنفذ ESP32 مع مقاومة رفع داخلية. بدون مغناطيس يقرأ المنفذ 1، وعندما يمر المغناطيس تحته يصبح 0. هذه اللحظة هي زاوية الصفر للبرج. ولأن أدنى جهد تشغيل 4.5V، يُغذّى الحساس من 5V (الرادار) أو 6V (الليزر)، لا من 3.3V.',
  'In practice, the output connects to an ESP32 pin with an internal pull-up resistor. Without a magnet the pin reads 1, and when the magnet passes beneath it the pin becomes 0. That moment is the tower\'s zero angle. Because the minimum operating voltage is 4.5 V, the sensor is powered from 5 V (radar) or 6 V (laser), not from 3.3 V.');
h2('٢.٤ خلايا الليثيوم أيون وبطارية 3S','2.4 Lithium-Ion Cells and the 3S Battery');
p('كل برج يستخدم ثلاث خلايا EVE INR18650-33V على التوالي (3S). مواصفات الخلية: سعة 3200mAh، وجهد اسمي 3.6V، وجهد شحن كامل 4.2V، وجهد قطع 2.5V، وتيار تفريغ مستمر 10A.',
  'Each tower uses three EVE INR18650-33V cells in series (3S). Cell specifications: capacity 3200 mAh, nominal voltage 3.6 V, full-charge voltage 4.2 V, cut-off voltage 2.5 V, and continuous discharge current 10 A.');
tbl({head:['الحالة','جهد الخلية','جهد البطارية 3S'],w:[3000,3000,3026],rows:[['مشحونة بالكامل','4.2 V','12.6 V'],['اسمي','3.6 V','10.8 V'],['حد القطع','2.5 V','7.5 V']]},
    {head:['State','Cell voltage','3S battery voltage'],w:[3000,3000,3026],rows:[['Fully charged','4.2 V','12.6 V'],['Nominal','3.6 V','10.8 V'],['Cut-off limit','2.5 V','7.5 V']]});
p('الطاقة المخزنة بكل برج تقريبًا 3.2Ah × 10.8V ≈ 34.6 واط·ساعة. خلايا التوالي تحتاج موازنة: إذا تفاوتت جهودها تُشحن واحدة زيادة أو تُفرَّغ واحدة أكثر من الحد. هذا دور بورد BMS: يحمي من الشحن الزائد، والتفريغ العميق، والتيار الزائد والقصر، ويوازن الخلايا عبر نقاط B1 و B2. البورد المستخدم (#F11) فيه أيضًا دائرة شحن من منفذ Type-C بجهد 5V.',
  'The energy stored in each tower is approximately 3.2 Ah × 10.8 V ≈ 34.6 Wh. Cells in series need balancing: if their voltages diverge, one is overcharged or another is over-discharged. This is the job of the BMS board: it protects against overcharge, deep discharge, overcurrent and short circuit, and balances the cells through points B1 and B2. The board used (#F11) also has a charging circuit fed from a Type-C port at 5 V.');
h2('٢.٥ منظمات الجهد الخافضة (Buck)','2.5 Step-Down Voltage Regulators (Buck)');
p('البطارية تعطي 7.5V–12.6V، والسيرفوات تحتاج 6V والبوردات 5V. المنظم الخطي يحرق الفرق حرارة: تيار 2A مع فرق 6V يعني 12 واط حرارة. أما المنظم الخافض (Buck) فيقطّع الجهد بتردد عالٍ ويُنعّمه بملف ومكثف، فكفاءته عالية.',
  'The battery gives 7.5 V–12.6 V, while the servos need 6 V and the boards 5 V. A linear regulator burns the difference as heat: a 2 A current with a 6 V drop means 12 W of heat. A step-down (Buck) regulator chops the voltage at high frequency and smooths it with an inductor and capacitor, so its efficiency is high.');
p('المنظم XL4015 يعمل بتردد ثابت 180 كيلوهرتز، ومدخله 8V–36V، ومخرجه قابل للضبط 1.25–32V، ويتحمل 5A. شرط مهم: جهد الدخول يجب أن يبقى أعلى من الخرج بهامش، وهذا سبب رفض بطارية 2S (8.4V مشحونة فقط) لصالح 3S.',
  'The XL4015 regulator runs at a fixed frequency of 180 kHz, accepts an input of 8 V–36 V, has an adjustable output of 1.25–32 V, and handles 5 A. An important condition: the input voltage must stay above the output by a margin, which is why a 2S battery (only 8.4 V when fully charged) was rejected in favor of 3S.');
h2('٢.٦ الترانزستور MOSFET كمفتاح','2.6 The MOSFET Transistor as a Switch');
p('الـ MOSFET يعمل كمفتاح يتحكم به جهد صغير على البوابة (Gate). منفذ ESP32 بجهد 3.3V يشغّل أو يطفئ تيارًا أكبر بكثير. في المشروع يُستخدم بموضعين: مفتاح الطاقة الرئيسي في الرادار، ومفتاح الليزر في برج الليزر (تبديل من جهة السالب Low-side). مقاومة 10kΩ بين البوابة والأرضي تضمن أن الليزر مطفأ إذا كان المنفذ عائمًا أثناء الإقلاع.',
  'A MOSFET works as a switch controlled by a small voltage on its gate. An ESP32 pin at 3.3 V turns a much larger current on or off. In this project it is used in two places: the main power switch in the radar, and the laser switch in the laser tower (low-side switching). A 10 kΩ resistor between the gate and ground ensures the laser is off if the pin is floating during boot.');
h2('٢.٧ المعالج ESP32-S3 والاتصال اللاسلكي','2.7 The ESP32-S3 Processor and Wireless Communication');
p('الـ ESP32-S3 من Espressif معالج ثنائي النواة Xtensa LX7 بسرعة حتى 240 ميغاهرتز، مع ذاكرة SRAM داخلية 512KB، و Wi-Fi 802.11 b/g/n بتردد 2.4GHz، و Bluetooth 5 LE، و45 منفذ GPIO قابل للبرمجة. يوفر المزايا التي يحتاجها المشروع في شريحة واحدة:',
  'The Espressif ESP32-S3 is a dual-core Xtensa LX7 processor running at up to 240 MHz, with 512 KB of internal SRAM, 2.4 GHz Wi-Fi 802.11 b/g/n, Bluetooth 5 LE, and 45 programmable GPIO pins. It provides what the project needs in a single chip:');
ul(['مولّد PWM عتادي (LEDC) للسيرفوات بلا تحميل على المعالج.','ناقل I²C للحساس، ومحوّل ADC لقياس جهد البطارية.','Wi-Fi للتواصل مع الحقيبة، وفي لوحة ESP32-S3-CAM واجهة كاميرا.'],
   ['A hardware PWM generator (LEDC) for the servos, with no load on the processor.','An I²C bus for the sensor and an ADC converter for measuring battery voltage.','Wi-Fi to communicate with the case, and in the ESP32-S3-CAM board a camera interface.']);
h2('٢.٨ الليزر وفئات الخطورة','2.8 The Laser and Hazard Classes');
p('الليزر المستخدم أخضر 520nm بقدرة 10mW. المعيار الدولي IEC 60825-1 يصنف الليزر حسب قدرته وطول موجته. الليزر المرئي المستمر بين 5mW و500mW يقع في الفئة 3B، وهي فئة خطرة على العين عند النظر المباشر للشعاع أو لانعكاسه المرآوي. للمقارنة، تقيّد إدارة الغذاء والدواء الأمريكية مؤشرات العرض بالفئة 3R (حتى 5mW). أي أن ليزر المشروع أقوى من حد المؤشرات التجارية، وهذا يفرض إجراءات السلامة في القسم ١١.',
  'The laser used is a 520 nm green laser rated at 10 mW. The international standard IEC 60825-1 classifies lasers by power and wavelength. A continuous visible laser between 5 mW and 500 mW falls in Class 3B, which is hazardous to the eye on direct viewing of the beam or its specular reflection. For comparison, the US FDA restricts presentation pointers to Class 3R (up to 5 mW). The project\'s laser is therefore stronger than the commercial pointer limit, which imposes the safety measures in Section 11.');

// ---------------- 3
h1('٣. المعمارية العامة للمنظومة','3. Overall System Architecture');
p('المنظومة موزعة على ثلاث عقد مستقلة، لكل عقدة معالج وطاقة خاصة بها، ولا يربطها ببعض أي سلك:','The system is distributed over three independent nodes. Each node has its own processor and power, and no wire connects them to one another:');
tbl({head:['العقدة','الدور','المعالج'],w:[2200,4826,2000],rows:[
 ['برج الرادار','الرصد: يمسح المكان ويقيس المسافة والاتجاه','ESP32-S3 DevKitC-1'],
 ['الحقيبة','القرار: تجمع القراءات وتحسب موقع الدرون وتصدر الأوامر','Raspberry Pi'],
 ['برج الليزر','التنفيذ: يتوجّه نحو الهدف ويؤشّر عليه ويبث صورة الكاميرا','ESP32-S3-CAM']]},
 {head:['Node','Role','Processor'],w:[2200,4826,2000],rows:[
 ['Radar tower','Sensing: scans the space and measures distance and direction','ESP32-S3 DevKitC-1'],
 ['Case','Decision: gathers readings, computes the drone position and issues commands','Raspberry Pi'],
 ['Laser tower','Execution: aims at the target, marks it, and streams the camera image','ESP32-S3-CAM']]});
fig();
p('اقرأ المخطط من اليمين إلى اليسار: الرادار يرسل قراءاته إلى الحقيبة، والحقيبة ترسل أوامر التوجيه إلى الليزر، وكل ذلك عبر شبكة Wi-Fi واحدة تنشئها الحقيبة.','Read the diagram from right to left: the radar sends its readings to the case, and the case sends aiming commands to the laser, all over a single Wi-Fi network created by the case.');
h2('٣.١ الطبقات داخل كل برج','3.1 Layers Inside Each Tower');
p('كل برج مبني من ثلاث طبقات فوق بعض، وهذا الترتيب نفسه هو ترتيب الطوابق المطبوعة:','Each tower is built from three layers stacked on top of each other, and this same order is the order of the printed floors:');
ol(['**طبقة الطاقة (الطابق السفلي):** البطارية والـBMS والفيوز والمنظمات.','**طبقة العتاد (الوسط):** المعالج والمفاتيح والحساس أو الليزر والسيرفوات.','**طبقة البرنامج الثابت:** تقرأ العتاد وتتكلم مع الحقيبة.'],
   ['**Power layer (bottom floor):** the battery, BMS, fuse and regulators.','**Hardware layer (middle):** the processor, switches, sensor or laser, and the servos.','**Firmware layer:** reads the hardware and talks to the case.']);
h2('٣.٢ مسار البيانات خطوة بخطوة','3.2 Data Path Step by Step');
ol(['الرادار يدور، ومع كل قراءة صالحة يرسل الزاويتين والمسافة.','الحقيبة تحوّل القراءة إلى نقطة في الغرفة، وترمي القراءات التي تخص الجدران أو خارج المدى.','الحقيبة تقدّر سرعة الدرون، وتتنبأ بمكانه بعد زمن التأخير.','الحقيبة تحسب زاويتي الليزر وترسلهما.','برج الليزر يتوجّه، وعندما يصبح خطأ التوجيه صغيراً ومفتاح ARM مفعّلاً يشغّل الليزر.','الكاميرا تبث الصورة للحقيبة، فيرى المشغّل النتيجة على الشاشة.'],
   ['The radar rotates, and with each valid reading it sends the two angles and the distance.','The case converts the reading into a point in the room and discards readings that belong to walls or are out of range.','The case estimates the drone\'s speed and predicts its position after the delay time.','The case computes the two laser angles and sends them.','The laser tower aims, and when the aiming error becomes small and the ARM switch is on, it turns the laser on.','The camera streams the image to the case, so the operator sees the result on the screen.']);
h2('٣.٣ لماذا هذا التقسيم','3.3 Why This Division');
ul(['**الحساب الثقيل في الحقيبة:** الـ Pi أقوى بكثير من الـ ESP32، ويسهل تعديل برنامجه بلغة Python بدون إعادة برمجة الأبراج.','**الأبراج بسيطة:** كل برج ينفذ مهمة واحدة واضحة، فيسهل اختباره وحده.','**الأمان موزّع:** قرار إطلاق الليزر يمر على الحقيبة ثم على البرنامج الثابت ثم على مفتاح ARM العتادي، وأي واحد منها يكفي لإيقافه.','**لا أسلاك بين الأبراج:** يمكن وضعها في أي مكان بالغرفة، بشرط قياس موقع كل برج مرة واحدة.'],
   ['**Heavy computation in the case:** the Pi is far more powerful than the ESP32, and its Python program is easy to modify without reprogramming the towers.','**Simple towers:** each tower performs one clear task, so it is easy to test on its own.','**Distributed safety:** the decision to fire the laser passes through the case, then the firmware, then the hardware ARM switch, and any one of them is enough to stop it.','**No wires between towers:** they can be placed anywhere in the room, provided each tower\'s position is measured once.']);

// ---------------- 4
h1('٤. معمارية العتاد: برج الرادار','4. Hardware Architecture: The Radar Tower');
p('برج الرادار هو «العين»: يدور 360° بلا حدود، ويميل رأسه، ويقيس المسافة، ويرسل كل قراءة مع زاويتها. كل مكوناته موزعة على خمسة مستويات، من القاعدة الثابتة إلى الرأس.','The radar tower is the "eye": it rotates 360° without limit, tilts its head, measures distance, and sends each reading with its angle. All its components are distributed over five levels, from the fixed base to the head.');
tbl({head:['المستوى','المكوّن','الوظيفة'],w:[1500,3700,3826],rows:[
 ['القاعدة (ثابتة)','هورن سيرفو الدوران + مغناطيس 5×5 مم','نقطة الارتكاز التي يدور عليها الجسم، ومرجع زاوية الصفر'],
 ['الطابق 1','سيرفو دوران مستمر S4306R (مقلوب)','يدوّر الجسم كله حول الهورن الثابت'],
 ['الطابق 1','منظم XL4015 رقم 1 (6.0V)','تغذية السيرفوين'],
 ['الطابق 1','منظم XL4015 رقم 2 (5.0V)','تغذية ESP32 وحساس Hall'],
 ['الطابق 1','حساس Hall A3144','يكشف المغناطيس عند كل دورة'],
 ['الطابق 2','هولدر 3×18650 + خلايا EVE 33V','مصدر الطاقة (3S)'],
 ['الطابق 2','بورد BMS 3S بمنفذ Type-C','حماية + موازنة + شحن من بَرّة البرج'],
 ['الطابق 2','فيوز PTC RUEF500 (5A)','يقطع عند القصر ويعود تلقائياً'],
 ['الطابق 3','ESP32-S3 DevKitC-1','العقل: سيرفوات + حساس + Wi-Fi'],
 ['الطابق 3','موديول MOSFET + مفتاح MTS-102','المفتاح الرئيسي للطاقة'],
 ['الطابق 3','مقسّم جهد 100k/22k','قياس جهد البطارية'],
 ['الرأس','سيرفو الميل MG996R','يميل رأس الحساس من −30° إلى +60°'],
 ['الرأس','حساس VL53L1X','قياس المسافة']]},
 {head:['Level','Component','Function'],w:[1500,3700,3826],rows:[
 ['Base (fixed)','Servo horn + 5×5 mm magnet','The pivot the body rotates on, and the zero-angle reference'],
 ['Floor 1','S4306R continuous-rotation servo (inverted)','Rotates the whole body around the fixed horn'],
 ['Floor 1','XL4015 regulator no. 1 (6.0 V)','Powers the two servos'],
 ['Floor 1','XL4015 regulator no. 2 (5.0 V)','Powers the ESP32 and the Hall sensor'],
 ['Floor 1','A3144 Hall sensor','Detects the magnet on every revolution'],
 ['Floor 2','3×18650 holder + EVE 33V cells','Power source (3S)'],
 ['Floor 2','3S BMS board with Type-C port','Protection + balancing + charging from the tower\'s outer port'],
 ['Floor 2','PTC fuse RUEF500 (5 A)','Cuts on a short circuit and resets automatically'],
 ['Floor 3','ESP32-S3 DevKitC-1','The brain: servos + sensor + Wi-Fi'],
 ['Floor 3','MOSFET module + MTS-102 switch','Main power switch'],
 ['Floor 3','100k/22k voltage divider','Battery voltage measurement'],
 ['Head','MG996R tilt servo','Tilts the sensor head from −30° to +60°'],
 ['Head','VL53L1X sensor','Distance measurement']]});
h2('٤.١ لماذا الجسم كله يدور؟','4.1 Why Does the Whole Body Rotate?');
p('الحل المعتاد لدوران 360° هو حلقة انزلاق (Slip ring) تنقل الكهرباء عبر تلامسات منزلقة. استُبعد هذا الحل لعدم توفره ولأن تلامساته تُدخل ضوضاء. البديل المعتمد: **كل ما يحتاج كهرباء موجود فوق الجزء الدوّار**، بما فيه البطارية. القاعدة لا تحمل إلا الهورن والمغناطيس، فلا يعبر أي سلك بين الثابت والدوّار.',
  'The usual solution for 360° rotation is a slip ring, which transfers electricity through sliding contacts. This solution was rejected because it is not available and because its contacts introduce noise. The adopted alternative: **everything that needs electricity sits on the rotating part**, including the battery. The base carries only the horn and the magnet, so no wire crosses between the fixed and the rotating parts.');
p('النتيجة أن الأسلاك لا تلتف أبداً مهما دار البرج. الالتواء الوحيد المتبقي في أسلاك الرأس، وحدّه ±90° تقريباً من حركة الميل، وتعبر هذه الأسلاك من **محور مجوّف** قطره الداخلي 6 مم في الذراع اليسرى.',
  'The result is that the wires never twist, however much the tower turns. The only remaining twist is in the head wires, limited to about ±90° by the tilt motion, and these wires pass through a **hollow axle** with a 6 mm inner diameter in the left arm.');
h2('٤.٢ سلسلة الإشارة','4.2 Signal Chain');
ol(['الـ ESP32 يرسل نبضة PWM لسيرفو الدوران فيدور الجسم بسرعة ثابتة.','عند مرور حساس Hall فوق المغناطيس، تُصفَّر الزاوية.','الزاوية الحالية تُحسب من سرعة الدوران المعايَرة والزمن منذ آخر تصفير.','سيرفو الميل يأخذ زاوية محددة لكل دورة أو قطاع.','الحساس يعطي مسافة كل 20–33 م.ث، وتُرسل مع زاويتي الدوران والميل عبر Wi-Fi.'],
   ['The ESP32 sends a PWM pulse to the rotation servo, so the body turns at a constant speed.','When the Hall sensor passes over the magnet, the angle is zeroed.','The current angle is computed from the calibrated rotation speed and the time since the last zeroing.','The tilt servo takes a specific angle for each revolution or sector.','The sensor gives a distance every 20–33 ms, sent with the rotation and tilt angles over Wi-Fi.']);

// ---------------- 5
h1('٥. معمارية العتاد: برج الليزر','5. Hardware Architecture: The Laser Tower');
p('برج الليزر هو «اليد»: نفس فكرة الجسم الدوّار والرأس المائل، لكن الرأس يحمل كاميرا ESP32-S3-CAM وليزراً أخضر. العقل هنا في الرأس نفسه، لأن الكاميرا يجب أن تكون على لوحة المعالج.',
  'The laser tower is the "hand": the same idea of a rotating body and a tilting head, but the head carries an ESP32-S3-CAM camera and a green laser. The brain here is in the head itself, because the camera must be on the processor board.');
tbl({head:['المستوى','المكوّن','الوظيفة'],w:[1500,3900,3626],rows:[
 ['القاعدة (ثابتة)','هورن سيرفو الدوران + مغناطيس 5×5 مم','الارتكاز ومرجع الصفر'],
 ['الطابق 1','سيرفو دوران مستمر MG996R 360 (مقلوب)','يدوّر الجسم كله'],
 ['الطابق 1','XL4015 رقم 1 (6.0V)','تغذية السيرفوين وحساس Hall'],
 ['الطابق 1','XL4015 رقم 2 (جهد الليزر)','تغذية الليزر عبر مفتاح ARM'],
 ['الطابق 1','حساس Hall A3144','مرجع الصفر للدوران'],
 ['الطابق 2','هولدر 3×18650 + BMS Type-C + فيوز PTC RUEF300 (3A)','الطاقة والحماية والشحن'],
 ['الطابق 3','مفتاح التشغيل MAIN (MTS-102)','يوصل الطاقة للبرج كله'],
 ['الطابق 3','مفتاح التسليح ARM (SPDT)','يقطع كهرباء الليزر من الدائرة نفسها'],
 ['الطابق 3','Waveshare Buck 5V','تغذية الكاميرا (6V–36V إلى 5V)'],
 ['الرأس','ESP32-S3-CAM مع كاميرا OV2640','العقل + Wi-Fi + الصورة'],
 ['الرأس','ليزر 520nm 10mW داخل حاضنة','المؤشر'],
 ['الرأس','موديول MOSFET + مقاومة 10kΩ','تشغيل الليزر وإطفاؤه برمجياً'],
 ['الذراع اليسرى','سيرفو الميل MG996R','يميل المهد من −30° إلى +60°']]},
 {head:['Level','Component','Function'],w:[1500,3900,3626],rows:[
 ['Base (fixed)','Servo horn + 5×5 mm magnet','Pivot and zero reference'],
 ['Floor 1','MG996R 360 continuous-rotation servo (inverted)','Rotates the whole body'],
 ['Floor 1','XL4015 no. 1 (6.0 V)','Powers the two servos and the Hall sensor'],
 ['Floor 1','XL4015 no. 2 (laser voltage)','Powers the laser through the ARM switch'],
 ['Floor 1','A3144 Hall sensor','Zero reference for rotation'],
 ['Floor 2','3×18650 holder + Type-C BMS + PTC fuse RUEF300 (3 A)','Power, protection and charging'],
 ['Floor 3','MAIN power switch (MTS-102)','Connects power to the whole tower'],
 ['Floor 3','ARM switch (SPDT)','Cuts the laser\'s power from the circuit itself'],
 ['Floor 3','Waveshare Buck 5 V','Powers the camera (6 V–36 V to 5 V)'],
 ['Head','ESP32-S3-CAM with OV2640 camera','The brain + Wi-Fi + image'],
 ['Head','520 nm 10 mW laser in a holder','The pointer'],
 ['Head','MOSFET module + 10 kΩ resistor','Turns the laser on and off in software'],
 ['Left arm','MG996R tilt servo','Tilts the cradle from −30° to +60°']]});
h2('٥.١ طبقتا حماية لليزر','5.1 Two Layers of Laser Protection');
p('الليزر يحتاج شرطين معاً حتى يشتغل:','The laser needs two conditions together in order to operate:');
ol(['**مفتاح ARM مفعّل يدوياً:** يوصل كهرباء المنظم رقم 2 إلى الليزر. إذا كان OFF فلا يوجد جهد على الليزر أصلاً، مهما فعل البرنامج.','**أمر برمجي:** المنفذ GPIO21 يرفع بوابة MOSFET. مقاومة السحب 10kΩ تبقي الليزر مطفأ عند الإقلاع أو إذا علِق البرنامج.'],
   ['**ARM switch turned on by hand:** it connects the power of regulator no. 2 to the laser. If it is OFF there is no voltage on the laser at all, whatever the software does.','**A software command:** pin GPIO21 raises the MOSFET gate. The 10 kΩ pull-down resistor keeps the laser off at boot or if the software hangs.']);
p('هذا التصميم يمنع أن يتسبب خطأ برمجي واحد في تشغيل الليزر.','This design prevents a single software error from turning the laser on.');
h2('٥.٢ لماذا العقل في الرأس؟','5.2 Why Is the Brain in the Head?');
p('كاميرا OV2640 متصلة بلوحة ESP32-S3-CAM بشريط قصير، فلا يمكن فصلها عن المعالج. وضع اللوحة في المهد يجعل الكاميرا والليزر يتحركان معاً، فيكون اتجاه الصورة هو اتجاه الليزر نفسه. الثمن: كل أسلاك السيرفوين والطاقة تصعد إلى الرأس عبر المحور المجوّف.',
  'The OV2640 camera is connected to the ESP32-S3-CAM board by a short ribbon, so it cannot be separated from the processor. Placing the board in the cradle makes the camera and the laser move together, so the image direction is the laser direction itself. The cost: all the servo and power wires climb to the head through the hollow axle.');
h2('٥.٣ ملاحظة على المنافذ','5.3 A Note on the Pins');
p('لوحات ESP32-S3-CAM تختلف بين المصنّعين، وبعض المنافذ محجوزة للكاميرا أو لذاكرة PSRAM. المنافذ المقترحة في القسم ٨ يجب التحقق منها على اللوحة الفعلية قبل الربط.',
  'ESP32-S3-CAM boards differ between manufacturers, and some pins are reserved for the camera or the PSRAM memory. The pins proposed in Section 8 must be verified on the actual board before wiring.');

// ---------------- 6
h1('٦. التصميم الميكانيكي والطباعة ثلاثية الأبعاد','6. Mechanical Design and 3D Printing');
p('الهيكل ثماني الأضلاع بطابع عسكري، مؤلف من هيكل داخلي يُركّب ويُربط أولاً، وغلاف خارجي من 8 ألواح يُركّب آخر شيء. النسخة الحالية: V3.2؛ ارتفاع برج الرادار ≈ 24 سم، وبرج الليزر ≈ 25 سم، وعرض القاعدة 14.8 سم.',
  'The structure is octagonal with a military character, made of an internal frame that is assembled and fastened first, and an outer shell of 8 panels fitted last. Current version: V3.2; the radar tower is about 24 cm tall, the laser tower about 25 cm, and the base is 14.8 cm wide.');
h2('٦.١ تطور التصميم','6.1 Design Evolution');
tbl({head:['النسخة','التغيير الأساسي'],w:[1500,7526],rows:[
 ['V3.2','أعمدة نايلون جاهزة، هولدر BMS + فيوز PTC، براغي M3 نايلون مع صواميل بدل M2 والحشوات النحاسية'],
 ['V3.1','تكبير الجسم حوالي 15% لمساحة أسلاك أكبر، والمفتاحان جنب بعض'],
 ['V3','شكل عسكري ثماني، هيكل داخلي + غلاف خارجي، جسم دوّار للبرجين'],
 ['V2','قاعدة دوّارة مستقلة (التصميم الأصلي)']]},
 {head:['Version','Main change'],w:[1500,7526],rows:[
 ['V3.2','Ready-made nylon standoffs, BMS holder + PTC fuse, nylon M3 screws with nuts instead of M2 and brass inserts'],
 ['V3.1','Body enlarged by about 15% for more wiring space, and the two switches side by side'],
 ['V3','Octagonal military shape, internal frame + outer shell, rotating body for both towers'],
 ['V2','Independent rotating base (the original design)']]});
h2('٦.٢ المستويات والارتفاعات','6.2 Levels and Heights');
tbl({head:['المستوى','الارتفاع (مم)','السماكة (مم)','ماذا يحمل'],w:[2000,2000,1600,3426],rows:[
 ['القاعدة','0–20','6','الهورن والمغناطيس'],
 ['الطابق 1','20–26','3.5','سيرفو الدوران، XL4015، Hall×2'],
 ['الطابق 2','66–69.5','3.5','الهولدر، BMS، PTC'],
 ['الطابق 3','108–111.5','3.5','اللوحة أو المفاتيح والـBuck'],
 ['السطح العلوي','150–157.5','7.5','الشوكة (الرأس)'],
 ['محور الميل','200.5','—','مركز دوران الرأس']]},
 {head:['Level','Height (mm)','Thickness (mm)','What it carries'],w:[2000,2000,1600,3426],rows:[
 ['Base','0–20','6','The horn and magnet'],
 ['Floor 1','20–26','3.5','Rotation servo, XL4015, Hall×2'],
 ['Floor 2','66–69.5','3.5','Holder, BMS, PTC'],
 ['Floor 3','108–111.5','3.5','Board or switches and the Buck'],
 ['Top surface','150–157.5','7.5','The fork (head)'],
 ['Tilt axis','200.5','—','Head rotation center']]});
p('الفراغ بين كل طابقين 40 مم بالضبط، لأنه مبني على عمودين نايلون طول كل واحد 20 مم. المسافة بين الأضلاع المتقابلة للجسم 126 مم، وللقاعدة 148 مم.','The gap between each pair of floors is exactly 40 mm, because it is built on two nylon standoffs of 20 mm each. The distance between opposite sides of the body is 126 mm, and of the base 148 mm.');
h2('٦.٣ ربط الطوابق بالأعمدة النايلون','6.3 Joining the Floors with Nylon Standoffs');
p('بكل زاوية من الزوايا الأربع (على نصف قطر 56 مم) ستة أعمدة مرصوفة، أي 24 عموداً للبرج. العمود سداسي 5.5 مم (ذكر–أنثى)، طول جسمه 20 مم وسنّه 6 مم.',
  'At each of the four corners (on a 56 mm radius) there are six stacked standoffs, i.e. 24 standoffs per tower. The standoff is 5.5 mm hexagonal (male–female), with a 20 mm body and a 6 mm thread.');
ol(['سن العمود يعبر الطابق ويلف بالعمود الذي تحته، فينضغط الطابق بينهما.','في الطابقين 2 و3 جيب سداسي بعمق 1.5 مم يقلل السماكة، فيدخل 4 مم من السن في العمود السفلي.','في الطابق 1 لا يوجد جيب علوي: السن ينتهي مستوياً مع أسفل الطابق ويلف بصامولة في جيب سفلي. هذا يمنعه من الاحتكاك بالقاعدة الثابتة (الفجوة 1 مم فقط).','السطح العلوي يُشدّ ببرغي M3×10 نايلون من فوق داخل آخر عمود.'],
   ['The standoff thread passes through the floor and screws into the standoff beneath it, clamping the floor between them.','In floors 2 and 3 there is a 1.5 mm deep hexagonal pocket that reduces the thickness, so 4 mm of the thread enters the lower standoff.','In floor 1 there is no upper pocket: the thread ends flush with the underside of the floor and screws into a nut in a lower pocket. This keeps it from rubbing on the fixed base (the gap is only 1 mm).','The top surface is fastened with an M3×10 nylon screw from above into the last standoff.']);
p('ميزة هذا النظام أن أي طابق يُفك بفك ما فوقه فقط، ولا حاجة لقضيب مسنّن أو قص.','The advantage of this system is that any floor is removed by removing only what is above it, with no need for a threaded rod or cutting.');
h2('٦.٤ البراغي ومعايير الثقوب','6.4 Screws and Hole Standards');
p('كل البراغي M3 نايلون. حيث يكون البرغي معرضاً للفك المتكرر (الألواح، الشوكة، حوامل المفاتيح) يلف بصامولة محبوسة في جيب مطبوع، لا بالبلاستيك.','All screws are M3 nylon. Where a screw is subject to repeated unscrewing (panels, the fork, switch holders), it threads into a nut captured in a printed pocket, not into the plastic.');
tbl({head:['النوع','القياس (مم)','الاستخدام'],w:[2300,2700,4026],rows:[
 ['ثقب عابر M3','Ø3.4','الطوابق، الألواح، الشوكة'],
 ['ثقب يلف بالبلاستيك','Ø2.8','آذان السيرفو، الأغطية، الرأس'],
 ['جيب صامولة M3','5.9 بين الأضلاع × 2.8','البروزات، تحت السطح، الحوامل'],
 ['جيب عمود','سداسي 5.9 × عمق 1.5','فوق الطابقين 2 و3'],
 ['جيب المغناطيس','Ø5.3 × عمق 5.4','القاعدة']]},
 {head:['Type','Size (mm)','Use'],w:[2300,2700,4026],rows:[
 ['M3 through hole','Ø3.4','Floors, panels, fork'],
 ['Hole threaded into plastic','Ø2.8','Servo ears, covers, head'],
 ['M3 nut pocket','5.9 across flats × 2.8','Bosses, under the surface, holders'],
 ['Standoff pocket','Hexagonal 5.9 × 1.5 deep','Above floors 2 and 3'],
 ['Magnet pocket','Ø5.3 × 5.4 deep','The base']]});
tbl({head:['البرج','براغي M3 نايلون','صواميل M3','أعمدة 20 مم'],w:[2000,2400,2300,2326],rows:[['الرادار','46','26','24'],['الليزر','50','29','24']]},
    {head:['Tower','M3 nylon screws','M3 nuts','20 mm standoffs'],w:[2000,2400,2300,2326],rows:[['Radar','46','26','24'],['Laser','50','29','24']]});
p('براغي آذان سيرفو الدوران يجب أن تكون 8 مم، لأن الأطول يخرج من أسفل الطابق 1 ويحتك بالقاعدة. ومكان السيرفو مطابق لقياسه، فالبلاستيك يتحمل عزم الدوران والبرغي النايلون يمسك فقط.',
  'The rotation servo ear screws must be 8 mm, because longer ones protrude from the underside of floor 1 and rub on the base. The servo seat matches its size, so the plastic bears the rotation torque and the nylon screw only holds.');
h2('٦.٥ الطباعة','6.5 Printing');
ul(['**المادة:** PETG مفضَّلة (أو PLA+).','**الإعدادات:** طبقة 0.2 مم، 4 جدران، حشوة 25% للطوابق والشوكة و15% للألواح.','**الدعامات:** فقط للمهد ورأس الحساس والأغطية.','**عدد الملفات:** 19 قطعة للرادار و20 لليزر، كلها موجّهة جاهزة للسرير.','**قطعة اختبار:** حامل المفتاح أولاً، للتأكد من دخول الصامولة ولف البرغي ومرور عنق المفتاح.'],
   ['**Material:** PETG preferred (or PLA+).','**Settings:** 0.2 mm layer, 4 walls, 25% infill for the floors and fork and 15% for the panels.','**Supports:** only for the cradle, sensor head and covers.','**Number of files:** 19 parts for the radar and 20 for the laser, all oriented and ready for the bed.','**Test part:** the switch holder first, to confirm the nut enters, the screw threads, and the switch neck passes.']);
h2('٦.٦ التصميم البارامتري','6.6 Parametric Design');
p('كل القطع مكتوبة كدوال في ملف gen.py بمكتبة manifold3d، وأول الملف جدول بالقياسات (ارتفاعات الطوابق، قياس الهولدر، الثقوب). تغيير رقم واحد ثم إعادة التشغيل يعيد بناء كل القطع المتأثرة. هذا ما سمح بالانتقال من V3.1 إلى V3.2 خلال ساعات بعد تغيير القطع المشتراة.',
  'All parts are written as functions in the file gen.py using the manifold3d library, and the top of the file holds a table of dimensions (floor heights, holder size, holes). Changing one number and rerunning rebuilds all the affected parts. This is what allowed the move from V3.1 to V3.2 within hours after the purchased parts changed.');

// ---------------- 7
h1('٧. منظومة الطاقة','7. The Power System');
p('كل برج مستقل كهربائياً ببطارية 3S سعتها ≈ 34.6 واط·ساعة، وزمن التشغيل المتوقع 4–5 ساعات (تقدير يُثبت بالقياس).','Each tower is electrically independent with a 3S battery of about 34.6 Wh, and the expected run time is 4–5 hours (an estimate to be confirmed by measurement).');
h2('٧.١ سلسلة التغذية','7.1 Power Chain');
ol(['**3 خلايا 18650** في الهولدر، موصولة توالياً بوصلتين تحت الهولدر (B1 و B2).','**بورد BMS:** الخلايا على نقاط B− وB1 وB2 وB+، والحمل من P+ وP−. الشحن من منفذ Type-C على البورد نفسه.','**فيوز PTC:** RUEF500 للرادار وRUEF300 لليزر، ملحوم على سلك P+.','**المفتاح الرئيسي:** في الرادار مفتاح MTS-102 يشغّل موديول MOSFET، وفي الليزر مفتاح MAIN مباشرة.','**المنظمات:** XL4015 رقم 1 على 6.0V للسيرفوات، وXL4015 رقم 2 على 5.0V (الرادار) أو جهد الليزر (الليزر)، وفي الليزر منظم Waveshare 5V للكاميرا.','**مكثفات 100µF** عند موصلات السيرفوات، لامتصاص التيار اللحظي عند بدء الحركة.'],
   ['**3 × 18650 cells** in the holder, connected in series by two links under the holder (B1 and B2).','**BMS board:** the cells on points B−, B1, B2 and B+, and the load from P+ and P−. Charging is from the Type-C port on the board itself.','**PTC fuse:** RUEF500 for the radar and RUEF300 for the laser, soldered on the P+ wire.','**Main switch:** in the radar, an MTS-102 switch drives a MOSFET module; in the laser tower, the MAIN switch directly.','**Regulators:** XL4015 no. 1 at 6.0 V for the servos, and XL4015 no. 2 at 5.0 V (radar) or the laser voltage (laser); in the laser tower, a Waveshare 5 V regulator for the camera.','**100 µF capacitors** at the servo connectors, to absorb the momentary current when motion starts.']);
h2('٧.٢ لماذا 3S وليس 2S','7.2 Why 3S and Not 2S');
p('منظم XL4015 يحتاج جهد دخول أعلى من الخرج بهامش. لخرج 6.0V يحتاج حوالي 8V على الأقل. بطارية 2S تبدأ من 8.4V وتنزل بسرعة تحت هذا الحد، فتضعف السيرفوات وقد يُعاد تشغيل المعالج. بطارية 3S تبقى فوق 9V في معظم منحنى التفريغ، ولا تنزل عن 7.5V إلا عند النفاد.',
  'The XL4015 regulator needs an input voltage higher than the output by a margin. For a 6.0 V output it needs at least about 8 V. A 2S battery starts at 8.4 V and quickly falls below this limit, so the servos weaken and the processor may restart. A 3S battery stays above 9 V over most of the discharge curve and does not drop below 7.5 V until it is depleted.');
h2('٧.٣ ميزانية التيار (تقديرية)','7.3 Current Budget (Estimated)');
p('الأرقام التالية تقدير هندسي للتخطيط، وتُستبدل بقياس فعلي بالأمبيرميتر بعد التجميع. تيار السيرفو بالتشغيل العادي من مواصفات MG996R (بضع مئات المللي أمبير)، والباقي قيم نموذجية.',
  'The following figures are an engineering estimate for planning, to be replaced by actual ammeter measurements after assembly. The servo current in normal operation is from the MG996R specifications (a few hundred milliamps), and the rest are typical values.');
tbl({head:['الحمل','الرادار (واط)','الليزر (واط)'],w:[4026,2500,2500],rows:[
 ['سيرفو الدوران (تشغيل مستمر)','≈3.0','≈2.0'],['سيرفو الميل (متوسط)','≈1.2','≈1.2'],['المعالج مع Wi-Fi','≈1.0','≈1.5 (مع بث الكاميرا)'],['الحساسات / الليزر','≈0.2','≈1.0'],
 ['**المجموع على الحمل**','**≈5.4**','**≈5.7**'],['من البطارية (كفاءة منظمات ≈85%)','≈6.4','≈6.7'],['زمن التشغيل التقريبي','≈5 ساعات','≈5 ساعات']]},
 {head:['Load','Radar (W)','Laser (W)'],w:[4026,2500,2500],rows:[
 ['Rotation servo (continuous operation)','≈3.0','≈2.0'],['Tilt servo (average)','≈1.2','≈1.2'],['Processor with Wi-Fi','≈1.0','≈1.5 (with camera streaming)'],['Sensors / laser','≈0.2','≈1.0'],
 ['**Total at the load**','**≈5.4**','**≈5.7**'],['From the battery (regulator efficiency ≈85%)','≈6.4','≈6.7'],['Approximate run time','≈5 hours','≈5 hours']]});
p('الحساب: 34.6 واط·ساعة ÷ 6.4 واط ≈ 5.4 ساعة للرادار. التشغيل الفعلي غالباً أقل بسبب توقفات السيرفو وتسارعه.','The calculation: 34.6 Wh ÷ 6.4 W ≈ 5.4 hours for the radar. Actual operation is usually less because of servo stops and acceleration.');
h2('٧.٤ الذروة والحماية','7.4 Peak and Protection');
p('أسوأ حالة هي توقف السيرفوين معاً (Stall)، وتيار كل واحد قد يصل 2.5A عند 6V. هذا حوالي 30 واط، أي نحو 3.3A من البطارية عند 10.8V.','The worst case is both servos stalling together, where each may draw up to 2.5 A at 6 V. This is about 30 W, i.e. roughly 3.3 A from the battery at 10.8 V.');
ul(['**الرادار (RUEF500):** يحمل 5A بلا قطع، فيمر التوقف اللحظي بأمان، ويقطع القصر الحقيقي.','**الليزر (RUEF300):** يحمل 3A، فالتوقف المزدوج الطويل قد يقطعه. هذا سلوك مقبول لأنه يعني أن شيئاً علق ميكانيكياً.','**الـBMS:** حماية ثانية من القصر والتفريغ العميق، وحدّ تياره 20A.'],
   ['**Radar (RUEF500):** carries 5 A without tripping, so a momentary stall passes safely, and a real short circuit trips it.','**Laser (RUEF300):** carries 3 A, so a long double stall may trip it. This behavior is acceptable because it means something has jammed mechanically.','**The BMS:** a second protection against short circuit and deep discharge, with a 20 A current limit.']);
h2('٧.٥ قياس جهد البطارية','7.5 Measuring Battery Voltage');
p('مقسّم جهد من 100kΩ و22kΩ ينزل جهد البطارية إلى مدى مدخل ADC في ESP32:','A voltage divider of 100 kΩ and 22 kΩ brings the battery voltage down to the ADC input range of the ESP32:');
eq('e13');
p('عند 12.6V يقرأ المنفذ ≈2.27V، وعند 7.5V يقرأ ≈1.35V. البرنامج يعكس المعادلة، ويُنذر عند 9.6V (3.2V للخلية) قبل أن يقطع الـBMS.',
  'At 12.6 V the pin reads ≈ 2.27 V, and at 7.5 V it reads ≈ 1.35 V. The software inverts the equation and gives a warning at 9.6 V (3.2 V per cell) before the BMS cuts off.');
h2('٧.٦ الشحن','7.6 Charging');
p('الشحن من أي شاحن موبايل 5V على منفذ Type-C الظاهر من لوح الوجه 90°، دون فتح البرج. البورد يرفع الجهد إلى 12.6V، والزمن المتوقع للشحن الكامل 3–4 ساعات (تقدير).',
  'Charging is from any 5 V phone charger on the Type-C port visible on the 90° face plate, without opening the tower. The board raises the voltage to 12.6 V, and the expected time for a full charge is 3–4 hours (an estimate).');

// ---------------- 8
h1('٨. الربط الكهربائي وتوزيع المنافذ','8. Electrical Wiring and Pin Assignment');
p('الربط في كل برج مقسَّم إلى مسار طاقة بسلك ثخين ومسارات إشارة بأسلاك رفيعة، ودليل الربط التفصيلي فيه 34 خطوة للرادار و32 لليزر بأطوال قص محسوبة من النموذج.',
  'The wiring in each tower is divided into a power path with thick wire and signal paths with thin wires. The detailed wiring guide has 34 steps for the radar and 32 for the laser, with cutting lengths calculated from the model.');
h2('٨.١ أنواع الأسلاك وألوانها','8.1 Wire Types and Colors');
tbl({head:['المسار','السلك','اللون'],w:[3400,3400,2226],rows:[
 ['البطارية ← الفيوز ← المفتاح ← المنظمات','سيليكون 18AWG (يتحمل حتى 16A)','أحمر / أسود'],
 ['طاقة السيرفوات واللوحات','18–22AWG','أحمر / أسود'],
 ['إشارات (I²C، Hall، PWM، بوابة MOSFET)','كيبل قوس قزح رفيع + أسلاك دوبونت','أصفر / برتقالي / أبيض / أزرق']]},
 {head:['Path','Wire','Color'],w:[3400,3400,2226],rows:[
 ['Battery → fuse → switch → regulators','18 AWG silicone (carries up to 16 A)','Red / black'],
 ['Servo and board power','18–22 AWG','Red / black'],
 ['Signals (I²C, Hall, PWM, MOSFET gate)','Thin rainbow ribbon cable + Dupont wires','Yellow / orange / white / blue']]});
p('أسلاك الإشارة الرفيعة لا تحمل طاقة السيرفوات أبداً. كل نقطة لحام تُغطى بأنبوب حراري، والحزم تُربط برباطات وتمر من فتحات مخصصة في الطوابق (13×8 مم) ومن فتحة السطح (Ø14 مم).',
  'The thin signal wires never carry servo power. Every solder joint is covered with heat-shrink tubing, and the bundles are tied with cable ties and pass through dedicated openings in the floors (13×8 mm) and the top-surface opening (Ø14 mm).');
h2('٨.٢ منافذ برج الرادار (ESP32-S3 DevKitC-1)','8.2 Radar Tower Pins (ESP32-S3 DevKitC-1)');
tbl({head:['الوظيفة','المنفذ','ملاحظة'],w:[3800,2000,3226],rows:[
 ['سيرفو الدوران (PWM)','GPIO5','50Hz'],['سيرفو الميل (PWM)','GPIO15','50Hz'],['VL53L1X — SDA / SCL','GPIO8 / GPIO9','ناقل I²C'],['VL53L1X — XSHUT / INT','GPIO6 / GPIO7','إعادة تشغيل / جاهزية القراءة'],['VL53L1X — VIN','3V3','من اللوحة'],['حساس Hall (OUT)','GPIO4','مقاومة رفع داخلية'],['جهد البطارية (ADC)','GPIO1','عبر مقسّم 100k/22k'],['تغذية اللوحة','5V / GND','من XL4015 رقم 2']]},
 {head:['Function','Pin','Note'],w:[3800,2000,3226],rows:[
 ['Rotation servo (PWM)','GPIO5','50 Hz'],['Tilt servo (PWM)','GPIO15','50 Hz'],['VL53L1X — SDA / SCL','GPIO8 / GPIO9','I²C bus'],['VL53L1X — XSHUT / INT','GPIO6 / GPIO7','Reset / reading ready'],['VL53L1X — VIN','3V3','From the board'],['Hall sensor (OUT)','GPIO4','Internal pull-up resistor'],['Battery voltage (ADC)','GPIO1','Through the 100k/22k divider'],['Board power','5V / GND','From XL4015 no. 2']]});
h2('٨.٣ منافذ برج الليزر (ESP32-S3-CAM)','8.3 Laser Tower Pins (ESP32-S3-CAM)');
tbl({head:['الوظيفة','المنفذ','ملاحظة'],w:[3800,2000,3226],rows:[
 ['سيرفو الدوران (PWM)','GPIO1','50Hz'],['سيرفو الميل (PWM)','GPIO14','50Hz'],['بوابة MOSFET الليزر (TRIG)','GPIO21','مقاومة سحب 10kΩ للأرضي'],['حساس Hall (OUT)','GPIO2','مقاومة رفع داخلية'],['تغذية اللوحة','5V / GND','من منظم Waveshare']]},
 {head:['Function','Pin','Note'],w:[3800,2000,3226],rows:[
 ['Rotation servo (PWM)','GPIO1','50 Hz'],['Tilt servo (PWM)','GPIO14','50 Hz'],['Laser MOSFET gate (TRIG)','GPIO21','10 kΩ pull-down to ground'],['Hall sensor (OUT)','GPIO2','Internal pull-up resistor'],['Board power','5V / GND','From the Waveshare regulator']]});
p('منافذ لوحة الكاميرا مقترحة، ويجب مطابقتها مع مخطط اللوحة المشتراة لأن بعضها قد يكون محجوزاً للكاميرا.','The camera board pins are proposed and must be matched against the schematic of the purchased board, because some of them may be reserved for the camera.');
h2('٨.٤ قواعد الربط','8.4 Wiring Rules');
ol(['البطاريات **خارج الهولدر** طوال وقت الربط.','اضبط جهد المنظمات بالملتيميتر **قبل** ربط أي لوحة أو سيرفو.','كل الأرضيات (GND) مشتركة في نقطة واحدة بالطابق 1.','أسلاك الرأس تمر كلها من المحور المجوّف بمساحة تعبئة لا تتجاوز نحو 30%، حتى يبقى الميل سهلاً.','الفحص الأول بالتسلسل: الجهود بدون حمل، ثم اللوحة، ثم الحساسات، ثم السيرفوات.'],
   ['Keep the batteries **out of the holder** for the entire time of wiring.','Set the regulator voltages with a multimeter **before** connecting any board or servo.','All grounds (GND) are common at a single point on floor 1.','All head wires pass through the hollow axle with a fill area not exceeding about 30%, so that tilting stays easy.','The first test is done in sequence: voltages with no load, then the board, then the sensors, then the servos.']);

// ---------------- 9
h1('٩. معمارية البرمجيات والاتصال','9. Software and Communication Architecture');
p('البرمجيات ثلاثة برامج منفصلة تتكلم برسائل صغيرة عبر Wi-Fi: برنامج ثابت في كل برج، وبرنامج Python في الحقيبة. ما يلي هو التصميم المقترح، ولم تُكتب البرامج بعد.',
  'The software is three separate programs that talk through small messages over Wi-Fi: a firmware in each tower, and a Python program in the case. What follows is the proposed design; the programs have not yet been written.');
h2('٩.١ الشبكة (مقترح)','9.1 The Network (Proposed)');
ul(['الـ Raspberry Pi يعمل **نقطة وصول Wi-Fi** خاصة بالمنظومة، والبرجان يتصلان بها بعناوين IP ثابتة. هذا يلغي الاعتماد على شبكة القاعة.','**UDP** للقراءات والأوامر: زمن وصول قصير، وفقدان رسالة واحدة لا يضر لأن التالية تصل بعد 20–40 م.ث.','**بث الكاميرا** من برج الليزر إلى الحقيبة بصيغة MJPEG عبر HTTP.','كل رسالة تحمل رقماً تسلسلياً وختماً زمنياً، وكل برج يرسل نبضة حياة (Heartbeat) 5 مرات بالثانية.'],
   ['The Raspberry Pi acts as a dedicated **Wi-Fi access point** for the system, and the two towers connect to it with fixed IP addresses. This removes any dependence on the hall\'s network.','**UDP** for readings and commands: short latency, and losing a single message does no harm because the next arrives 20–40 ms later.','**Camera streaming** from the laser tower to the case in MJPEG format over HTTP.','Every message carries a sequence number and a timestamp, and each tower sends a heartbeat 5 times per second.']);
h2('٩.٢ الرسائل (JSON)','9.2 Messages (JSON)');
tbl({head:['من ← إلى','المعنى','مثال'],w:[2000,2500,4526],rows:[
 ['الرادار ← الحقيبة','قراءة واحدة','{"from":"radar","pan":68.2,"tilt":3.5,"dist_mm":1612}'],
 ['الحقيبة ← الليزر','وجّه على زاوية','{"cmd":"aim","pan":104.7,"tilt":2.4}'],
 ['الحقيبة ← الليزر','شغّل الليزر (يُنفذ فقط مع ARM)','{"cmd":"laser","on":true}'],
 ['الليزر ← الحقيبة','حالة البرج','{"from":"laser","pan":104.6,"tilt":2.4,"armed":true}']]},
 {head:['From → To','Meaning','Example'],w:[2000,2500,4526],rows:[
 ['Radar → Case','One reading','{"from":"radar","pan":68.2,"tilt":3.5,"dist_mm":1612}'],
 ['Case → Laser','Aim at an angle','{"cmd":"aim","pan":104.7,"tilt":2.4}'],
 ['Case → Laser','Turn the laser on (executed only with ARM)','{"cmd":"laser","on":true}'],
 ['Laser → Case','Tower status','{"from":"laser","pan":104.6,"tilt":2.4,"armed":true}']]});
h2('٩.٣ البرنامج الثابت لبرج الرادار','9.3 Radar Tower Firmware');
p('المعالج ثنائي النواة، فيُقسَّم العمل على مهام FreeRTOS: النواة 0 للـ Wi-Fi، والنواة 1 لحلقة التحكم.','The processor is dual-core, so the work is divided into FreeRTOS tasks: core 0 for Wi-Fi and core 1 for the control loop.');
tbl({head:['المهمة','العمل','التردد'],w:[2300,4726,2000],rows:[
 ['مقاطعة Hall','تسجيل زمن الصفر ومعايرة سرعة الدوران','عند كل مرور'],
 ['تحكم الحركة','نبضة الدوران وزاوية الميل حسب نمط المسح','50 مرة/ث'],
 ['القياس','قراءة VL53L1X عبر I²C عند إشارة INT','حتى 50 مرة/ث'],
 ['الإرسال','رسالة UDP بالزاويتين والمسافة','مع كل قراءة صالحة'],
 ['المراقبة','جهد البطارية + نبضة الحياة','1 مرة/ث']]},
 {head:['Task','Work','Rate'],w:[2300,4726,2000],rows:[
 ['Hall interrupt','Record the zero time and calibrate rotation speed','On every pass'],
 ['Motion control','Rotation pulse and tilt angle according to the scan mode','50 times/s'],
 ['Measurement','Read the VL53L1X over I²C on the INT signal','Up to 50 times/s'],
 ['Transmission','A UDP message with the two angles and the distance','With every valid reading'],
 ['Monitoring','Battery voltage + heartbeat','1 time/s']]});
p('أنماط المسح: مسح كامل (دوران مستمر مع تغيير الميل كل دورة)، ومسح قطاعي بعد الكشف (ذهاب وإياب ±15° حول آخر اتجاه للهدف).','Scan modes: a full scan (continuous rotation with the tilt changing every revolution), and a sector scan after detection (back and forth ±15° around the last direction of the target).');
h2('٩.٤ البرنامج الثابت لبرج الليزر','9.4 Laser Tower Firmware');
ul(['**التوجيه:** الميل مطلق (سيرفو عادي)، أما الدوران فحلقة تحكم على الزاوية المقدّرة: السرعة تتناسب مع الخطأ، والزاوية تتصحح عند كل مرور بالمغناطيس.','**الكاميرا:** خادم MJPEG بدقة منخفضة لسرعة الإطارات.','**بوابة الليزر:** المنفذ GPIO21 يرتفع فقط إذا تحققت كل الشروط: أمر تشغيل صالح، وخطأ توجيه أقل من حد، وآخر رسالة من الحقيبة أحدث من 500 م.ث.','**الفشل الآمن:** انقطاع الاتصال أو إعادة التشغيل = ليزر مطفأ ودوران متوقف.'],
   ['**Aiming:** tilt is absolute (standard servo), while rotation is a control loop on the estimated angle: speed is proportional to the error, and the angle is corrected at every pass of the magnet.','**Camera:** an MJPEG server at low resolution for frame rate.','**Laser gate:** pin GPIO21 goes high only if all conditions are met: a valid turn-on command, an aiming error below a limit, and the last message from the case newer than 500 ms.','**Fail-safe:** loss of connection or a restart = laser off and rotation stopped.']);
h2('٩.٥ برنامج الحقيبة (Raspberry Pi)','9.5 Case Program (Raspberry Pi)');
ol(['**الاستقبال:** يستمع لرسائل البرجين ويرمي القراءات غير المنطقية (خارج المدى أو من الجدران المعروفة).','**التحويل:** يحوّل كل قراءة إلى نقطة (x, y, z) في إحداثيات القاعة (القسم ١٠).','**التتبع:** يحفظ موقعاً وسرعة مقدّري للهدف، ويتنبأ بموقعه بعد زمن التأخير.','**التوجيه:** يحسب زاويتي برج الليزر ويرسلهما.','**المشرف الأمني:** يطفئ الليزر إذا خرج الهدف من المنطقة المسموحة أو ارتفع فوق حد الارتفاع، أو إذا انقطعت القراءات.','**الواجهة:** شاشة رادار من فوق، وصورة الكاميرا، وحالة كل برج، وسجل لكل الأحداث.'],
   ['**Receiving:** listens to the messages of the two towers and discards illogical readings (out of range or from known walls).','**Conversion:** converts each reading into a point (x, y, z) in hall coordinates (Section 10).','**Tracking:** keeps an estimated position and velocity of the target, and predicts its position after the delay time.','**Aiming:** computes the two laser-tower angles and sends them.','**Safety supervisor:** turns the laser off if the target leaves the permitted zone or rises above the height limit, or if the readings stop.','**Interface:** a top-down radar screen, the camera image, the status of each tower, and a log of all events.']);
h2('٩.٦ حالات المنظومة','9.6 System States');
tbl({head:['الحالة','ماذا يحدث','الانتقال'],w:[1700,4300,3026],rows:[
 ['استعداد','الأبراج تدور حتى تجد المغناطيس (الصفر)','← مسح'],
 ['مسح','الرادار يدور 360°','قراءة داخل المنطقة ← كشف'],
 ['كشف / تتبع','مسح قطاعي، والليزر يتوجّه وهو مطفأ','ARM مفعّل ← تأشير'],
 ['تأشير','الليزر شغّال ويلحق الهدف','انقطاع القراءات أو أمر إيقاف ← إطفاء'],
 ['إطفاء','الليزر OFF، العودة للمسح','← مسح']]},
 {head:['State','What happens','Transition'],w:[1700,4300,3026],rows:[
 ['Standby','The towers rotate until they find the magnet (zero)','→ Scan'],
 ['Scan','The radar rotates 360°','Reading inside the zone → Detect'],
 ['Detect / Track','Sector scan, and the laser aims while off','ARM enabled → Mark'],
 ['Mark','The laser is on and follows the target','Readings lost or stop command → Shutdown'],
 ['Shutdown','Laser OFF, return to scanning','→ Scan']]});

// ---------------- 10
h1('١٠. الرياضيات والخوارزميات','10. Mathematics and Algorithms');
p('كل ما يفعله النظام يرجع إلى أربع عمليات حسابية: معرفة زاوية الدوران بدون حساس زاوية، وتحويل القراءة إلى نقطة في الغرفة، وحساب زاويتي الليزر، والتنبؤ بحركة الدرون.','Everything the system does comes down to four computations: knowing the rotation angle without an angle sensor, converting a reading into a point in the room, computing the two laser angles, and predicting the drone\'s motion.');
h2('١٠.١ إطار الإحداثيات','10.1 Coordinate Frame');
p('نختار نقطة أصل في أرض الغرفة، ومحور x باتجاه ثابت (مثلاً من برج الرادار نحو برج الليزر)، وz للأعلى. يُقاس موقع كل برج بشريط قياس مرة واحدة عند التنصيب:','We choose an origin on the room floor, an x-axis in a fixed direction (for example from the radar tower toward the laser tower), and z pointing up. The position of each tower is measured once with a tape measure at installation:');
ul(['برج الرادار: محور ميله عند (x_R, y_R, z_R)، حيث z_R ≈ 200 مم فوق قاعدة البرج.','برج الليزر: محور ميله عند (x_L, y_L, z_L).','زاوية الصفر لكل برج (موقع المغناطيس) تُقاس كزاوية θ₀ في إطار الغرفة.'],
   ['Radar tower: its tilt axis at (x_R, y_R, z_R), where z_R ≈ 200 mm above the tower base.','Laser tower: its tilt axis at (x_L, y_L, z_L).','The zero angle of each tower (magnet position) is measured as an angle θ₀ in the room frame.']);
h2('١٠.٢ زاوية الدوران بالحساب الميت (Dead Reckoning)','10.2 Rotation Angle by Dead Reckoning');
p('السيرفو المستمر لا يعرف زاويته، فنحسبها من الزمن. عند كل مرور بالمغناطيس يسجّل البرنامج الزمن، ومن فرق مرورين متتاليين نعرف السرعة الفعلية:','A continuous servo does not know its angle, so we compute it from time. At every pass of the magnet the program records the time, and from the difference between two consecutive passes we know the actual speed:');
eq('e2');
p('ثم تكون الزاوية في أي لحظة t بعد آخر مرور:','Then the angle at any instant t after the last pass is:');
eq('e3');
p('مثال: إذا استغرقت الدورة 4.0 ثانية فإن ω = 90°/ث، وبعد 1.2 ثانية من المرور تكون الزاوية θ₀ + 108°. الخطأ يتراكم مع الزمن ويُصفَّر عند كل مرور، لذلك أقصى خطأ يكون قبل المرور التالي مباشرة.',
  'Example: if a revolution takes 4.0 seconds then ω = 90°/s, and 1.2 seconds after the pass the angle is θ₀ + 108°. The error accumulates with time and is zeroed at every pass, so the maximum error occurs just before the next pass.');
h2('١٠.٣ من قراءة الرادار إلى نقطة في الغرفة','10.3 From a Radar Reading to a Point in the Room');
p('القراءة الواحدة = زاوية دوران φ، وزاوية ميل α، ومسافة d. التحويل من الإحداثيات الكروية إلى الديكارتية:','One reading = a rotation angle φ, a tilt angle α, and a distance d. The conversion from spherical to Cartesian coordinates:');
eq('e4','e5','e6');
p('مثال: d = 1612 مم، φ = 68.2°، α = 3.5° ← الإزاحة عن البرج تقريباً (597, 1494, 98) مم.','Example: d = 1612 mm, φ = 68.2°, α = 3.5° → the displacement from the tower is approximately (597, 1494, 98) mm.');
p('الحساس يقيس أقرب سطح داخل مخروطه، أي حافة الدرون وليس مركزه. لذلك يُضاف تصحيح على امتداد الشعاع بنحو 0.7 من نصف قطر الدرون r:','The sensor measures the nearest surface inside its cone, i.e. the edge of the drone, not its center. A correction is therefore added along the beam of about 0.7 of the drone radius r:');
eq('e7');
h2('١٠.٤ زاويتا برج الليزر','10.4 The Two Laser Tower Angles');
p('بعد معرفة موقع الهدف (x_T, y_T, z_T) نحسب الفرق عن محور برج الليزر:','Once the target position (x_T, y_T, z_T) is known, we compute the difference from the laser tower axis:');
eq('e8');
p('زاوية الدوران:','Rotation angle:');
eq('e9');
p('فوهة الليزر مرفوعة 40 مم فوق محور الميل، فلو وجّهنا المحور نحو الهدف لمرّ الشعاع فوقه. التصحيح:','The laser muzzle is raised 40 mm above the tilt axis, so if we pointed the axis at the target the beam would pass above it. The correction:');
eq('e10');
p('على 2 م يكون التصحيح ≈ 1.15°، وعلى 3 م ≈ 0.76°. صغير لكنه يساوي إزاحة 40 مم على الهدف إن أُهمل.','At 2 m the correction is ≈ 1.15°, and at 3 m ≈ 0.76°. It is small, but if neglected it equals a 40 mm offset on the target.');
h2('١٠.٥ التتبع والتنبؤ','10.5 Tracking and Prediction');
p('الرادار يرى الدرون كل بضع عشرات من الملي ثانية فقط، وبين القراءة وتحرك الليزر تأخير (اتصال + حركة السيرفو). لذلك نتنبأ بالمكان بدل التوجيه إلى آخر مكان معروف:','The radar sees the drone only every few tens of milliseconds, and between the reading and the laser moving there is a delay (communication + servo motion). We therefore predict the position instead of aiming at the last known one:');
ol(['**سرعة منعّمة:** متوسط متحرك أُسّي على الفرق بين نقطتين:','**تنبؤ:** الموقع بعد زمن التقدم τ ≈ 0.6 ث:','**مسح قطاعي:** بعد الكشف يمسح الرادار ±14° حول اتجاه التنبؤ بدل الدوران الكامل، فيزيد معدل القراءات على الهدف عدة مرات.','**حدود الحركة:** الأوامر تُقصّ بسرعة 90°/ث للدوران و60°/ث للميل، حتى لا تقفز السيرفوات وتهز البرج.','**شرط الإطلاق:** يُسمح بتشغيل الليزر فقط إذا كان خطأ التوجيه أقل من 1° ومفتاح ARM مفعّلاً.'],
   ['**Smoothed velocity:** an exponential moving average over the difference between two points:','**Prediction:** the position after the lead time τ ≈ 0.6 s:','**Sector scan:** after detection the radar scans ±14° around the predicted direction instead of rotating fully, which multiplies the rate of readings on the target several times.','**Motion limits:** commands are clipped to a speed of 90°/s for rotation and 60°/s for tilt, so the servos do not jump and shake the tower.','**Firing condition:** the laser is allowed to turn on only if the aiming error is less than 1° and the ARM switch is enabled.']);
eq('e11','e12');
p('في مرحلة لاحقة يمكن استبدال الخطوتين 1 و2 بمرشح كالمان (Kalman Filter)، الذي يدمج القياس والتنبؤ بأوزان تتبع دقة كل منهما.','At a later stage, steps 1 and 2 can be replaced with a Kalman filter, which combines measurement and prediction with weights that follow the accuracy of each.');
h2('١٠.٦ ميزانية الخطأ (تقديرية)','10.6 Error Budget (Estimated)');
tbl({head:['المصدر','المقدار التقريبي','الأثر على 2.5 م'],w:[3200,2800,3026],rows:[
 ['دقة مسافة VL53L1X','±20–25 مم','±25 مم على امتداد الشعاع'],
 ['عرض مخروط الحساس (27°، أو 15° مع ROI)','نصف العرض 7.5–13.5°','عدم يقين جانبي كبير، يُخفَّض بالمسح القطاعي ومتوسط القراءات'],
 ['زاوية الدوران بالحساب الميت','1–3° قبل المرور التالي','45–130 مم'],
 ['دقة سيرفو الميل وخلوصه','±1°','±45 مم'],
 ['تأخير الاتصال (UDP)','10–30 م.ث','يعوّضه التنبؤ']]},
 {head:['Source','Approximate magnitude','Effect at 2.5 m'],w:[3200,2800,3026],rows:[
 ['VL53L1X distance accuracy','±20–25 mm','±25 mm along the beam'],
 ['Sensor cone width (27°, or 15° with ROI)','Half-width 7.5–13.5°','Large lateral uncertainty, reduced by sector scanning and averaging readings'],
 ['Rotation angle by dead reckoning','1–3° before the next pass','45–130 mm'],
 ['Tilt servo accuracy and backlash','±1°','±45 mm'],
 ['Communication delay (UDP)','10–30 ms','Compensated by prediction']]});
p('**الخلاصة الرياضية:** أكبر مصدرين للخطأ هما **عرض مخروط الحساس** و**تراكم خطأ الحساب الميت**. لهذا أُدرج المسح القطاعي وإعادة المعايرة عند كل مرور، وهما أول ما يُحسَّن في الإصدار القادم (القسم ١٤).',
  '**Mathematical conclusion:** the two largest sources of error are the **sensor cone width** and the **accumulated dead-reckoning error**. For this reason sector scanning and recalibration at every pass were included, and they are the first things to be improved in the next release (Section 14).');

// ---------------- 11
h1('١١. السلامة','11. Safety');
p('في المشروع ثلاثة مصادر خطر: الليزر وبطاريات الليثيوم والدرون. التصميم يضع لكل واحد طبقتين حماية على الأقل، بحيث لا يكفي خطأ واحد لإحداث ضرر.','The project has three sources of hazard: the laser, the lithium batteries and the drone. The design puts at least two layers of protection on each, so that a single mistake is not enough to cause harm.');
h2('١١.١ الليزر','11.1 The Laser');
p('الليزر أخضر 520nm بقدرة 10mW، وهذا يضعه في الفئة 3B (بين 5 و500mW). الفئة 3B تؤذي العين من النظر المباشر للشعاع أو لانعكاسه عن سطح لامع، حتى لو كانت النظرة قصيرة. لهذا تُعامل كل أوامر الليزر في النظام كأوامر خطرة.',
  'The laser is a 520 nm green laser rated at 10 mW, which places it in Class 3B (between 5 and 500 mW). Class 3B harms the eye through direct viewing of the beam or its reflection from a shiny surface, even if the glance is brief. For this reason all laser commands in the system are treated as dangerous commands.');
p('طبقات الحماية في التصميم:','Protection layers in the design:');
tbl({head:['الطبقة','النوع','ما تفعله'],w:[2800,1400,4826],rows:[
 ['مفتاح ARM','عتادي','يقطع تغذية الليزر نفسها. بدونه لا يشتغل الليزر مهما أرسل البرنامج'],
 ['مقاومة سحب 10kΩ على بوابة MOSFET','عتادي','الليزر مطفأ افتراضياً عند الإقلاع أو إذا انفصل سلك الإشارة'],
 ['شرط البرنامج الثابت','برمجي','يشغّل الليزر فقط مع أمر صالح وحديث وخطأ توجيه صغير'],
 ['مهلة الاتصال 500 م.ث','برمجي','انقطاع الشبكة يطفئ الليزر تلقائياً'],
 ['حدود المنطقة والارتفاع في الحقيبة','برمجي','يمنع التوجيه نحو مستوى العين أو خارج المنطقة المسموحة']]},
 {head:['Layer','Type','What it does'],w:[2800,1400,4826],rows:[
 ['ARM switch','Hardware','Cuts the laser\'s own power supply. Without it the laser does not operate whatever the software sends'],
 ['10 kΩ pull-down resistor on the MOSFET gate','Hardware','The laser is off by default at boot or if the signal wire disconnects'],
 ['Firmware condition','Software','Turns the laser on only with a valid, recent command and a small aiming error'],
 ['500 ms connection timeout','Software','A network outage turns the laser off automatically'],
 ['Zone and height limits in the case','Software','Prevents aiming toward eye level or outside the permitted zone']]});
p('قواعد التشغيل:','Operating rules:');
ol(['نظارات حماية مخصصة لطول الموجة 520–532nm لكل من في الغرفة، وكثافتها البصرية OD4 أو أعلى.','غرفة مغلقة بلا نوافذ مكشوفة، ومن غير مرايا أو أسطح لامعة في مسار الشعاع.','الدرون يطير منخفضاً، والشعاع لا يصعد أبداً إلى مستوى رؤوس الحاضرين.','لا أحد يقف في المنطقة خلف الدرون على امتداد الشعاع.','مفتاح ARM يبقى مطفأً إلا وقت التجربة الفعلية، ويُطفأ قبل أي اقتراب من البرج.','لا يُستخدم الليزر خارج الغرفة أبداً، ولا يُوجّه نحو طائرات أو مركبات أو أشخاص. توجيه الليزر نحو الطائرات مخالفة قانونية في دول كثيرة.'],
   ['Protective goggles specified for the 520–532 nm wavelength for everyone in the room, with an optical density of OD4 or higher.','A closed room with no exposed windows, and no mirrors or shiny surfaces in the beam path.','The drone flies low, and the beam never rises to the level of the attendees\' heads.','No one stands in the area behind the drone along the beam.','The ARM switch stays off except during the actual experiment, and is turned off before any approach to the tower.','The laser is never used outside the room, and is never aimed at aircraft, vehicles or people. Aiming a laser at aircraft is a legal violation in many countries.']);
h2('١١.٢ بطاريات الليثيوم','11.2 Lithium Batteries');
ul(['خلايا EVE أصلية من نفس الدفعة، بنفس الجهد قبل التركيب (الفرق أقل من 0.05V).','الـBMS يحمي من الشحن الزائد والتفريغ العميق والقصر، والفيوز PTC طبقة ثانية قبله.','الشحن يكون تحت المراقبة، على سطح غير قابل للاشتعال، وليس طوال الليل.','أي خلية منتفخة أو تسخن أثناء الشحن أو مخدوشة الغلاف تُستبعد فوراً.','عند النقل تُخرج الخلايا من الهولدر أو يُطفأ المفتاح الرئيسي.'],
   ['Genuine EVE cells from the same batch, with the same voltage before installation (difference under 0.05 V).','The BMS protects against overcharge, deep discharge and short circuit, and the PTC fuse is a second layer before it.','Charging is done under supervision, on a non-flammable surface, and not overnight.','Any swollen cell, or one that heats up during charging or has a scratched wrapper, is discarded immediately.','During transport the cells are removed from the holder or the main switch is turned off.']);
h2('١١.٣ الدرون','11.3 The Drone');
ul(['المراوح محمية بإطارات (Prop Guards) أثناء التجارب.','منطقة طيران محددة على الأرض، ولا أحد داخلها أثناء الطيران.','الدرون يُشغَّل يدوياً من الطيار، والنظام **يرصد فقط** ولا يتحكم بالدرون.','ارتفاع التجربة صغير (أقل من 1.5 م) ويُفضَّل الطيران على وضع ثبات الارتفاع.'],
   ['The propellers are protected with prop guards during experiments.','A defined flight zone on the ground, with no one inside it during flight.','The drone is operated manually by the pilot, and the system **only observes** and does not control the drone.','The experiment altitude is low (under 1.5 m) and flying in altitude-hold mode is preferred.']);
h2('١١.٤ الأمان الميكانيكي','11.4 Mechanical Safety');
ul(['البرج يدور 360° بلا حد، فتُبعد الأيدي والأسلاك المتدلية عن الجسم أثناء التشغيل.','سيرفو MG996R عزمه 11 kgf·cm، ويكفي لقرص الأصابع بين الرأس والحامل.','القاعدة عريضة (148 مم) لمنع انقلاب البرج عند التسارع.'],
   ['The tower rotates 360° without limit, so hands and dangling wires are kept away from the body during operation.','The MG996R servo has a torque of 11 kgf·cm, enough to pinch fingers between the head and the holder.','The base is wide (148 mm) to prevent the tower from tipping during acceleration.']);

// ---------------- 12
h1('١٢. الاختبار والتحقق','12. Testing and Verification');
p('التحقق على مرحلتين: فحوصات رقمية على النموذج قبل الطباعة (منجزة)، وخطة اختبار على الطاولة بعد التجميع (قادمة).','Verification is in two stages: numerical checks on the model before printing (completed), and a bench test plan after assembly (upcoming).');
h2('١٢.١ فحوصات النموذج (منجزة)','12.1 Model Checks (Completed)');
tbl({head:['الفحص','الطريقة','النتيجة'],w:[2200,3900,2926],rows:[
 ['التداخل بين القطع','سكربت verify.py يفحص كل زوج من القطع المطبوعة والقطع الجاهزة','0 تداخل في البرجين'],
 ['البراغي والصواميل','كل برغي يجب أن يدخل ثقبه، وطرفه في جيب صامولة فارغ','0 مشكلة؛ 54 برغي للرادار و58 لليزر بالنموذج الكامل'],
 ['مدى حركة الرأس','تدوير الرأس من −30° إلى +60° بخطوات صغيرة وفحص الاصطدام','لا اصطدام مع الحامل أو الأغطية'],
 ['القطع الإلكترونية داخل الجسم','فحص كل قطعة (لوحات، منظمات، هولدر، BMS) مقابل الجسم المطبوع','0 تداخل'],
 ['مسارات الأسلاك','عيّنات على طول كل سلك مقابل القطع المطبوعة','الليزر 0؛ الرادار 12 نقطة كلها عند دخول السلك لموصله، وهذا طبيعي'],
 ['ارتفاع الأبراج','قياس من النموذج المجمّع','الرادار ≈ 224 مم، الليزر ≈ 250 مم']]},
 {head:['Check','Method','Result'],w:[2200,3900,2926],rows:[
 ['Part interference','The verify.py script checks every pair of printed and ready-made parts','0 interference in both towers'],
 ['Screws and nuts','Every screw must enter its hole, with its tip in an empty nut pocket','0 problems; 54 screws for the radar and 58 for the laser in the full model'],
 ['Head motion range','Rotating the head from −30° to +60° in small steps and checking for collision','No collision with the holder or covers'],
 ['Electronic parts inside the body','Checking every part (boards, regulators, holder, BMS) against the printed body','0 interference'],
 ['Wire paths','Samples along every wire against the printed parts','Laser 0; radar 12 points, all where the wire enters its connector, which is normal'],
 ['Tower height','Measured from the assembled model','Radar ≈ 224 mm, laser ≈ 250 mm']]});
h2('١٢.٢ خطة الاختبار بعد التجميع','12.2 Post-Assembly Test Plan');
p('كل مرحلة لها معيار نجاح واضح، ولا يُنتقل للتالية قبل نجاحها:','Each stage has a clear pass criterion, and the next is not started before it passes:');
tbl({head:['#','الاختبار','الأداة','معيار النجاح'],w:[500,3100,2300,3126],rows:[
 ['1','جهود المنظمات بلا حمل','ملتيمتر','6.0V ±0.1 و5.0V ±0.1'],
 ['2','تيار الخمول بعد تشغيل اللوحة','أمبيرميتر','أقل من 300mA من البطارية'],
 ['3','قراءة جهد البطارية من ESP32','مقارنة بالملتيمتر','فرق أقل من 0.1V'],
 ['4','حساس Hall','تدوير البرج يدوياً','نبضة واحدة نظيفة لكل دورة'],
 ['5','سرعة الدوران','زمن 10 دورات','تباين بين الدورات أقل من 3%'],
 ['6','دقة زاوية الدوران','التوقف عند 90° و180° وقياس بالمنقلة','خطأ أقل من 3°'],
 ['7','VL53L1X على طاولة','جدار على 0.5 و1 و2 و3 م','خطأ أقل من ±30 مم'],
 ['8','الاتصال','10 دقائق إرسال مستمر','فقدان رسائل أقل من 2%'],
 ['9','بوابة الليزر **بدون ليزر**','LED بمكان الليزر + فصل Wi-Fi','ينطفئ خلال 500 م.ث'],
 ['10','ARM','ARM مطفأ + أمر تشغيل','لا جهد على طرفي الليزر'],
 ['11','دقة التوجيه','هدف ورقي ثابت على 2 م','النقطة داخل دائرة قطرها 10 سم'],
 ['12','التتبع','درون معلّق بخيط أو يتحرك ببطء','الإصابة في أكثر من 60% من الوقت']]},
 {head:['#','Test','Tool','Pass criterion'],w:[500,3100,2300,3126],rows:[
 ['1','Regulator voltages with no load','Multimeter','6.0 V ±0.1 and 5.0 V ±0.1'],
 ['2','Idle current after powering the board','Ammeter','Under 300 mA from the battery'],
 ['3','Battery voltage reading from the ESP32','Compare with multimeter','Difference under 0.1 V'],
 ['4','Hall sensor','Rotate the tower by hand','One clean pulse per revolution'],
 ['5','Rotation speed','Time 10 revolutions','Variation between revolutions under 3%'],
 ['6','Rotation angle accuracy','Stop at 90° and 180° and measure with a protractor','Error under 3°'],
 ['7','VL53L1X on a bench','A wall at 0.5, 1, 2 and 3 m','Error under ±30 mm'],
 ['8','Communication','10 minutes of continuous transmission','Message loss under 2%'],
 ['9','Laser gate **without a laser**','LED in place of the laser + Wi-Fi disconnect','Turns off within 500 ms'],
 ['10','ARM','ARM off + a turn-on command','No voltage across the laser terminals'],
 ['11','Aiming accuracy','Fixed paper target at 2 m','The spot is inside a 10 cm circle'],
 ['12','Tracking','A drone hung on a string or moving slowly','A hit more than 60% of the time']]});
p('الاختبارات 9 و10 تُجرى قبل تركيب الليزر الحقيقي. الاختبار 11 يحتاج نظارات الحماية، ومنطقة الهدف يجب أن تكون خالية.','Tests 9 and 10 are performed before installing the real laser. Test 11 requires the protective goggles, and the target area must be clear.');
h2('١٢.٣ تسجيل النتائج','12.3 Recording Results');
p('برنامج الحقيبة يسجّل كل قراءة وكل أمر مع الزمن في ملف CSV. هذا يسمح بإعادة رسم أي تجربة بعدها، ومقارنة المسار المقدّر بالمسار الفعلي، وحساب نسبة الإصابة بدقة بدل التقدير بالعين.',
  'The case program records every reading and every command with its time in a CSV file. This makes it possible to replay any experiment afterwards, compare the estimated path with the actual path, and compute the hit rate accurately instead of estimating by eye.');

// ---------------- 13
h1('١٣. القطع','13. Parts');
h2('١٣.١ القطع لكل برج','13.1 Parts per Tower');
tbl({head:['الفئة','برج الرادار','برج الليزر'],w:[1800,3800,3426],rows:[
 ['المعالج','ESP32-S3 DevKitC-1','ESP32-S3-CAM'],
 ['الحساس / المؤثر','VL53L1X','ليزر أخضر 520nm 10mW + MOSFET'],
 ['الدوران','MG996R مستمر 360°','MG996R مستمر 360°'],
 ['الميل','MG996R','MG996R'],
 ['الصفر','A3144 + مغناطيس 5×5','A3144 + مغناطيس 5×5'],
 ['البطارية','EVE INR18650-33V × 3 + هولدر + BMS #F11','نفس الشيء'],
 ['الحماية','PTC RUEF500','PTC RUEF300'],
 ['المنظمات','XL4015 × 2','XL4015 × 2 + Waveshare 5V'],
 ['المفاتيح','MTS-102 + موديول MOSFET','MAIN MTS-102 + ARM SPDT'],
 ['التثبيت','24 عمود نايلون M3 بطول 20 مم + براغي وصواميل نايلون','نفس الشيء'],
 ['القطع المطبوعة','22 قطعة','24 قطعة']]},
 {head:['Category','Radar tower','Laser tower'],w:[1800,3800,3426],rows:[
 ['Processor','ESP32-S3 DevKitC-1','ESP32-S3-CAM'],
 ['Sensor / actuator','VL53L1X','520 nm 10 mW green laser + MOSFET'],
 ['Rotation','MG996R continuous 360°','MG996R continuous 360°'],
 ['Tilt','MG996R','MG996R'],
 ['Zero reference','A3144 + 5×5 magnet','A3144 + 5×5 magnet'],
 ['Battery','EVE INR18650-33V × 3 + holder + BMS #F11','Same'],
 ['Protection','PTC RUEF500','PTC RUEF300'],
 ['Regulators','XL4015 × 2','XL4015 × 2 + Waveshare 5 V'],
 ['Switches','MTS-102 + MOSFET module','MAIN MTS-102 + ARM SPDT'],
 ['Fastening','24 M3 nylon standoffs of 20 mm + nylon screws and nuts','Same'],
 ['Printed parts','22 parts','24 parts']]});
h2('١٣.٢ الطباعة','13.2 Printing');
p('القطع المطبوعة من PLA أو PETG. PETG أفضل للأجزاء القريبة من المنظمات لأنه يتحمل حرارة أعلى. الملفات جاهزة لكل برج في حزمة منفصلة، بالقياس الحقيقي بالمليمتر.',
  'The printed parts are made from PLA or PETG. PETG is better for the parts near the regulators because it tolerates higher temperatures. The files are ready for each tower in a separate package, at true size in millimeters.');

// ---------------- 14
h1('١٤. القيود والتطوير المستقبلي','14. Limitations and Future Development');
h2('١٤.١ القيود الحالية','14.1 Current Limitations');
tbl({head:['القيد','السبب','الأثر'],w:[2000,3300,3726],rows:[
 ['مدى VL53L1X محدود','حساس ToF صغير، مداه الأقصى 4 م في الظلام وأقل تحت الإضاءة القوية','النظام مصمم للداخل ولمسافة 2–3 م فقط'],
 ['مخروط الرؤية عريض','27° افتراضياً، و15° كأضيق ROI','لا يميّز الدرون عن جسم قريب منه، ويعطي حافة الهدف لا مركزه'],
 ['معدل القراءات منخفض','50 قراءة/ث كحد أقصى، موزعة على 360°','الدرون السريع قد يختفي بين قراءتين'],
 ['الزاوية بالحساب الميت','السيرفو المستمر بلا مُرمِّز','الخطأ يتراكم بين مرورين بالمغناطيس ويتغير مع جهد البطارية'],
 ['خلوص تروس MG996R','سيرفو رخيص','نحو ±1° في الميل'],
 ['لا حلقة دوّارة (Slip Ring)','تبسيط التصميم','أسلاك الرأس تمر من المحور المجوّف، والرأس يميل فقط'],
 ['بروتوكول بلا تشفير','تبسيط النموذج الأولي','يجب أن تكون الشبكة معزولة']]},
 {head:['Limitation','Reason','Effect'],w:[2000,3300,3726],rows:[
 ['Limited VL53L1X range','A small ToF sensor, with a maximum range of 4 m in the dark and less under strong light','The system is designed for indoors and for 2–3 m only'],
 ['Wide field of view','27° by default, and 15° as the narrowest ROI','It cannot distinguish the drone from a nearby object, and it gives the target\'s edge, not its center'],
 ['Low reading rate','50 readings/s at most, spread over 360°','A fast drone may vanish between two readings'],
 ['Angle by dead reckoning','The continuous servo has no encoder','Error accumulates between two passes of the magnet and varies with battery voltage'],
 ['MG996R gear backlash','A cheap servo','About ±1° in tilt'],
 ['No slip ring','Design simplification','The head wires pass through the hollow axle, and the head only tilts'],
 ['Unencrypted protocol','Simplifying the prototype','The network must be isolated']]});
h2('١٤.٢ التطوير المقترح (بالأولوية)','14.2 Proposed Development (by Priority)');
ol(['**مُرمِّز زاوية على الدوران:** مثل AS5600 المغناطيسي، فيعطي زاوية مطلقة ويلغي الحساب الميت تماماً. هذا أكبر تحسين للدقة مقابل الكلفة.','**تتبع بالكاميرا:** الكاميرا موجودة أصلاً في برج الليزر. كشف الدرون بالصورة (فرق الإطارات أو نموذج صغير مثل YOLO على الـPi) يعطي تصحيحاً زاوياً أدق بكثير من مخروط الـVL53.','**حلقة PID على التوجيه:** تصحيح الزاوية من موقع نقطة الليزر الظاهرة في الكاميرا (Closed-loop visual servoing).','**مرشح كالمان:** بدل المتوسط المتحرك، لدمج قراءات الرادار والكاميرا معاً.','**حساس أبعد:** مثل TFmini-S (حتى 12 م) أو رادار mmWave لمدى أكبر وخارج الغرفة.','**سيرفو أدق:** مثل سيرفو رقمي أو محرك Stepper مع مسنّنات لتقليل الخلوص.','**أمان الشبكة:** مفاتيح مشتركة وتوقيع الرسائل (HMAC) حتى لا يرسل أي جهاز على الشبكة أوامر لليزر.','**حلقة دوّارة:** للسماح بدوران الرأس بلا حد مع حساسات إضافية فيه.'],
   ['**An angle encoder on the rotation:** such as the magnetic AS5600, which gives an absolute angle and completely eliminates dead reckoning. This is the biggest accuracy improvement for the cost.','**Camera tracking:** the camera already exists in the laser tower. Detecting the drone in the image (frame differencing or a small model such as YOLO on the Pi) gives a far more accurate angular correction than the VL53 cone.','**A PID loop on aiming:** correcting the angle from the position of the laser spot visible in the camera (closed-loop visual servoing).','**A Kalman filter:** instead of the moving average, to fuse radar and camera readings together.','**A longer-range sensor:** such as the TFmini-S (up to 12 m) or an mmWave radar for greater range and outside the room.','**A more accurate servo:** such as a digital servo or a stepper motor with gears to reduce backlash.','**Network security:** shared keys and message signing (HMAC), so that no device on the network can send commands to the laser.','**A rotary slip ring:** to allow unlimited head rotation with additional sensors in it.']);

// ---------------- 15
h1('١٥. الخلاصة','15. Conclusion');
p('المشروع نظام رصد وتتبّع موزّع من ثلاث عقد: برج رادار يقيس المسافة والاتجاه، وبرج ليزر بكاميرا يؤشّر على الهدف، وحقيبة Raspberry Pi تجمع القراءات وتحسب وتقرر. كل برج مستقل كهربائياً ولاسلكياً بالكامل، ويدور 360° بلا حد عبر سيرفو مستمر، ويعرف زاويته من حساس Hall ومغناطيس.',
  'The project is a distributed detection and tracking system of three nodes: a radar tower that measures distance and direction, a laser tower with a camera that marks the target, and a Raspberry Pi case that gathers readings, computes and decides. Each tower is completely independent, electrically and wirelessly, rotates 360° without limit through a continuous servo, and knows its angle from a Hall sensor and a magnet.');
p('التصميم الميكانيكي جاهز للطباعة ومتحقق منه رقمياً: لا تداخل بين القطع، وكل برغي في مكانه، والرأس يتحرك من −30° إلى +60° بحرية. منظومة الطاقة محمية بطبقتين، وزمن التشغيل المتوقع نحو 5 ساعات. الليزر محمي بمفتاح ARM عتادي، ومقاومة سحب، وشروط برمجية، ومهلة اتصال.',
  'The mechanical design is ready for printing and numerically verified: no interference between parts, every screw in its place, and the head moves from −30° to +60° freely. The power system is protected by two layers, and the expected run time is about 5 hours. The laser is protected by a hardware ARM switch, a pull-down resistor, software conditions, and a connection timeout.');
p('القيمة الأساسية للمشروع تعليمية وهندسية: يجمع في نظام واحد الطباعة ثلاثية الأبعاد، والإلكترونيات والطاقة، والأنظمة المدمجة، والشبكات، والرياضيات التطبيقية، والسلامة. القيد الأكبر هو دقة الحساس والزاوية، وأول خطوتين لتحسينه واضحتان: مُرمِّز زاوية مطلق، وتتبع بالكاميرا.',
  'The core value of the project is educational and engineering: it combines in one system 3D printing, electronics and power, embedded systems, networking, applied mathematics, and safety. The biggest limitation is the accuracy of the sensor and the angle, and the first two steps to improve it are clear: an absolute angle encoder, and camera tracking.');
p('الخطوة التالية: طباعة القطع، والتجميع، ثم تنفيذ خطة الاختبار في القسم ١٢ بالترتيب، وكتابة البرامج الثابتة وبرنامج الحقيبة.','Next step: print the parts, assemble, then carry out the test plan in Section 12 in order, and write the firmware and the case program.');

// ---------------- 16
h1('١٦. المصادر','16. References');
B.push({t:'refs'});

module.exports = B;

/* ==========================================================================
   ملف إعدادات المحتوى
   --------------------------------------------------------------------------
   عدّل النصوص والصور والبيانات من هنا بدل البحث داخل HTML.
   --------------------------------------------------------------------------
   أهم الأقسام:
   - profile: الاسم، النبذة، الصورة، وبيانات التواصل.
   - playground: المشاريع التي تظهر في قسم الأعمال.
   - experience: الخط الزمني للخبرات.
   - capabilities: المهارات والخدمات.
   - brands: العملاء والقطاعات.
   - pipeline: خطوات طريقة التفكير الإبداعي.
   ========================================================================== */

window.NAKHNOUKH_CONFIG = {
        profile: {
          name: "Makaryos Mena",
          nickname: "Nakhnoukh",
          arabicNickname: "نخنوخ",
          coreTitle: "Creative Strategist · Content Creator · Campaign Thinker",
          subTitle: "Aspiring Creative Director",
          taglines: [
            "Where ideas get messy.",
            "Ideas, campaigns & everything in between."
          ],
          academicBackground: "Fine Arts, Cartoon & 2D Animation",
          experienceYears: "6+ Years of Experience",
          philosophySteps: ["INSIGHT", "IDEA", "STORY", "EXECUTION", "RESULT"],
          corePhilosophyQuote: "Creativity isn't just about making something look good. It's about making people care.",
          heroImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
          contactEmail: "makaryos.mena@gmail.com",
          phone: "01285068044",
          location: "Qena, Egypt · Remote Worldwide"
        },

        // ---------------------------------------------------------------------
        // مشاريع الـPDF المختارة: كل مشروع هنا مأخوذ من ملف portfolio المرفق.
        // لتغيير صورة أو نص مشروع، عدّل العنصر المناسب داخل هذه المصفوفة فقط.
        // ---------------------------------------------------------------------
        pdfProjects: [
          {
            id: "pdf-work-1",
            title: "دَفّيها — كامبين اللبس الشتوي",
            client: "Elgewaily Men's Wear",
            category: "PDF PROJECTS",
            categoryBadge: "Arabic Campaign",
            thumbnail: "assets/pdf-projects/dafeha.jpg",
            platform: "Social Video",
            metrics: "Double Meaning · Script Hook",
            summary: "كامبين شتوي استخدمت كلمة دَفّيها بمعناها المباشر والمجازي، مع مواقف طبيعية تحصل في أي وقت من اليوم.",
            challenge: "إيصال فكرة أن قطعة الملابس الشتوية لازم تدفي الشخص، من غير تقديم إعلان تقليدي مباشر.",
            solution: "استخدام الـ double meaning في كلمة دَفّيها، مع كذب مقصود داخل السكريبت لخلق كوميديا تصل للرسالة بسرعة.",
	            results: "تحويل كلمة واحدة إلى hook واضح يسهل تذكره، مع صور وفيديوهات قابلة للتكرار على السوشيال.",
	            tape: "washi-tape-coral",
	            tilt: "-rotate-1",
	            language: "AR",
	            gallery: ["assets/pdf-projects/dafeha.jpg"]
          },
          {
            id: "pdf-work-2",
            title: "طه حسين في قنا",
            client: "مستر عبد الرحيم — مدرس عربي",
            category: "PDF PROJECTS",
            categoryBadge: "Education Campaign",
            thumbnail: "assets/pdf-projects/taha-hussein.jpg",
            platform: "Campaign Video",
            metrics: "Character-led · Local Insight",
            summary: "كامبين بسيط لمدرس عربي يوصل فكرة أن اللغة العربية ليست مادة يستطيع أي شخص مذاكرتها بسهولة.",
            challenge: "تبسيط مشكلة الطالب مع العربي وتقديم المدرس كشخصية تحل أي عقبة تقابله في المادة.",
            solution: "بناء عنوان الحملة حول طه حسين في قنا، مع صورة ذهنية مميزة وهوية محلية قابلة للتذكر.",
	            results: "تحويل المدرس من مجرد مقدم خدمة إلى بطل داخل الفيديو، بحيث يصبح هو الحل الواضح للمشكلة.",
	            tape: "washi-tape-lime",
	            tilt: "rotate-1",
	            language: "AR",
	            gallery: ["assets/pdf-projects/taha-hussein.jpg"]
          },
          {
            id: "pdf-work-3",
            title: "هنضيّقهالك · هنوسّعهالك · هنطرزهاك",
            client: "حملة افتتاح محل بدل",
            category: "PDF PROJECTS",
            categoryBadge: "Opening Campaign",
            thumbnail: "assets/pdf-projects/suit-campaign.jpg",
            platform: "Opening Campaign",
            metrics: "3 Verbs · Wordplay",
            summary: "كامبين افتتاح لعبت بالكلام، واستخدمت 3 كلمات عادية في سياق مختلف تمامًا عن استخدامها المعتاد.",
            challenge: "صناعة فكرة افتتاح سهلة التذكر لمحل بدل من غير الاعتماد على جملة إعلانية طويلة.",
	            solution: "فصل الكلمات عن سياقها المعتاد واستخدامها منفردة: هنضيّقهالك، هنوسّعهالك، هنطرزهاك.",
	            results: "الكلمات نفسها أصبحت هوية الحملة وhook بصريًا ولفظيًا، مع قابلية كبيرة لتكرارها في المحتوى.",
	            tape: "washi-tape-yellow",
	            tilt: "-rotate-2",
	            language: "AR",
	            gallery: ["assets/pdf-projects/suit-campaign.jpg", "assets/pdf-projects/suit-word-1.jpg", "assets/pdf-projects/suit-word-2.jpg", "assets/pdf-projects/suit-word-3.jpg"]
          },
          {
            id: "pdf-work-4",
            title: "Reels تعليمية بطريقة لذيذة",
            client: "English House — م. علي عز الدين",
            category: "PDF PROJECTS",
            categoryBadge: "Educational Reels",
            thumbnail: "assets/pdf-projects/english-reels.jpg",
            platform: "Reels",
            metrics: "Organic · Under 18 Audience",
            summary: "محتوى تعليمي خفيف بهوكات تشد الأوديانس، ووصل إلى الجمهور من غير سبونسر لأن الجمهور تحت سن 18.",
            challenge: "تقديم محتوى تعليمي ممتع لجمهور صغير السن من غير أن يبدو كدرس تقليدي أو إعلان مباشر.",
	            solution: "استخدام ريلز قصيرة، هوكات سريعة، وشخصية مدرس يمكن تذكرها من أول ثانية.",
	            results: "الوصول إلى الأوديانس عضويًا من غير اعتماد على الإعلانات المدفوعة أو sponsorship.",
	            tape: "washi-tape-grid",
	            tilt: "rotate-1",
	            language: "AR",
	            gallery: ["assets/pdf-projects/english-reels.jpg"]
          },
          {
            id: "pdf-work-5",
            title: "صاحبك الجدع — اسطنبول",
            client: "شاورما اسطنبول",
            category: "PDF PROJECTS",
            categoryBadge: "Food Campaign",
            thumbnail: "assets/pdf-projects/istanbul-shawerma.jpg",
            platform: "Short-Form Video",
            metrics: "Youth Targeting · Character Brand",
            summary: "كامبين لمحل شاورما سوري متارجتة الشباب، حاولت خلق شخصية اسطنبول باعتباره صاحبك الجدع.",
            challenge: "بناء علاقة شخصية بين المطعم والشباب بدل الاكتفاء بعرض الطعام أو السعر.",
	            solution: "تحويل اسم المطعم إلى شخصية صاحب يسد معاك في أي حاجة، مع مجموعة لقطات قصيرة قابلة للنشر.",
	            results: "تثبيت شخصية العلامة في ذهن الجمهور وربطها بالصحوبية والمواقف اليومية.",
	            tape: "washi-tape-coral",
	            tilt: "-rotate-1",
	            language: "AR",
	            gallery: ["assets/pdf-projects/istanbul-shawerma.jpg", "assets/pdf-projects/istanbul-reel-1.png", "assets/pdf-projects/istanbul-reel-2.png", "assets/pdf-projects/istanbul-reel-3.png"]
          },
          {
            id: "pdf-work-6",
            title: "السنيورة × آخر ساعة",
            client: "آخر ساعة — السنيورة",
            category: "PDF PROJECTS",
            categoryBadge: "Christmas Campaign",
            thumbnail: "assets/pdf-projects/siniora.jpg",
            platform: "Creator Campaign",
            metrics: "Qena · Christmas Activation",
            summary: "كامبين بسيطة في قنا باستخدام لعبة السنيورة الزمانية، مع بلوجر مشهور ومحتوى مناسب للأوديانس.",
            challenge: "عمل محتوى للكريسماس وتوزيع الهدايا في نفس الوقت، مع الحفاظ على ملاءمته لجمهور البزنس المحلي.",
	            solution: "دمج لعبة معروفة محليًا، بلوجر من قنا، وتوزيع الهدايا في فكرة واحدة سهلة التنفيذ.",
	            results: "تقديم activation محلي له سبب واضح للمشاركة، ويجمع بين الترفيه والتوزيع والانتشار.",
	            tape: "washi-tape-lime",
	            tilt: "rotate-2",
	            language: "AR",
	            gallery: ["assets/pdf-projects/siniora.jpg"]
          }
        ],

        // سكريبت إضافي من صفحة Bonus Page في الـPDF.
        bonusScripts: [
          {
            id: "bonus-bad-arm",
            title: "معضلة الدراع البايظ",
            client: "Aleez Games Club",
            category: "BONUS SCRIPT",
            thumbnail: "assets/pdf-projects/bad-arm-script.png",
            hook: "واحد كل حجته أن الدراع بايظة في كل موقف في حياته.",
            setup: "نبدأ باثنين من الأصحاب عند سوبر ماركت أو كشك، واحد يقول للثاني: لو أن الدراع بايظ كنت بهدلتك.",
            escalation: "يقاطعهم رجل ويقول: متجيبهاش في الدراع. ثم يبدأ كلامًا فلسفيًا عن الحياة باعتبارها دراعًا بايظًا لا تعرف تشوط ولا تباصي.",
            payoff: "بعد أن يسألوه ماذا يفعلون، يقول لهم ببساطة: تروحوا العز. يذهبون للعب، ثم يكتشفون أن كل الناس شغالين.",
            ending: "يخرج البطل يجري ويقول: الدراع مش بايظ يا عيال!",
            tone: "Comedy · Dialogue · Sports Culture"
          }
        ],

        // بيانات الخط الزمني للخبرات المهنية.
        experience: [
          {
            company: "BRANDSET MEDIA",
            role: "Content Creator & Creative Strategist",
            period: "2026 – PRESENT",
            statusBadge: "CURRENT HQ",
            badgeColor: "bg-[#CCFF00]",
            description: "Leading creative concepting, high-impact campaign roadmaps, and social-first video production across global brand retainers.",
            deliverables: ["Campaign Strategy", "360° Concept Scripts", "Creative Direction", "High-Retention Video"]
          },
          {
            company: "KATCHUP MARKETING AGENCY",
            role: "Senior Content Creator",
            period: "2024 – 2026",
            statusBadge: "AGENCY EXP",
            badgeColor: "bg-[#FFDE59]",
            description: "Orchestrated social content operations, viral UGC playbooks, and multi-platform creator campaigns for lifestyle and e-commerce brands.",
            deliverables: ["Senior Scriptwriting", "UGC Directing", "Storyboards", "Performance Creative"]
          },
          {
            company: "ON MARKETING",
            role: "Content Creator → Team Leader",
            period: "2021 – 2023",
            statusBadge: "LEADERSHIP",
            badgeColor: "bg-[#BAE6FD]",
            description: "Promoted to Team Leader. Managed junior creatives, established script approval pipelines, and directed regional brand accounts.",
            deliverables: ["Team Leadership", "Creative QA", "Brand Narratives", "Meta Ad Creative"]
          },
          {
            company: "CREATIVE-X",
            role: "Freelance Content Creator",
            period: "2020 – 2021",
            statusBadge: "FREELANCE",
            badgeColor: "bg-[#DDD6FE]",
            description: "Executed high-turnaround short-form video edits, meme strategy, and viral organic growth tests for creator clients.",
            deliverables: ["Short-Form Video", "Meme Strategy", "Rapid Prototyping", "Organic Growth"]
          },
          {
            company: "PUZZLE STUDIO",
            role: "Junior Content Creator",
            period: "2020 – 2021",
            statusBadge: "STUDIO",
            badgeColor: "bg-[#FED7AA]",
            description: "Drafted social copy, designed graphic post grids, and assisted lead animators with 2D visual assets.",
            deliverables: ["2D Asset Prep", "Copywriting", "Grid Layouts", "Video Editing"]
          },
          {
            company: "ALIENZ MARKETING STUDIO",
            role: "Junior Content Creator & Media Buyer",
            period: "2019 – 2020",
            statusBadge: "ORIGIN",
            badgeColor: "bg-[#D9F99D]",
            description: "Where the journey started: managed early ad spend, conducted A/B hook testing on Facebook Ads, and edited fast video assets.",
            deliverables: ["Media Buying Basics", "Ad Testing", "Video Editing", "Content Creation"]
          }
        ],

        // بيانات المهارات والخدمات الأساسية.
        capabilities: [
          {
            id: "cap-1",
            title: "CREATIVE STRATEGY",
            number: "01",
            color: "bg-[#CCFF00]",
            items: [
              "360° Brand Campaigns",
              "Big Idea & Angle Development",
              "Brand Communication Architecture",
              "Social Content Pillars & Strategy",
              "Audience Psychology & Hook Mapping"
            ]
          },
          {
            id: "cap-2",
            title: "CONTENT CREATION",
            number: "02",
            color: "bg-[#FFDE59]",
            items: [
              "Viral Reels & TikTok Scripting",
              "UGC Concepts & Briefing Kits",
              "High-Retention Storyboarding",
              "Direct-Response Copywriting",
              "2D Cartoon & Meme Integration"
            ]
          },
          {
            id: "cap-3",
            title: "CREATIVE PRODUCTION",
            number: "03",
            color: "bg-[#BAE6FD]",
            items: [
              "Creative Direction & Vision",
              "Visual Storyboarding & Framing",
              "Creator Direction & Coaching",
              "Art Direction & Color Tone",
              "Snappy Pacing & Audio Design"
            ]
          },
          {
            id: "cap-4",
            title: "PERFORMANCE",
            number: "04",
            color: "bg-[#FF6B6B]",
            textColor: "text-white",
            items: [
              "Performance Creative Iteration",
              "Meta & TikTok Paid Ad Hooks",
              "Media Buying Feedback Loops",
              "A/B Creative Variant Testing",
              "Conversion Attribution Analysis"
            ]
          }
        ],

        // بيانات العملاء والقطاعات.
        industries: [
          "⚡ Fitness & Sports Nutrition",
          "💧 Hydration & Beverages",
          "🚰 Smart Water Filtration",
          "🐾 Pet Care & Wellness",
          "👕 Streetwear & Lifestyle",
          "📱 SaaS & E-commerce"
        ],

        brands: [
          { name: "Strong Muscles", sector: "Sports Nutrition", tag: "Campaigns & Video" },
          { name: "Vanation", sector: "Agency & Media", tag: "Strategy & UGC" },
          { name: "Nexus", sector: "Creator Tech", tag: "Content Matrix" },
          { name: "Checkmate Nutrition", sector: "Fitness Supplements", tag: "Viral Hooks" },
          { name: "Arise Hydration", sector: "Beverage & Wellness", tag: "360° Launch" },
          { name: "Tractor Nutrition", sector: "Wholesale Fitness", tag: "Ad Creatives" },
          { name: "Aqua General Smart", sector: "Water Tech", tag: "Proof Teardowns" }
        ],

        // شعارات وأسماء العملاء المستخلصة من صفحة selected clients في الـPDF.
        pdfClients: [
          { name: "Baby Care", sector: "Care & Education", tag: "Content", logo: "assets/pdf-clients/pdf-image-064.jpg" },
          { name: "Istanbul", sector: "Shawerma", tag: "Campaign", logo: "assets/pdf-clients/pdf-image-062.jpg" },
          { name: "Venessia", sector: "Cafe & Restaurant", tag: "Social", logo: "assets/pdf-clients/pdf-image-061.jpg" },
          { name: "آخر ساعة", sector: "Food & Retail", tag: "Activation", logo: "assets/pdf-clients/pdf-image-060.jpg" },
          { name: "كبدة الفلاح", sector: "Food", tag: "Content", logo: "assets/pdf-clients/pdf-image-059.jpg" },
          { name: "Dent Light", sector: "Dental Care", tag: "Brand Work", logo: "assets/pdf-clients/pdf-image-057.jpg" },
          { name: "Mr Ali Ezz", sector: "Education", tag: "Reels", logo: "assets/pdf-clients/pdf-image-058.jpg" },
          { name: "Maysara Designs", sector: "Design Studio", tag: "Creative", logo: "assets/pdf-clients/pdf-image-056.png" },
          { name: "مستر عبد الرحيم", sector: "Arabic Education", tag: "Campaign", logo: "assets/pdf-clients/pdf-image-055.jpg" },
          { name: "Elgewaily Men's Wear", sector: "Fashion", tag: "Daffiha", logo: "assets/pdf-clients/pdf-image-066.jpg" },
          { name: "الجبلاية", sector: "Community", tag: "Social", logo: "assets/pdf-clients/pdf-image-054.jpg" },
          { name: "بهادر", sector: "Food", tag: "Campaign", logo: "assets/pdf-clients/pdf-image-067.jpg" },
          { name: "Rowad", sector: "Food & Retail", tag: "Content", logo: "assets/pdf-clients/pdf-image-065.jpg" },
          { name: "الحمد", sector: "Food", tag: "Social", logo: "assets/pdf-clients/pdf-image-063.jpg" },
          { name: "Glocal", sector: "Shawerma & Hawawshi", tag: "Case Study", logo: "assets/pdf-clients/pdf-image-068.jpg" }
        ],

        // بيانات خطوات المنهج الإبداعي.
        pipeline: [
          {
            step: "01",
            title: "INSIGHT",
            desc: "Dig deep into human friction, unspoken truths, and community memes.",
            color: "bg-[#CCFF00]"
          },
          {
            step: "02",
            title: "IDEA",
            desc: "Distill the insight into a single, unignorable premise or tension.",
            color: "bg-[#FFDE59]"
          },
          {
            step: "03",
            title: "STORY",
            desc: "Frame the idea with pacing, character stakes, and visual animation logic.",
            color: "bg-[#BAE6FD]"
          },
          {
            step: "04",
            title: "EXECUTION",
            desc: "Ruthless editing, magnetic 2-second hooks, sound design, and crisp copy.",
            color: "bg-[#DDD6FE]"
          },
          {
            step: "05",
            title: "RESULT",
            desc: "Metrics that matter: organic shares, brand recall, and verified conversions.",
            color: "bg-[#FF6B6B]",
            textColor: "text-white"
          }
        ]
      };

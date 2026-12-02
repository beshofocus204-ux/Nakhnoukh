/* ==========================================================================
   محرك التفاعل الرئيسي للموقع
   --------------------------------------------------------------------------
   هذا الملف مسؤول عن الأصوات، القوائم، الفلاتر، البطاقات الديناميكية،
   نافذة تفاصيل المشاريع، نموذج التواصل، والساعة الموجودة في الـ Footer.

   ملاحظة مهمة:
   ملفات HTML تستدعي بعض الدوال من خلال onclick، لذلك تبقى الدوال هنا
   في النطاق العام للصفحة ولا نستخدم ES Modules في هذا المشروع البسيط.
   ========================================================================== */

/* حالة المؤثرات الصوتية: false تعني أن الصوت يعمل افتراضيًا. */
let isMuted = false;
      /* نحتفظ بسياق الصوت وننشئه عند أول تفاعل فقط؛ لتجنب حظر المتصفح للصوت التلقائي. */
let audioCtx = null;

      /* إنشاء Web Audio Context عند الحاجة وإعادة تشغيله إذا كان متوقفًا. */
function getAudioContext() {
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }
        return audioCtx;
      }

      /* تشغيل مؤثر صوتي خفيف بحسب نوع الحدث: pop أو click أو fanfare. */
function playAudio(type = 'pop') {
        if (isMuted) return;
        try {
          const ctx = getAudioContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);

          const now = ctx.currentTime;

          if (type === 'pop') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
          } else if (type === 'click') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
          } else if (type === 'fanfare') {
            const chords = [523.25, 659.25, 783.99, 1046.50];
            chords.forEach((freq, i) => {
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.connect(g);
              g.connect(ctx.destination);
              o.type = 'triangle';
              o.frequency.setValueAtTime(freq, now + i * 0.06);
              g.gain.setValueAtTime(0.15, now + i * 0.06);
              g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.25);
              o.start(now + i * 0.06);
              o.stop(now + i * 0.06 + 0.25);
            });
          }
        } catch (e) {
          // قد يمنع المتصفح الصوت أو قد لا يدعم Web Audio؛ نُكمل الموقع بدون تعطيل.
        }
      }

      /* زر كتم الصوت: يغيّر الأيقونة ويشغّل صوتًا عند إعادة التفعيل. */
function toggleMute() {
        isMuted = !isMuted;
        const icon = document.getElementById('audio-icon');
        if (icon) {
          icon.setAttribute('data-lucide', isMuted ? 'volume-x' : 'volume-2');
          lucide.createIcons();
        }
        if (!isMuted) playAudio('pop');
      }

      /* ==========================================================================
         DOM INITIALIZATION & DYNAMIC RENDERING
         ========================================================================== */
      /* نقطة بداية الموقع: نرسم الأقسام الديناميكية بعد جاهزية عناصر HTML. */
document.addEventListener('DOMContentLoaded', () => {
        updateDeviceProfile();
        renderPdfProjects();
        renderBonusScript();
        renderTimeline();
        renderCapabilities();
        renderBrands();
        renderPdfClientLogos();
        renderPipeline();
        startLiveClocks();
        lucide.createIcons();
      });

      /* تحديد ملف الجهاز لتكييف السلوك وليس الشكل فقط: touch/hover + breakpoint. */
function updateDeviceProfile() {
        const root = document.documentElement;
        const width = window.innerWidth;
        const inputMode = window.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'pointer' : 'touch';
        const size = width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
        root.dataset.device = size;
        root.dataset.inputMode = inputMode;
      }

      window.addEventListener('resize', updateDeviceProfile, { passive: true });

      /* رسم مشاريع الـPDF العربية مع نفس لغة البطاقات الأساسية لكن بإيقاع بصري متدرج. */
      function renderPdfProjects() {
        const grid = document.getElementById('pdf-projects-grid');
        if (!grid) return;

        grid.innerHTML = NAKHNOUKH_CONFIG.pdfProjects.map((item, index) => `
          <article
            onclick="openProjectModal('${item.id}')"
            class="pdf-project-card bg-white paper-edge p-4 sm:p-5 relative ${item.tilt} hover:rotate-0 hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            style="--pdf-card-delay: ${index * 70}ms"
            dir="rtl"
          >
            <div class="absolute -top-3.5 left-1/2 -translate-x-1/2 w-32 h-6 ${item.tape} border-t border-b border-[#111111]/30"></div>
            <div>
              <div class="relative rounded overflow-hidden border-2 border-[#111111] aspect-[4/3] bg-[#F4F1EA] mb-4 pdf-image-frame">
                <img src="${item.thumbnail}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div class="absolute top-2 right-2 px-2 py-0.5 rounded bg-[#111111]/90 text-white text-[10px] font-mono font-bold">${item.platform}</div>
                <div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#FFDE59] text-[#111111] text-[10px] font-mono font-extrabold border border-[#111111]">${item.language}</div>
              </div>
              <span class="text-[11px] font-mono font-bold text-zinc-500 tracking-wider block mb-1">${item.client}</span>
              <h3 class="font-arabic font-black text-xl text-[#111111] leading-tight mb-2 group-hover:text-[#FF6B6B] transition-colors">${item.title}</h3>
              <p class="font-arabic text-sm text-zinc-700 font-medium leading-relaxed line-clamp-3 mb-4">${item.summary}</p>
            </div>
            <div class="pt-3 border-t-2 border-dashed border-[#111111] flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] font-black text-[#111111] bg-[#D9F99D] px-2 py-1 rounded border border-[#111111]">${item.metrics}</span>
              <span class="inline-flex items-center gap-1 text-xs font-mono font-extrabold text-[#111111]"><span>CASE</span><i data-lucide="arrow-up-left" class="w-3.5 h-3.5"></i></span>
            </div>
          </article>
        `).join('');
      }

      /* رسم السكريبت الإضافي في بطاقة قابلة للقراءة بدل دفنه داخل النص. */
      function renderBonusScript() {
        const container = document.getElementById('bonus-script-container');
        if (!container) return;
        const script = NAKHNOUKH_CONFIG.bonusScripts[0];
        if (!script) return;

        container.innerHTML = `
          <article class="bonus-script-card bg-[#111111] text-[#F9F8F5] paper-edge-lg p-5 sm:p-8 relative overflow-hidden" dir="rtl">
            <div class="absolute -left-8 -bottom-10 opacity-10 text-8xl font-display font-black select-none pointer-events-none">BONUS</div>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
              <div class="lg:col-span-4">
                <div class="relative rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                  <img src="${script.thumbnail}" alt="${script.title}" loading="lazy" class="w-full rounded border-2 border-[#F9F8F5] object-cover bg-[#F9F8F5]" />
                  <span class="absolute -bottom-3 -right-3 px-3 py-1 bg-[#FF6B6B] text-white border-2 border-[#111111] font-mono font-black text-xs rotate-3">${script.category}</span>
                </div>
              </div>
              <div class="lg:col-span-8">
                <span class="text-xs font-mono font-extrabold text-[#CCFF00] uppercase tracking-widest block mb-2">✦ SCRIPTS THAT DIDN'T MAKE THE LIGHT</span>
                <h3 class="font-arabic font-black text-3xl sm:text-4xl mb-1">${script.title}</h3>
                <p class="font-mono text-xs text-[#FFDE59] mb-5">${script.client} · ${script.tone}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-arabic text-sm leading-relaxed">
                  <div class="p-3 bg-white/10 border border-white/30 rounded"><strong class="text-[#CCFF00] block mb-1">الهوك</strong>${script.hook}</div>
                  <div class="p-3 bg-white/10 border border-white/30 rounded"><strong class="text-[#FFDE59] block mb-1">البداية</strong>${script.setup}</div>
                  <div class="p-3 bg-white/10 border border-white/30 rounded"><strong class="text-[#BAE6FD] block mb-1">التصعيد</strong>${script.escalation}</div>
                  <div class="p-3 bg-white/10 border border-white/30 rounded"><strong class="text-[#FF6B6B] block mb-1">النهاية</strong>${script.payoff}<br />${script.ending}</div>
                </div>
              </div>
            </div>
          </article>
        `;
      }

      // رسم الخط الزمني للخبرات.
      /* رسم الخبرات المهنية داخل الخط الزمني. */
function renderTimeline() {
        const container = document.getElementById('timeline-container');
        if (!container) return;

        container.innerHTML = NAKHNOUKH_CONFIG.experience.map(item => {
          return `
            <div class="relative group">
              <!-- النقطة التي تحدد الخبرة على الخط الزمني -->
              <div class="absolute -left-[30px] sm:-left-[46px] top-1.5 w-5 h-5 rounded-full bg-[#CCFF00] border-3 border-[#111111] shadow-brutalSm group-hover:scale-125 transition-transform"></div>

              <!-- بطاقة تفاصيل الخبرة -->
              <div class="bg-white paper-edge p-5 sm:p-6 rotate-[-0.5deg] hover:rotate-0 transition-transform">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div class="flex items-center gap-2">
                    <span class="font-display font-black text-xl text-[#111111]">${item.company}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-mono font-black border border-[#111111] ${item.badgeColor}">
                      ${item.statusBadge}
                    </span>
                  </div>
                  <span class="font-mono text-xs font-extrabold text-zinc-500">${item.period}</span>
                </div>

                <h4 class="font-display font-bold text-base text-zinc-800 mb-2">${item.role}</h4>
                <p class="text-sm text-zinc-700 leading-relaxed mb-4">${item.description}</p>

                <!-- وسوم المهام والتسليمات -->
                <div class="flex flex-wrap gap-1.5">
                  ${item.deliverables.map(del => `
                    <span class="px-2.5 py-0.5 bg-[#F4F1EA] text-[#111111] border border-[#111111] rounded text-[11px] font-mono font-bold">
                      ${del}
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      // رسم بطاقات المهارات والخدمات.
      /* رسم بطاقات المهارات والخدمات الأربعة. */
function renderCapabilities() {
        const grid = document.getElementById('capabilities-grid');
        if (!grid) return;

        grid.innerHTML = NAKHNOUKH_CONFIG.capabilities.map(cap => {
          const textClass = cap.textColor || 'text-[#111111]';
          return `
            <div class="${cap.color} paper-edge p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                <div class="flex items-center justify-between border-b-2 border-[#111111] pb-3 mb-4">
                  <span class="font-mono font-black text-2xl ${textClass}">${cap.number}</span>
                  <i data-lucide="layers" class="w-5 h-5 ${textClass}"></i>
                </div>
                <h3 class="font-display font-black text-xl mb-4 ${textClass}">
                  ${cap.title}
                </h3>
                <ul class="space-y-2.5">
                  ${cap.items.map(item => `
                    <li class="text-xs sm:text-sm font-medium ${textClass} flex items-start gap-2">
                      <span class="font-bold">•</span>
                      <span>${item}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>
          `;
        }).join('');
      }

      // رسم بطاقات العملاء والقطاعات.
      /* رسم القطاعات وشعارات/أسماء العملاء من ملف الإعدادات. */
function renderBrands() {
        const badgeContainer = document.getElementById('industry-badges-container');
        const logoContainer = document.getElementById('brand-logos-container');

        if (badgeContainer) {
          badgeContainer.innerHTML = NAKHNOUKH_CONFIG.industries.map(ind => `
            <span class="px-3.5 py-1.5 bg-white paper-edge text-xs font-mono font-bold select-none hover:bg-[#FFDE59] transition-colors">
              ${ind}
            </span>
          `).join('');
        }

        if (logoContainer) {
          logoContainer.innerHTML = NAKHNOUKH_CONFIG.brands.map((b, idx) => {
            const colors = ['bg-[#CCFF00]', 'bg-[#FFDE59]', 'bg-[#BAE6FD]', 'bg-[#DDD6FE]', 'bg-[#FED7AA]'];
            const bg = colors[idx % colors.length];
            return `
              <div class="bg-white paper-edge p-4 flex flex-col justify-between hover:scale-105 transition-transform text-center">
                <span class="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                  ${b.sector}
                </span>
                <strong class="font-display font-black text-base sm:text-lg text-[#111111] my-2 block">
                  ${b.name}
                </strong>
                <span class="text-[10px] font-mono font-extrabold ${bg} px-1.5 py-0.5 rounded border border-[#111111] mx-auto">
                  ${b.tag}
                </span>
              </div>
            `;
          }).join('');
        }
      }


      /* رسم شعارات العملاء المستخرجة من صفحة selected clients في الـPDF. */
      function renderPdfClientLogos() {
        const container = document.getElementById('pdf-client-logos-container');
        if (!container) return;

        container.innerHTML = NAKHNOUKH_CONFIG.pdfClients.map((brand, index) => `
          <div class="pdf-client-logo-card bg-white border-2 border-[#111111] p-2 flex flex-col items-center justify-between gap-2 text-center hover:-translate-y-1 transition-transform" style="--logo-delay: ${index * 35}ms">
            <div class="w-full h-20 flex items-center justify-center overflow-hidden bg-[#F9F8F5] border border-[#111111]/20">
              <img src="${brand.logo}" alt="${brand.name}" loading="lazy" class="max-w-full max-h-full object-contain" />
            </div>
            <span class="font-arabic text-xs font-black text-[#111111] leading-tight">${brand.name}</span>
            <span class="font-mono text-[9px] font-bold text-zinc-500">${brand.tag}</span>
          </div>
        `).join('');
      }

      // رسم خطوات المنهج الإبداعي.
      /* رسم خطوات المنهج الإبداعي الخمس في قسم Philosophy. */
function renderPipeline() {
        const container = document.getElementById('pipeline-container');
        if (!container) return;

        container.innerHTML = NAKHNOUKH_CONFIG.pipeline.map(step => {
          const textClass = step.textColor || 'text-[#111111]';
          return `
            <div class="${step.color} paper-edge p-5 flex flex-col justify-between rotate-[-0.5deg] hover:rotate-0 hover:-translate-y-1 transition-all">
              <div>
                <span class="font-mono font-black text-3xl opacity-40 block mb-1 ${textClass}">${step.step}</span>
                <h3 class="font-display font-black text-xl mb-2 ${textClass}">${step.title}</h3>
                <p class="text-xs font-medium leading-relaxed ${textClass}">${step.desc}</p>
              </div>
            </div>
          `;
        }).join('');
      }

      /* ==========================================================================
         MODAL INTERACTION LOGIC
         ========================================================================== */
      /* فتح نافذة تفاصيل المشروع وملء محتواها حسب المعرّف id. */
function openProjectModal(id) {
        // البحث في المشاريع القديمة ومشاريع الـPDF معًا حتى يعمل نفس المودال للجميع.
        const allProjects = [...NAKHNOUKH_CONFIG.pdfProjects];
        const item = allProjects.find(p => p.id === id);
        if (!item) return;

        playAudio('pop');

        const body = document.getElementById('modal-dynamic-body');
        if (body) {
          body.innerHTML = `
            <div dir="${item.language === 'AR' ? 'rtl' : 'ltr'}" class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#CCFF00] border border-[#111111] text-[11px] font-mono font-bold mb-2">
              <span>PROJECT CASE DECK // ${item.platform}</span>
            </div>
            
            <h2 dir="${item.language === 'AR' ? 'rtl' : 'ltr'}" class="font-display font-black text-2xl sm:text-4xl text-[#111111] tracking-tight mb-2">
              ${item.title}
            </h2>
            <p dir="${item.language === 'AR' ? 'rtl' : 'ltr'}" class="font-mono text-xs text-zinc-600 font-bold mb-6 uppercase">
              CLIENT: ${item.client} • METRICS: ${item.metrics}
            </p>

            <div class="relative rounded border-2 border-[#111111] overflow-hidden aspect-video bg-zinc-200 mb-6">
              <img src="${item.thumbnail}" alt="${item.title}" class="w-full h-full object-cover" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div class="p-3 bg-white paper-edge">
                <span class="text-[10px] font-mono font-bold text-zinc-500 uppercase block">1. THE CHALLENGE</span>
                <p dir="${item.language === 'AR' ? 'rtl' : 'ltr'}" class="font-arabic text-xs text-zinc-800 font-medium mt-1">${item.challenge}</p>
              </div>
              <div class="p-3 bg-[#FFDE59] paper-edge">
                <span class="text-[10px] font-mono font-bold text-amber-900 uppercase block">2. THE SOLUTION</span>
                <p dir="${item.language === 'AR' ? 'rtl' : 'ltr'}" class="font-arabic text-xs text-zinc-900 font-bold mt-1">${item.solution}</p>
              </div>
              <div class="p-3 bg-[#D9F99D] paper-edge">
                <span class="text-[10px] font-mono font-bold text-emerald-900 uppercase block">3. VERIFIED IMPACT</span>
                <p dir="${item.language === 'AR' ? 'rtl' : 'ltr'}" class="font-arabic text-xs text-zinc-900 font-bold mt-1">${item.results}</p>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-dashed border-[#111111]">
              <span class="font-hand text-xl font-bold text-zinc-800">
                &ldquo;Where ideas get messy &amp; actually convert.&rdquo;
              </span>
              <button onclick="closeProjectModalDirect(); document.getElementById('contact').scrollIntoView({behavior:'smooth'});" class="px-5 py-2.5 bg-[#FF6B6B] hover:bg-red-500 text-white font-display font-black text-xs paper-edge cursor-pointer">
                REQUEST SIMILAR CAMPAIGN →
              </button>
            </div>
          `;
        }

        const modal = document.getElementById('project-modal');
        if (modal) modal.classList.remove('hidden');
        lucide.createIcons();
      }

      /* إغلاق المودال عند الضغط على الخلفية خارج بطاقة التفاصيل. */
function closeProjectModal(e) {
        if (e.target.id === 'project-modal') {
          closeProjectModalDirect();
        }
      }

      /* إغلاق المودال مباشرة من زر X أو زر طلب حملة مشابهة. */
function closeProjectModalDirect() {
        playAudio('click');
        const modal = document.getElementById('project-modal');
        if (modal) modal.classList.add('hidden');
      }

      /* ==========================================================================
         FORM HANDLING & LIVE CLOCKS
         ========================================================================== */
      /*
       * تحويل بيانات النموذج إلى رسالة WhatsApp جاهزة.
       * الرقم مكتوب بصيغة دولية بدون علامة + أو مسافات، كما يطلب wa.me.
       * لا نرسل الرسالة تلقائيًا؛ WhatsApp يفتحها مكتوبة والعميل يضغط Send بنفسه.
       */
function handleFormSubmit(e) {
        e.preventDefault();
        playAudio('fanfare');

        // رقم WhatsApp الخاص بصاحب الموقع: مصر (+20) ثم الرقم بدون الصفر الأول.
        const whatsappNumber = '201285068044';
        const name = document.getElementById('form-name')?.value.trim() || 'غير مذكور';
        const email = document.getElementById('form-email')?.value.trim() || 'غير مذكور';
        const projectType = document.getElementById('form-project-type')?.value || 'غير محدد';
        const message = document.getElementById('form-message')?.value.trim() || 'لا توجد تفاصيل إضافية';

        // الرسالة مرتبة على شكل Brief حتى يستطيع صاحب الموقع فهم الطلب بسرعة.
        const whatsappMessage = [
          'مرحبًا نخنوخ،',
          '',
          'أرغب في مناقشة مشروع جديد من خلال موقعك.',
          '',
          `الاسم / البراند: ${name}`,
          `البريد الإلكتروني: ${email}`,
          `نوع المشروع: ${projectType}`,
          '',
          'تفاصيل المشروع:',
          message,
          '',
          'تم إرسال هذه الرسالة من نموذج التواصل في موقع NAKHNOUKH CREATES.'
        ].join('\n');

        // ترميز الرسالة ضروري حتى تظهر العربية والمسافات بشكل سليم داخل الرابط.
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

        const btn = document.getElementById('submit-btn');
        const success = document.getElementById('form-success');

        if (btn) {
          btn.innerHTML = `<span>WHATSAPP BRIEF READY ✦</span>`;
          btn.classList.remove('bg-[#CCFF00]');
          btn.classList.add('bg-[#D9F99D]');
        }

        if (success) {
          success.innerHTML = `
            <span class="font-display font-black text-sm block text-zinc-900">WHATSAPP MESSAGE READY ✦</span>
            <span class="font-mono text-xs text-zinc-700">WhatsApp اتفتح والرسالة مكتوبة. اضغط Send لإرسالها.</span>
          `;
          success.classList.remove('hidden');
        }

        // نرجع الزر لحالته الطبيعية بعد ثوانٍ، ونترك البيانات موجودة لو احتاج العميل مراجعتها.
        setTimeout(() => {
          if (btn) {
            btn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i><span>OPEN WHATSAPP BRIEF</span>`;
            btn.classList.remove('bg-[#D9F99D]');
            btn.classList.add('bg-[#CCFF00]');
            lucide.createIcons();
          }
        }, 4000);
      }

      /* فتح أو إغلاق قائمة التنقل في شاشات الهاتف. */
function toggleMobileMenu() {
        playAudio('click');
        const menu = document.getElementById('mobile-menu');
        if (menu) menu.classList.toggle('hidden');
      }

      /* إعادة المستخدم إلى بداية الصفحة بحركة تمرير ناعمة. */
function scrollToTop() {
        playAudio('pop');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      /* تحديث توقيت القاهرة في الـ Footer كل ثانية. */
function startLiveClocks() {
        const clockEl = document.getElementById('footer-live-clock');
        function update() {
          const now = new Date();
          const cairo = now.toLocaleTimeString('en-US', {
            timeZone: 'Africa/Cairo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          });
          if (clockEl) {
            clockEl.textContent = `CAIRO / HQ: ${cairo}`;
          }
        }
        update();
        setInterval(update, 1000);
      }

/* ==========================================================================
   خريطة عناصر HTML التي يعتمد عليها السكريبت
   --------------------------------------------------------------------------
   filter-tabs-container       أزرار فلترة المشاريع
   projects-grid               شبكة المشاريع
   timeline-container          الخط الزمني للخبرات
   capabilities-grid           شبكة المهارات
   industry-badges-container   شارات القطاعات
   brand-logos-container       بطاقات العملاء
   pipeline-container          خطوات المنهج الإبداعي
   project-modal               نافذة تفاصيل المشروع
   contact-form                نموذج التواصل
   footer-live-clock           الساعة الحية في التذييل
   ========================================================================== */

# توثيق إضافة محتوى ملف بتاعحوارات.pdf

تم إدخال محتوى ملف الـPDF في قسم مستقل داخل الموقع باسم `SELECTED ARABIC WORK` مع الحفاظ على قسم Playground القديم وعدم حذفه.

| رقم | المشروع | مكان البيانات | صورة المشروع |
|---|---|---|---|
| 1 | دَفّيها — كامبين اللبس الشتوي | `js/config.js` داخل `pdfProjects` بالمعرّف `pdf-work-1` | `assets/pdf-projects/dafeha.jpg` |
| 2 | طه حسين في قنا | `js/config.js` داخل `pdfProjects` بالمعرّف `pdf-work-2` | `assets/pdf-projects/taha-hussein.jpg` |
| 3 | هنضيّقهالك · هنوسّعهالك · هنطرزهاك | `js/config.js` داخل `pdfProjects` بالمعرّف `pdf-work-3` | `assets/pdf-projects/suit-campaign.jpg` |
| 4 | Reels تعليمية بطريقة لذيذة | `js/config.js` داخل `pdfProjects` بالمعرّف `pdf-work-4` | `assets/pdf-projects/english-reels.jpg` |
| 5 | صاحبك الجدع — اسطنبول | `js/config.js` داخل `pdfProjects` بالمعرّف `pdf-work-5` | `assets/pdf-projects/istanbul-shawerma.jpg` |
| 6 | السنيورة × آخر ساعة | `js/config.js` داخل `pdfProjects` بالمعرّف `pdf-work-6` | `assets/pdf-projects/siniora.jpg` |
| Bonus | معضلة الدراع البايظ | `js/config.js` داخل `bonusScripts` | `assets/pdf-projects/bad-arm-script.png` |

## أماكن الكود

يتم رسم البطاقات العربية والسكريبت داخل `js/main.js` بواسطة الدوال `renderPdfProjects` و`renderBonusScript`. وتتم إضافة الأنيميشن من `css/styles.css` من خلال `pdfCardReveal` و`pdfLogoReveal`، مع دعم `prefers-reduced-motion`.

شعارات العملاء الجديدة موجودة في `pdfClients` داخل `js/config.js` وتُرسم داخل جدار `PDF CLIENT ARCHIVE` في قسم Brands بواسطة `renderPdfClientLogos`.

لا توجد روابط فيديو فعلية داخل ملف المصدر؛ لذلك تم الحفاظ على صور `watch` المستخرجة من الـPDF، ويمكن إضافة روابط حقيقية لاحقًا داخل كل عنصر إذا توفرت.

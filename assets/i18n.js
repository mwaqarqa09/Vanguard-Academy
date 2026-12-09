// Site-wide translation (English / Spanish / Arabic). The chosen language is remembered and applied
// to every page, including text added later (lists, messages, pop-ups). English lesson content
// (dialogue, quiz answers, vocabulary) is intentionally left in English.
(() => {
  // [English, Spanish, Arabic]
  const T = [
    // Navigation, landing
    ['English Academy', 'English Academy', 'أكاديمية الإنجليزية'], ['Features', 'Funciones', 'المزايا'], ['Levels', 'Niveles', 'المستويات'], ['Portals', 'Portales', 'البوابات'],
    ['Sign in', 'Iniciar sesión', 'تسجيل الدخول'], ['Start learning', 'Empieza a aprender', 'ابدأ التعلم'], ['New', 'Nuevo', 'جديد'],
    ['Live speaking clubs every week', 'Clubes de conversación en vivo cada semana', 'نوادي محادثة مباشرة كل أسبوع'],
    ['Speak English with', 'Habla inglés con', 'تحدث الإنجليزية بـ'], ['confidence', 'confianza', 'ثقة'], [', one lesson at a time.', ', una lección a la vez.', '، درسًا تلو الآخر.'],
    ['Structured tracks from A1 to C2, live classes with real teachers, and progress you can actually see.', 'Rutas estructuradas de A1 a C2, clases en vivo con profesores reales y un progreso que realmente puedes ver.', 'مسارات منظمة من A1 إلى C2، ودروس مباشرة مع معلمين حقيقيين، وتقدّم يمكنك رؤيته فعلًا.'],
    ['See how it works', 'Cómo funciona', 'شاهد كيف يعمل'], ['active learners', 'estudiantes activos', 'متعلم نشط'], ['Lesson complete', 'Lección completada', 'اكتمل الدرس'],
    ['+10 XP · 5-day streak', '+10 XP · racha de 5 días', '+10 نقاط · سلسلة 5 أيام'], ['Live in 10 min', 'En vivo en 10 min', 'مباشر خلال 10 دقائق'], ['Speaking Club', 'Club de conversación', 'نادي المحادثة'],
    ['Track A · A1–A2', 'Ruta A · A1–A2', 'المسار A · A1–A2'], ['Beginner', 'Principiante', 'مبتدئ'], ['Elementary', 'Elemental', 'أساسي'], ['Intermediate', 'Intermedio', 'متوسط'], ['Upper-intermediate', 'Intermedio alto', 'فوق المتوسط'], ['Advanced', 'Avanzado', 'متقدم'], ['Proficiency', 'Dominio', 'إتقان'],
    ['Speaking clubs', 'Clubes de conversación', 'نوادي المحادثة'], ['Grammar & vocabulary', 'Gramática y vocabulario', 'القواعد والمفردات'], ['Listening practice', 'Práctica auditiva', 'تمارين الاستماع'],
    ['Active learners', 'Estudiantes activos', 'متعلمون نشطون'], ['CEFR levels, A1 to C2', 'Niveles MCER, de A1 a C2', 'مستويات CEFR من A1 إلى C2'], ['Live classes every week', 'Clases en vivo cada semana', 'دروس مباشرة كل أسبوع'], ['Learners who level up', 'Estudiantes que suben de nivel', 'متعلمون يرتقون بمستواهم'],
    ['Why Vanguard', 'Por qué Vanguard', 'لماذا Vanguard'], ['Everything you need to improve, in one place', 'Todo lo que necesitas para mejorar, en un solo lugar', 'كل ما تحتاجه للتحسن في مكان واحد'],
    ['A clear path, real teachers and practice that sticks, without the clutter.', 'Un camino claro, profesores reales y práctica que se queda, sin complicaciones.', 'مسار واضح ومعلمون حقيقيون وتمارين ترسخ، دون تعقيد.'],
    ['Structured tracks', 'Rutas estructuradas', 'مسارات منظمة'], ["Step-by-step modules from beginner to advanced, so you always know what's next.", 'Módulos paso a paso de principiante a avanzado, para que siempre sepas qué sigue.', 'وحدات خطوة بخطوة من المبتدئ إلى المتقدم، لتعرف دائمًا ما التالي.'],
    ['Live classes', 'Clases en vivo', 'دروس مباشرة'], ['Join small group sessions with real teachers on Zoom or Google Meet.', 'Únete a sesiones en grupos pequeños con profesores reales en Zoom o Google Meet.', 'انضم إلى جلسات في مجموعات صغيرة مع معلمين حقيقيين عبر Zoom أو Google Meet.'],
    ['Interactive practice', 'Práctica interactiva', 'تمارين تفاعلية'], ['Listening, quizzes and activities with instant feedback after every answer.', 'Escucha, cuestionarios y actividades con respuesta inmediata en cada pregunta.', 'استماع واختبارات وأنشطة مع تقييم فوري بعد كل إجابة.'],
    ['Visible progress', 'Progreso visible', 'تقدّم واضح'], ['Track lessons, scores and skills, and unlock new modules as you grow.', 'Sigue tus lecciones, notas y habilidades, y desbloquea nuevos módulos a medida que avanzas.', 'تابع دروسك ودرجاتك ومهاراتك، وافتح وحدات جديدة كلما تقدمت.'],
    ['One academy, three simple portals', 'Una academia, tres portales sencillos', 'أكاديمية واحدة وثلاث بوابات بسيطة'], ['Everyone signs in to a space designed for exactly what they need to do.', 'Cada persona entra a un espacio diseñado exactamente para lo que necesita hacer.', 'يدخل كل شخص إلى مساحة مصممة لما يحتاج إليه بالضبط.'],
    ['Student portal', 'Portal del estudiante', 'بوابة الطالب'], ['Learn, practise and track your progress.', 'Aprende, practica y sigue tu progreso.', 'تعلّم وتدرّب وتابع تقدمك.'], ['Lessons and activities', 'Lecciones y actividades', 'الدروس والأنشطة'], ['Assessments and scores', 'Evaluaciones y notas', 'التقييمات والدرجات'], ['Join live classes', 'Únete a clases en vivo', 'انضم إلى الدروس المباشرة'], ['Student sign in', 'Acceso estudiantes', 'دخول الطلاب'],
    ['Teacher calendar', 'Calendario del profesor', 'تقويم المعلم'], ['Plan live lessons for your course.', 'Planifica clases en vivo para tu curso.', 'خطط للدروس المباشرة لدورتك.'], ['Weekly lesson calendar', 'Calendario semanal de clases', 'تقويم الدروس الأسبوعي'], ['Meeting links in one click', 'Enlaces de reunión con un clic', 'روابط الاجتماعات بنقرة واحدة'], ['Assigned-course scheduling', 'Programación del curso asignado', 'جدولة الدورة المعيّنة'], ['Teacher sign in', 'Acceso profesores', 'دخول المعلمين'],
    ['Administration', 'Administración', 'الإدارة'], ['Run the academy at a glance.', 'Gestiona la academia de un vistazo.', 'أدر الأكاديمية بنظرة سريعة.'], ['Courses and tracks', 'Cursos y rutas', 'الدورات والمسارات'], ['Student enrolment', 'Inscripción de estudiantes', 'تسجيل الطلاب'], ['Teachers and stats', 'Profesores y estadísticas', 'المعلمون والإحصاءات'], ['Admin sign in', 'Acceso administración', 'دخول الإدارة'],
    ['Ready to start speaking?', '¿Listo para empezar a hablar?', 'هل أنت مستعد لتبدأ التحدث؟'], ['Begin with Track A today and join your first live class this week.', 'Empieza hoy con la Ruta A y únete a tu primera clase en vivo esta semana.', 'ابدأ المسار A اليوم وانضم إلى أول درس مباشر هذا الأسبوع.'],
    ['© 2026 Vanguard English Academy', '© 2026 Vanguard English Academy', '© 2026 أكاديمية Vanguard للغة الإنجليزية'], ['Structured English learning from A1 to C2', 'Aprendizaje estructurado de inglés de A1 a C2', 'تعلّم منظم للإنجليزية من A1 إلى C2'],
    ['Switch to dark mode', 'Cambiar a modo oscuro', 'التبديل إلى الوضع الداكن'], ['Switch to light mode', 'Cambiar a modo claro', 'التبديل إلى الوضع الفاتح'], ['Vanguard English Academy', 'Vanguard English Academy', 'أكاديمية Vanguard للغة الإنجليزية'],
    // Sign-in
    ['Speak English with confidence.', 'Habla inglés con confianza.', 'تحدث الإنجليزية بثقة.'], ['Structured tracks from A1 to C2, live classes with real teachers and progress you can see.', 'Rutas estructuradas de A1 a C2, clases en vivo con profesores reales y un progreso visible.', 'مسارات منظمة من A1 إلى C2، ودروس مباشرة مع معلمين حقيقيين وتقدّم واضح.'],
    ['Welcome back', 'Bienvenido de nuevo', 'مرحبًا بعودتك'], ['Sign in to continue learning.', 'Inicia sesión para seguir aprendiendo.', 'سجّل الدخول لمتابعة التعلم.'], ['Teacher sign in', 'Acceso profesores', 'دخول المعلمين'], ['Manage your live lesson schedule.', 'Gestiona tu horario de clases en vivo.', 'أدر جدول دروسك المباشرة.'], ['Administrator', 'Administrador', 'المسؤول'], ['Sign in to the management console.', 'Inicia sesión en la consola de gestión.', 'سجّل الدخول إلى لوحة الإدارة.'],
    ['Student', 'Estudiante', 'طالب'], ['Teacher', 'Profesor', 'معلم'], ['Admin', 'Admin', 'المسؤول'], ['Email', 'Correo electrónico', 'البريد الإلكتروني'], ['Password', 'Contraseña', 'كلمة المرور'], ['Remember me for 30 days', 'Recordarme 30 días', 'تذكرني لمدة 30 يومًا'], ['Forgot password?', '¿Olvidaste tu contraseña?', 'نسيت كلمة المرور؟'],
    ['Parent accounts are not available yet.', 'Las cuentas de padres aún no están disponibles.', 'حسابات أولياء الأمور غير متاحة بعد.'], ['Show password', 'Mostrar contraseña', 'إظهار كلمة المرور'], ['Demo accounts', 'Cuentas de demostración', 'حسابات تجريبية'], ['Password: demo123', 'Contraseña: demo123', 'كلمة المرور: demo123'], ['Hide password', 'Ocultar contraseña', 'إخفاء كلمة المرور'],
    ['Invalid email or password.', 'Correo o contraseña incorrectos.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'], ['Enter your email and password.', 'Introduce tu correo y contraseña.', 'أدخل بريدك الإلكتروني وكلمة المرور.'], ['Reset link sent if the account exists', 'Si la cuenta existe, enviamos un enlace para restablecerla', 'أُرسل رابط إعادة التعيين إن كان الحساب موجودًا'],
    // Portal shell
    ['Dashboard', 'Panel', 'لوحة التحكم'], ['My Courses', 'Mis cursos', 'دوراتي'], ['Activities', 'Actividades', 'الأنشطة'], ['Assessments', 'Evaluaciones', 'التقييمات'], ['Live Classes', 'Clases en vivo', 'الدروس المباشرة'], ['Support', 'Ayuda', 'الدعم'], ['AI Tutor', 'Tutor IA', 'المعلم الذكي'], ['Beta', 'Beta', 'تجريبي'],
    ['Audio & Resources', 'Audio y recursos', 'الصوتيات والموارد'], ['Light', 'Claro', 'فاتح'], ['Dark', 'Oscuro', 'داكن'], ['Sign out', 'Cerrar sesión', 'تسجيل الخروج'], ['Language', 'Idioma', 'اللغة'], ['Account menu', 'Menú de cuenta', 'قائمة الحساب'], ['Theme', 'Tema', 'المظهر'], ['Close', 'Cerrar', 'إغلاق'],
    // Student
    ['Welcome back,', 'Bienvenido de nuevo,', 'مرحبًا بعودتك،'], ["You're", 'Llevas el', 'أنجزت'], ['through', 'de', 'من'], ['Track A (A1–A2)', 'Ruta A (A1–A2)', 'المسار A (A1–A2)'], ['. Keep your 5-day streak going.', '. Mantén tu racha de 5 días.', '. حافظ على سلسلة الأيام الخمسة.'],
    ['Continue lesson', 'Continuar lección', 'متابعة الدرس'], ['Lessons done', 'Lecciones hechas', 'دروس مكتملة'], ['5 days', '5 días', '5 أيام'], ['Streak', 'Racha', 'السلسلة'], ['Quiz accuracy', 'Precisión en cuestionarios', 'دقة الاختبارات'], ['12h 40m', '12 h 40 min', '12 س 40 د'], ['Study time', 'Tiempo de estudio', 'وقت الدراسة'],
    ['Your path · Track A (A1–A2)', 'Tu camino · Ruta A (A1–A2)', 'مسارك · المسار A (A1–A2)'], ['View all modules', 'Ver todos los módulos', 'عرض كل الوحدات'], ['Greetings & Introductions', 'Saludos y presentaciones', 'التحيات والتعارف'], ['Completed', 'Completado', 'مكتمل'], ['Everyday Routines', 'Rutinas diarias', 'الروتين اليومي'],
    ['Food & Shopping', 'Comida y compras', 'الطعام والتسوق'], ['Resume lesson', 'Reanudar lección', 'استئناف الدرس'], ['Module 4 · Unlocks after Module 3 test', 'Módulo 4 · Se desbloquea tras el examen del Módulo 3', 'الوحدة 4 · تُفتح بعد اختبار الوحدة 3'], ['Travel & Directions', 'Viajes y direcciones', 'السفر والاتجاهات'], ['Locked', 'Bloqueado', 'مقفل'],
    ['Upcoming live classes', 'Próximas clases en vivo', 'الدروس المباشرة القادمة'], ['Speaking Club: Greetings', 'Club de conversación: saludos', 'نادي المحادثة: التحيات'], ['Grammar: Present Simple', 'Gramática: presente simple', 'القواعد: المضارع البسيط'], ['Listening Practice', 'Práctica auditiva', 'تمارين الاستماع'], ['Pronunciation', 'Pronunciación', 'النطق'],
    ['Join', 'Unirse', 'انضم'], ['Classes open in Zoom / Google Meet.', 'Las clases se abren en Zoom / Google Meet.', 'تُفتح الدروس عبر Zoom / Google Meet.'], ['No live classes scheduled yet.', 'Aún no hay clases en vivo programadas.', 'لا توجد دروس مباشرة مجدولة بعد.'],
    ['Progress', 'Progreso', 'التقدم'], ['by skill', 'por habilidad', 'حسب المهارة'], ['Listening', 'Comprensión auditiva', 'الاستماع'], ['Speaking', 'Expresión oral', 'التحدث'], ['Reading', 'Lectura', 'القراءة'], ['Writing', 'Escritura', 'الكتابة'],
    ['Lesson 3.6 · At the market', 'Lección 3.6 · En el mercado', 'الدرس 3.6 · في السوق'], ['Listen to the dialogue, then answer.', 'Escucha el diálogo y luego responde.', 'استمع إلى الحوار ثم أجب.'], ['Play dialogue', 'Reproducir diálogo', 'تشغيل الحوار'], ['Stop', 'Detener', 'إيقاف'], ['Show transcript', 'Mostrar transcripción', 'إظهار النص'], ['Hide transcript', 'Ocultar transcripción', 'إخفاء النص'],
    ['Question 2 of 6', 'Pregunta 2 de 6', 'السؤال 2 من 6'], ['Check answer', 'Comprobar respuesta', 'تحقق من الإجابة'], ['Resources', 'Recursos', 'الموارد'], ['Market dialogue', 'Diálogo en el mercado', 'حوار في السوق'], ['Audio · listen now', 'Audio · escuchar ahora', 'صوت · استمع الآن'], ['Food vocabulary', 'Vocabulario de comida', 'مفردات الطعام'], ['Word list · 12 words', 'Lista · 12 palabras', 'قائمة · 12 كلمة'],
    ['Flashcards: Food', 'Tarjetas: comida', 'بطاقات: الطعام'], ['Practice set · tap to flip', 'Práctica · toca para girar', 'تمرين · اضغط للقلب'], ['Flashcards', 'Tarjetas', 'البطاقات'], ['Next', 'Siguiente', 'التالي'],
    ['Module 1 test · Greetings & Introductions', 'Examen Módulo 1 · Saludos y presentaciones', 'اختبار الوحدة 1 · التحيات والتعارف'], ['20 questions · Completed', '20 preguntas · Completado', '20 سؤالًا · مكتمل'], ['88% · Passed', '88% · Aprobado', '88% · ناجح'], ['Module 2 test · Everyday Routines', 'Examen Módulo 2 · Rutinas diarias', 'اختبار الوحدة 2 · الروتين اليومي'], ['79% · Passed', '79% · Aprobado', '79% · ناجح'],
    ['Lesson 3.6 quiz · At the market', 'Cuestionario 3.6 · En el mercado', 'اختبار الدرس 3.6 · في السوق'], ['6 questions · In progress', '6 preguntas · En curso', '6 أسئلة · قيد التقدم'], ['Continue', 'Continuar', 'متابعة'], ['Module 3 test · Food & Shopping', 'Examen Módulo 3 · Comida y compras', 'اختبار الوحدة 3 · الطعام والتسوق'], ['Unlocks after you finish all Module 3 lessons', 'Se desbloquea al terminar todas las lecciones del Módulo 3', 'يُفتح بعد إنهاء كل دروس الوحدة 3'],
    ['Ask about grammar or vocabulary. Advanced AI features are still in development.', 'Pregunta sobre gramática o vocabulario. Las funciones avanzadas de IA siguen en desarrollo.', 'اسأل عن القواعد أو المفردات. ميزات الذكاء الاصطناعي المتقدمة ما زالت قيد التطوير.'], ['Ask', 'Preguntar', 'اسأل'], ["e.g. When do I use 'some' vs 'any'?", "p. ej. ¿Cuándo uso 'some' o 'any'?", "مثال: متى أستخدم some أو any؟"],
    ['Search lessons…', 'Buscar lecciones…', 'ابحث في الدروس…'], ['Search lessons', 'Buscar lecciones', 'ابحث في الدروس'], ['No modules match your search.', 'Ningún módulo coincide con tu búsqueda.', 'لا توجد وحدات تطابق بحثك.'],
    ['Choose an answer first', 'Elige una respuesta primero', 'اختر إجابة أولًا'], ['Correct! +10 XP', '¡Correcto! +10 XP', 'إجابة صحيحة! +10 نقاط'], ['Not quite — listen again', 'Casi — escucha otra vez', 'ليست صحيحة تمامًا — استمع مرة أخرى'], ['AI tutor: coming soon in full release', 'Tutor IA: disponible pronto en la versión completa', 'المعلم الذكي: قريبًا في الإصدار الكامل'],
    ['Audio is not supported in this browser. Use the transcript instead.', 'El audio no es compatible con este navegador. Usa la transcripción.', 'الصوت غير مدعوم في هذا المتصفح. استخدم النص بدلًا منه.'],
    // Admin
    ['Vanguard Admin', 'Vanguard Admin', 'إدارة Vanguard'], ['Overview', 'Resumen', 'نظرة عامة'], ['Courses', 'Cursos', 'الدورات'], ['Students', 'Estudiantes', 'الطلاب'], ['Teachers', 'Profesores', 'المعلمون'], ['System', 'Sistema', 'النظام'], ['Reports', 'Informes', 'التقارير'], ['Institutions', 'Instituciones', 'المؤسسات'], ['Soon', 'Pronto', 'قريبًا'],
    ['Vanguard English Academy administration', 'Administración de Vanguard English Academy', 'إدارة أكاديمية Vanguard للغة الإنجليزية'], ['Add student', 'Añadir estudiante', 'إضافة طالب'], ['Active students', 'Estudiantes activos', 'الطلاب النشطون'], ['Tracks (A1–C2)', 'Rutas (A1–C2)', 'المسارات (A1–C2)'], ['Live classes scheduled', 'Clases en vivo programadas', 'الدروس المباشرة المجدولة'], ['Avg. progress', 'Progreso medio', 'متوسط التقدم'],
    ['New course', 'Nuevo curso', 'دورة جديدة'], ['Course', 'Curso', 'الدورة'], ['Level', 'Nivel', 'المستوى'], ['Modules', 'Módulos', 'الوحدات'], ['Status', 'Estado', 'الحالة'], ['Published', 'Publicado', 'منشور'], ['Draft', 'Borrador', 'مسودة'], ['Enrolment by track', 'Inscripción por ruta', 'التسجيل حسب المسار'],
    ['Name', 'Nombre', 'الاسم'], ['Track', 'Ruta', 'المسار'], ['Last active', 'Última actividad', 'آخر نشاط'], ['Inactive', 'Inactivo', 'غير نشط'], ['Active', 'Activo', 'نشط'], ['View', 'Ver', 'عرض'], ['Yesterday', 'Ayer', 'أمس'], ['Today', 'Hoy', 'اليوم'], ['Never', 'Nunca', 'أبدًا'],
    ['Teacher permissions are currently limited to scheduling live lessons for assigned courses.', 'Por ahora, los profesores solo pueden programar clases en vivo de sus cursos asignados.', 'صلاحيات المعلمين حاليًا مقتصرة على جدولة الدروس المباشرة للدورات المعيّنة.'],
    ['Full name', 'Nombre completo', 'الاسم الكامل'], ['Enrol student', 'Inscribir estudiante', 'تسجيل الطالب'], ['Student details', 'Datos del estudiante', 'تفاصيل الطالب'], ['Search students…', 'Buscar estudiantes…', 'ابحث عن طلاب…'], ['Search students', 'Buscar estudiantes', 'ابحث عن طلاب'], ['Filter…', 'Filtrar…', 'تصفية…'], ['No students found.', 'No se encontraron estudiantes.', 'لم يُعثر على طلاب.'],
    ['Reports export coming soon', 'La exportación de informes llegará pronto', 'تصدير التقارير قريبًا'], ['Institutional features in development', 'Funciones institucionales en desarrollo', 'ميزات المؤسسات قيد التطوير'], ['Course builder opened', 'Editor de cursos abierto', 'تم فتح منشئ الدورات'],
    ['A user with this email already exists.', 'Ya existe un usuario con este correo.', 'يوجد مستخدم بهذا البريد الإلكتروني بالفعل.'], ['Enter a name, a valid email and a track.', 'Introduce un nombre, un correo válido y una ruta.', 'أدخل اسمًا وبريدًا صالحًا ومسارًا.'],
    // Teacher
    ['Vanguard Teach', 'Vanguard Teach', 'Vanguard للمعلمين'], ['Live Calendar', 'Calendario en vivo', 'التقويم المباشر'], ['Upcoming', 'Próximas', 'القادمة'], ['Assigned course', 'Curso asignado', 'الدورة المعيّنة'], ['Live lesson calendar', 'Calendario de clases en vivo', 'تقويم الدروس المباشرة'], ['Upcoming lessons', 'Próximas clases', 'الدروس القادمة'],
    ['Hi', 'Hola', 'مرحبًا'], ['— schedule classes for', '— programa clases para', '— جدولة الدروس لـ'], ['Schedule lesson', 'Programar clase', 'جدولة درس'],
    ['Lessons run on external meeting links (Zoom, Google Meet, Teams). You can schedule only for your assigned course.', 'Las clases usan enlaces externos (Zoom, Google Meet, Teams). Solo puedes programar en tu curso asignado.', 'تُعقد الدروس عبر روابط خارجية (Zoom وGoogle Meet وTeams). يمكنك الجدولة لدورتك المعيّنة فقط.'],
    ['This week', 'Esta semana', 'هذا الأسبوع'], ['Mon', 'Lun', 'الإثنين'], ['Tue', 'Mar', 'الثلاثاء'], ['Wed', 'Mié', 'الأربعاء'], ['Thu', 'Jue', 'الخميس'], ['Fri', 'Vie', 'الجمعة'], ['Open', 'Abrir', 'فتح'], ['Nothing scheduled yet.', 'Aún no hay nada programado.', 'لا شيء مجدول بعد.'],
    ['Enrolled students', 'Estudiantes inscritos', 'الطلاب المسجلون'], ['Beginner to elementary learners', 'Estudiantes de nivel principiante a elemental', 'متعلمون من المبتدئ إلى الأساسي'], ['8 modules · 29 lessons', '8 módulos · 29 lecciones', '8 وحدات · 29 درسًا'], ['Greetings, routines, food & shopping, travel and more', 'Saludos, rutinas, comida y compras, viajes y más', 'التحيات والروتين والطعام والتسوق والسفر والمزيد'],
    ['Your permissions', 'Tus permisos', 'صلاحياتك'], ['Schedule live lessons for this course using an external meeting link. Course content and students are managed by administrators.', 'Programa clases en vivo de este curso con un enlace externo. El contenido y los estudiantes los gestionan los administradores.', 'جدول دروسًا مباشرة لهذه الدورة باستخدام رابط خارجي. يدير المسؤولون المحتوى والطلاب.'],
    ['Go to calendar', 'Ir al calendario', 'الذهاب إلى التقويم'], ['Schedule live lesson', 'Programar clase en vivo', 'جدولة درس مباشر'], ['Track B (not assigned)', 'Ruta B (no asignada)', 'المسار B (غير معيّن)'], ['Lesson title', 'Título de la clase', 'عنوان الدرس'], ['Day', 'Día', 'اليوم'],
    ['Monday', 'Lunes', 'الإثنين'], ['Tuesday', 'Martes', 'الثلاثاء'], ['Wednesday', 'Miércoles', 'الأربعاء'], ['Thursday', 'Jueves', 'الخميس'], ['Friday', 'Viernes', 'الجمعة'], ['Time', 'Hora', 'الوقت'], ['Meeting link', 'Enlace de la reunión', 'رابط الاجتماع'], ['Save lesson', 'Guardar clase', 'حفظ الدرس'], ['e.g. Speaking Club', 'p. ej. Club de conversación', 'مثال: نادي المحادثة'],
    ['Lesson scheduled', 'Clase programada', 'تمت جدولة الدرس'], ['Enter a valid https meeting link.', 'Introduce un enlace https válido.', 'أدخل رابط اجتماع https صالحًا.'], ['Enter a lesson title (max 120 characters).', 'Introduce un título (máx. 120 caracteres).', 'أدخل عنوان الدرس (120 حرفًا كحد أقصى).'], ['Choose a valid day and time.', 'Elige un día y una hora válidos.', 'اختر يومًا ووقتًا صالحين.'],
    ['Please sign in.', 'Inicia sesión.', 'يرجى تسجيل الدخول.'], ['You do not have access to this.', 'No tienes acceso a esto.', 'ليس لديك صلاحية للوصول.'], ['Something went wrong. Please try again.', 'Algo salió mal. Inténtalo de nuevo.', 'حدث خطأ ما. حاول مرة أخرى.'], ['Cannot reach the server. Check your connection.', 'No se puede conectar con el servidor. Revisa tu conexión.', 'تعذر الوصول إلى الخادم. تحقق من اتصالك.'],
  ];
  const DAYS = { Mon: [1, 'Lun', 'الإثنين'], Tue: [2, 'Mar', 'الثلاثاء'], Wed: [3, 'Mié', 'الأربعاء'], Thu: [4, 'Jue', 'الخميس'], Fri: [5, 'Vie', 'الجمعة'] };
  const AR_NUM = s => s; // keep Western digits for clarity
  // Dynamic text: [regex, es(m), ar(m)]
  const P = [
    [/^(\d+)% complete · (\d+) of (\d+) lessons$/, m => `${m[1]}% completado · ${m[2]} de ${m[3]} lecciones`, m => `مكتمل ${m[1]}% · ${m[2]} من ${m[3]} درسًا`],
    [/^Module (\d+) · (\d+) of (\d+) lessons$/, m => `Módulo ${m[1]} · ${m[2]} de ${m[3]} lecciones`, m => `الوحدة ${m[1]} · ${m[2]} من ${m[3]} دروس`],
    [/^Module (\d+) · (\d+) lessons$/, m => `Módulo ${m[1]} · ${m[2]} lecciones`, m => `الوحدة ${m[1]} · ${m[2]} دروس`],
    [/^Module (\d+)$/, m => `Módulo ${m[1]}`, m => `الوحدة ${m[1]}`],
    [/^(Mon|Tue|Wed|Thu|Fri) · (\d+:\d+)$/, m => `${DAYS[m[1]][1]} · ${m[2]}`, m => `${DAYS[m[1]][2]} · ${m[2]}`],
    [/^(\d+) days ago$/, m => `hace ${m[1]} días`, m => `منذ ${m[1]} أيام`],
    [/^(\d+) weeks? ago$/, m => `hace ${m[1]} semanas`, m => `منذ ${m[1]} أسابيع`],
    [/^Track ([ABC])$/, m => `Ruta ${m[1]}`, m => `المسار ${m[1]}`],
    [/^Track ([ABC]) \((.+)\)$/, m => `Ruta ${m[1]} (${m[2]})`, m => `المسار ${m[1]} (${m[2]})`],
    [/^Assigned: Track ([ABC]) · Scheduling only$/, m => `Asignado: Ruta ${m[1]} · Solo programación`, m => `معيّن: المسار ${m[1]} · الجدولة فقط`],
    [/^(\d+):00 (AM|PM)$/, m => `${m[1]}:00 ${m[2] === 'AM' ? 'a. m.' : 'p. m.'}`, m => `${m[1]}:00 ${m[2] === 'AM' ? 'ص' : 'م'}`],
    [/^Hear (.+)$/, m => `Escuchar ${m[1]}`, m => `استمع إلى ${m[1]}`],
    [/^Student enrolled\. Temporary password: (.+)$/, m => `Estudiante inscrito. Contraseña temporal: ${m[1]}`, m => `تم تسجيل الطالب. كلمة المرور المؤقتة: ${m[1]}`],
    [/^You can only schedule lessons for your assigned course \(Track (\w)\)\.$/, m => `Solo puedes programar clases de tu curso asignado (Ruta ${m[1]}).`, m => `يمكنك جدولة الدروس لدورتك المعيّنة فقط (المسار ${m[1]}).`],
    [/^This account cannot sign in to the (\w+) portal\.$/, m => `Esta cuenta no puede acceder al portal de ${{ student: 'estudiantes', teacher: 'profesores', admin: 'administración' }[m[1]] || m[1]}.`, m => `لا يمكن لهذا الحساب الدخول إلى بوابة ${{ student: 'الطلاب', teacher: 'المعلمين', admin: 'الإدارة' }[m[1]] || m[1]}.`],
    [/^Opened (.+)$/, m => `Abierto: ${m[1]}`, m => `تم فتح ${m[1]}`],
  ];
  const IDX = { es: 1, ar: 2 };
  const MAP = {}; T.forEach(r => { MAP[r[0]] = r; });
  const SKIP = 'script,style,#script,.quiz > b,.quiz label,#vocabList .f,.flash,.cs-list,[data-noi18n]';
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  let lang = 'en';
  try { lang = localStorage.getItem('vea-lang') || 'en'; } catch {}

  function tr(en) {
    if (lang === 'en') return en;
    const r = MAP[en]; if (r) return r[IDX[lang]];
    for (const [re, es, ar] of P) { const m = en.match(re); if (m) return (lang === 'es' ? es : ar)(m); }
    return null;
  }
  function doText(n) {
    if (n.parentElement?.closest(SKIP)) return;
    if (n._en === undefined || (n.nodeValue !== n._out)) n._en = n.nodeValue; // new or changed by the page
    const raw = n._en, t = raw.trim(); if (!t) return;
    const x = tr(t); const out = x == null ? raw : raw.replace(t, x);
    n._out = out; if (n.nodeValue !== out) n.nodeValue = out;
  }
  function doAttrs(el) {
    if (el.closest(SKIP)) return;
    el._en ||= {}; el._out ||= {};
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (v == null) continue;
      if (el._en[a] === undefined || v !== el._out[a]) el._en[a] = v;
      const x = tr(el._en[a].trim()); const out = x == null ? el._en[a] : x;
      el._out[a] = out; if (v !== out) el.setAttribute(a, out);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    if (root.matches(ATTRS.map(a => `[${a}]`).join())) doAttrs(root);
    root.querySelectorAll(ATTRS.map(a => `[${a}]`).join()).forEach(doAttrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) doText(n);
  }
  let busy = false;
  const mo = new MutationObserver(ms => {
    if (busy) return; busy = true;
    for (const m of ms) {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
      else m.addedNodes.forEach(walk);
    }
    mo.takeRecords(); busy = false;
  });
  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    busy = true; walk(document.body); mo.takeRecords(); busy = false;
    document.querySelectorAll('select.lang').forEach(s => { if (s.value !== lang) { s.value = lang; s.dispatchEvent(new Event('change')); } });
  }
  window.t = en => tr(en) ?? en;
  window.setLang = l => { if (!IDX[l] && l !== 'en') return; lang = l; try { localStorage.setItem('vea-lang', l); } catch {} apply(); };
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  addEventListener('DOMContentLoaded', () => { apply(); mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }); });
})();

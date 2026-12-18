document.addEventListener('DOMContentLoaded', function() {
        // Referencias al formulario, mensaje de agradecimiento y cada sección
        const form = document.getElementById('intangibleForm');
        const thankYou = document.getElementById('thankYouMessage');
        const submitSection = document.getElementById('submitSection');

        const sectionII = document.getElementById('sectionII');
        const sectionIII = document.getElementById('sectionIII');
        const sectionIV = document.getElementById('sectionIV');
        const sectionV = document.getElementById('sectionV');
        const sectionVI = document.getElementById('sectionVI');
        const sectionVII = document.getElementById('sectionVII');
        const sectionVIII = document.getElementById('sectionVIII');
        const sectionIX = document.getElementById('sectionIX');

        // 1) Cuando el formulario se envíe
        form.addEventListener('submit', function(event) {
            event.preventDefault();            // Evita el envío tradicional
            form.hidden = true;       // Oculta todo el formulario
            submitSection.hidden = true; // Oculta el botón
            thankYou.hidden = false;  // Muestra el mensaje de agradecimiento
        });

        // 2) Mostrar/ocultar Sección II según “¿La empresa ha invertido?”
        document.getElementById('invest_yes').addEventListener('change', function() {
            // Si “Sí”: mostramos Sección II y ocultamos subsecuentes por si estaban a la vista
            sectionII.hidden = false;
            sectionIII.hidden = true;
            sectionIV.hidden = true;
            sectionV.hidden = true;
            sectionVI.hidden = true;
            sectionVII.hidden = true;
            sectionVIII.hidden = true;
            sectionIX.hidden = true;
            submitSection.hidden = true;
            thankYou.hidden = true;
        });

        document.getElementById('invest_no').addEventListener('change', function() {
            // Si “No”: ocultamos Secciones II a VII y mostramos directamente Sección VIII y el botón de envío
            sectionII.hidden = true;
            sectionIII.hidden = true;
            sectionIV.hidden = true;
            sectionV.hidden = true;
            sectionVI.hidden = true;
            sectionVII.hidden = true;
            sectionVIII.hidden = false;
            sectionIX.hidden = true;
            submitSection.hidden = false;
            thankYou.hidden = true;
        });

        // 3) Si cambian de respuesta “No” a “Sí” (o viceversa), restaurar visibilidad del form
        document.getElementById('invest_yes').addEventListener('change', function() {
            form.hidden = false;
        });
        document.getElementById('invest_no').addEventListener('change', function() {
            form.hidden = false;
        });

        // 4) Sección II: al ingresar cualquier monto en “totalInvestment”, habilitar Sección III
        document.getElementById('totalInvestment').addEventListener('input', function() {
            if (this.value.trim() !== '') {
            sectionIII.hidden = false;
            } else {
            sectionIII.hidden = true;
            }
        });

        // 5) Sección III: al responder la pregunta de “formación especializada”, habilitar Sección IV
        const staffTrainingRadios = document.getElementsByName('staff_training');
        staffTrainingRadios.forEach(radio => {
            radio.addEventListener('change', function() {
            sectionIV.hidden = false;
            });
        });

        // 6) Sección IV: al seleccionar cualquier checkbox en “uso de software” o “uso de bases de datos”, habilitar Sección V
        const useSoftwareInputs = document.querySelectorAll('#sectionIV [name="use_software[]"]');
        const useDatabasesInputs = document.querySelectorAll('#sectionIV [name="use_databases[]"]');
        useSoftwareInputs.forEach(input => {
            input.addEventListener('change', () => { sectionV.hidden = false; });
        });
        useDatabasesInputs.forEach(input => {
            input.addEventListener('change', () => { sectionV.hidden = false; });
        });

        // 7) Sección V: al responder “registered_flag”, habilitar Sección VI
        const registeredRadios = document.getElementsByName('registered_flag');
        registeredRadios.forEach(radio => {
            radio.addEventListener('change', function() {
            sectionVI.hidden = false;
            });
        });

        // 8) Sección VI: al responder “updates_flag” o marcar alguna seguridad, habilitar Sección VII
        const updatesRadios = document.getElementsByName('updates_flag');
        updatesRadios.forEach(radio => {
            radio.addEventListener('change', function() {
            sectionVII.hidden = false;
            });
        });
        const dbSecurityInputs = document.querySelectorAll('#sectionVI [name="db_security[]"]');
        dbSecurityInputs.forEach(input => {
            input.addEventListener('change', () => { sectionVII.hidden = false; });
        });

        // 9) Sección VII: al responder “collaboration_flag”, habilitar Sección VIII
        const collabRadios = document.getElementsByName('collaboration_flag');
        collabRadios.forEach(radio => {
            radio.addEventListener('change', function() {
            sectionVIII.hidden = false;
            });
        });

        // 10) Sección VIII: al responder “future_investment”, habilitar Sección IX y el botón de envío
        const futureRadios = document.getElementsByName('future_investment');
        futureRadios.forEach(radio => {
            radio.addEventListener('change', function() {
            sectionIX.hidden = false;
            submitSection.hidden = false;
            });
        });

        // 11) Asegurar que el botón/envío y secciones posteriores estén ocultos por defecto
        submitSection.hidden = true;
        thankYou.hidden = true;
        });

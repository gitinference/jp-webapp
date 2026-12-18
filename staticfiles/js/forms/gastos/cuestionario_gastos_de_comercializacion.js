document.addEventListener('DOMContentLoaded', function() {
      // Referencias generales
      const form = document.getElementById('questionnaireIntangibles');
      const thankYou = document.getElementById('thankYouMessage');
      const submitSection = document.getElementById('submitSection');

      // Referencias a cada sección
      const sectionII = document.getElementById('sectionII');
      const sectionIII = document.getElementById('sectionIII');
      const sectionIV = document.getElementById('sectionIV');
      const sectionV = document.getElementById('sectionV');
      const sectionVI = document.getElementById('sectionVI');
      const sectionVII = document.getElementById('sectionVII');
      const sectionVIII = document.getElementById('sectionVIII');

      // 1) Cuando el formulario se envíe
      form.addEventListener('submit', function(event) {
        event.preventDefault();            // Evita el envío tradicional
        form.hidden = true;       // Oculta todo el formulario
        submitSection.hidden = true; // Oculta el botón
        thankYou.hidden = false;  // Muestra el mensaje de agradecimiento
      });

      // 2) Mostrar/ocultar Sección II al responder pregunta 6
      document.getElementById('investments_yes').addEventListener('change', function() {
        sectionII.hidden = false;
        // Ocultar secciones posteriores si venían visibles
        sectionIII.hidden = true;
        sectionIV.hidden = true;
        sectionV.hidden = true;
        sectionVI.hidden = true;
        sectionVII.hidden = true;
        sectionVIII.hidden = true;
        submitSection.hidden = true;
        // Si estaba visible el mensaje de agradecimiento, ocultarlo
        thankYou.hidden = true;
      });

      document.getElementById('investments_no').addEventListener('change', function() {
        // Si marca “No”, ocultar todas las secciones posteriores
        sectionII.hidden = true;
        sectionIII.hidden = true;
        sectionIV.hidden = true;
        sectionV.hidden = true;
        sectionVI.hidden = true;
        sectionVII.hidden = true;
        sectionVIII.hidden = true;
        // Mostrar directamente el botón de envío
        submitSection.hidden = false;
        // Ocultar el mensaje de agradecimiento si estuviera visible
        thankYou.hidden = true;
      });

      // 3) Validar que, al cambiar de “No” a “Sí” o viceversa, se restaure visibilidad correcta
      document.getElementById('investments_yes').addEventListener('change', function() {
        form.hidden = false;
      });
      document.getElementById('investments_no').addEventListener('change', function() {
        form.hidden = false;
      });

      // 4) Mostrar sección III en cuanto se ingrese un monto en campo 7
      document.getElementById('investment_total').addEventListener('input', function() {
        if (this.value.trim() !== '') {
          sectionIII.hidden = false;
        } else {
          sectionIII.hidden = true;
        }
      });

      // 5) Mostrar/ocultar detalle de materialización en sección III y habilitar sección IV
      const benefitsRadios = document.getElementsByName('future_benefits');
      benefitsRadios.forEach(radio => {
        radio.addEventListener('change', function() {
          if (this.value === 'Sí') {
            document.getElementById('benefits_materialization').hidden = false;
          } else {
            document.getElementById('benefits_materialization').hidden = true;
          }
          sectionIV.hidden = false;
        });
      });

      // 6) En sección IV: al elegir cualquier radio de "valuation_method", habilitar sección V
      const valuationRadios = document.getElementsByName('valuation_method');
      valuationRadios.forEach(radio => {
        radio.addEventListener('change', function() {
          sectionV.hidden = false;
        });
      });

      // 7) En sección V: al marcar cualquier checkbox/radio, habilitar sección VI
      const impactInputs = document.querySelectorAll('#sectionV input');
      impactInputs.forEach(input => {
        input.addEventListener('change', function() {
          sectionVI.hidden = false;
        });
      });

      // 8) En sección VI: al responder la última pregunta (litigios), habilitar sección VII
      const litigationRadios = document.getElementsByName('litigation');
      litigationRadios.forEach(radio => {
        radio.addEventListener('change', function() {
          sectionVII.hidden = false;
        });
      });

      // 9) En sección VII: al responder la primera pregunta, habilitar sección VIII y botón de envío
      const futureInvestmentRadios = document.getElementsByName('future_investment_plan');
      futureInvestmentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
          sectionVIII.hidden = false;
          submitSection.hidden = false;
        });
      });

      // 10) Mantener oculta por defecto la sección II en adelante y el botón/envío/mensaje
      sectionII.hidden = true;
      sectionIII.hidden = true;
      sectionIV.hidden = true;
      sectionV.hidden = true;
      sectionVI.hidden = true;
      sectionVII.hidden = true;
      sectionVIII.hidden = true;
      submitSection.hidden = true;
      thankYou.hidden = true;
    });

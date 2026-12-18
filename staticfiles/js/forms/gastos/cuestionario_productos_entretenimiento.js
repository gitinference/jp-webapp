document.addEventListener('DOMContentLoaded', function() {
      // 1) Referencias generales
      const form = document.getElementById('entretenimientoForm');
      const thankYou = document.getElementById('thankYouMessage');
      const submitSection = document.getElementById('submitSection');

      // 2) Referencias a cada sección (II–IX)
      const sectionII   = document.getElementById('sectionII');
      const sectionIII  = document.getElementById('sectionIII');
      const sectionIV   = document.getElementById('sectionIV');
      const sectionV    = document.getElementById('sectionV');
      const sectionVI   = document.getElementById('sectionVI');
      const sectionVII  = document.getElementById('sectionVII');
      const sectionVIII = document.getElementById('sectionVIII');
      const sectionIX   = document.getElementById('sectionIX');

      // 3) Listener para el envío del formulario (mostrar mensaje de agradecimiento)
      form.addEventListener('submit', function(event) {
        event.preventDefault();             // Evita el envío tradicional
        form.hidden = true;        // Oculta todo el formulario
        submitSection.hidden = true; // Oculta el botón
        thankYou.hidden = false;   // Muestra el mensaje de agradecimiento
      });      

      // 4) Mostrar/Ocultar Sección II según pregunta 6 (“produce_entretenimiento”)
      document.getElementById('produce_si').addEventListener('change', function() {
        // Si responde “Sí”, mostrar Sección II y ocultar las siguientes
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

      document.getElementById('produce_no').addEventListener('change', function() {
        // Si responde “No”, ocultar Sección II–IX y mostrar el botón de envío
        sectionII.hidden = true;
        sectionIII.hidden = true;
        sectionIV.hidden = true;
        sectionV.hidden = true;
        sectionVI.hidden = true;
        sectionVII.hidden = true;
        sectionVIII.hidden = true;
        sectionIX.hidden = true;
        submitSection.hidden = false;
        thankYou.hidden = true;
      });

      // 5) Restablecer visibilidad del formulario si cambian “Sí”/“No”
      document.getElementById('produce_si').addEventListener('change', function() {
        form.hidden = false;
      });
      document.getElementById('produce_no').addEventListener('change', function() {
        form.hidden = false;
      });

      // 6) En Sección II: cuando se ingresa monto en input “monto_total”, mostrar sección III
      document.getElementById('monto_total').addEventListener('input', function() {
        if (this.value.trim() !== '') {
          sectionIII.hidden = false;
        } else {
          sectionIII.hidden = true;
          // Si borran el monto, deben ocultarse también las secciones que vienen después
          sectionIV.hidden = true;
          sectionV.hidden = true;
          sectionVI.hidden = true;
          sectionVII.hidden = true;
          sectionVIII.hidden = true;
          sectionIX.hidden = true;
          submitSection.hidden = true;
        }
      });

      // 7) En Sección III: al responder “personal_formacion”, habilitar sección IV
      const formacionRadios = document.getElementsByName('personal_formacion');
      formacionRadios.forEach(radio => {
        radio.addEventListener('change', function() {
          sectionIV.hidden = false;
        });
      });

      // 8) En Sección IV: al marcar cualquier checkbox/radio de “resultados_obtenidos” o “registered_assets”, habilitar sección V
      const resultadosInputs = document.querySelectorAll('#sectionIV input');
      resultadosInputs.forEach(input => {
        input.addEventListener('change', function() {
          sectionV.hidden = false;
        });
      });

      // 9) En Sección V: al marcar cualquier checkbox/radio de “canales_distribucion” o “derechos_explotacion” o “porc_ingresos”, habilitar sección VI
      const distribucionInputs = document.querySelectorAll('#sectionV input');
      distribucionInputs.forEach(input => {
        input.addEventListener('change', function() {
          sectionVI.hidden = false;
        });
      });

      // 10) En Sección VI: al marcar cualquier checkbox/radio de “registro_contable” o “medicion_ri”, habilitar sección VII
      const gestionInputs = document.querySelectorAll('#sectionVI input');
      gestionInputs.forEach(input => {
        input.addEventListener('change', function() {
          sectionVII.hidden = false;
        });
      });

      // 11) En Sección VII: al responder “colaboracion_terceros”, mostrar detalle (si “Sí”) y luego habilitar Sección VIII
      const colaboracionRadios = document.getElementsByName('colaboracion_terceros');
      colaboracionRadios.forEach(radio => {
        radio.addEventListener('change', function() {
          if (this.value === 'Sí') {
            document.getElementById('colab_detalle').hidden = false;
            document.getElementById('colab_tipo').hidden = false;
          } else {
            document.getElementById('colab_detalle').hidden = true;
            document.getElementById('colab_tipo').hidden = true;
          }
          sectionVIII.hidden = false;
        });
      });

      // 12) En Sección VIII: al marcar cualquier checkbox/radio de “barreras_entret” o “planes_inversion”, habilitar Sección IX y el botón de envío
      const perspectivaInputs = document.querySelectorAll('#sectionVIII input');
      perspectivaInputs.forEach(input => {
        input.addEventListener('change', function() {
          sectionIX.hidden = false;
          submitSection.hidden = false;
        });
      });

      // 13) Mantener ocultas por defecto las Secciones II–IX, el botón de envío y el mensaje de “Gracias”
      sectionII.hidden = true;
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

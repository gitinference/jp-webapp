WebFont.load({  google: {    families: ["Montserrat:100,100italic,200,200italic,300,300italic,400,400italic,500,500italic,600,600italic,700,700italic,800,800italic,900,900italic","Inconsolata:400,700","Lato:100,100italic,300,300italic,400,400italic,700,700italic,900,900italic","Oswald:200,300,400,500,600,700","Vollkorn:400,400italic,700,700italic","PT Serif:400,400italic,700,700italic","Merriweather:300,300italic,400,400italic,700,700italic,900,900italic","Varela Round:400"]  }});

!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);

window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('set', 'developer_id.dZGVlNj', true);gtag('config', 'G-F958719BXX');

let wSiteScreenSize = window.innerWidth;  
      
    function scrollOn() {
        $('.map').removeClass('scrolloff'); // set the pointer events true on click
    } 
    
    function scrollOff() {
        $('.map').addClass('scrolloff');
    }

(function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:3651295,hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');

(function(d){
          var s = d.createElement("script");
          /* uncomment the following line to override default position*/
          /* s.setAttribute("data-position", 3);*/
          /* uncomment the following line to override default size (values: small, large)*/
          /* s.setAttribute("data-size", "small");*/
          /* uncomment the following line to override default language (e.g., fr, de, es, he, nl, etc.)*/
          /* s.setAttribute("data-language", "language");*/
          /* uncomment the following line to override color set via widget (e.g., #053f67)*/
          /* s.setAttribute("data-color", "#053e67");*/
          /* uncomment the following line to override type set via widget (1=person, 2=chair, 3=eye, 4=text)*/
          /* s.setAttribute("data-type", "1");*/
          /* s.setAttribute("data-statement_text:", "Our Accessibility Statement");*/
          /* s.setAttribute("data-statement_url", "http://www.example.com/accessibility")";*/
          /* uncomment the following line to override support on mobile devices*/
          /* s.setAttribute("data-mobile", true);*/
          /* uncomment the following line to set custom trigger action for accessibility menu*/
          /* s.setAttribute("data-trigger", "triggerId")*/
          s.setAttribute("data-account", "jeMfHZ5NN1");
          s.setAttribute("src", "https://cdn.userway.org/widget.js");
          (d.body || d.head).appendChild(s);
        })(document)

function onloadCallback() {
        document.getElementById("wf-form-AntecedentesPenales").disabled = true;
      };
    function enableBtn(){
       document.getElementById("twf-form-AntecedentesPenales").disabled = false;
     }

// Manejar el clic en el botón de perfil
        document.getElementById("profileButton").addEventListener("click", function(event) {
            var userInfo = document.getElementById("userInfo");
            var profileButton = document.getElementById("profileButton");
    
            // Evitar que el clic en el botón de perfil cierre el cuadro de información
            event.stopPropagation();
    
            // Toggle visibility of user-info div
            if (userInfo.style.display === "none" || userInfo.style.display === "") {
                userInfo.style.display = "block";
                profileButton.classList.add("active");
            } else {
                userInfo.style.display = "none";
                profileButton.classList.remove("active");
            }
        });
    
        // Cerrar el cuadro de información si se hace clic fuera de él
        document.addEventListener("click", function(event) {
            var userInfo = document.getElementById("userInfo");
            var profileButton = document.getElementById("profileButton");
    
            // Verificar si el cuadro de información está visible
            if (userInfo.style.display === "block") {
                // Si el clic es fuera del botón de perfil y del cuadro de información, lo ocultamos
                if (!userInfo.contains(event.target) && !profileButton.contains(event.target)) {
                    userInfo.style.display = "none";
                    profileButton.classList.remove("active");
                }
            }
        });

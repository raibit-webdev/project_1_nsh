    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Modal Open / Close Controllers
    function openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    }

    // Close modals when clicking backdrop
    window.addEventListener('click', function (e) {
      ['consultModal', 'ebookModal', 'checklistModal'].forEach(function (id) {
        const modal = document.getElementById(id);
        if (e.target === modal) {
          closeModal(id);
        }
      });
    });

    // Consultation Form Submission -> Generates Ready-to-Send Brief
    function handleConsultSubmit(event) {
      event.preventDefault();
      const name = document.getElementById('userName').value.trim();
      const goal = document.getElementById('userGoal').value;
      const notes = document.getElementById('userNotes').value.trim();

      const message = `Hello NSH Team! My name is ${name}. I'd like to book my Free 15-Minute Consultation. My main goal is: ${goal}.${notes ? ' Additional notes: ' + notes : ''}`;

      document.getElementById('consultMessagePreview').textContent = message;
      document.getElementById('consultResult').classList.remove('hidden');
      document.getElementById('copyFeedback').classList.add('hidden');
    }

    // Copy Consultation Message using execCommand (reliable inside iframes)
    function copyConsultMessage() {
      const text = document.getElementById('consultMessagePreview').textContent;
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);

      const feedback = document.getElementById('copyFeedback');
      feedback.classList.remove('hidden');
    }

    // Downloadable E-book & Checklist Generators
    function getEbookContent() {
      return `NSH [Naturally Slim and Healthy]\nFREE E-BOOK: "Healthy Eating Without Torture: 7 Steps to Get Started"\n====================================================================\n\nStep 1: Hydrate with warm water or unsweetened herbal tea before meals.\nStep 2: Add fiber first — fill half your plate with vegetables before carbs.\nStep 3: Never skip meals; extreme hunger triggers late-night overeating.\nStep 4: Swap sugary beverages for soothing natural botanical infusions.\nStep 5: Eat slowly and pause at 80% fullness.\nStep 6: Prioritize 7 hours of restful sleep to regulate hunger hormones.\nStep 7: Pair consistent habits with gentle, BPOM-registered herbal support.\n\nNeed personal guidance? Book your Free 15-Minute Consultation at www.NSH.id or WhatsApp 00000000000.`;
    }

    function getChecklistContent() {
      return `NSH [Naturally Slim and Healthy]\nCHECKLIST: "How to Choose a Safe Slimming Product"\n==================================================\n\n[✓] Verifiable BPOM Registration Number\n[✓] Halal MUI & CPOTB Certified\n[✓] 100% Transparent Natural Ingredients Listed Clearly\n[✓] Gradual, Realistic Results Without Heart Palpitations or Dehydration\n[✓] Free Consultation Before & During Use + 30-Day Satisfaction Guarantee\n\nContact NSH: www.NSH.id | WhatsApp: 00000000000`;
    }

    function downloadTextResource(filename, content) {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

     tailwind.config = {
      theme: {
        extend: {
          colors: {
            forest: {
              950: '#112017',
              900: '#182B20',
              800: '#21392B',
              700: '#2E4D3B',
            },
            cream: {
              50: '#FDFCF9',
              100: '#F8F6F1',
              200: '#EFECE4',
              300: '#E3DEC9',
            },
            sage: {
              100: '#E4EBE5',
              400: '#7D9783',
              500: '#5E7563',
              600: '#495E4E',
            },
            clay: {
              100: '#F7EAE4',
              400: '#D4815B',
              500: '#C46D45',
              600: '#A85834',
            }
          },
          fontFamily: {
            serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            script: ['"Caveat"', 'cursive'],
          },
          borderRadius: {
            '4xl': '2rem',
            '5xl': '2.75rem',
          }
        }
      }
    };
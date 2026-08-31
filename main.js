function setLang(lang) {
      document.getElementById('lang-id').classList.add('hidden');
      document.getElementById('lang-en').classList.add('hidden');
      
      const btns = document.querySelectorAll('.lang-btn');
      btns.forEach(b => b.classList.remove('active'));

      if (lang === 'id') {
        document.getElementById('lang-id').classList.remove('hidden');
        btns[0].classList.add('active');
      } else {
        document.getElementById('lang-en').classList.remove('hidden');
        btns[1].classList.add('active');
      }
}
(function () {
  // Highlight the section being read on case study pages.
  function spy(targets, links) {
    if (!('IntersectionObserver' in window) || !targets.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        links.forEach(function (a) {
          if (a.hash === '#' + entry.target.id) {
            a.setAttribute('aria-current', 'true');
          } else {
            a.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    targets.forEach(function (target) {
      io.observe(target);
    });
  }

  // Build the case study's "On this page" menu from its headings.
  var tocList = document.querySelector('.toc-list');
  var prose = document.querySelector('.case-body .prose');

  if (tocList && prose) {
    var heads = Array.prototype.slice.call(prose.querySelectorAll('h2'));

    if (!heads.length) {
      tocList.closest('.toc').hidden = true;
    } else {
      heads.forEach(function (heading, index) {
        if (!heading.id) heading.id = 'section-' + (index + 1);

        var li = document.createElement('li');
        var link = document.createElement('a');

        link.href = '#' + heading.id;
        link.textContent = heading.textContent;
        li.appendChild(link);
        tocList.appendChild(li);
      });

      spy(heads, Array.prototype.slice.call(tocList.querySelectorAll('a')));
    }
  }

  // Highlight Work, About, or Contact on the homepage.
  var sections = ['work', 'about', 'contact']
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav nav a')
  );

  function updateHomeNav() {
    if (!sections.length) return;

    var current = '';
    var readingLine = window.innerHeight * 0.4;

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= readingLine) {
        current = section.id;
      }
    });

    // Contact may not reach the reading line before the page ends.
    var pageHeight = document.documentElement.scrollHeight;
    var atBottom = window.scrollY + window.innerHeight >= pageHeight - 3;

    if (pageHeight > window.innerHeight + 3 && atBottom) {
      current = 'contact';
    }

    navLinks.forEach(function (link) {
      if (current && link.hash === '#' + current) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length) {
    window.addEventListener('scroll', updateHomeNav, { passive: true });
    window.addEventListener('resize', updateHomeNav);
    updateHomeNav();
  }
})();

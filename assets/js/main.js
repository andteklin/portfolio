/*
	Arcana by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			wide:      [ '1281px',  '1680px' ],
			normal:    [ '981px',   '1280px' ],
			narrow:    [ '841px',   '980px'  ],
			narrower:  [ '737px',   '840px'  ],
			mobile:    [ '481px',   '736px'  ],
			mobilep:   [ null,      '480px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Keep the Projects links in tab order. Escape closes the CSS dropdown.
		var $projects = $('#nav > ul > li').has('ul');
		$projects.on('keydown', function(event) {
			if (event.key === 'Escape') {
				$projects.children('a').trigger('focus');
				$projects.addClass('dismissed');
			}
		}).on('mouseenter focusin', function() {
			$projects.removeClass('dismissed');
		});

	// Leave room for the sticky header, including when text wraps at high zoom.
		var header = document.getElementById('header');
		if ('ResizeObserver' in window) {
			new ResizeObserver(function() {
				document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
			}).observe(header);
		}

	// Nav.

		// Bar.
			$(
				'<div id="titleBar" role="navigation" aria-label="Menu controls">' +
					'<a href="#navPanel" class="toggle" aria-label="Menu" aria-controls="navPanel" aria-expanded="false"></a>' +
					'<h1 class="title">' + $('#logo').html() + '</h1>' +
				'</div>'
			)
				.insertBefore('#page-wrapper');

		// Panel.
			$(
				'<div id="navPanel" inert>' +
					'<nav aria-label="Mobile">' +
						$('#nav').navList() +
					'</nav>' +
				'</div>'
			)
				.insertAfter('#titleBar')
				.panel({
					delay: 500,
					hideOnEscape: true,
					hideOnClick: true,
					hideOnSwipe: true,
					resetScroll: true,
					resetForms: true,
					side: 'left',
					target: $body,
					visibleClass: 'navPanel-visible'
				});

		// Sync keyboard access with the template's click, swipe and Escape handlers.
		var panel = document.getElementById('navPanel'),
			toggle = document.querySelector('#titleBar .toggle'),
			page = document.getElementById('page-wrapper');
		new MutationObserver(function() {
			var open = $body.hasClass('navPanel-visible');
			if (open === (toggle.getAttribute('aria-expanded') === 'true')) return;
			toggle.setAttribute('aria-expanded', String(open));
			panel.inert = !open;
			page.inert = open;
			if (open) panel.querySelector('a').focus();
			else toggle.focus();
		}).observe(document.body, { attributes: true, attributeFilter: ['class'] });
		$window.on('resize', function() {
			if (window.innerWidth > 840) $body.removeClass('navPanel-visible');
		});

})(jQuery);

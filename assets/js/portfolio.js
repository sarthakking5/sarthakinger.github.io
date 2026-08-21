/*
	Portfolio behaviour: project tabs, nav scrollspy, back-to-top.
*/

(function () {
	'use strict';

	/* ----------------------------------------------------------------
	   Project tabs
	   ---------------------------------------------------------------- */

	function showTab(evt, tabId) {
		var target = document.getElementById(tabId);
		if (!target) return;

		Array.prototype.forEach.call(document.querySelectorAll('.tab-content'), function (el) {
			el.classList.remove('active');
		});
		Array.prototype.forEach.call(document.querySelectorAll('.tab-btn'), function (btn) {
			btn.classList.remove('active');
		});

		target.classList.add('active');

		if (evt && evt.currentTarget) {
			evt.currentTarget.classList.add('active');
		}

		// Keep the tab bar in view rather than jumping to the section top.
		var bar = document.querySelector('.tab-bar');
		if (bar) {
			var top = bar.getBoundingClientRect().top + window.pageYOffset - 24;
			window.scrollTo({ top: top, behavior: 'smooth' });
		}
	}

	// The tab buttons call this from inline onclick handlers.
	window.showTab = showTab;

	/* ----------------------------------------------------------------
	   Nav scrollspy — highlight the section currently in view
	   ---------------------------------------------------------------- */

	var navLinks = Array.prototype.filter.call(
		document.querySelectorAll('#nav a[href^="#"]'),
		function (a) { return document.querySelector(a.getAttribute('href')); }
	);

	function syncNav() {
		if (!navLinks.length) return;

		// A fixed band below the top edge, not a fraction of the viewport, so
		// very tall windows don't jump straight to the last section.
		var probe = window.pageYOffset + 160;
		var current = navLinks[0];

		navLinks.forEach(function (link) {
			var section = document.querySelector(link.getAttribute('href'));
			if (!section) return;
			// Document-absolute top: offsetTop is relative to the nearest
			// positioned ancestor, and #main is position:relative.
			var top = section.getBoundingClientRect().top + window.pageYOffset;
			if (top <= probe) {
				current = link;
			}
		});

		// Snap to the last section once the page is scrolled to the bottom,
		// which it may never reach by the probe alone. Skipped when the page
		// doesn't scroll at all, or every link would look "current" at rest.
		var scrollable = document.body.scrollHeight - window.innerHeight;
		if (scrollable > 8 && window.pageYOffset >= scrollable - 4) {
			current = navLinks[navLinks.length - 1];
		}

		navLinks.forEach(function (link) {
			link.parentNode.classList.toggle('current', link === current);
		});
	}

	/* ----------------------------------------------------------------
	   Back to top
	   ---------------------------------------------------------------- */

	var toTop = document.getElementById('to-top');

	function syncToTop() {
		if (!toTop) return;
		toTop.classList.toggle('visible', window.pageYOffset > 600);
	}

	/* ----------------------------------------------------------------
	   Wiring
	   ---------------------------------------------------------------- */

	var queued = false;

	function onScroll() {
		if (queued) return;
		queued = true;
		window.requestAnimationFrame(function () {
			syncNav();
			syncToTop();
			queued = false;
		});
	}

	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll);
	document.addEventListener('DOMContentLoaded', onScroll);
	onScroll();

})();

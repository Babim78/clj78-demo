/* CLJ78 Minion Police — vanilla JS */
( function () {
	'use strict';

	document.addEventListener( 'DOMContentLoaded', function () {

		/* ---------- Floating stars ---------- */
		var decoContainer = document.getElementById( 'float-deco' );
		if ( decoContainer && decoContainer.children.length === 0 ) {
			var symbols = ['★', '✨', '⭐', '✦'];
			var count = 16;
			for ( var i = 0; i < count; i++ ) {
				var s = document.createElement( 'div' );
				s.className = 'float-star';
				s.textContent = symbols[ i % symbols.length ];
				s.style.left = Math.random() * 100 + '%';
				s.style.bottom = '-5%';
				s.style.animationDuration = ( 12 + Math.random() * 12 ) + 's';
				s.style.animationDelay = ( Math.random() * 12 ) + 's';
				s.style.transform = 'scale(' + ( 0.7 + Math.random() * 1 ) + ')';
				decoContainer.appendChild( s );
			}
		}

		/* ---------- Burger ---------- */
		var burger = document.querySelector( '.clj-burger' );
		var mobile = document.getElementById( 'clj-mobile-menu' );
		if ( burger && ! mobile ) {
			var header = burger.closest( '.clj-header' );
			var links = header.querySelector( '.clj-nav__list' ).cloneNode( true );
			links.className = 'clj-mobile-menu__list';
			var actions = document.createElement( 'div' );
			actions.className = 'clj-mobile-menu__cta';
			header.querySelectorAll( '.clj-header__cta a' ).forEach( function ( link ) {
				actions.appendChild( link.cloneNode( true ) );
			} );
			mobile = document.createElement( 'nav' );
			mobile.id = 'clj-mobile-menu';
			mobile.className = 'clj-mobile-menu';
			mobile.setAttribute( 'aria-label', 'Navigation mobile' );
			mobile.append( links, actions );
			header.appendChild( mobile );
		}
		if ( burger && mobile ) {
			burger.addEventListener( 'click', function () {
				var open = mobile.classList.toggle( 'is-open' );
				burger.classList.toggle( 'is-open', open );
				burger.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
			} );
		}

		/* ---------- To-top ---------- */
		var toTop = document.querySelector( '.to-top' );
		if ( toTop ) {
			window.addEventListener( 'scroll', function () {
				toTop.classList.toggle( 'is-visible', window.scrollY > 600 );
			}, { passive: true } );
			toTop.addEventListener( 'click', function () {
				window.scrollTo( { top: 0, behavior: 'smooth' } );
			} );
		}

		/* ---------- Programme filters ---------- */
		var pSearch = document.getElementById( 'clj-prog-search' );
		var pCat    = document.getElementById( 'clj-prog-cat' );
		var slots   = document.querySelectorAll( '.slot' );
		function applyProg() {
			var q = pSearch ? pSearch.value.toLowerCase().trim() : '';
			var c = pCat ? pCat.value : '';
			slots.forEach( function ( slot ) {
				var title = ( slot.getAttribute( 'data-title' ) || '' ).toLowerCase();
				var cats  = ( slot.getAttribute( 'data-cats' ) || '' ).split( ',' );
				var match = ( ! q || title.indexOf( q ) > -1 ) && ( ! c || cats.indexOf( c ) > -1 );
				slot.style.display = match ? '' : 'none';
			} );
		}
		if ( pSearch ) { pSearch.addEventListener( 'input', applyProg ); }
		if ( pCat )    { pCat.addEventListener( 'change', applyProg ); }

		/* ---------- Galerie ---------- */
		var galButtons = document.querySelectorAll( '[data-gal-cat]' );
		if ( galButtons.length ) {
			galButtons.forEach( function ( btn ) {
				btn.addEventListener( 'click', function () {
					var cat = btn.getAttribute( 'data-gal-cat' );
					galButtons.forEach( function ( b ) { b.classList.remove( 'is-active' ); } );
					btn.classList.add( 'is-active' );
					document.querySelectorAll( '.masonry__item' ).forEach( function ( it ) {
						var cats = ( it.getAttribute( 'data-cats' ) || '' ).split( ' ' );
						it.style.display = ( ! cat || cats.indexOf( cat ) > -1 ) ? '' : 'none';
					} );
				} );
			} );
		}

		/* ---------- Fam tabs ---------- */
		document.querySelectorAll( '.fam-tabs' ).forEach( function ( tabs ) {
			/* Scope : les panes sont dans le meme conteneur que les onglets
			   (pas de querySelector global, sinon 2 dashboards se parasitent). */
			var scope   = tabs.parentElement || document;
			var buttons = tabs.querySelectorAll( '.fam-tab' );
			var panes   = scope.querySelectorAll( '.fam-pane' );
			buttons.forEach( function ( btn ) {
				btn.addEventListener( 'click', function () {
					var key = btn.getAttribute( 'data-tab' );
					buttons.forEach( function ( b ) { b.classList.remove( 'is-active' ); } );
					btn.classList.add( 'is-active' );
					panes.forEach( function ( p ) {
						/* Le pane peut etre identifie par data-pane OU par id */
						var id = p.getAttribute( 'data-pane' ) || p.id;
						if ( id === key ) {
							p.classList.add( 'is-active' );
							p.removeAttribute( 'hidden' );
						} else {
							p.classList.remove( 'is-active' );
							p.setAttribute( 'hidden', '' );
						}
					} );
				} );
			} );
		} );

		/* ---------- Wizard ---------- */
		var wizard = document.querySelector( '[data-wizard]' );
		if ( wizard ) {
			var steps = wizard.querySelectorAll( '[data-step]' );
			var next  = wizard.querySelector( '[data-next]' );
			var prev  = wizard.querySelector( '[data-prev]' );
			var idx   = 0;
			function show() {
				steps.forEach( function ( s, i ) {
					s.style.display = ( i === idx ) ? '' : 'none';
				} );
				var progress = ( ( idx + 1 ) / steps.length ) * 100;
				var bar = wizard.querySelector( '[data-progress]' );
				if ( bar ) bar.style.width = progress + '%';
				var label = wizard.querySelector( '[data-step-label]' );
				if ( label ) label.textContent = ( idx + 1 ) + ' / ' + steps.length;
			}
			show();
			if ( next ) next.addEventListener( 'click', function ( e ) {
				e.preventDefault();
				if ( idx < steps.length - 1 ) { idx++; show(); window.scrollTo({top:0,behavior:'smooth'}); }
			} );
			if ( prev ) prev.addEventListener( 'click', function ( e ) {
				e.preventDefault();
				if ( idx > 0 ) { idx--; show(); window.scrollTo({top:0,behavior:'smooth'}); }
			} );
		}

		/* ---------- Demo actions ---------- */
		document.querySelectorAll( '[data-demo-pay]' ).forEach( function ( btn ) {
			btn.addEventListener( 'click', function ( e ) {
				e.preventDefault();
				var rnd = Math.random();
				var status = rnd < 0.9 ? 'success' : 'failed';
				window.location.href = 'confirmation.html?status=' + status;
			} );
		} );

		document.querySelectorAll( '[data-demo-book]' ).forEach( function ( btn ) {
			btn.addEventListener( 'click', function ( e ) {
				e.preventDefault();
				window.location.href = 'espace-famille.html#main';
			} );
		} );
	} );
} )();

;(function ($) {
    $(document).ready(function () {

        // Mobile off-canvas menu (left sidebar)
        $('.toggle__button').click(function () {
            $('.navbar__area').toggleClass('menu-open');
        });

        $('.nav__close, .nav__backdrop').click(function () {
            $('.navbar__area').removeClass('menu-open');
        });

        // Mobile dropdown: tap the arrow to toggle the sub-menu
        $('.submenu__toggle').click(function (e) {
            e.preventDefault();
            $(this).closest('.has-dropdown').toggleClass('open');
        });

        // Sticky navbar: add solid background after scrolling down
        var navbar = $('.navbar__area');
        function onScroll() {
            if ($(window).scrollTop() >= 60) {
                navbar.addClass('sticky');
            } else {
                navbar.removeClass('sticky');
            }
        }
        $(window).on('scroll', onScroll);
        onScroll();

        // Scroll reveal — fade + rise as elements enter the viewport (once each)
        var revealEls = document.querySelectorAll(
            '.sc__head, .rate__card, .game__card, .result__card, .chart__wrap, ' +
            '.about__banner, .info__box, .notice__bar, ' +
            '.content > h2, .content > h3, .content > h5, .content > p, .content > ol, .content > ul'
        );
        if (revealEls.length && 'IntersectionObserver' in window) {
            revealEls.forEach(function (el) { el.classList.add('reveal'); });
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
            revealEls.forEach(function (el) { io.observe(el); });
        }

    });
})(jQuery);

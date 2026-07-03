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

    });
})(jQuery);
